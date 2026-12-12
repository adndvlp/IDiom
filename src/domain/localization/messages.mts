const es = {
  homeTitle: 'Consulta de idiomas', catalog: 'Catálogo', catalogEmpty: 'Todavía no hay fichas publicadas.',
  explanationLanguage: 'Idioma de explicación', localeUnavailable: 'Sin ficha revisada en este idioma',
  languages: 'Idiomas', planned: 'En preparación', groups: 'Grupos', breadcrumb: 'Ruta de navegación', home: 'Inicio',
  search: 'Buscar fichas', searchLabel: 'Buscar por texto, título o alias', languageFilter: 'Idioma de búsqueda', all: 'Todos los idiomas',
  noSearch: 'Todavía no hay fichas para buscar.', noResults: 'No hay coincidencias.', searchError: 'No se pudo cargar el índice.',
  loading: 'Cargando…', close: 'Cerrar', library: 'Biblioteca personal', favorites: 'Favoritos', recents: 'Recientes',
  favorite: 'Guardar en favoritos', unfavorite: 'Quitar de favoritos', noFavorites: 'Todavía no has guardado fichas.',
  noRecents: 'Aquí aparecerán las fichas que consultes.', memory: 'Los cambios se guardan en memoria durante esta visita.',
  export: 'Exportar', import: 'Importar', reset: 'Borrar lista', resetConfirm: '¿Borrar los elementos de esta lista?', cancel: 'Cancelar',
  importError: 'El archivo de biblioteca no es válido.', libraryError: 'No se pudo cargar la lista de fichas.',
  fallback: 'Ficha disponible en otra lengua', fallbackHelp: 'Consulta esta ficha en una lengua disponible.',
  retired: 'Ficha retirada', retiredHelp: 'Esta ficha ya no forma parte del catálogo.',
  moved: 'La ficha cambió de ruta', continue: 'Abrir la ficha', equivalents: 'Ver equivalentes',
  functional: 'Equivalente funcional', partial: 'Equivalente parcial',
  readings: 'Lecturas', learnerReadings: 'Ayuda fonética', glosses: 'Glosas', implicitGloss: 'Implícito',
  continuousText: 'Texto continuo', annotations: 'Anotaciones', translation: 'Traducción natural',
  examples: 'Ejemplos', prerequisites: 'Fichas relacionadas', remember: 'Para recordar', notes: 'Notas', sources: 'Fuentes',
  lemma: 'Ficha léxica', noForm: 'Sin forma registrada',
  register: {neutral: 'Registro neutro', formal: 'Registro formal', informal: 'Registro informal', other: 'Otro registro'},
  listen: 'Escuchar', stopAudio: 'Detener audio', retryAudio: 'Reintentar audio', audioRate: 'Velocidad de audio', audioVoice: 'Voz del dispositivo',
  audioUnavailable: 'Audio no disponible', audioLoading: 'Cargando audio…', audioPlaying: 'Reproduciendo', audioError: 'No se pudo reproducir el audio.',
  audioOrigin: {recorded: 'Grabación revisada', generated: 'Síntesis revisada', device: 'Voz sintética del dispositivo'},
};
const en: typeof es = {
  homeTitle: 'Language reference', catalog: 'Catalog', catalogEmpty: 'No entries have been published yet.',
  explanationLanguage: 'Explanation language', localeUnavailable: 'No reviewed entry in this language',
  languages: 'Languages', planned: 'In preparation', groups: 'Groups', breadcrumb: 'Breadcrumb', home: 'Home',
  search: 'Search entries', searchLabel: 'Search by text, title, or alias', languageFilter: 'Search language', all: 'All languages',
  noSearch: 'There are no entries to search yet.', noResults: 'No matches found.', searchError: 'The search index could not be loaded.',
  loading: 'Loading…', close: 'Close', library: 'Personal library', favorites: 'Favorites', recents: 'Recent entries',
  favorite: 'Save to favorites', unfavorite: 'Remove from favorites', noFavorites: 'You have no favorites yet.',
  noRecents: 'Entries you read will appear here.', memory: 'Changes are stored in memory during this visit.',
  export: 'Export', import: 'Import', reset: 'Clear list', resetConfirm: 'Clear the entries in this list?', cancel: 'Cancel',
  importError: 'The library file is invalid.', libraryError: 'The entry list could not be loaded.',
  fallback: 'Entry available in another language', fallbackHelp: 'Read this entry in an available language.',
  retired: 'Entry retired', retiredHelp: 'This entry is no longer in the catalog.',
  moved: 'This entry has moved', continue: 'Open the entry', equivalents: 'Show equivalents',
  functional: 'Functional equivalent', partial: 'Partial equivalent',
  readings: 'Readings', learnerReadings: 'Pronunciation help', glosses: 'Glosses', implicitGloss: 'Implicit',
  continuousText: 'Continuous text', annotations: 'Annotations', translation: 'Natural translation',
  examples: 'Examples', prerequisites: 'Related entries', remember: 'Remember', notes: 'Notes', sources: 'Sources',
  lemma: 'Lexical entry', noForm: 'No form recorded',
  register: {neutral: 'Neutral register', formal: 'Formal register', informal: 'Informal register', other: 'Other register'},
  listen: 'Listen', stopAudio: 'Stop audio', retryAudio: 'Retry audio', audioRate: 'Audio speed', audioVoice: 'Device voice',
  audioUnavailable: 'Audio unavailable', audioLoading: 'Loading audio…', audioPlaying: 'Playing', audioError: 'Audio could not be played.',
  audioOrigin: {recorded: 'Reviewed recording', generated: 'Reviewed synthesis', device: 'Synthetic device voice'},
};

const messages: Readonly<Record<string, typeof es>> = {es, en};

export function messagesFor(locale: string): typeof es {
  if (!Object.hasOwn(messages, locale)) throw new Error(`Faltan los mensajes de interfaz para ${locale}.`);
  return messages[locale];
}
