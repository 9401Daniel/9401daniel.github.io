# Portafolio — Daniel Esteban Bolívar

Sitio estático (HTML/CSS/JS puro, sin frameworks) listo para GitHub Pages.

## Publicarlo en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `tu-usuario.github.io` (si usas exactamente ese nombre, el sitio queda en `https://tu-usuario.github.io`) o cualquier otro nombre, por ejemplo `portafolio`.
2. Sube estos tres archivos (`index.html`, `style.css`, `script.js`) a la raíz del repositorio.
3. Ve a **Settings → Pages** en el repositorio.
4. En "Build and deployment", selecciona **Source: Deploy from a branch**, rama `main`, carpeta `/root`.
5. Guarda. GitHub te dará la URL pública en 1-2 minutos (algo como `https://tu-usuario.github.io/portafolio/`).

## Antes de publicar — pendientes por completar

Busca estos marcadores en `index.html` y reemplázalos con tu información real:

- **`[Your Game Title Here]`** y **`[Second Project Title]`** — tus proyectos de Unity (los del bootcamp en cuanto los tengas).
- Los enlaces `href="#"` en LinkedIn, GitHub y los botones "Play/Demo" / "Source" / "Repository" — apúntalos a tus URLs reales.
- El botón **"Resume .pdf"** en la barra superior — enlázalo a tu CV (puedes subir el PDF al repo y apuntar el `href` ahí).

## Estructura

- `index.html` — contenido y estructura
- `style.css` — todos los estilos (tokens de diseño al inicio del archivo)
- `script.js` — animación de la consola de arranque y menú móvil

## Desarrollo local

Solo necesitas un servidor estático simple, por ejemplo:

```bash
python3 -m http.server 8000
```

y abrir `http://localhost:8000` en el navegador.
