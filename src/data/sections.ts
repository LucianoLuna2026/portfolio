import retroPitchLogo from '../assets/img/retropitch/logo.webp'
import retroPitchMono from '../assets/img/retropitch/mono.webp'
import retroPitchManual from '../assets/img/retropitch/manual.webp'
import metroLogo from '../assets/img/metro/logo.webp'
import metroManual from '../assets/img/metro/manual.webp'
import metroPoster from '../assets/img/metro/poster.webp'
import est_arqueria from '../assets/img/estudiantes/arqueria.webp'
import est_proximo from '../assets/img/estudiantes/proximo.webp'
import est_gano from '../assets/img/estudiantes/gano.webp'
import est_convocados2 from '../assets/img/estudiantes/convocados2.webp'
import est_boxeo from '../assets/img/estudiantes/boxeo.webp'
import est_dia from '../assets/img/estudiantes/dia.webp'
import est_convocados from '../assets/img/estudiantes/convocados.webp'
import est_fecha5 from '../assets/img/estudiantes/fecha5.webp'
import est_fecha4 from '../assets/img/estudiantes/fecha4.webp'
import est_volley from '../assets/img/estudiantes/volley.webp'
import aleze_mama from '../assets/img/aleze/mama.webp'
import aleze_verano from '../assets/img/aleze/verano.webp'
import aleze_sorteo from '../assets/img/aleze/sorteo.webp'
import aleze_desc15 from '../assets/img/aleze/desc15.webp'
import aleze_nina from '../assets/img/aleze/nina.webp'
import aleze_desc20 from '../assets/img/aleze/desc20.webp'
import aleze_bazar from '../assets/img/aleze/bazar.webp'
import greya_scaloneta from '../assets/img/greya/scaloneta.webp'
import greya_frutilla from '../assets/img/greya/frutilla.webp'
import greya_stickers from '../assets/img/greya/stickers.webp'
import greya_durazno from '../assets/img/greya/durazno.webp'
import greya_pedido from '../assets/img/greya/pedido.webp'
import greya_verduleria from '../assets/img/greya/verduleria.webp'
import greya_contacto from '../assets/img/greya/contacto.webp'
import ev1 from '../assets/img/eventos/ev1.webp'
import ev2 from '../assets/img/eventos/ev2.webp'
import ev3 from '../assets/img/eventos/ev3.webp'
import ev4 from '../assets/img/eventos/ev4.webp'
import ev5 from '../assets/img/eventos/ev5.webp'
import ev6 from '../assets/img/eventos/ev6.webp'
import ev7 from '../assets/img/eventos/ev7.webp'
import trekoVideo from '../assets/video/treko.mp4'
import aftercomingVideo from '../assets/video/aftercoming.mp4'
import invitaafterVideo from '../assets/video/invitaafter.mp4'
import trekoPoster from '../assets/img/eventosvideo/treko.webp'
import aftercomingPoster from '../assets/img/eventosvideo/aftercoming.webp'
import invitaafterPoster from '../assets/img/eventosvideo/invitaafter.webp'
import alezeregalosVideo from '../assets/video/alezeregalos.mp4'
import matesVideo from '../assets/video/mates.mp4'
import publijgrVideo from '../assets/video/publijgr.mp4'
import alezeregalosPoster from '../assets/img/eventosvideo/alezeregalos.webp'
import matesPoster from '../assets/img/eventosvideo/mates.webp'
import publijgrPoster from '../assets/img/eventosvideo/publijgr.webp'
import flamaAmarillo from '../assets/img/flama/logo-amarillo.webp'
import flamaManual from '../assets/img/flama/manual.webp'
import flamaPoster from '../assets/img/flama/poster.webp'
import flamaVideo from '../assets/video/flama.mp4'
import metroVideo from '../assets/video/metro.mp4'

