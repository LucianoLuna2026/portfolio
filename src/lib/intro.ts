// Controla la animación de carga: solo ocurre al abrir o refrescar la página en el inicio.
const h = typeof window !== 'undefined' ? window.location.hash : ''
export const intro = { active: h === '' || h === '#' || h === '#/' }
export const INTRO_OFFSET = 2700
