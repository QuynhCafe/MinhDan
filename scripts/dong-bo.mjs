#!/usr/bin/env node
/**
 * Đồng bộ dữ liệu trang với kênh YouTube "Quỳnh Cafe".
 *
 *   node scripts/dong-bo.mjs              chạy thật: sửa dữ liệu, commit, push
 *   node scripts/dong-bo.mjs --dry-run    chỉ xem sẽ đổi gì, không ghi gì
 *   node scripts/dong-bo.mjs --json       in thêm bản tóm tắt JSON ở cuối
 *
 * Không hỏi gì, không chờ ai bấm gì. Mã thoát:
 *   0   xong (có hoặc không có thay đổi)
 *   10  không lấy được dữ liệu từ YouTube (bị chặn, mạng lỗi, trang lạ)
 *   20  lỗi git (không commit hoặc không push được, thiếu token)
 *   30  không đọc/ghi được tệp dữ liệu trong repo
 *
 * Việc script làm (khoảng 10 giây, 9 yêu cầu mạng):
 *   1. Đọc data/menu.js để biết các ly và mã danh sách phát của từng ly.
 *   2. Kéo danh sách video công khai của kênh kèm tên bài (playlist "uploads").
 *   3. Kéo thành viên của từng danh sách phát trong menu.
 *   4. So với data/bai-hat.js:
 *        - video công khai, chưa có trong trang, và nằm trong ĐÚNG MỘT danh sách
 *          phát -> thêm một khối bài mới, ly lấy theo danh sách phát đó,
 *          lời để trống (loi: []), album: 0.
 *        - video nằm trong nhiều danh sách phát, hoặc không nằm trong danh sách
 *          nào -> KHÔNG tự thêm, chỉ ghi vào báo cáo để người quyết định ly.
 *   5. Ghi data/kenh.json (ảnh chụp kênh: mã video, tên, danh sách phát).
 *   6. Nếu có thay đổi: git add, commit, push.
 *
 * Không bao giờ sửa chữ của bài đã có: chỉ thêm khối mới và ghi data/kenh.json.
 * Video riêng tư / không công khai không bao giờ được thêm vào trang.
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const CHANNEL_ID = "UCYI6U2c5NcgoDuOSgUqvGwA";
const UPLOADS_PLAYLIST = "UU" + CHANNEL_ID.slice(2);
const UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";
const REPO = process.env.REPO_DIR ? path.resolve(process.env.REPO_DIR) : process.cwd();
const DRY = process.argv.includes("--dry-run");
const AS_JSON = process.argv.includes("--json");

const EXIT = { ok: 0, youtube: 10, git: 20, files: 30 };
const report = { bat_dau: new Date().toISOString(), thay_doi: [], bo_qua: [], them_bai: [] };

const log = (...a) => {
  if (!AS_JSON) console.log(...a);
};
function fail(code, message) {
  console.error("LỖI: " + message);
  if (AS_JSON) console.log(JSON.stringify({ ...report, loi: message, ma_loi: code }, null, 2));
  process.exit(code);
}

/* ---------------------------------------------------------------- YouTube */

function cookieHeader() {
  const extra = [];
  if (process.env.YT_COOKIES_FILE && existsSync(process.env.YT_COOKIES_FILE)) {
    const raw = readFileSync(process.env.YT_COOKIES_FILE, "utf8");
    for (const line of raw.split("\n")) {
      if (!line || line.startsWith("#")) continue;
      const f = line.split("\t");
      if (f.length >= 7) extra.push(f[5] + "=" + f[6]);
    }
  }
  if (process.env.YT_COOKIE) extra.push(process.env.YT_COOKIE);
  return ["CONSENT=YES+cb", "SOCS=CAI", ...extra].join("; ");
}

async function httpGet(url, tries = 3) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": UA,
          "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
          Cookie: cookieHeader(),
        },
        signal: AbortSignal.timeout(25000),
        redirect: "follow",
      });
      if (res.status === 429) throw new Error("YouTube trả 429 (quá nhiều yêu cầu)");
      if (!res.ok) throw new Error("HTTP " + res.status + " cho " + url);
      const text = await res.text();
      if (/Before you continue|Trước khi tiếp tục|unusual traffic/i.test(text.slice(0, 4000)))
        throw new Error("YouTube chặn bằng trang đồng ý/kiểm tra: " + url);
      return text;
    } catch (e) {
      lastErr = e;
      if (i < tries - 1) await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
    }
  }
  fail(EXIT.youtube, "không tải được " + url + " — " + (lastErr && lastErr.message));
}