export type Project = {
  slug: string
  client: string
  industry: string
  cover?: string
  // Proyectos de logotipo
  logos?: { src: string; label: string; alt: string; tone?: 'light' }[]
  video?: { src: string; poster: string; label: string }
  // travel: porcentaje de la imagen que baja dentro de la pantalla del celular
  manual?: { src: string; alt: string; travel: number }
  // Proyectos de contenido para redes (collage). Orden esperado de 10 piezas:
  // [grande A, B, C, D, E, grande F, G, H, I, J], todas en formato vertical sin recortar
  year?: string
  pieces?: { src: string; alt: string; ratio?: number }[]
  // Bloque de collage para piezas de proporciones mixtas: filas con índices de `pieces`.
  // Un array dentro de una fila es una columna apilada. Cada pieza conserva su proporción
  // (ratio = ancho / alto), sin recortes, y el bloque queda completo sin huecos.
  collageRows?: (number | number[])[][]
}
export type SubCategory = {
  slug: string
  title: string
  blurb: string
  projects?: Project[]
  // 'tiles': los proyectos se muestran como casilleros dentro de la grilla 4:5
  layout?: 'tiles'
  // Collage libre de flyers verticales (9:16) con celular 3D superpuesto. `phone` = índices de `pieces` dentro del celular.
  collage?: { pieces: { src: string; alt: string }[]; phone: number[] }
  // Videos verticales (9:16) mostrados uno al lado del otro, sin recortar
  videos?: { src: string; poster: string; label: string }[]
  // Fotografía: fotos de un evento (carrusel, sin recortar). `date`, `kind` (tipo de evento) y `place` se muestran en la tarjeta.
  photos?: { src: string; alt: string; ratio: number }[]
  date?: string
  kind?: string
  place?: string
}

// Fotos de The After Party (foto01…foto20), en el orden en que se enviaron
const afterPartyFiles = import.meta.glob<string>('../assets/img/fotografia/the-after-party/*.webp', {
  eager: true,
  import: 'default',
})
// Todas son horizontales 3:2 salvo las dos últimas, verticales 2:3
const afterPartyPhotos = Object.keys(afterPartyFiles)
  .sort()
  .map((k, i, all) => ({
    src: afterPartyFiles[k],
    alt: `The After Party, foto ${i + 1}`,
    ratio: i >= all.length - 2 ? 2 / 3 : 3 / 2,
  }))

// Fotos de Club Estudiantes (foto01…foto12), en el orden del portfolio, con su tamaño real [ancho, alto]
const clubFiles = import.meta.glob<string>('../assets/img/fotografia/club-estudiantes/*.webp', {
  eager: true,
  import: 'default',
})
const clubSizes = [
  [1920, 1280], [1333, 2000], [1333, 2000], [1920, 1280], [1920, 1280], [1920, 1280],
  [1334, 2000], [1312, 2000], [1333, 2000], [1333, 2000], [1333, 2000], [1920, 1280],
]
const clubPhotos = Object.keys(clubFiles)
  .sort()
  .map((k, i) => ({
    src: clubFiles[k],
    alt: `Club Estudiantes, fotografía deportiva ${i + 1}`,
    ratio: clubSizes[i][0] / clubSizes[i][1],
  }))

// Fotos de 50 años (foto01…foto16), en el orden del portfolio; todas horizontales 3:2
const cincuentaFiles = import.meta.glob<string>('../assets/img/fotografia/50-anos/*.webp', {
  eager: true,
  import: 'default',
})
const cincuentaPhotos = Object.keys(cincuentaFiles)
  .sort()
  .map((k, i) => ({ src: cincuentaFiles[k], alt: `50 años, fotografía de evento ${i + 1}`, ratio: 3 / 2 }))

// Fotos de 18 años (foto01…foto11), en el orden del portfolio; todas horizontales 3:2
const dieciochoFiles = import.meta.glob<string>('../assets/img/fotografia/18-anos/*.webp', {
  eager: true,
  import: 'default',
})
const dieciochoPhotos = Object.keys(dieciochoFiles)
  .sort()
  .map((k, i) => ({ src: dieciochoFiles[k], alt: `18 años, fotografía de evento ${i + 1}`, ratio: 3 / 2 }))

