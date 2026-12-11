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
 *        - bài đã có trên trang, nếu thành viên playlist thay đổi và hiện nằm trong
 *          ĐÚNG MỘT danh sách phát, cập nhật ly chính cho khớp.
 *        - bài nằm trong nhiều danh sách phát hoặc không còn danh sách nào thì
 *          giữ nguyên ly để người quyết định. Bài chỉ được thêm ly phụ thủ công;
 *          thay đổi nhiều playlist luôn được báo và không ghi đè ly phụ đã có.
 *        - video mới nằm trong nhiều danh sách phát, hoặc không nằm trong danh sách
 *          nào -> KHÔNG tự thêm, chỉ ghi vào báo cáo để người quyết định ly.
 *   5. Ghi data/kenh.json (ảnh chụp kênh: mã video, tên, danh sách phát).
 *   6. Nếu có thay đổi: git add, commit, push.
 *
 * Lời bài hát (Cách 1 — cô Xuan chọn): chỉ điền vào những bài đang để trống lời
 * (loi: []). Bài đã có lời thì KHÔNG BAO GIỜ bị ghi đè; script chỉ in ra danh sách
 * "lời trên kênh khác lời trên trang" để người xem.
 *
 * Mô tả video được lưu trong data/mo-ta.json (bản sao lưu), vì YouTube có lúc chặn
 * máy này đọc mô tả. Có bản lưu thì lần chạy sau vẫn điền lời được.
 *
 * Không sửa lời hoặc tên bài đã có. Nếu danh sách phát của bài cũ đổi và còn đúng
 * một ly, script cập nhật ly chính và bỏ ly phụ để khớp; thay đổi mơ hồ thì giữ
 * nguyên và báo để người quyết định. Các video mới được thêm theo quy tắc trên.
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
const CHI_LOI = process.argv.includes("--chi-loi");

const EXIT = { ok: 0, youtube: 10, git: 20, files: 30 };
const report = { bat_dau: new Date().toISOString(), thay_doi: [], bo_qua: [], them_bai: [], doi_ly: [], playlist_thay_doi: [], dien_loi: [], trong_loi_con_lai: [], loi_khac: [] };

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

/* ------------------------------------------------------- mô tả và lời bài */

const CACHE_PATH = path.join(REPO, "data", "mo-ta.json");
let moTaCache = {};
if (existsSync(CACHE_PATH)) {
  try {
    moTaCache = JSON.parse(readFileSync(CACHE_PATH, "utf8"));
  } catch {
    moTaCache = {};
  }
}
let cacheDirty = false;

async function descriptionText(id) {
  if (moTaCache[id] && moTaCache[id].mo_ta) return moTaCache[id].mo_ta;
  for (let i = 0; i < 2; i++) {
    try {
      const res = await fetch("https://www.youtube.com/watch?v=" + id + "&hl=vi", {
        headers: {
          "User-Agent": UA,
          "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
          Cookie: cookieHeader(),
        },
        signal: AbortSignal.timeout(20000),
        redirect: "follow",
      });
      if (res.status === 429) {
        await new Promise((r) => setTimeout(r, 4000));
        continue;
      }
      if (!res.ok) return null;
      const html = await res.text();
      const m = html.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/);
      if (!m) return null;
      const text = unescapeJson(m[1]);
      moTaCache[id] = { ten: "", mo_ta: text };
      cacheDirty = true;
      return text;
    } catch {
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
  return null;
}

/** Khối lời trong mô tả: sau dòng gạch ngang, hoặc giữa dòng email và dòng © Sáng tác. */
function lyricBlock(desc, ten) {
  if (!desc) return null;
  const lines = desc.split("\n");
  const email = lines.findIndex((l) => /ambar\.nomoremartini@gmail\.com/.test(l));
  const cuoi = lines.findIndex((l) => /^\s*©/.test(l) || /^\s*#/.test(l));
  let start = -1;
  if (email >= 0) start = email + 1;
  const dash = lines.reduce((acc, l, i) => (/^\s*-{3,}\s*$/.test(l) ? i : acc), -1);
  if (dash >= 0 && dash + 1 > start) start = dash + 1;
  if (start < 0) return null;
  const end = cuoi > start ? cuoi : lines.length;
  const norm = (x) =>
    x.normalize("NFC").toLowerCase().replace(/[■.,!?…"“”'’\-–—:;()\s]/g, "");
  const t = norm(ten || "");
  const body = lines.slice(start, end).map((l) => l.trim());
  while (body.length) {
    const b = body[0];
    if (!b || /^-{3,}$/.test(b) || (t && norm(b) === t) || /^■.*■$/.test(b)) body.shift();
    else break;
  }
  const out = body.filter((l) => l && !/^https?:/i.test(l) && !/^©/.test(l) && !/^#/.test(l));
  while (out.length && !out[out.length - 1]) out.pop();
  return out.length >= 4 ? out : null;
}

const escJs = (s) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
const loiField = (lines) =>
  "loi: [\n" + lines.map((l) => '      "' + escJs(l) + '",').join("\n") + "\n    ],";

function emptyIdsIn(src) {
  return parseEntries(src)
    .filter((e) => !e.loi.length)
    .map((e) => e.id);
}

function parseEntries(src) {
  const out = [];
  let cur = null;
  let inLoi = false;
  for (const ln of src.split("\n")) {
    let m = ln.match(/^\s*id: "([^"]+)",\s*$/);
    if (m) {
      cur = { id: m[1], ten: "", loi: [] };
      out.push(cur);
      inLoi = false;
      continue;
    }
    if (!cur) continue;
    m = ln.match(/^\s*ten: "((?:[^"\\]|\\.)*)",\s*$/);
    if (m) {
      cur.ten = m[1];
      continue;
    }
    if (/^\s*loi: \[\],\s*$/.test(ln)) {
      inLoi = false;
      continue;
    }
    if (/^\s*loi: \[\s*$/.test(ln)) {
      inLoi = true;
      continue;
    }
    if (inLoi) {
      if (/^\s*\],\s*$/.test(ln)) {
        inLoi = false;
        continue;
      }
      m = ln.match(/^\s*"((?:[^"\\]|\\.)*)",\s*$/);
      if (m) cur.loi.push(m[1]);
    }
  }
  return out;
}

