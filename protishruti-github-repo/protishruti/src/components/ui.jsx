import Icon from './Icon.jsx';
import { useStore } from '../store.jsx';

export function TopBar({ back, title, sub, right }) {
  return (
    <header className="topbar">
      {back && (
        <a className="icon-btn" href={'#' + back} aria-label="ফিরে যান">
          <Icon name="back" />
        </a>
      )}
      <div className="topbar-text">
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {right}
    </header>
  );
}

const NAVS = {
  patient: [
    { to: '/p/home', label: 'খুঁজুন', icon: 'search' },
    { to: '/p/routine', label: 'রুটিন', icon: 'clock' },
  ],
  shop: [
    { to: '/s/home', label: 'হোম', icon: 'home' },
    { to: '/s/request', label: 'খোঁজ', icon: 'bell' },
    { to: '/s/sales', label: 'বিক্রি', icon: 'chart' },
  ],
};

export function BottomNav({ kind, active }) {
  return (
    <nav className="bottomnav" aria-label="প্রধান মেনু">
      {NAVS[kind].map((n) => (
        <a key={n.to} href={'#' + n.to} className={active === n.to ? 'on' : ''} aria-current={active === n.to ? 'page' : undefined}>
          <Icon name={n.icon} size={22} />
          {n.label}
        </a>
      ))}
    </nav>
  );
}

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="toast" role="status" key={toast.id}>
      {toast.text}
    </div>
  );
}

export function Button({ to, onClick, variant = 'primary', size, children, disabled, ...rest }) {
  const cls = `btn btn-${variant}${size ? ' btn-' + size : ''}`;
  if (to) {
    return (
      <a className={cls} href={'#' + to} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}

// Search field with suggestions and a "nothing found" line, shared by three screens.
export function SearchBox({ value, onChange, placeholder, label, results, onPick, onMic, autoFocus }) {
  const searched = value.trim().length >= 2;
  return (
    <div className="searchbox-wrap">
      <label className="searchbox">
        <Icon name="search" />
        <span className="sr-only">{label}</span>
        <input autoFocus={autoFocus} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        {onMic && (
          <button type="button" className="mic" aria-label="মুখে বলুন" onClick={onMic}>
            <Icon name="mic" />
          </button>
        )}
      </label>
      {searched && (
        <ul className="suggest">
          {results.length === 0 && <li className="suggest-empty">এই নামে কোনো ওষুধ পাওয়া যায়নি। বানানটা একবার দেখে নিন।</li>}
          {results.map((m) => (
            <li key={m.id}>
              <button type="button" onClick={() => onPick(m.id)}>
                <b>{m.brand}</b> <small>{m.generic}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
