// Small inline icons (replaces the old Font Awesome script). All are
// decorative: the text next to them carries the meaning.
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

export const MenuIcon = () => (
  <svg {...base}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);

export const DownloadIcon = () => (
  <svg {...base} className="icon-download"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);

export const CheckIcon = () => (
  <svg {...base}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
