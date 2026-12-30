# 📟 Steep Salvador - Portafolio Profesional

Bienvenido a mi espacio profesional. Soy un Ingeniero de Sistemas enfocado en la creación de soluciones digitales eficientes y escalables para sectores industriales y empresariales. Mi experiencia abarca desde el desarrollo de software crítico en el sector minero hasta la arquitectura de sistemas modernos para la banca.

## 🛠️ Stack Tecnológico

- **Core:** Astro & TypeScript
- **Styling:** Tailwind CSS v4 y estilos propios en `src/styles/global.css` (ilustración a tinta sobre degradado azul, con damero, amarillo y rosa)
- **Tipografía:** Dela Gothic One en los títulos y Geist en el texto, servidas localmente desde `public/fonts/` (SIL OFL 1.1, licencias incluidas)
- **Backend:** Spring Boot & Rust
- **Cloud/DevOps:** Docker, Azure & AWS

## 🚀 Comandos

```bash
npm install
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
```

## Estructura

- `src/pages/`: inicio (`index.astro`), `certificados.astro` y `404.astro`.
- `src/data/`: contenido del portafolio y del catálogo de certificados.
- `src/layouts/Layout.astro`: metadatos, salto al contenido y mejoras progresivas.
- `src/components/`: cabecera, pie de página, proyectos y tecnologías. `Drawing` muestra las ilustraciones, `Fieldwork` las viñetas de la operación y `WeighScene` anima el pesaje de la portada.
- `src/lib/tinta.ts`: dibujo a tinta en perspectiva, proyectado a SVG al compilar. Cada ilustración (volquete, buque, planta y laboratorio) está en `src/lib/escenas/`.

El contenido se puede leer sin JavaScript y las animaciones respetan
`prefers-reduced-motion`. `PLAN-REDISENO.md` describe un estilo anterior.

## Despliegue

El proyecto genera un sitio estatico en `dist/` con `npm run build`. Puedes
publicar esa carpeta en un hosting de archivos estaticos; no requiere
configuracion especifica de Netlify.

## 👤 Contacto y Enlaces

- **LinkedIn:** [linkedin.com/in/steepsalvador](https://www.linkedin.com/in/steepsalvador)
- **GitHub:** [github.com/steepsalvadorman](https://github.com/steepsalvadorman)
- **Email:** steepbsm@gmail.com

---
*Explorando la frontera entre la ingeniería de sistemas y la innovación tecnológica.*
