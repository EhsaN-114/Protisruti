import { Logo } from './components/Icon.jsx';
import { Toast } from './components/ui.jsx';
import Landing from './screens/Landing.jsx';
import { Confirm, PatientHome, PatientLogin, Routine, Scan, Shops } from './screens/patient.jsx';
import { ShopHome, ShopLogin, ShopRequest, ShopSales } from './screens/shop.jsx';
import { useRoute } from './store.jsx';

// Each screen with a one-line note shown beside the phone on wide screens.
const SCREENS = [
  { path: '/', group: 'শুরু', name: 'কে ব্যবহার করবেন', note: 'রোগী আর দোকানদার আলাদা অ্যাপ অংশে ঢোকেন।', render: () => <Landing /> },
  { path: '/p/login', group: 'রোগী', name: 'লগইন', note: 'Google বা ইমেইল লিংক। পাসওয়ার্ড বা SMS খরচ নেই।', render: () => <PatientLogin /> },
  { path: '/p/home', group: 'রোগী', name: 'হোম', note: 'প্রেসক্রিপশনের ছবি, নাম দিয়ে খোঁজ, পরের ডোজ আর আগের দোকানের মতামত।', render: () => <PatientHome /> },
  { path: '/p/scan', group: 'রোগী', name: 'প্রেসক্রিপশনের ছবি', note: 'আসল অ্যাপে Gemini Vision নাম, ডোজ আর কতদিন পড়বে। ডেমোতে নমুনা প্রেসক্রিপশন।', render: () => <Scan /> },
  { path: '/p/confirm', group: 'রোগী', name: 'মিলিয়ে নেওয়া', note: 'অনিশ্চিত নাম হলুদ, ৩টা সম্ভাব্য নাম। রোগী নিশ্চিত না করলে কিছু চালু হয় না।', render: () => <Confirm /> },
  { path: '/p/shops', group: 'রোগী', name: 'কোন দোকানে আছে', note: 'কাছের ৩টা দোকানে খোঁজ যায়। নির্ভরযোগ্যতা আর দূরত্ব দিয়ে সাজানো।', render: (p) => <Shops medId={p} /> },
  { path: '/p/routine', group: 'রোগী', name: 'রুটিন ও রিমাইন্ডার', note: 'প্রেসক্রিপশন থেকে দিনের সময়সূচি, খেয়েছি/পরে/বাদ, আর ওষুধ শেষের আগে খোঁজ।', render: () => <Routine /> },
  { path: '/s/login', group: 'দোকানদার', name: 'লাইসেন্স দিয়ে লগইন', note: 'ড্রাগ লাইসেন্স নম্বর লাগবে। ডেমোতে DEMO-0001।', render: () => <ShopLogin /> },
  { path: '/s/home', group: 'দোকানদার', name: 'হোম', note: 'আজকের খোঁজ, বিক্রি, বাকি, আর কোন ওষুধ চাওয়া হয়েছে কিন্তু ছিল না।', render: () => <ShopHome /> },
  { path: '/s/request', group: 'দোকানদার', name: 'নতুন খোঁজ', note: 'বড় দুটো বাটন: আছে / নেই। নেই চাপলে ২৪ ঘণ্টা ওই ওষুধের খোঁজ আসে না।', render: () => <ShopRequest /> },
  { path: '/s/sales', group: 'দোকানদার', name: 'বিক্রি লেখা', note: 'টাইল বা নাম থেকে ওষুধ, পরিমাণ আর দাম। নগদ বা বাকি। ঐচ্ছিক।', render: () => <ShopSales /> },
];

function match(route) {
  const [, area, page, param] = route.split('/');
  const base = area ? `/${area}/${page ?? ''}` : '/';
  const screen = SCREENS.find((s) => s.path === base) ?? SCREENS[0];
  return { screen, param };
}

export default function App() {
  const route = useRoute();
  const { screen, param } = match(route);
  let lastGroup = null;

  return (
    <div className="stage">
      <aside className="side">
        <div className="side-brand">
          <Logo size={40} />
          <div>
            <b>প্রতিশ্রুতি · Protishruti</b>
            <small>ওষুধ খোঁজা আর ডোজ রিমাইন্ডার</small>
          </div>
        </div>
        <div className="side-now">
          <small>{screen.group}</small>
          <h2>{screen.name}</h2>
          <p>{screen.note}</p>
        </div>
        <nav className="side-nav" aria-label="সব স্ক্রিন">
          {SCREENS.map((s) => {
            const head = s.group !== lastGroup ? <span className="side-group">{s.group}</span> : null;
            lastGroup = s.group;
            return (
              <span key={s.path} className="side-item">
                {head}
                <a href={'#' + s.path} className={s === screen ? 'on' : ''}>{s.name}</a>
              </span>
            );
          })}
        </nav>
      </aside>

      <div className="device">
        <div className="phone">
          {screen.render(param)}
          <Toast />
        </div>
      </div>
    </div>
  );
}
