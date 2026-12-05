import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { BottomNav, Button, SearchBox, TopBar } from '../components/ui.jsx';
import { DEMO_LICENCE, LOST_DEMAND, SHOP_REQUESTS, TOP_SELLERS, WEEK, findMedicine, searchMedicines } from '../data.js';
import { go, useStore } from '../store.jsx';
import { bn, taka, toNumber } from '../util.js';

const BASE_SALES = 12140;
const TODAY = new Date().toLocaleDateString('bn-BD', { weekday: 'long', day: 'numeric', month: 'long' });
const BASE_COUNT = 30;

function useToday() {
  const { state } = useStore();
  const total = BASE_SALES + state.sales.reduce((a, s) => a + s.total, 0);
  return { total, count: BASE_COUNT + state.sales.length };
}

export function ShopLogin() {
  const [licence, setLicence] = useState('');
  const [email, setEmail] = useState('');
  const clean = licence.trim().toUpperCase();
  const ok = clean === DEMO_LICENCE;
  const wrong = clean.length >= 6 && !ok;

  return (
    <div className="screen">
      <TopBar back="/" title="দোকানে ঢুকুন" sub="শুধু লাইসেন্সধারী ফার্মেসি রোগীর খোঁজ পায়" />
      <main className="pad stack grow">
        <label className="field">
          <span>ড্রাগ লাইসেন্স নম্বর</span>
          <input
            className={'mono-input' + (ok ? ' good' : wrong ? ' bad' : '')}
            value={licence}
            onChange={(e) => setLicence(e.target.value)}
            placeholder="যেমন DEMO-0001"
            autoCapitalize="characters"
            aria-describedby="lic-status"
          />
          <small id="lic-status" className={ok ? 'green row gap-xs' : wrong ? 'red' : 'muted'}>
            {ok ? (<><Icon name="check" size={14} stroke={2.6} /> লাইসেন্স মিলেছে · রহমান ফার্মেসি (ডেমো)</>) : wrong ? 'এই নম্বর তালিকায় পাওয়া যায়নি' : 'লাইসেন্সের তালিকার সাথে মিলিয়ে দেখা হবে'}
          </small>
        </label>
        <button type="button" className="upload">
          <Icon name="camera" size={22} stroke={1.8} />
          <span>লাইসেন্সের ছবি তুলুন<small>নম্বর আর দোকানের নাম মিলিয়ে দেখা হবে</small></span>
        </button>
        <label className="field">
          <span>ইমেইল</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="shop@gmail.com" />
        </label>
        <Button size="lg" disabled={!ok} onClick={() => go('/s/home')}>দোকানে ঢুকুন</Button>
      </main>
      <aside className="demo-box">
        <b>শুধু হ্যাকাথন ডেমো</b>
        <p>আসল লাইসেন্সের তালিকা এখনো যুক্ত হয়নি। <span className="mono">{DEMO_LICENCE}</span> দিয়ে দোকানের স্ক্রিন দেখা যাবে। চালুর আগে এই ডেমো লাইসেন্স মুছে ফেলা হবে।</p>
        <button type="button" className="link" onClick={() => setLicence(DEMO_LICENCE)}>ডেমো লাইসেন্স বসান</button>
      </aside>
    </div>
  );
}