// Fotos de Aleze Modas (foto01…foto10), en el orden del portfolio; verticales 2:3 salvo la última, horizontal 3:2
const alezeFotoFiles = import.meta.glob<string>('../assets/img/fotografia/aleze-modas/*.webp', {
  eager: true,
  import: 'default',
})
const alezeFotoPhotos = Object.keys(alezeFotoFiles)
  .sort()
  .map((k, i, all) => ({
    src: alezeFotoFiles[k],
    alt: `Aleze Modas, fotografía de moda ${i + 1}`,
    ratio: i === all.length - 1 ? 3 / 2 : 2 / 3,
  }))

// Fotos de Aleze Modas Navidad (foto01…foto12), en el orden del portfolio. V = vertical 2:3, H = horizontal 3:2
const navidadFiles = import.meta.glob<string>('../assets/img/fotografia/aleze-modas-navidad/*.webp', {
  eager: true,
  import: 'default',
})
const navidadShapes = 'VVVVVHVVVVVH'
const navidadPhotos = Object.keys(navidadFiles)
  .sort()
  .map((k, i) => ({
    src: navidadFiles[k],
    alt: `Aleze Modas Navidad, contenido para redes ${i + 1}`,
    ratio: navidadShapes[i] === 'H' ? 3 / 2 : 2 / 3,
  }))

// Fotos de Diverdance (foto01…foto32), en el orden de los archivos originales; todas horizontales 3:2.
// Pedido del cliente: la foto 31 va primera y después sigue el orden de siempre.
const diverdanceFiles = import.meta.glob<string>('../assets/img/fotografia/diverdance/*.webp', {
  eager: true,
  import: 'default',
})
const diverdanceKeys = Object.keys(diverdanceFiles).sort()
const diverdancePhotos = [diverdanceKeys[30], ...diverdanceKeys.filter((_, i) => i !== 30)].map((k, i) => ({
  src: diverdanceFiles[k],
  alt: `Diverdance, fotografía de danza ${i + 1}`,
  ratio: 3 / 2,
}))
export type Category = {
  slug: string
  title: string
  short: string
  blurb: string
  subs: SubCategory[]
  // true: en el menú superior la categoría es un enlace directo, sin desplegar sus sub categorías
  menuDirect?: boolean
}