function fillEmptyLoi(src, id, lines) {
  const arr = src.split("\n");
  let start = -1;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].match(new RegExp('^\\s*id: "' + id + '",\\s*$'))) {
      start = i;
      break;
    }
  }
  if (start < 0) return null;
  const block = ["    loi: ["].concat(
    lines.map((l) => '      "' + escJs(l) + '",'),
    ["    ],"]
  );
  for (let i = start + 1; i < arr.length; i++) {
    if (/^\s*id: "/.test(arr[i])) break;
    if (/^\s*loi: \[\],\s*$/.test(arr[i]))
      return arr.slice(0, i).concat(block, arr.slice(i + 1)).join("\n");
    if (/^\s*loi: \[\s*$/.test(arr[i])) return null; // đã có lời: không đụng
    if (/^\s*\},?\s*$/.test(arr[i]))
      return arr.slice(0, i).concat(block, arr.slice(i)).join("\n");
  }
  return null;
}

const plain = (s) =>
  s.normalize("NFC").toLowerCase().replace(/[.,!?…"“”'’\-–—:;()]/g, "").replace(/\s+/g, " ").trim();

function eachSongBlock(src, visit) {
  const re = /(\n  \{\n)([\s\S]*?)(\n  \},)/g;
  return src.replace(re, (whole, open, body, close) => {
    const idMatch = /\bid:\s*"([A-Za-z0-9_-]{11})"/.exec(body);
    return idMatch ? visit({ id: idMatch[1], body, whole }) : whole;
  });
}

function songLy(src, id) {
  let ly = null;
  eachSongBlock(src, ({ id: blockId, body, whole }) => {
    if (blockId === id) {
      const m = /\bly:\s*"([^"]*)"/.exec(body);
      ly = m ? m[1] : null;
    }
    return whole;
  });
  return ly;
}