const unescapeJson = (s) => JSON.parse('"' + s + '"');

/** Danh sách video trong một trang danh sách phát: [{id, ten}]. */
function videosFromPage(html) {
  const out = [];
  const seen = new Set();
  const re = /"contentId":"([A-Za-z0-9_-]{11})","contentType":"LOCKUP_CONTENT_TYPE_VIDEO"/g;
  let m;
  while ((m = re.exec(html))) {
    const id = m[1];
    if (seen.has(id)) continue;
    seen.add(id);
    const end = m.index + m[0].length;
    const seg = html.slice(end, end + 3000);
    const lm = /"accessibilityContext":\{"label":"((?:[^"\\]|\\.)*)"/.exec(seg);
    let ten = "";
    if (lm) {
      try {
        ten = unescapeJson(lm[1])
          .replace(/\s+\d+\s*(phút|giây)(,\s*\d+\s*giây)?\s*$/, "")
          .trim();
      } catch {
        ten = "";
      }
    }
    out.push({ id, ten });
  }
  return out;
}

/** Độ dài mô tả của một video, để đối chiếu khi cô sửa mô tả. Lỗi thì bỏ qua. */
async function descriptionLength(id) {
  for (let i = 0; i < 2; i++) {
    try {
      const res = await fetch("https://www.youtube.com/watch?v=" + id + "&hl=vi", {
        headers: {
          "User-Agent": UA,
          "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
          Cookie: cookieHeader(),
        },
        signal: AbortSignal.timeout(20000),
      });
      if (res.status === 429) {
        await new Promise((r) => setTimeout(r, 4000));
        continue;
      }
      if (!res.ok) return null;
      const html = await res.text();
      const m = html.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/);
      if (!m) return { ky_tu: 0, dong: 0 };
      const text = unescapeJson(m[1]);
      return { ky_tu: text.length, dong: text.split("\n").length };
    } catch {
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
  return null;
}

/* ------------------------------------------------------------------ repo */

function readRepo(rel) {
  const p = path.join(REPO, rel);
  if (!existsSync(p)) fail(EXIT.files, "không thấy " + rel + " trong " + REPO);
  try {
    return readFileSync(p, "utf8");
  } catch (e) {
    fail(EXIT.files, "không đọc được " + rel + ": " + e.message);
  }
}

function parseMenu(src) {
  const out = [];
  const blockRe = /\{[^{}]*ten_en:\s*"[^"]*"[^{}]*\}/g;
  let m;
  while ((m = blockRe.exec(src))) {
    const b = m[0];
    const get = (k) => {
      const r = new RegExp(k + ':\\s*"([^"]*)"').exec(b);
      return r ? r[1] : "";
    };
    out.push({ ly: get("id"), ten_en: get("ten_en"), playlist: get("playlist") });
  }
  return out;
}

function baiHatIds(src) {
  const set = new Set();
  const re = /id:\s*"([A-Za-z0-9_-]{11})"/g;
  let m;
  while ((m = re.exec(src))) set.add(m[1]);
  return set;
}

function titleCase(raw) {
  return String(raw)
    .replace(/[■▪•]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((w) => (w ? w[0].toLocaleUpperCase("vi") + w.slice(1).toLocaleLowerCase("vi") : w))
    .join(" ");
}

const entryBlock = ({ id, ten, ly }) =>
  "{\n" +
  '    id: "' + id + '",\n' +
  '    ten: "' + ten.replace(/"/g, '\\"') + '",\n' +
  '    ly: "' + ly + '",\n' +
  "    album: 0,\n" +
  "    loi: [],\n" +
  "  },\n";

function appendEntries(src, entries) {
  const at = src.lastIndexOf("];");
  if (at < 0) fail(EXIT.files, "data/bai-hat.js không có dòng kết thúc ];");
  return src.slice(0, at) + entries.map(entryBlock).join("") + src.slice(at);
}

/* ------------------------------------------------------------------- git */

function git(args, { allowFail = false } = {}) {
  const token =
    process.env.GITHUB_TOKEN ||
    (process.env.GITHUB_TOKEN_FILE && existsSync(process.env.GITHUB_TOKEN_FILE)
      ? readFileSync(process.env.GITHUB_TOKEN_FILE, "utf8").trim()
      : "");
  const flags = [
    "-c",
    "user.name=QuynhCafe",
    "-c",
    "user.email=ambar.nomoremartini@gmail.com",
  ];
  if (token) {
    const basic = Buffer.from("x-access-token:" + token).toString("base64");
    flags.push("-c", "http.extraheader=AUTHORIZATION: basic " + basic);
  }
  try {
    return execFileSync("git", [...flags, ...args], {
      cwd: REPO,
      encoding: "utf8",
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 60000,
    }).trim();
  } catch (e) {
    if (allowFail) return null;
    fail(EXIT.git, "git " + args.join(" ") + " lỗi: " + String(e.stderr || e.message).trim());
  }
}

/* ------------------------------------------------------------------ main */

const started = Date.now();

if (!existsSync(path.join(REPO, "data", "bai-hat.js")))
  fail(
    EXIT.files,
    "không thấy data/bai-hat.js — chạy script trong thư mục repo, hoặc đặt biến REPO_DIR"
  );

const menuSrc = readRepo("data/menu.js");
const baiHatSrc = readRepo("data/bai-hat.js");
const albums = parseMenu(menuSrc).filter((g) => g.playlist);
if (!albums.length) fail(EXIT.files, "data/menu.js không có ly nào kèm mã danh sách phát");

log("Ly có album: " + albums.map((g) => g.ly).join(", "));

// 1. video công khai của kênh, kèm tên bài
const uploadsHtml = await httpGet(
  "https://www.youtube.com/playlist?list=" + UPLOADS_PLAYLIST + "&hl=vi"
);
const channelVideos = videosFromPage(uploadsHtml);
if (!channelVideos.length)
  fail(EXIT.youtube, "không đọc được video nào từ playlist uploads của kênh");
log("Video công khai trên kênh: " + channelVideos.length);

// 2. thành viên từng danh sách phát
const playlistMembers = new Map();
for (const g of albums) {
  const html = await httpGet("https://www.youtube.com/playlist?list=" + g.playlist + "&hl=vi");
  const ids = videosFromPage(html).map((v) => v.id);
  playlistMembers.set(g.ly, new Set(ids));
  log("  " + g.ly + ": " + ids.length + " video");
}

// 3. video có trên kênh mà chưa có trên trang
const known = baiHatIds(baiHatSrc);
const candidates = channelVideos.filter((v) => !known.has(v.id));
log("Video chưa có trên trang: " + candidates.length);

const newEntries = [];
const candidateIds = new Set(candidates.map((v) => v.id));
for (const v of candidates) {
  const inAlbums = albums.filter((g) => playlistMembers.get(g.ly).has(v.id)).map((g) => g.ly);
  const ten = titleCase(v.ten);
  if (!ten) {
    report.bo_qua.push({ id: v.id, ly_do: "không đọc được tên bài" });
    continue;
  }
  if (inAlbums.length === 0) {
    report.bo_qua.push({ id: v.id, ten, ly_do: "không nằm trong danh sách phát nào" });
    continue;
  }
  if (inAlbums.length > 1) {
    report.bo_qua.push({ id: v.id, ten, ly_do: "nằm trong nhiều danh sách phát: " + inAlbums.join(", ") });
    continue;
  }
  newEntries.push({ id: v.id, ten, ly: inAlbums[0] });
  report.them_bai.push({ id: v.id, ten, ly: inAlbums[0] });
}

// 4. ảnh chụp kênh — chỉ ghi khi nội dung đổi
const snapshotPath = path.join(REPO, "data", "kenh.json");
let oldSnapshot = null;
if (existsSync(snapshotPath)) {
  try {
    oldSnapshot = JSON.parse(readFileSync(snapshotPath, "utf8"));
  } catch {
    oldSnapshot = null;
  }
}
const oldVideo = new Map((oldSnapshot?.video || []).map((v) => [v.id, v]));
const snapshotVideos = [];
let descUsed = 0;
for (const v of channelVideos) {
  const prev = oldVideo.get(v.id);
  const dsl = albums.filter((g) => playlistMembers.get(g.ly).has(v.id)).map((g) => g.ly);
  let mo_ta = prev ? { ky_tu: prev.mo_ta_ky_tu, dong: prev.mo_ta_dong } : null;
  if (!mo_ta) {
    // chỉ lấy mô tả cho video mới xuất hiện, không quét lại cả kênh
    mo_ta = { ky_tu: 0, dong: 0 };
    if (candidateIds.has(v.id) && descUsed < 12) {
      descUsed++;
      mo_ta = (await descriptionLength(v.id)) || mo_ta;
    }
  }
  snapshotVideos.push({
    id: v.id,
    ten: v.ten,
    danh_sach_phat: dsl,
    mo_ta_ky_tu: mo_ta.ky_tu,
    mo_ta_dong: mo_ta.dong,
  });
}
const snapshot = {
  cap_nhat: new Date().toISOString(),
  kenh: CHANNEL_ID,
  so_video_cong_khai: channelVideos.length,
  video: snapshotVideos,
};
const strip = (o) => JSON.stringify({ ...o, cap_nhat: null }, null, 2);
const snapshotChanged = strip(snapshot) !== (oldSnapshot ? strip(oldSnapshot) : "");
if (!snapshotChanged && oldSnapshot?.cap_nhat) snapshot.cap_nhat = oldSnapshot.cap_nhat;

// 5. ghi
if (newEntries.length) {
  if (DRY) {
    report.thay_doi.push("(dry-run) sẽ thêm " + newEntries.length + " bài vào data/bai-hat.js");
  } else {
    try {
      writeFileSync(path.join(REPO, "data", "bai-hat.js"), appendEntries(baiHatSrc, newEntries), "utf8");
      report.thay_doi.push("thêm " + newEntries.length + " bài vào data/bai-hat.js");
    } catch (e) {
      fail(EXIT.files, "không ghi được data/bai-hat.js: " + e.message);
    }
  }
}

if (snapshotChanged) {
  if (DRY) {
    report.thay_doi.push("(dry-run) sẽ cập nhật data/kenh.json");
  } else {
    try {
      writeFileSync(snapshotPath, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
      report.thay_doi.push("cập nhật data/kenh.json");
    } catch (e) {
      fail(EXIT.files, "không ghi được data/kenh.json: " + e.message);
    }
  }
}

// 6. commit + push
if (!DRY) {
  const status = git(["status", "--porcelain"], { allowFail: true });
  if (status === null) fail(EXIT.git, "không chạy được git trong " + REPO);
  if (status) {
    if (!process.env.GITHUB_TOKEN && !process.env.GITHUB_TOKEN_FILE)
      fail(EXIT.git, "có thay đổi cần đẩy lên nhưng thiếu GITHUB_TOKEN hoặc GITHUB_TOKEN_FILE");
    git(["pull", "--rebase", "--autostash", "--quiet"], { allowFail: true });
    git(["add", "data/bai-hat.js", "data/kenh.json"]);
    const msg =
      "dong-bo: " +
      (newEntries.length ? "them " + newEntries.length + " bai moi, " : "") +
      "cap nhat anh chup kenh";
    git(["commit", "-m", msg, "--quiet"]);
    git(["push", "origin", "HEAD:main", "--quiet"]);
    report.thay_doi.push("commit + push: " + msg);
  } else {
    report.thay_doi.push("không có gì để đẩy lên");
  }
}

report.thoi_gian_giay = Math.round((Date.now() - started) / 10) / 100;
report.video_cong_khai = channelVideos.length;
report.bai_moi = newEntries.length;
report.dry_run = DRY;

log("");
log("Xong sau " + report.thoi_gian_giay + "s.");
for (const t of report.thay_doi) log("  - " + t);
if (report.bo_qua.length) {
  log("  Bỏ qua (cần người quyết định):");
  for (const b of report.bo_qua) log("    " + b.id + "  " + (b.ten || "") + " — " + b.ly_do);
}
if (AS_JSON) console.log(JSON.stringify(report, null, 2));
process.exit(EXIT.ok);
