const paths = {
  external: 'M6 18 18 6M8 6h10v10',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  move: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3',
  overview: 'M9 4H4v5m11-5h5v5m0 6v5h-5m-6 0H4v-5M9 9h6v6H9z',
  index: 'M9 5h11M9 12h11M9 19h11M4 5h.1M4 12h.1M4 19h.1',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  minus: 'M5 12h14',
  plus: 'M5 12h14M12 5v14',
  reset: 'M4 11a8 8 0 1 1 1.7 6M4 5v6h6',
  close: 'm6 6 12 12M18 6 6 18',
  previous: 'M20 12H4m6-6-6 6 6 6',
  next: 'M4 12h16m-6-6 6 6-6 6',
  expand: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
} as const;

export function LineIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="line-icon" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
