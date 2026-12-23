/** Marks the runs in Chinese characters inside an explanation, so fonts and screen readers use the studied variety. */
export default function StudyText({text, lang}: {text: string; lang: string}) {
  const {script} = new Intl.Locale(lang).maximize();
  if (script !== 'Hans' && script !== 'Hant') return text;
  return text.split(/(\p{Script=Han}+)/u).map((part, index) => index % 2 ? <span key={index} lang={lang}>{part}</span> : part);
}
