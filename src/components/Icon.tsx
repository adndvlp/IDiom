const paths = {
  compass: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM16 8l-2.1 5.9L8 16l2.1-5.9Z',
  bookmark: 'M5.25 5A2.25 2.25 0 0 1 7.5 2.75h9A2.25 2.25 0 0 1 18.75 5v16.25L12 16.9l-6.75 4.35Z',
  book: 'M12 6.5C9.5 4.4 6.2 4 2 4.5v14c4-.6 7.5.1 10 2 2.5-1.9 6-2.6 10-2v-14c-4.2-.5-7.5-.1-10 2Zm0 0v14',
  translate: 'M2 5.5h12m-6-3v3m3.5 0c-.9 5.3-4.1 9.3-9 11.5m2-8.7c1.1 2.7 3.6 5.4 6 6.7m1 6 5-12 5 12m-8.5-3.5h7',
  globe: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM2.5 12h19M12 2.5c-5.2 4.5-5.2 14.5 0 19 5.2-4.5 5.2-14.5 0-19Z',
  moon: 'M20.9 14.3A9.3 9.3 0 0 1 9.7 3.1 9.4 9.4 0 1 0 20.9 14.3Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.6 4.6l1.8 1.8m11.2 11.2 1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8',
  search: 'M17.75 10.25a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM15.75 15.75l5.5 5.5',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  arrow: 'M3.5 12H20m-6.5-6.5L20 12l-6.5 6.5',
  close: 'M5.5 5.5l13 13m0-13-13 13',
  check: 'm4 12 5 5L20 6',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list: 'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
  clock: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 6.75V12l3.75 2.5',
  info: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 11v5m0-9v.5',
  upload: 'M12 15V3m-5 5 5-5 5 5M3 14v4a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-4',
  download: 'M12 3v12m-5-5 5 5 5-5M3 14v4a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-4',
  swap: 'M2.5 8h18M16 3.5 20.5 8 16 12.5M21.5 16h-18M8 11.5 3.5 16 8 20.5',
  audio: 'M3 9v6h4.5l6 5V4l-6 5ZM17 9c1.4 1.5 1.4 4.5 0 6m3-9c3 3.3 3 8.7 0 12',
  stop: 'M5 5h14v14H5Z',
  practice: 'M3 6.5h10a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H3a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1ZM7 3h13a2 2 0 0 1 2 2v12M5.5 14l2 2 4-4',
  bars: 'M4 20v-5M12 20V9m8 11V3',
  note: 'M4 4h16v11l-5 5H4zM8 9h8m-8 4h3m9 2h-5v5',
};

export default function Icon({name, size = 20, filled = false}: {
  name: keyof typeof paths; size?: number; filled?: boolean;
}) {
  // The stroke is set in the stylesheet: a page has about 90 icons, and repeating it in each one made a fifth of its weight.
  return <svg className="idiom-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" data-filled={filled || undefined}>
    <path d={paths[name]}/>
  </svg>;
}
