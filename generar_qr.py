# Uso: python generar_qr.py https://TU-USUARIO.github.io/menu-vikingos-buque/
# Requiere: pip install "qrcode[pil]"
import sys, qrcode

url = sys.argv[1] if len(sys.argv) > 1 else input("URL del menú: ").strip()
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_Q, box_size=20, border=4)
qr.add_data(url)
qr.make(fit=True)
qr.make_image(fill_color="black", back_color="white").save("qr-menu.png")
print("Listo: qr-menu.png")
