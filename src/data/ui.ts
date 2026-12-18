/**
 * UI microcopy for the Atlas — the fixed interface strings that live in code
 * (not the CMS): nav, feed chrome, detail sidebar labels, footer. Single source
 * so the whole interface can be reviewed or translated from one place.
 * CMS-managed text stays in site.json; chapter names/taglines in chapters.json;
 * site title and other SEO metadata in seo.json.
 */
export const ui = {
  a11y: {
    skipToContent: 'Saltar al contenido',
  },

  nav: {
    title: 'Atlas del Cambio Climático',
    subtitle: 'Una guía visual de la ciencia y los datos',
    primaryLabel: 'Principal',
    about: 'Acerca del Atlas',
    downloadPdf: 'Descargar el Atlas en PDF',
    changeLanguage: 'Cambiar idioma',
    menu: 'Menú',
    closeMenu: 'Cerrar menú',
    languages: 'Idiomas',
  },

  feed: {
    contents: 'Índice',
    closeContents: 'Cerrar índice',
    tocLabel: 'Índice',
    viewMode: 'Modo de vista',
    list: 'Lista',
    grid: 'Cuadrícula',
  },

  detail: {
    back: 'Volver a la página principal',
    download: 'Descargar',
    underlyingData: 'Datos de origen',
    dataTable: 'Nuestra tabla de datos',
    previousInfographic: 'Infografía anterior',
    nextInfographic: 'Infografía siguiente',
  },

  footnotes: {
    label: 'Notas',
    backLabel: 'Volver a la referencia {reference}',
  },

  about: {
    externalLinks: 'Enlaces externos',
  },

  notFound: {
    heading: '404',
    subheading: 'Página sumergida',
    homeLabel: 'Volver a la página principal',
  },

  footer: {
    followUs: 'Síguenos en redes sociales',
    downloadPdf: 'Descargar el Atlas en PDF',
    languageLabel: 'Versiones disponibles en otros idiomas',
    languageInterest: '¿Te interesa el Atlas del Cambio Climático en tu idioma?',
    getInYourLanguage: 'Consigue el Atlas en tu idioma',
  },
} as const;