export function ShopHome() {
  const { state } = useStore();
  const today = useToday();
  const answered = Object.values(state.answers);
  const pending = SHOP_REQUESTS.length - answered.length;
  const yes = 8 + answered.filter((a) => a === 'yes').length;
  const max = Math.max(...WEEK.map((d) => d.value), today.total);
  const dueTotal = state.dues.reduce((a, d) => a + d.amount, 0);

  return (
    <div className="screen">
      <header className="brandbar">
        <div>
          <small className="muted">{TODAY}</small>
          <h1 className="shop-title">রহমান ফার্মেসি</h1>
        </div>
        <span className="chip-outline"><span className="dot" /> খোলা</span>
      </header>
      <main className="pad stack grow">
        <section className="card stack-sm">
          <span className="section-label">আজকের খোঁজ</span>
          <div className="grid3 center">
            <div><b className="stat">{bn(11 + answered.length)}</b><small>খোঁজ এসেছে</small></div>
            <div><b className="stat green">{bn(yes)}</b><small>আছে বলেছেন</small></div>
            <div><b className="stat">{bn(6)}</b><small>রোগী পেয়েছেন</small></div>
          </div>
          {pending > 0 ? (
            <Button to="/s/request">নতুন খোঁজ · {bn(pending)}টা উত্তর বাকি</Button>
          ) : (
            <p className="hint center">সব খোঁজের উত্তর দেওয়া হয়েছে</p>
          )}
        </section>

        <div className="grid2">
          <a className="card stack-xs" href="#/s/sales">
            <small className="muted">আজকের বিক্রি</small>
            <b className="stat">{taka(today.total)}</b>
            <small className="muted">{bn(today.count)}টা বিক্রি</small>
          </a>
          <div className="card stack-xs">
            <small className="muted">অ্যাপ থেকে কাস্টমার</small>
            <b className="stat">{bn(18)} জন</b>
            <small className="muted">এই সপ্তাহে</small>
          </div>
        </div>

        <section className="card stack-sm">
          <span className="section-label">এই সপ্তাহের বিক্রি</span>
          <div className="bars" role="img" aria-label="এই সপ্তাহের দৈনিক বিক্রি">
            {[...WEEK, { day: 'আজ', value: today.total }].map((d) => (
              <div key={d.day} className={d.day === 'আজ' ? 'today' : ''}>
                <span style={{ height: Math.round((d.value / max) * 100) + '%' }} />
                <small>{d.day}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="card stack-sm">
          <div className="row-between">
            <span className="section-label">বাকির খাতা</span>
            <b className="mono amber-text">{taka(dueTotal)}</b>
          </div>
          {state.dues.slice(0, 3).map((d) => (
            <div key={d.name} className="row-between list-row"><span>{d.name}</span><span className="mono">{taka(d.amount)}</span></div>
          ))}
        </section>

        <section className="card stack-sm">
          <span className="section-label">রোগীরা খুঁজেছে, আপনার কাছে ছিল না</span>
          {LOST_DEMAND.map((d) => (
            <div key={d.medId} className="row-between list-row">
              <span>{findMedicine(d.medId).brand}</span>
              <span className="mono amber-text">{bn(d.times)} বার</span>
            </div>
          ))}
        </section>
      </main>
      <BottomNav kind="shop" active="/s/home" />
    </div>
  );
}

export function ShopRequest() {
  const { state, dispatch, notify } = useStore();
  const next = SHOP_REQUESTS.find((r) => !state.answers[r.id]);

  if (!next) {
    return (
      <div className="screen">
        <TopBar back="/s/home" title="নতুন খোঁজ" />
        <main className="pad stack grow empty">
          <span className="empty-icon"><Icon name="check" size={32} stroke={2.4} /></span>
          <b>সব খোঁজের উত্তর দেওয়া হয়েছে</b>
          <p className="hint center">নতুন খোঁজ এলে ফোনে নোটিফিকেশন বাজবে</p>
          <Button to="/s/home" variant="outline">হোমে যান</Button>
        </main>
        <BottomNav kind="shop" active="/s/request" />
      </div>
    );
  }

  const med = findMedicine(next.medId);
  const answer = (value) => {
    dispatch({ type: 'answer', id: next.id, value });
    notify(value === 'yes' ? 'রোগী তালিকায় আপনার দোকান দেখবেন' : `${med.brand}-এর খোঁজ ২৪ ঘণ্টা আর আসবে না`);
  };

  return (
    <div className="screen request">
      <header className="request-head">
        <span><span className="dot amber" /> নতুন খোঁজ · {next.dist} দূরে</span>
        <span className="mono">{bn(Object.keys(state.answers).length + 1)}/{bn(SHOP_REQUESTS.length)}</span>
      </header>
      <main className="pad request-body">
        <small className="muted">একজন রোগী খুঁজছেন</small>
        <h1 className="request-med">{med.brand}</h1>
        <div className="chips">
          <span className="chip-soft">{med.generic}</span>
          <span className="chip-soft">{next.qty}</span>
        </div>
        <p className="hint">শুধু জানান আছে কিনা। “আছে” চাপলে রোগী কাছের দোকানের তালিকায় আপনার দোকান, পথ আর ফোন নম্বর দেখবেন।</p>
      </main>
      <footer className="request-foot">
        <button type="button" className="answer yes" onClick={() => answer('yes')}>
          <Icon name="check" size={30} stroke={2.8} /> আছে
        </button>
        <button type="button" className="answer no" onClick={() => answer('no')}>নেই</button>
        <small className="muted center">“নেই” চাপলে এই ওষুধের খোঁজ ২৪ ঘণ্টা আর আসবে না</small>
      </footer>
    </div>
  );
}

export function ShopSales() {
  const { dispatch, notify } = useStore();
  const today = useToday();
  const [cart, setCart] = useState([]);
  const [q, setQ] = useState('');
  const [askName, setAskName] = useState(false);
  const [name, setName] = useState('');
  const results = searchMedicines(q);

  const add = (medId) => {
    setCart((c) => {
      const found = c.find((l) => l.medId === medId);
      if (found) return c.map((l) => (l.medId === medId ? { ...l, qty: l.qty + 1 } : l));
      const m = findMedicine(medId);
      return [...c, { medId, qty: 1, unit: m.unit, price: m.price }];
    });
    setQ('');
  };
  const change = (medId, patch) => setCart((c) => c.map((l) => (l.medId === medId ? { ...l, ...patch } : l)));
  const remove = (medId) => setCart((c) => c.filter((l) => l.medId !== medId));
  const total = cart.reduce((a, l) => a + l.price * l.qty, 0);

  const save = (type) => {
    if (!cart.length) return;
    if (type === 'due' && !name.trim()) {
      setAskName(true);
      return;
    }
    dispatch({ type: 'sale', sale: { items: cart, total, type, name: name.trim() } });
    notify(type === 'due' ? `${name.trim()}-এর বাকিতে ${taka(total)} যোগ হলো` : `${taka(total)} বিক্রি লেখা হলো`);
    setCart([]);
    setAskName(false);
    setName('');
  };

  return (
    <div className="screen">
      <TopBar back="/s/home" title="বিক্রি লিখুন" sub={<>আজ <b className="mono">{taka(today.total)}</b> · {bn(today.count)}টা বিক্রি</>} />
      <main className="pad stack grow">
        <SearchBox label="ওষুধ খুঁজুন" value={q} onChange={setQ} placeholder="নামের ২–৩ অক্ষর লিখুন" results={results} onPick={add} />

        <div className="stack-xs">
          <span className="section-label">সবচেয়ে বেশি বিক্রি · এক চাপে যোগ</span>
          <div className="tiles">
            {TOP_SELLERS.map((id) => {
              const m = findMedicine(id);
              const inCart = cart.some((l) => l.medId === id);
              return (
                <button type="button" key={id} className={'tile' + (inCart ? ' on' : '')} onClick={() => add(id)}>
                  <b>{m.brand}</b>
                  <small>{inCart ? 'যোগ হয়েছে' : m.unit}</small>
                </button>
              );
            })}
          </div>
        </div>

        {cart.length > 0 && (
          <section className="card cart">
            {cart.map((l) => {
              const m = findMedicine(l.medId);
              return (
                <div key={l.medId} className="cart-line">
                  <div className="row-between">
                    <b>{m.brand}</b>
                    <span className="row gap-xs">
                      <label className="price">
                        ৳<input inputMode="numeric" aria-label={m.brand + ' এর দাম'} value={bn(l.price)} onChange={(e) => change(l.medId, { price: toNumber(e.target.value) })} />
                      </label>
                      <button type="button" className="icon-btn sm" aria-label="বাদ দিন" onClick={() => remove(l.medId)}><Icon name="x" size={16} /></button>
                    </span>
                  </div>
                  <div className="row-between">
                    <div className="seg" role="group" aria-label="একক">
                      {['পাতা', 'পিস'].map((u) => (
                        <button type="button" key={u} className={l.unit === u ? 'on' : ''} aria-pressed={l.unit === u} onClick={() => change(l.medId, { unit: u })}>{u}</button>
                      ))}
                    </div>
                    <div className="stepper">
                      <button type="button" aria-label="কমান" onClick={() => (l.qty > 1 ? change(l.medId, { qty: l.qty - 1 }) : remove(l.medId))}><Icon name="minus" /></button>
                      <b className="mono">{bn(l.qty)}</b>
                      <button type="button" className="plus" aria-label="বাড়ান" onClick={() => change(l.medId, { qty: l.qty + 1 })}><Icon name="plus" /></button>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        )}
        <small className="muted">দাম তালিকার MRP থেকে বসে যায় (ডেমোতে নমুনা দাম), ছাড় দিলে বদলে দিন</small>
      </main>

      <footer className="footbar">
        {askName && (
          <label className="field">
            <span>কার নামে বাকি?</span>
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="যেমন রহিম ভাই" />
          </label>
        )}
        <div className="row-between">
          <span className="muted">মোট · {bn(cart.length)}টা ওষুধ</span>
          <b className="mono total">{taka(total)}</b>
        </div>
        <div className="grid-cash">
          <Button size="lg" disabled={!cart.length} onClick={() => save('cash')}>নগদ</Button>
          <Button size="lg" variant="amber" disabled={!cart.length} onClick={() => save('due')}>{askName ? 'বাকিতে লিখুন' : 'বাকি'}</Button>
        </div>
      </footer>
    </div>
  );
}
