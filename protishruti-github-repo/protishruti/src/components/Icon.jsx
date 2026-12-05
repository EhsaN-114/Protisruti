// One stroke-icon set, 24px grid, 2px stroke.
const PATHS = {
  back: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>),
  mic: (<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>),
  camera: (<><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>),
  pin: (<><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  clock: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" />,
  route: <path d="M3 11l18-8-8 18-2-8z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  home: <path d="M4 11l8-6 8 6v9H4z" />,
  bell: <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 0 0 4 0" />,
  chart: <path d="M5 19V9M12 19V5M19 19v-7" />,
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  shop: <path d="M4 9l1.5-5h13L20 9M4 9h16M4 9v11h16V9M9 20v-6h6v6" />,
};

export default function Icon({ name, size = 20, stroke = 2, className, style }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      {PATHS[name]}
    </svg>
  );
}

export function Logo({ size = 34 }) {
  return (
    <span className="logo" style={{ width: size, height: size }}>
      <svg aria-hidden="true" width={size * 0.55} height={size * 0.55} viewBox="0 0 18 18">
        <path d="M7 2h4v5h5v4h-5v5H7v-5H2V7h5z" fill="currentColor" />
      </svg>
    </span>
  );
}

// Faint capsule + cross, used as decoration on green panels.
export function CapsuleMotif({ size = 140 }) {
  return (
    <svg aria-hidden="true" className="motif" width={size} height={size} viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="30" y="58" width="100" height="44" rx="22" transform="rotate(-35 80 80)" />
      <path d="M80 52 L80 108" transform="rotate(-35 80 80)" />
      <path d="M118 18h10v14h14v10h-14v14h-10V42h-14V32h14z" />
    </svg>
  );
}