function updateSongLys(src, updates) {
  const remaining = new Set(updates.keys());
  const result = eachSongBlock(src, ({ id, whole }) => {
    if (!updates.has(id)) return whole;
    const mainPattern = /(\bly:\s*")[^"]*(")/;
    if (!mainPattern.test(whole)) fail(EXIT.files, "bài " + id + " không có trường ly trong data/bai-hat.js");
    let next = whole.replace(mainPattern, "$1" + updates.get(id) + "$2");
    const servicePattern = /(\bcung_phuc_vu:\s*\[)[^\]]*(\])/;
    if (servicePattern.test(next)) next = next.replace(servicePattern, "$1$2");
    remaining.delete(id);
    return next;
  });
  if (remaining.size) fail(EXIT.files, "không tìm thấy bài cần cập nhật ly: " + [...remaining].join(", "));
  return result;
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

const entryBlock = ({ id, ten, ly, loi }) =>
  "{\n" +
  '    id: "' + id + '",\n' +
  '    ten: "' + ten.replace(/"/g, '\\"') + '",\n' +
  '    ly: "' + ly + '",\n' +
  "    album: 0,\n" +
  (loi && loi.length ? "    " + loiField(loi) + "\n" : "    loi: [],\n") +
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
let channelVideos = [];
const playlistMembers = new Map();
if (CHI_LOI) {
  log("Chế độ --chi-loi: không gọi YouTube, chỉ điền lời từ data/mo-ta.json.");
  for (const g of albums) playlistMembers.set(g.ly, new Set());
  try {
    channelVideos = JSON.parse(readRepo("data/kenh.json")).video || [];
  } catch {
    channelVideos = [];
  }
} else {
  const uploadsHtml = await httpGet(
    "https://www.youtube.com/playlist?list=" + UPLOADS_PLAYLIST + "&hl=vi"
  );
  channelVideos = videosFromPage(uploadsHtml);
  if (!channelVideos.length)
    fail(EXIT.youtube, "không đọc được video nào từ playlist uploads của kênh");
  log("Video công khai trên kênh: " + channelVideos.length);

  // 2. thành viên từng danh sách phát
  for (const g of albums) {
    const html = await httpGet("https://www.youtube.com/playlist?list=" + g.playlist + "&hl=vi");
    const ids = videosFromPage(html).map((v) => v.id);
    playlistMembers.set(g.ly, new Set(ids));
    log("  " + g.ly + ": " + ids.length + " video");
  }
}

// 3. video có trên kênh mà chưa có trên trang
const known = baiHatIds(baiHatSrc);
const candidates = CHI_LOI ? [] : channelVideos.filter((v) => !known.has(v.id));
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
const lyUpdates = new Map();
for (const v of channelVideos) {
  if (!known.has(v.id) || CHI_LOI) continue;
  const currentMembership = albums.filter((g) => playlistMembers.get(g.ly)?.has(v.id)).map((g) => g.ly).sort();
  const previousMembership = oldVideo.get(v.id)?.danh_sach_phat;
  const membershipChanged = Array.isArray(previousMembership) &&
    JSON.stringify([...previousMembership].sort()) !== JSON.stringify(currentMembership);
  if (membershipChanged) {
    report.playlist_thay_doi.push({ id: v.id, ten: v.ten, truoc: previousMembership, hien_tai: currentMembership });
  }
  if (membershipChanged && currentMembership.length === 1) {
    const previousLy = songLy(baiHatSrc, v.id);
    if (previousLy && previousLy !== currentMembership[0]) {
      lyUpdates.set(v.id, currentMembership[0]);
      report.doi_ly.push({ id: v.id, ten: v.ten, tu: previousLy, sang: currentMembership[0] });
    }
  } else if (membershipChanged && currentMembership.length > 1) {
    report.bo_qua.push({ id: v.id, ten: v.ten, ly_do: "danh sách phát vừa đổi nhưng video vẫn nằm trong nhiều danh sách; giữ nguyên ly để người quyết định: " + currentMembership.join(", ") });
  } else if (membershipChanged && currentMembership.length === 0) {
    report.bo_qua.push({ id: v.id, ten: v.ten, ly_do: "đã rời mọi danh sách phát; giữ nguyên ly để người quyết định" });
  }
}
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

// 3b. lời bài hát — Cách 1: chỉ điền vào bài đang trống lời
const tenTrang = new Map(
  [...baiHatSrc.matchAll(/id:\s*"([^"]+)",\s*\n\s*ten:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => [m[1], m[2]])
);
const tenCua = (id) =>
  (channelVideos.find((v) => v.id === id) || {}).ten || tenTrang.get(id) || id;
const emptyIds = emptyIdsIn(baiHatSrc);
const needLoi = [...new Set([...newEntries.map((e) => e.id), ...emptyIds])];
const loiMap = new Map();
for (const id of needLoi) {
  const lines = lyricBlock(await descriptionText(id), tenCua(id));
  if (lines) loiMap.set(id, lines);
}
for (const e of newEntries) {
  const l = loiMap.get(e.id);
  if (l) e.loi = l;
}
const filledExisting = emptyIds.filter((id) => loiMap.has(id) && !newEntries.some((e) => e.id === id));
for (const id of filledExisting) {
  report.dien_loi.push({ id, ten: tenCua(id), so_dong: loiMap.get(id).length });
}
report.trong_loi_con_lai = emptyIds.filter((id) => !loiMap.has(id)).map((id) => ({ id, ten: tenCua(id) }));

// so lời trên trang với lời trong mô tả — chỉ báo, không sửa
for (const e of parseEntries(baiHatSrc)) {
  if (!e.loi.length) continue;
  const desc = moTaCache[e.id] && moTaCache[e.id].mo_ta;
  if (!desc) continue;
  const kenh = lyricBlock(desc, e.ten);
  if (!kenh) continue;
  const blob = plain(kenh.join(" "));
  const tren = e.loi.map(plain).filter(Boolean);
  const khop = tren.filter((l) => blob.includes(l)).length;
  const tiLe = Math.round((khop / tren.length) * 100);
  if (tiLe < 50) report.loi_khac.push({ id: e.id, ten: e.ten, ti_le: tiLe });
}

// 5. ghi
if (DRY) {
  if (newEntries.length) report.thay_doi.push("(dry-run) sẽ thêm " + newEntries.length + " bài vào data/bai-hat.js");
  if (lyUpdates.size) report.thay_doi.push("(dry-run) sẽ cập nhật ly chính cho " + lyUpdates.size + " bài trong data/bai-hat.js");
  if (filledExisting.length) report.thay_doi.push("(dry-run) sẽ điền lời cho " + filledExisting.length + " bài");
} else {
  let src = baiHatSrc;
  if (newEntries.length) src = appendEntries(src, newEntries);
  if (lyUpdates.size) src = updateSongLys(src, lyUpdates);
  let soDien = 0;
  for (const id of filledExisting) {
    const next = fillEmptyLoi(src, id, loiMap.get(id));
    if (next) {
      src = next;
      soDien++;
    }
  }
  try {
    if (src !== baiHatSrc) writeFileSync(path.join(REPO, "data", "bai-hat.js"), src, "utf8");
    if (newEntries.length) report.thay_doi.push("thêm " + newEntries.length + " bài vào data/bai-hat.js");
    if (lyUpdates.size) report.thay_doi.push("cập nhật ly chính cho " + lyUpdates.size + " bài trong data/bai-hat.js");
    if (soDien) report.thay_doi.push("điền lời cho " + soDien + " bài đang trống");
  } catch (e) {
    fail(EXIT.files, "không ghi được data/bai-hat.js: " + e.message);
  }
}

if (cacheDirty && !DRY) {
  try {
    writeFileSync(CACHE_PATH, JSON.stringify(moTaCache, null, 1) + "\n", "utf8");
    report.thay_doi.push("cập nhật data/mo-ta.json");
  } catch (e) {
    fail(EXIT.files, "không ghi được data/mo-ta.json: " + e.message);
  }
}

if (snapshotChanged && !CHI_LOI) {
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
    const addFiles = ["data/bai-hat.js", "data/kenh.json"];
    if (existsSync(CACHE_PATH)) addFiles.push("data/mo-ta.json");
    git(["add", ...addFiles]);
    const parts = [];
    if (newEntries.length) parts.push("them " + newEntries.length + " bai moi");
    if (report.dien_loi.length) parts.push("dien loi cho " + report.dien_loi.length + " bai");
    if (lyUpdates.size) parts.push("cap nhat ly cho " + lyUpdates.size + " bai");
    if (snapshotChanged) parts.push("cap nhat anh chup kenh");
    const msg = "dong-bo: " + (parts.length ? parts.join(", ") : "cap nhat du lieu");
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
if (report.dien_loi.length) {
  log("");
  log("Đã điền lời cho " + report.dien_loi.length + " bài đang trống:");
  for (const x of report.dien_loi) log("  - " + x.ten + "  (" + x.so_dong + " dòng)");
}
if (report.trong_loi_con_lai.length) {
  log("");
  log("Còn trống lời (chưa có khối lời trong mô tả):");
  for (const x of report.trong_loi_con_lai) log("  - " + x.ten);
}
if (report.loi_khac.length) {
  log("");
  log("Lời trên kênh khác lời trên trang (chỉ báo, không sửa):");
  for (const x of report.loi_khac) log("  - " + x.ten + "  (khớp " + x.ti_le + "%)");
}
log("Xong sau " + report.thoi_gian_giay + "s.");
for (const t of report.thay_doi) log("  - " + t);
if (report.doi_ly.length) {
  log("  Đổi ly chính:");
  for (const d of report.doi_ly) log("    " + d.id + "  " + d.ten + " — " + d.tu + " -> " + d.sang);
}
if (report.playlist_thay_doi.length) {
  log("  Thay đổi danh sách phát:");
  for (const d of report.playlist_thay_doi) log("    " + d.id + "  " + d.ten + " — " + (d.truoc || []).join(", ") + " -> " + (d.hien_tai || []).join(", "));
}
if (report.bo_qua.length) {
  log("  Bỏ qua (cần người quyết định):");
  for (const b of report.bo_qua) log("    " + b.id + "  " + (b.ten || "") + " — " + b.ly_do);
}
if (AS_JSON) console.log(JSON.stringify(report, null, 2));
process.exit(EXIT.ok);
