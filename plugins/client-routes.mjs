/**
 * Cargador de webpack para el navegador (ADR 0018). Docusaurus pone cada página en tres listas que viajan en el
 * JavaScript de entrada. Las páginas de contenido salen de ellas y se atienden con una sola ruta, que pide los datos
 * de cada página a su propio archivo. La compilación del servidor conserva las listas completas para generar el HTML.
 */
const quoted = (value) => value.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

export function withoutContentRoutes(file, source, {base, version, routes}) {
  if (file === 'routesChunkNames.json') {
    const names = Object.entries(JSON.parse(source));
    const kept = names.filter(([name]) => !name.startsWith(`${base}apuntes/`));
    if (names.length - kept.length !== routes) throw new Error(`Se esperaban ${routes} páginas de contenido en ${file}.`);
    return JSON.stringify(Object.fromEntries(kept));
  }
  if (file === 'registry.js') {
    return source.replace(/^ {2}"\w+": \[.*(?:[\\/]idiom-navigation[\\/]|navigation[\\/]ContentPage\.tsx).*\],?/gm, '');
  }
  let removed = 0;
  const entry = new RegExp(`^ {2}\\{\\n {4}path: '${quoted(base)}apuntes/[^']*',\\n {4}component: ComponentCreator\\([^)]*\\),\\n {4}exact: true\\n {2}\\},?\\n`, 'gm');
  const kept = source.replace(entry, () => {
    removed++;
    return '';
  });
  if (removed !== routes) throw new Error(`Se esperaban ${routes} páginas de contenido en ${file} y hay ${removed}.`);
  return `import contentRoute from '@site/src/components/navigation/content-route';\n` + kept.replace('export default [',
    `export default [\n  contentRoute(${JSON.stringify(base)}, ${JSON.stringify(version)}),`);
}

export default function clientRoutes(source) {
  return withoutContentRoutes(this.resourcePath.split(/[\\/]/).at(-1), source, this.getOptions());
}
