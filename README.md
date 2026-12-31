# David Ríos Ruedas Audiovisuales

Portfolio personal de David Ríos Ruedas, preparado para mantenimiento y publicación en GitHub Pages.

## Estado de la información

Actualizado en diciembre de 2026, en paralelo al CV nuevo.

- **Xerppa:** feb. 2025 — dic. 2026. La etapa terminó: ya no figura como empresa actual. El resultado en Meta Ads se publica sin cifras.
- **Experiencia:** «editor de vídeo desde 2016». El CV y la web deben decir lo mismo.
- **Audiovisuales Alquitel:** eventos para Cosentino, Andy y Lucas y Tom Jones; Milán (Teatro Gerolamo), Portugal y otros destinos.
- **Herramientas de IA publicadas:** Kling, Runway, Seedance, Magnific, Nano Banana, HeyGen, ElevenLabs, Claude Code, Remotion y Blender.
- **CV descargable:** `public/assets/david-rios-ruedas-cv.pdf`, enlazado como «CV ↓» en la cabecera y «Descargar CV (PDF)» en contacto. Es una copia del CV de diseño: si el CV cambia, hay que sustituir este archivo y publicar.
- **Disponibilidad:** la web no la indica.

## Tecnología elegida

Se utiliza **Vite + JavaScript vanilla + CSS**, sin backend ni dependencias de ejecución. Para este portfolio estático ofrece carga rápida, estructura sencilla y una publicación directa en GitHub Pages sin introducir complejidad innecesaria.

## Ejecutar localmente

Requisitos: Node.js 20.19 o superior y npm.

```bash
npm install
npm run dev
```

Abre la URL que indique Vite, normalmente `http://localhost:5173`.
`npm install` genera `package-lock.json`; inclúyelo en el primer commit para fijar las versiones instaladas en futuras versiones.

## Generar producción

```bash
npm run build
npm run preview
```

La carpeta generada es `dist/`.

Antes de publicar una versión, ejecuta `npm run build` y revisa la salida con `npm run preview`. No se debe versionar `dist/` ni `node_modules/`.

## Estructura

```text
.
├── .github/workflows/deploy-pages.yml  # Build y despliegue automático
├── public/
│   ├── assets/                          # Fotografías y recursos audiovisuales
│   └── favicon.svg
├── src/
│   ├── main.js                          # Contenido y comportamiento
│   └── styles.css                       # Diseño responsive y temas
├── index.html                           # Entrada y metadatos SEO
├── package.json
├── vite.config.js                       # base relativa para Pages
└── README.md
```

## Modificar el contenido

- Edita el contenido y las URLs de vídeo en `src/main.js`.
- Edita colores, tipografías, responsive y temas en `src/styles.css`.
- Guarda imágenes y otros recursos en `public/assets/` usando nombres ASCII, minúsculas y guiones.
- Usa rutas relativas como `./assets/nombre-del-archivo.jpg`; son compatibles con GitHub Pages bajo una subruta.
- No añadas datos profesionales, herramientas o proyectos que no estén respaldados por una fuente verificable.

## Publicar en GitHub Pages

El workflow `.github/workflows/deploy-pages.yml` compila y publica automáticamente cada push a `main`.

1. Ejecuta `npm install` y `npm run build` localmente antes de subir el proyecto.
2. Crea un repositorio público vacío en GitHub, sin README ni `.gitignore` automáticos.
3. Inicializa y conecta el repositorio local con los comandos de la sección siguiente.
4. Sube la rama `main`.
5. En **Settings > Pages > Build and deployment**, selecciona **GitHub Actions**.
6. Espera a que finalice la acción `Deploy to GitHub Pages`.
7. GitHub mostrará la URL pública en **Settings > Pages**. El workflow usa HTTPS automáticamente.

La URL pública prevista para este repositorio es `https://davidriosruedas.com/`. GitHub Pages la servirá mediante HTTPS.

## Versionado Git

Desde la carpeta del proyecto:

```bash
git init -b main
git add .
git commit -m "Preparar portfolio para GitHub Pages"
git remote add origin https://github.com/Driosruedas/david-rios-ruedas-audiovisuales.git
git push -u origin main
```

Para publicar cambios posteriores:

```bash
git add .
git commit -m "Actualizar portfolio"
git push
```

## Protección de imágenes y contenido visual

Se ha reforzado la protección del contenido visual para frenar la descarga casual por parte de un usuario normal:

- bloqueo de clic derecho en imágenes y modal de galería
- desactivación de arrastre y selección de imágenes
- bloqueo de atajos de teclado comunes (`Ctrl/Cmd + S`, `Ctrl/Cmd + C`, `Ctrl/Cmd + P`)
- prevención de acceso directo a la descarga a través del navegador

Esto limita la extracción sencilla desde la propia web, aunque ninguna protección frontend puede impedir totalmente la captura o reutilización avanzada de contenido si el usuario dispone de herramientas externas.

## Interacciones incluidas

- Navegación anclada responsive.
- Menú móvil accesible.
- Indicador de progreso de lectura.
- Cambio entre tema claro y oscuro.
- Animaciones de entrada respetando `prefers-reduced-motion`.
- Botón para volver al inicio.
- Enlace externo a LinkedIn.
- Tres publicaciones audiovisuales de LinkedIn incrustadas mediante iframe.
- Cuatro vídeos de YouTube incrustados mediante iframe.

## Dominio y páginas por especialidad

- Dominio: `davidriosruedas.com` (Cloudflare, DNS sin proxy). Se conecta en **Settings > Pages > Custom domain**; con GitHub Actions no hace falta archivo `CNAME`.
- Páginas: `/video-para-arquitectos/`, `/video-para-marcas-de-cosmetica/`, `/video-para-saas/`, `/video-de-producto-3d/` y `/video-promocional-deportivo/`. Una página nueva se añade también en `vite.config.js` y `public/sitemap.xml`.

## Pendientes de contenido

- Miniaturas y enlaces individuales de todos los proyectos del PDF.
- Formación y certificaciones en la web (están en el CV).
