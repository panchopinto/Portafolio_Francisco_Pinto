# Portafolio profesional — Francisco Andrés Pinto Aravena

Sitio estático en español, adaptable a escritorio y móviles. No requiere Node.js, compilación, bases de datos, credenciales ni servicios de pago.

## Publicar en GitHub Pages

1. Descomprime el ZIP.
2. En GitHub, crea un repositorio nuevo (por ejemplo, `portafolio-francisco-pinto`).
3. Abre el repositorio, elige **Add file → Upload files** y sube todos los archivos y carpetas del ZIP descomprimido. El archivo `index.html` debe quedar en la raíz del repositorio, junto a la carpeta `assets`.
4. Confirma los cambios en la rama `main`.
5. Abre **Settings → Pages**, selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
6. Espera el despliegue y abre la URL proporcionada por Pages. En el ejemplo, sería `https://neotechedulab.github.io/portafolio-francisco-pinto/` si utilizas esa cuenta y ese nombre de repositorio.

Si no puedes subir el archivo oculto `.nojekyll` desde tu explorador, créalo directamente en GitHub; el sitio también funciona sin él al no usar rutas con guiones bajos.

## Probar localmente

Abre `index.html` en tu navegador, o ejecuta desde la carpeta del sitio:

```bash
python -m http.server 8090
```

Visita http://localhost:8090.

## Personalización y revisión previa a publicación

- **Nombre, perfil, precios y proyectos:** `index.html`. Los precios son referenciales y deben ser confirmados antes de publicar.
- **Estilos, colores y diseño responsive:** `assets/styles.css`.
- **Filtros, menú móvil y cotización:** `assets/app.js`.
- **Correo de contacto:** actualmente `contacto@neotechedulab.cl`; aparece en el HTML y el JS. Confirma que deseas usar ese correo empresarial.
- **Fotografía hero:** `assets/hero.png` es una ilustración conceptual generada para este portafolio, no una foto de las instalaciones ni un retrato real. Los elementos gráficos de los proyectos son conceptuales.
- **Proyectos institucionales:** valida permisos de exposición de nombres y detalles públicos. No se incluyen datos de estudiantes, credenciales ni capturas privadas.
- **Enlaces:** verifica que los dominios y el repositorio público continúen accesibles.
- **Formulario:** prepara un mailto en el dispositivo del visitante, o permite copiar el texto. No hay backend ni envío automático, seguimiento de usuarios, almacenamiento de datos personales ni garantía de entrega del mensaje.
- **Impuestos y gastos:** especifica los impuestos aplicables en cada cotización formal. Costos de terceros excluidos salvo acuerdo explícito.
- Se usan únicamente recursos locales, sin CDNs ni dependencias externas.

## Estructura

```
index.html
assets/
  styles.css
  app.js
  hero.png
  favicon.png (si está presente)
.nojekyll
README.md
```

Versión 1.2.0 · 26 de diciembre de 2026.

## Versión 1.1 — Evidencias y galería de imágenes

Diez archivos de imagen se incorporaron a `assets/projects/`, procedentes de materiales guardados de los proyectos:

- PEVE: captura de la plataforma y detalle de accesibilidad (presentación Demo Day).
- SIA 2027: captura del editor del informe, correspondiente a la etapa de configuración, no un informe final.
- Tour 360°: panorámica de la estación acuícola, obtenida del ZIP del tour.
- Biofiltro 3D: tres fotografías de prototipos/muestras de la bitácora; captura de la página de proyecto.
- SIAMP y ORTIX 3D: capturas de sus páginas de presentación, cuyos dibujos técnicos son conceptuales.

La galería permite abrir cada imagen, navegar con flechas y cerrar con Escape. Los recursos están alojados en el sitio, sin CDNs. ICC conserva su gráfico conceptual por no contar con una captura apta para publicación. Antes de publicar, confirma los permisos sobre imágenes institucionales y el uso comercial del portafolio. No se incorporaron capturas de configuración de servidores, correos de alertas ni fotografías reconocibles de estudiantes.

## Versión 1.2 — Orden del portafolio

El catálogo de servicios y precios se presenta después de los proyectos y la metodología, inmediatamente antes del formulario de contacto. La navegación y las llamadas a la acción iniciales se ajustaron al nuevo orden.
