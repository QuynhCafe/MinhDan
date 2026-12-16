#!/usr/bin/env python3
"""Tạo một lá thư riêng: sinh mã, khoá nội dung, ghi tệp đã khoá vào phong-tra/thu/l/,
in ra mã và đường link, và tạo ảnh QR.

    python3 scripts/thu-rieng.py --tu "Biệt danh" --email nguoinhan@example.com \
        --chu "Nội dung lời chúc" --ra /downloads

Tệp đã khoá chỉ mở được bằng đúng mã. Mã không lưu ở đâu cả: in ra rồi chuyển cho người gửi/người nhận.
"""
import argparse, base64, hashlib, json, os, secrets, sys

from cryptography.hazmat.primitives.ciphers.aead import AESGCM

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THU_MUC = os.path.join(GOC, "phong-tra", "thu", "l")
LINK = "https://quynhcafe.github.io/MinhDan/phong-tra/thu/?ma="
BANG = "23456789ABCDEFGHJKMNPQRSTVWXYZ"   # bỏ 0 1 I L O U cho khỏi đọc nhầm
DAI_MA = 20
VONG = 200000


def sinh_ma():
    return "".join(secrets.choice(BANG) for _ in range(DAI_MA))


def chuan_hoa(ma):
    return "".join(c for c in ma.upper() if c.isalnum())


def tao(tu, email, chu, ra):
    ma = sinh_ma()
    salt = secrets.token_bytes(16)
    iv = secrets.token_bytes(12)
    khoa = hashlib.pbkdf2_hmac("sha256", chuan_hoa(ma).encode(), salt, VONG, dklen=32)
    ro = json.dumps({"tu": tu or "", "chu": chu, "email": email or ""}, ensure_ascii=False).encode()
    ct = AESGCM(khoa).encrypt(iv, ro, None)
    ten = hashlib.sha256(chuan_hoa(ma).encode()).hexdigest()[:24]
    os.makedirs(THU_MUC, exist_ok=True)
    duong = os.path.join(THU_MUC, ten + ".json")
    with open(duong, "w", encoding="utf-8") as f:
        json.dump({"n": VONG,
                   "s": base64.b64encode(salt).decode(),
                   "i": base64.b64encode(iv).decode(),
                   "c": base64.b64encode(ct).decode()}, f)
    link = LINK + ma
    if ra:
        os.makedirs(ra, exist_ok=True)
        try:
            import qrcode
            qrcode.make(link).save(os.path.join(ra, "qr-%s.png" % ma[:6].lower()))
        except Exception as e:
            print("(không tạo được QR: %s)" % e, file=sys.stderr)
        with open(os.path.join(ra, "thu-%s.txt" % ma[:6].lower()), "w", encoding="utf-8") as f:
            f.write("Tới: %s\nMã: %s\nLink: %s\nTệp: %s\n\n%s\n" % (email, ma, link, duong, chu))
    return ma, link, duong


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--tu", default="")
    p.add_argument("--email", default="")
    p.add_argument("--chu", required=True)
    p.add_argument("--ra", default="")
    a = p.parse_args()
    ma, link, duong = tao(a.tu, a.email, a.chu, a.ra)
    print("Mã:   " + ma)
    print("Link: " + link)
    print("Tệp:  " + duong)


if __name__ == "__main__":
    main()
