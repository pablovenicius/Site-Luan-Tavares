import type { SVGProps } from "react";

// Cópia fiel de luan-app/src/components/icons.tsx: o site usa o MESMO conjunto do app.
// Ao mudar um ícone, mude nos dois lugares.
const P: Record<string, string> = {
  home: 'M4 11l8-7 8 7M6 10v9h12v-9M10 19v-5h4v5',
  users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19c.5-3 2.7-4.5 5.5-4.5s5 1.5 5.5 4.5M16 6a2.6 2.6 0 0 1 0 5M17.5 14.7c1.7.5 2.8 1.9 3 4.3',
  chat: 'M4 5.5h16v10H12l-4.5 3.5v-3.5H4zM8 9.5h8M8 12.5h5',
  bell: 'M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0',
  bolt: 'M13 3L5 13.5h6L10 21l8-10.5h-6z',
  wallet: 'M4 7.5h14a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7.5l11-3.5v3.5M16 14h2',
  chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
  dumbbell: 'M3 12h2M19 12h2M7 8v8M17 8v8M7 9.5h10v5H7z',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a2 2 0 0 0 2 4M16 6h3a2 2 0 0 1-2 4M12 13v4M9 20h6M10 17h4',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z',
  upload: 'M12 16V5M7.5 9.5L12 5l4.5 4.5M5 19h14',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l1.8-1-1.6-2.8-2 .6a7 7 0 0 0-1.4-.8L15.4 6h-3.2l-.4 2a7 7 0 0 0-1.4.8l-2-.6L6.8 11 8.6 12a7 7 0 0 0 0 1.6l-1.8 1 1.6 2.8 2-.6c.4.3.9.6 1.4.8l.4 2h3.2l.4-2c.5-.2 1-.5 1.4-.8l2 .6 1.6-2.8-1.8-1c.1-.5.1-1.1 0-1.6',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c.7-3.6 3.6-5.5 7.5-5.5s6.8 1.9 7.5 5.5',
  file: 'M7 3.5h7l4 4V20.5H7zM14 3.5v4h4M9.5 12h5M9.5 15.5h5',
  clipboard: 'M9 4.5h6v3H9zM7 6H5.5v14.5h13V6H17M9 12h6M9 16h4',
  camera: 'M4 8h3l1.5-2.5h7L17 8h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  history: 'M4 12a8 8 0 1 0 2.6-5.9M4 4v4h4M12 8v4.5l3 1.8',
  funnel: 'M4 5h16l-6 7.5V19l-4-2v-4.5z',
  mic: 'M12 15a3 3 0 0 0 3-3V7a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zM6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5',
  download: 'M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  logout: 'M10 4.5H5.5v15H10M14 8l4 4-4 4M18 12H9.5',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  check: 'M4 12.5l5 5L20 6.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  plus: 'M12 5v14M5 12h14',
  play: 'M10 8.4l5 3.6-5 3.6z',
  cake: 'M5 20h14v-6H5zM5 14c2 0 2-2 3.5-2s1.5 2 3.5 2 2-2 3.5-2 1.5 2 3.5 2M12 12V8M12 6.5a1 1 0 1 0 0-2',
  pix: 'M12 3.5l5.5 5.5L12 14.5 6.5 9zM12 9.5l5.5 5.5L12 20.5 6.5 15',
  flame: 'M12 21a6 6 0 0 0 6-6c0-3.5-2.5-5.5-3.5-8.5-1.5 2-2 3.5-2 5-1-1-1.5-2.5-1.5-4C8 9.5 6 12 6 15a6 6 0 0 0 6 6z',
  medal: 'M12 21a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM8.5 11.5L6 3.5h4l2 4 2-4h4l-2.5 8M12 14v4',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9.5h.01',
  printer: 'M7 9V4h10v5M7 17H4.5V9h15v8H17M7 14h10v6H7z',
  alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  heart: 'M12 19.5s-7.5-4.3-7.5-9.7A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4c0 5.4-7.5 9.7-7.5 9.7z',
  clock: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5V12l3 2',
  target: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  chevron: 'M9 6l6 6-6 6',
  back: 'M15 6l-6 6 6 6',
  close: 'M6 6l12 12M18 6L6 18',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
};

export type IconName = keyof typeof P;

export function Icon({ name, ...p }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d={P[name]} />
    </svg>
  );
}