// Estructura del portfolio. Cada sub categoría tiene su propia página lista para recibir contenido.
export const categories: Category[] = [
  {
    slug: 'diseno-grafico',
    title: 'Diseño Gráfico',
    short: 'Diseño',
    blurb: 'Branding, piezas gráficas y contenido visual para marcas.',
    subs: [
      {
        slug: 'eventos-publicos',
        title: 'Eventos Públicos',
        blurb: 'Flyers, afiches y piezas para eventos masivos.',
        collage: {
          pieces: [
            { src: ev1, alt: 'Festejo Día del Amigo, Los Herrera' },
            { src: ev3, alt: 'Mis 15 Iris, una verdadera fiesta de película' },
            { src: ev4, alt: 'Sociales Promo 25' },
            { src: ev5, alt: 'Private Party, Negra Mía' },
            { src: ev7, alt: 'Apertura, El Negro Tecla' },
            { src: ev2, alt: 'Summer Trend, previa de feriado' },
            { src: ev6, alt: 'Festival del Canto y el Vino Criollo' },
          ],
          phone: [5],
        },
      },
      {
        slug: 'contenido-redes',
        title: 'Contenido para Redes',
        blurb: 'Publicaciones, historias y campañas para redes sociales.',
        layout: 'tiles',
        projects: [
          {
            slug: 'club-estudiantes',
            client: 'Club Estudiantes de La Rioja',
            industry: 'Club deportivo',
            year: '2025',
            cover: est_proximo,
            pieces: [
              { src: est_proximo, alt: 'Próximo partido, Torneo Provincial 2025' },
              { src: est_gano, alt: 'Ganó el León, fecha 2' },
              { src: est_convocados2, alt: 'Lista de convocados, Primera' },
              { src: est_boxeo, alt: 'Vuelve el boxeo al Expreso' },
              { src: est_dia, alt: 'Feliz día de La Rioja' },
              { src: est_convocados, alt: 'Lista de convocados con jugadores' },
              { src: est_fecha5, alt: 'Liga Riojana 2025, fecha 5' },
              { src: est_fecha4, alt: 'Liga Riojana 2025, fecha 4' },
              { src: est_arqueria, alt: 'Pieza de tiro con arco' },
              { src: est_volley, alt: 'Fotografía de vóley' },
            ],
          },
          {
            slug: 'aleze-modas',
            client: 'Aleze Modas',
            industry: 'Tienda de ropa, bazar y librería',
            year: '2024 - actual',
            cover: aleze_mama,
            pieces: [
              { src: aleze_mama, alt: 'Feliz día Mamá', ratio: 0.8 },
              { src: aleze_verano, alt: 'Se respira verano', ratio: 0.8 },
              { src: aleze_sorteo, alt: 'Gran sorteo Día de la Madre', ratio: 0.707 },
              { src: aleze_desc15, alt: 'Fiebre mundialista, 15% de descuento', ratio: 0.5625 },
              { src: aleze_nina, alt: 'Publicación de ropa infantil', ratio: 0.8 },
              { src: aleze_desc20, alt: 'Fiebre mundialista, 20% de descuento', ratio: 0.5625 },
              { src: aleze_bazar, alt: 'Bazar: tazas y sets', ratio: 0.747 },
            ],
            // Fila 1: flyers 9:16 grandes + columna de dos retratos. Fila 2: tres piezas.
            collageRows: [
              [3, 5, [4, 1]],
              [0, 2, 6],
            ],
          },
          {
            slug: 'greya',
            client: 'Greya',
            industry: 'Emprendimiento de Yogur Natural',
            year: '2025 - actual',
            cover: greya_scaloneta,
            pieces: [
              { src: greya_scaloneta, alt: 'Acompaña a la Scaloneta junto a tu yogur Greya', ratio: 0.5625 },
              { src: greya_frutilla, alt: 'Yogurt natural con granola y frutilla', ratio: 0.8 },
              { src: greya_stickers, alt: 'Stickers de la Selección de regalo', ratio: 0.5625 },
              { src: greya_durazno, alt: 'Yogurt griego con granola y durazno', ratio: 0.8 },
              { src: greya_pedido, alt: 'Ya podés pedir tu yogurt natural', ratio: 0.5625 },
              { src: greya_verduleria, alt: 'Conseguí el yogur en Verdulería CYA', ratio: 0.5625 },
              { src: greya_contacto, alt: 'Publicación de contacto Greya', ratio: 0.8 },
            ],
            // Fila 1: dos historias 9:16 + columna de dos publicaciones. Fila 2: tres piezas.
            collageRows: [
              [0, 4, [1, 3]],
              [5, 6, 2],
            ],
          },
        ],
      },
      {
        slug: 'logotipo',
        title: 'Logotipo',
        blurb: 'Diseño de logotipos e isotipos con identidad propia.',
        projects: [
          {
            slug: 'retro-pitch',
            client: 'Retro Pitch',
            industry: 'Tienda de ropa urbana y accesorios',
            cover: retroPitchLogo,
            logos: [
              { src: retroPitchLogo, label: 'Logotipo', alt: 'Logotipo Retro Pitch' },
              { src: retroPitchMono, label: 'Monograma', alt: 'Monograma RP de Retro Pitch' },
            ],
            manual: { src: retroPitchManual, alt: 'Manual de identidad de Retro Pitch', travel: 21 },
          },
          {
            slug: 'metropolitano',
            client: 'Metropolitano',
            industry: 'Estudio de danza',
            cover: metroLogo,
            logos: [{ src: metroLogo, label: 'Logotipo', alt: 'Logotipo Metropolitano' }],
            video: { src: metroVideo, poster: metroPoster, label: 'Presentación del logotipo' },
            manual: { src: metroManual, alt: 'Manual de identidad de Metropolitano', travel: 29 },
          },
          {
            slug: 'flama',
            client: 'Flama',
            industry: 'Estudio de danza',
            cover: flamaAmarillo,
            logos: [
              { src: flamaAmarillo, label: 'Logotipo', alt: 'Logotipo Flama' },
            ],
            video: { src: flamaVideo, poster: flamaPoster, label: 'Presentación del logotipo' },
            manual: { src: flamaManual, alt: 'Manual de identidad de Flama', travel: 26 },
          },
        ],
      },
    ],
  },
  {
    slug: 'edicion-video',
    title: 'Edición de Video',
    short: 'Video',
    blurb: 'Edición y producción audiovisual con ritmo y narrativa.',
    subs: [
      {
        slug: 'eventos-publicos',
        title: 'Eventos Públicos',
        blurb: 'Recaps y cobertura audiovisual de eventos.',
        videos: [
          { src: trekoVideo, poster: trekoPoster, label: 'Treko, video final' },
          { src: aftercomingVideo, poster: aftercomingPoster, label: 'The After Coming' },
          { src: invitaafterVideo, poster: invitaafterPoster, label: 'Invita After' },
        ],
      },
      {
        slug: 'contenido-redes',
        title: 'Contenido para Redes',
        blurb: 'Reels, clips y formatos verticales pensados para redes.',
        videos: [
          { src: alezeregalosVideo, poster: alezeregalosPoster, label: 'Aleze, regalos' },
          { src: matesVideo, poster: matesPoster, label: 'Mates' },
          { src: publijgrVideo, poster: publijgrPoster, label: 'Publicidad JGR' },
        ],
      },
    ],
  },
  {
    slug: 'fotografia',
    title: 'Fotografía',
    short: 'Foto',
    menuDirect: true,
    blurb: 'Cobertura fotográfica de eventos: momentos, personas y ambiente.',
    // Cada evento es una sub categoría: casillero 4:5 (fecha, nombre, tipo) y página con carrusel de fotos.
    // Fotos en src/assets/img/fotografia/<evento>/ (.webp); `ratio` = ancho / alto de cada foto.
    subs: [
      {
        slug: 'the-after-party',
        title: 'The After Party',
        blurb: 'Cobertura fotográfica del evento: la gente, la música y el ambiente de la tarde.',
        date: '2026',
        kind: 'Evento Público',
        photos: afterPartyPhotos,
      },
      {
        slug: 'club-estudiantes',
        title: 'Club Estudiantes',
        blurb: 'Fotografía deportiva del club: los partidos, el esfuerzo y la pasión dentro de la cancha.',
        date: '2025',
        kind: 'Fotografía Deportiva',
        photos: clubPhotos,
      },
      {
        slug: '50-anos',
        title: '50 años',
        blurb: 'Fotografía de evento: la celebración, los abrazos y los momentos que quedan para siempre.',
        date: '2025',
        kind: 'Fotografía de Evento',
        photos: cincuentaPhotos,
      },
      {
        slug: '18-anos',
        title: '18 años',
        blurb: 'Fotografía de evento: una noche para celebrar, con la familia, los amigos y mucha emoción.',
        date: '2025',
        kind: 'Fotografía de Evento',
        photos: dieciochoPhotos,
      },
      {
        slug: 'aleze-modas',
        title: 'Aleze Modas',
        blurb: 'Fotografía de moda para la colección Otoño-Invierno: prendas, estilo y actitud.',
        date: '2025',
        kind: 'Fotografía de Moda',
        photos: alezeFotoPhotos,
      },
      {
        slug: 'aleze-modas-navidad',
        title: 'Aleze Modas - Navidad',
        blurb: 'Fotos de la campaña navideña para redes: looks, regalos y el espíritu de las fiestas.',
        date: '2024',
        kind: 'Contenido para Redes',
        photos: navidadPhotos,
      },
      {
        slug: 'diverdance',
        title: 'Diverdance',
        blurb: 'Fotografía de danza: movimiento, expresión y energía sobre el escenario.',
        date: '2026',
        kind: 'Fotografía de Danza',
        photos: diverdancePhotos,
      },
    ],
  },
]

export const findCategory = (slug: string) => categories.find((c) => c.slug === slug)
