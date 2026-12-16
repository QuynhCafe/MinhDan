#!/usr/bin/env python3
"""Đọc các dòng thư riêng đã có trong Trang tính (dạng JSON do agent đọc ra) và với mỗi dòng mới:
sinh mã, khoá lá thư, ghi tệp vào phong-tra/thu/l/, tạo QR, và soạn sẵn nội dung email.

    python3 scripts/thu-tu-dong.py --rows /tmp/rows.json --ra /downloads

rows.json: [["dấu thời gian","biệt danh","email người nhận","nội dung","email người gửi"], ...]
Dòng nào đã xử lý thì bỏ qua (ghi trong scripts/.thu-da-xu-ly.json).
"""
import argparse, base64, hashlib, json, os, secrets, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THU_MUC = os.path.join(GOC, "phong-tra", "thu", "l")
TRANG_THAI = os.path.join(GOC, "scripts", ".thu-da-xu-ly.json")
LINK = "https://quynhcafe.github.io/MinhDan/phong-tra/thu/?ma="
YT = "https://www.youtube.com/@am_bar-no_more_negroni"
BANG = "23456789ABCDEFGHJKMNPQRSTVWXYZ"
DAI_MA = 20
VONG = 200000

TIEU_DE = "Có một lá thư treo trên cây thông của Quỳnh Cafe, gửi cho bạn"


def sinh_ma():
    return "".join(secrets.choice(BANG) for _ in range(DAI_MA))


def tao_thu(tu, chu, email_nguoi_nhan):
    ma = sinh_ma()
    salt, iv = secrets.token_bytes(16), secrets.token_bytes(12)
    khoa = hashlib.pbkdf2_hmac("sha256", ma.encode(), salt, VONG, dklen=32)
    ro = json.dumps({"tu": tu or "", "chu": chu, "email": email_nguoi_nhan or ""}, ensure_ascii=False).encode()
    ct = AESGCM(khoa).encrypt(iv, ro, None)
    ten = hashlib.sha256(ma.encode()).hexdigest()[:24]
    os.makedirs(THU_MUC, exist_ok=True)
    with open(os.path.join(THU_MUC, ten + ".json"), "w", encoding="utf-8") as f:
        json.dump({"n": VONG, "s": base64.b64encode(salt).decode(),
                   "i": base64.b64encode(iv).decode(), "c": base64.b64encode(ct).decode()}, f)
    return ma, LINK + ma, ten


def than_email(link):
    """Đúng mẫu J đã duyệt. Chỉ thay chỗ [mã QR] bằng ảnh, và chèn hai đường dẫn ngay dưới đoạn 'Mở mã này…'."""
    return f"""<div style="font-family:Georgia,serif;font-size:16px;line-height:1.7;color:#2b2b2b;max-width:34em">
<p>Chào bạn,</p>
<p>Đêm 23 tháng 12, có một người đã ngồi lại ở Quỳnh Cafe và viết một lá thư. Không phải thư cho chính mình. Thư cho bạn.</p>
<p>Lá thư ấy giờ được treo trên cây thông của quán, và chỉ mình bạn mở được.</p>
<p>Mở mã này, hoặc bấm vào đường dẫn dưới đây, bạn sẽ đọc được lá thư. Ngay cạnh đó là đường dẫn để nghe lại đêm nhạc hôm ấy, nếu bạn muốn ngồi lại thêm một lát.</p>
<p><a href="{link}">Mở lá thư của bạn</a><br><a href="{YT}">Nghe lại đêm nhạc</a></p>
<p>Quỳnh Cafe mở cửa suốt mùa đông này. Nếu một tối nào đó bạn muốn viết cho ai, cây thông vẫn còn chỗ.</p>
<p>Chúc bạn một mùa Giáng sinh ấm.</p>
<p>Quỳnh Cafe</p>
</div>"""


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--rows", required=True)
    p.add_argument("--ra", default="")
    a = p.parse_args()
    rows = json.load(open(a.rows, encoding="utf-8"))
    da = json.load(open(TRANG_THAI, encoding="utf-8")) if os.path.exists(TRANG_THAI) else {}
    moi = 0
    for r in rows:
        if len(r) < 4:
            continue
        khoa_dong = hashlib.sha256(("\u0001".join(str(x) for x in r)).encode()).hexdigest()[:16]
        if khoa_dong in da:
            continue
        dau, biet_danh, email_nhan, noi_dung = r[0], r[1] if len(r) > 1 else "", r[2] if len(r) > 2 else "", r[3] if len(r) > 3 else ""
        if not noi_dung or not email_nhan:
            continue
        ma, link, ten = tao_thu(biet_danh, noi_dung, email_nhan)
        qr_path = ""
        if a.ra:
            os.makedirs(a.ra, exist_ok=True)
            try:
                import qrcode
                qr_path = os.path.join(a.ra, "qr-%s.png" % ma[:6].lower())
                qrcode.make(link).save(qr_path)
            except Exception as e:
                print("(không tạo được QR: %s)" % e, file=sys.stderr)
            with open(os.path.join(a.ra, "mail-%s.html" % ma[:6].lower()), "w", encoding="utf-8") as f:
                f.write(than_email(link))
        da[khoa_dong] = {"ma": ma, "link": link, "ten": ten, "email": email_nhan, "luc": dau}
        moi += 1
        print(json.dumps({"ma": ma, "link": link, "email": email_nhan, "qr": qr_path,
                          "tieu_de": TIEU_DE, "tep_thu": ten + ".json"}, ensure_ascii=False))
    with open(TRANG_THAI, "w", encoding="utf-8") as f:
        json.dump(da, f, ensure_ascii=False, indent=1)
    print("(mới: %d dòng)" % moi, file=sys.stderr)


if __name__ == "__main__":
    main()
