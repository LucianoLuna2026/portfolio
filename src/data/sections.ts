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
}
export type Category = {
  slug: string
  title: string
  short: string
  blurb: string
  subs: SubCategory[]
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
]

export const findCategory = (slug: string) => categories.find((c) => c.slug === slug)
