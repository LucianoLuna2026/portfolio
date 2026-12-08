# figma-make-app

React + Vite + Tailwind CSS project running inside Figma Make.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Primary application component and the usual starting point for UI work
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

## Guía de estilo del portfolio (Luciano Luna) — respetar en todo cambio

- Estética obligatoria: negro y morado con letras blancas, degradados con grano (referencia `estetica.jpg`). Sin líneas finas de fondo que crucen la página; solo degradados morado/negro.
- Tipografías: títulos con "Walkway Black" (`font-title`), subtítulos y texto con "Creato Display Light" (`font-body`). Mantener contraste entre trazos gruesos y finos y buen contraste de color.
- Animaciones sutiles: entrada de textos e imágenes, cortina de carga al abrir/refrescar el inicio (`Intro`), reveal al hacer scroll. Respetar `prefers-reduced-motion`.
- Bloques unidos con transiciones suaves (degradados/fundidos), nunca cortes duros entre secciones.
- Cortina de carga (`Intro`): el logotipo aparece en dos tiempos con `LogoReveal` (imágenes `logo-nombre.png` y `logo-franja.png`, recortes de `logo.png`): primero "Luciano Luna" sube desde abajo con desenfoque sutil y movimiento suave, después la franja "Diseño gráfico y producción audiovisual" baja con el mismo efecto; luego un brillo recorre el logo y la cortina se abre (~2,3 s). No usar clip-path + blur sobre una sola imagen (dejaba líneas raras).
- Inicio (`src/components/Hero.tsx`, mismo diseño en PC y celular, que es donde más entran los clientes): foto "yo" en B/N con tinte morado y grano, GRANDE y CENTRADA, recortada desde donde empieza el brazo flexionado hacia arriba (`CROP` 0.66) y disuelta abajo, con un destello blanco detrás que aparece y desaparece cada 4 s; logotipo blanco DETRÁS de la foto, legible completo y ESTÁTICO (no sigue al cursor; aparece con `LogoReveal`); el pelo queda ~3px debajo de las letras de la franja (la foto solo se mueve con el cursor hacia los costados, nunca en vertical); burbujas grandes Branding/Edición/Eventos/Redes alrededor de la foto (en celular sin salirse de la pantalla); título grande "Portfolio" (h1, degradado blanco→lila) apoyado sobre la parte baja de la foto; debajo dos accesos rápidos grandes "Explora mi trabajo" (baja a `#explora`) y "Sobre mí" (baja a `#sobre-mi`) y una flechita sutil que baja a "Explora mi trabajo" (sin frase "Conoce mi trabajo"). Difuminado negro desde abajo a TODO el ancho de la página. Sin la palabra "VISUAL" y sin "07 años de trayectoria" (eliminado a pedido del cliente).
- Efecto al bajar (estilo landonorris.com, en `Hero`): el inicio queda fijo (sticky) mientras logo, foto, burbujas y destello se achican, desenfocan y desvanecen hacia atrás con inercia suave; los accesos rápidos se desenfocan antes y suben hasta esconderse detrás de "Portfolio"; "Portfolio" (capa fija por encima de todo, para que nada lo tape ni haya saltos) baja SOLO en vertical siguiendo el scroll exacto y queda como título de "Explora mi trabajo" (`#portfolio-title`), que aparece en el mismo lugar y llega al mismo tiempo. Se desactiva con `prefers-reduced-motion`.
- Orden del inicio: Hero → "Explora mi trabajo" (`id="explora"`, título "Portfolio" + "Tres disciplinas, un mismo criterio visual. Elige por dónde empezar.", tarjetas con aparición progresiva como en Contacto) → carrusel de palabras → "Conoce un poco sobre mí": "Quien soy" + "Habilidades" unidos como un solo bloque → Contacto.
- Títulos y textos de "Portfolio", "Quien soy", "Habilidades" y "Contacto" CENTRADOS (el contenido interno de las tarjetas no). Antetítulos (`.eyebrow` en `index.css`): blancos, finos (Creato Display Light), algo más grandes, con leve resplandor morado, SIN líneas a los costados, con aparición suave (de borroso a nítido).
- Carrusel de palabras del inicio (Diseño Gráfico ◆ Edición de Video ◆ Branding…) se mantiene tal cual está.
- "Quien soy" (antetítulo "Conoce un poco sobre mí"): 21 años, 7 años en el rubro, estudiante avanzado (UNLaR); tres bloques de texto del mismo tamaño, centrados, separados por una línea corta lila; último: "Transformo marcas a través del branding y el contenido visual…". Sin bloque de cifras.
- Proyectos de clientes: viven dentro de una subcategoría (`projects` en `src/data/sections.ts`, ruta `/categoria/sub/proyecto`); cada uno muestra nombre del cliente y rubro. En Logotipo: Retro Pitch (logos + manual en celular 3D) , Metropolitano y Flama (logo(s) + video de presentación al lado + manual en celular 3D). Cada proyecto define logos, video opcional y manual en `sections.ts`.
- Contenido para Redes (Diseño Gráfico): los proyectos son casilleros 4:5 con collage difuminado que se enfoca al hover (fecha centrada arriba de la marca, marca grande en negrita al centro, rubro pequeño abajo) y su página interna es un collage de piezas VERTICALES sin recortar ni modificar (tamaños grandes y chicos, proporción original 4:5). Al hacer clic en una pieza se abre un visor sutil (entra con escala suave, fondo con desenfoque mínimo de 3px, flechas y Esc). Proyectos: Club Estudiantes de La Rioja (2025, Club deportivo) , Aleze Modas (2024 - actual, tienda de ropa, bazar y librería) y Greya (2025 - actual, emprendimiento de yogur natural). El último casillero es "Tu marca" (centrado cuando queda solo en su fila) (Próximamente, emojis difuminados de fondo: pedido explícito del cliente), sin más placeholders. Para piezas de proporciones mixtas usar `collageRows` (bloque rectangular completo, del mismo ancho que el de Club Estudiantes, calculado en px: filas, columnas apiladas con arrays, cada pieza con su `ratio`, sin recortes ni huecos; flyers 9:16 grandes arriba).
- Eventos Públicos y Contenido para Redes de Edición de Video: SOLO 3 videos verticales 9:16 uno al lado del otro (en celular se desliza de lado), sin recortar y sin texto "Próximamente".
- Eventos Públicos (Diseño Gráfico): sin proyectos ni bloques; collage libre de flyers 9:16 completos (sin recortar, `collage` en `sections.ts`, componente `EventsCollage`) en PC: celular 3D al CENTRO de la página y los 6 flyers alrededor, sin que el celular ni nada tape ningún flyer (bordes con redondeo sutil, brillo morado de fondo). El celular muestra UN flyer como historia de Instagram con animación de like. Clic abre el visor.
- Habilidades (`src/components/Skills.tsx`, justo después de "Quien soy", al final del inicio antes de Contacto): técnicas con logo blanco y barra sin número (Photoshop 100, CapCut 100, IA Gemini/ChatGPT/Claude 90, Illustrator 75) y blandas (Creatividad, Trabajo en equipo, Aprendizaje continuo y adaptabilidad, Resolución de problemas).
- Contacto (`src/components/Contact.tsx`, id "contacto"): presente en TODAS las páginas antes del pie; grande en el inicio y compacto en las demás; centrado (tarjetas de WhatsApp e Instagram debajo del texto). Menú superior: "Contacto" reemplaza a "Sobre mí" (hace scroll a esa sección). Barra con la misma estética que la página: degradado morado/negro al hacer scroll, enlaces en Creato Display blancos que pasan a lila (`mist`) con subrayado al hover y en la página actual, desplegables con degradado morado; en celular (ícono lista/X) títulos en Walkway Black y secciones en Creato Display. Fotografía (`menuDirect`) es un enlace directo, sin desplegar eventos. No usar el botón hamburguesa animado de Uiverse (descartado por el cliente). WhatsApp 3827 43-0544 -> https://wa.link/fnl7og ; Instagram @lucianolun4 -> https://www.instagram.com/lucianolun4/ . Texto: "Hablemos de tu proyecto y contame lo que soñas para tu marca que yo lo hago realidad".
- Estructura: Diseño Gráfico (Eventos Públicos, Contenido para Redes, Logotipo; sin Branding: eliminado a pedido del cliente), Edición de Video (Eventos Públicos, Contenido para Redes) y Fotografía (bloque 03 de "Explora mi trabajo"); páginas listas para recibir contenido (`src/data/sections.ts`). Router por hash en `src/lib/router.tsx`.
- Fotografía: cada evento es una sub categoría (`photos` con `ratio`, `date`, `kind` en `sections.ts`) que se muestra como casillero 4:5 igual que Contenido para Redes (`CollageTile`: fecha arriba, nombre del evento grande al centro, tipo abajo; centrado). Su página es un carrusel (`PhotoCarousel`): fotos una al lado de la otra en su proporción original sin recortar, la del centro enfocada 2 s y las demás difuminadas, deslizamiento suave e infinito, flechas y contador; clic abre el visor. Eventos: The After Party (2026, Evento Público), Club Estudiantes (2025, Fotografía Deportiva; 12 fotos), 50 años (2025, Fotografía de Evento; 16 fotos), 18 años (2025, Fotografía de Evento; 11 fotos), Aleze Modas (2025, Fotografía de Moda; 10 fotos, Otoño-Invierno), Aleze Modas - Navidad (2024, Contenido para Redes; 12 fotos), estos cinco tomados del portfolio de Adobe, y Diverdance (2026, Fotografía de Danza; 32 fotos enviadas por el cliente). Fotos en `src/assets/img/fotografia/<evento>/` en .webp.
- Fotografía: el carrusel avanza solo y se pausa con el mouse encima, fuera de pantalla o con la pestaña oculta; SIN botón de pausa (descartado por el cliente).
- Páginas internas: el encabezado (`PageHeader`) se funde con un degradado hacia el contenido, sin corte; títulos con aire entre líneas y letras.
- Rendimiento en celular (animaciones livianas, mismo aspecto): no animar un elemento que tenga `blur` propio; la animación va en un contenedor y el desenfoque fijo adentro (brillos de `Backdrop`, destello del `Hero`, emojis de "Tu marca"). Lo que cambia su `filter` cuadro a cuadro va en su propia capa (`will-change`: `data-recede="layer"/"late"` en el inicio, fotos cercanas del carrusel, `.reveal` solo mientras aparece). En celular: sin `backdrop-blur` en las burbujas del inicio, barra con `backdrop-blur-sm`, y el desenfoque del efecto al bajar al 60 %.
- Verificar siempre diseño en PC y móvil. Cuando se pida un cambio "solo en PC", NO modificar la interfaz móvil (rama `md:hidden`).
