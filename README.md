# Menú QR · Vikingos Buque

Página estática (HTML + CSS + JS). Sin backend, sin registros, costo $0.

## Editar el menú
Cambia nombres, descripciones o precios en `menu.json` (precios como número, sin puntos: `14000`).

## Probar en local
Abrir `index.html` con doble clic **no carga el menú** (el navegador bloquea `fetch` en `file://`). Usa un servidor local:

    python -m http.server 8000
    # abre http://localhost:8000

## Publicar gratis (GitHub Pages)
1. Crea un repositorio público y sube estos archivos.
2. Settings → Pages → Branch `main`, carpeta `/ (root)`.
3. Tu URL: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`

## Generar el QR
    pip install "qrcode[pil]"
    python generar_qr.py https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/

Imprímelo de mínimo 3×3 cm con margen blanco y pruébalo en varios celulares.
Si cambias precios, el QR no cambia: solo edita `menu.json` y haz push.
