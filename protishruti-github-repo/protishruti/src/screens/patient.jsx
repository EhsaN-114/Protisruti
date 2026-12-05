import { useEffect, useMemo, useState } from 'react';
import Icon, { CapsuleMotif, Logo } from '../components/Icon.jsx';
import { BottomNav, Button, SearchBox, TopBar } from '../components/ui.jsx';
import { SHOPS, SLOT_NAMES, SLOT_TIMES, findMedicine, searchMedicines } from '../data.js';
import { go, useStore } from '../store.jsx';
import { bn } from '../util.js';

const DAY_OPTIONS = [3, 5, 7, 14, 30];

// The confirmed list, with any unresolved line falling back to its first guess.
function useMedList() {
  const { state } = useStore();
  return state.reading
    .map((l) => ({ ...l, medId: l.medId ?? l.options?.[0] }))
    .filter((l) => l.medId);
}

export function PatientLogin() {
  const [email, setEmail] = useState('');
  return (
    <div className="screen">
      <section className="hero hero-tall">
        <CapsuleMotif size={210} />
        <a className="icon-btn on-green" href="#/" aria-label="ফিরে যান"><Icon name="back" /></a>
        <Logo size={52} />
        <h1 className="wordmark">প্রতিশ্রুতি</h1>
        <p>দরকারি ওষুধ কোন দোকানে আছে, ঘোরার আগেই জানুন</p>
      </section>
      <main className="pad stack">
        <Button to="/p/home" variant="outline" size="lg">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285F4" /><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" fill="#34A853" /><path d="M6.4 14a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9z" fill="#FBBC05" /><path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5L6.4 10C7.2 7.7 9.4 6 12 6z" fill="#EA4335" /></svg>
          Google দিয়ে চালু করুন
        </Button>
        <div className="divider-text">অথবা</div>
        <label className="field">
          <span>ইমেইল</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@gmail.com" />
        </label>
        <Button to="/p/home" size="lg">লগইন লিংক পাঠান</Button>
        <p className="hint center">পাসওয়ার্ড লাগবে না। ইমেইলে আসা লিংকে চাপলেই ঢুকে যাবেন।</p>
        <a className="switch-link" href="#/s/login">
          <span>আপনি দোকানদার? <b>দোকানের লগইন</b></span>
          <Icon name="next" size={18} />
        </a>
      </main>
    </div>
  );
}

export function PatientHome() {
  const { state, dispatch, notify } = useStore();
  const [q, setQ] = useState('');
  const results = searchMedicines(q);
  const meds = useMedList();
  const night = meds.filter((l) => l.slots[2]).map((l) => findMedicine(l.medId).brand);

  return (
    <div className="screen">
      <header className="brandbar">
        <span className="brand"><Logo /> <b className="wordmark-sm">প্রতিশ্রুতি</b></span>
        <span className="chip-outline"><Icon name="pin" size={14} /> পাঁচলাইশ</span>
      </header>
      <main className="pad stack grow">
        <h2 className="page-title">কোন ওষুধ খুঁজছেন?</h2>

        <a className="scan-card" href="#/p/scan">
          <CapsuleMotif size={130} />
          <span className="scan-icon"><Icon name="camera" size={24} stroke={1.8} /></span>
          <b>প্রেসক্রিপশনের ছবি তুলুন</b>
          <small>সব ওষুধ একসাথে খুঁজবে, রুটিনও বানিয়ে দেবে</small>
        </a>

        <SearchBox
          label="ওষুধের নাম"
          value={q}
          onChange={setQ}
          placeholder="নাম লিখুন, যেমন Novorapid"
          results={results}
          onPick={(id) => go('/p/shops/' + id)}
          onMic={() => notify('ডেমো: আসল অ্যাপে এখানে মুখে বলে খোঁজা যাবে')}
        />

        {state.feedback === null && (
          <section className="card tint stack-sm" aria-label="মতামত">
            <p><b>রহমান ফার্মেসিতে</b> Seclo 20 পেয়েছেন?</p>
            <div className="grid2">
              <Button onClick={() => { dispatch({ type: 'feedback', value: 'yes' }); notify('ধন্যবাদ! দোকানের নির্ভরযোগ্যতা আরও পোক্ত হলো'); }}>হ্যাঁ, পেয়েছি</Button>
              <Button variant="outline" onClick={() => { dispatch({ type: 'feedback', value: 'no' }); notify('জানানোর জন্য ধন্যবাদ। দোকানের স্কোর কমবে'); }}>না, ছিল না</Button>
            </div>
          </section>
        )}

        <section className="card stack-sm">
          <div className="row-between">
            <span className="section-label">পরের ডোজ</span>
            <a href="#/p/routine" className="link">রুটিন দেখুন</a>
          </div>
          <div className="next-dose">
            <span className="mono big-green">৯:০০</span>
            <div>
              <b>{night.join(', ')}</b>
              <small>রাতে · খাবারের পরে</small>
            </div>
          </div>
        </section>

        <section className="stack-sm">
          <span className="section-label">সম্প্রতি খোঁজা</span>
          <div className="chips">
            {['novorapid', 'ryzodeg30', 'monas10'].map((id) => (
              <a key={id} className="chip-outline" href={'#/p/shops/' + id}>{findMedicine(id).brand}</a>
            ))}
          </div>
        </section>
      </main>
      <BottomNav kind="patient" active="/p/home" />
    </div>
  );
}

export function Scan() {
  const [reading, setReading] = useState(false);
  useEffect(() => {
    if (!reading) return undefined;
    const t = setTimeout(() => go('/p/confirm'), 1900);
    return () => clearTimeout(t);
  }, [reading]);

  return (
    <div className="screen camera">
      <TopBar back="/p/home" title="প্রেসক্রিপশন" sub="পুরো কাগজটা ফ্রেমের ভেতরে রাখুন" />
      <main className="viewfinder">
        <div className={'rx-paper' + (reading ? ' scanning' : '')}>
          <div className="rx-head">
            <b>Dr. A. Karim</b>
            <small>MBBS, FCPS (Medicine)</small>
          </div>
          <div className="rx-symbol">℞</div>
          <ol className="rx-lines">
            <li>Cap. Seclo 20 — 1+0+1 (খাবারের আগে) — ৭ দিন</li>
            <li>Tab. Fexo 120 — 0+0+1 — ১৪ দিন</li>
            <li className="smudge">Tab. Mon?s 10 — 0+0+1 — ১ মাস</li>
            <li>Tab. Napa Extend — জ্বর হলে</li>
          </ol>
          {reading && <div className="scanline" />}
        </div>
        <p className="demo-note">ডেমো: নমুনা প্রেসক্রিপশন দেখানো হচ্ছে</p>
      </main>
      <footer className="camera-foot">
        {reading ? (
          <div className="reading" role="status">
            <span className="spinner" /> Gemini পড়ছে: নাম, ডোজ, কতদিন…
          </div>
        ) : (
          <button type="button" className="shutter" aria-label="ছবি তুলুন" onClick={() => setReading(true)}>
            <span />
          </button>
        )}
      </footer>
    </div>
  );
}

function MedLine({ line }) {
  const { dispatch } = useStore();
  const med = line.medId && findMedicine(line.medId);
  const unsure = !line.medId;
  const update = (patch) => dispatch({ type: 'line/update', key: line.key, patch });

  return (
    <article className={'card med-line' + (unsure ? ' unsure' : '')}>
      <div className="row-between">
        <b className="med-name">{med ? med.brand : line.raw}</b>
        <span className="row gap-sm">
          {unsure ? (
            <span className="tag tag-amber">নিশ্চিত না · বেছে নিন</span>
          ) : (
            <span className="tag tag-green"><Icon name="check" size={13} stroke={2.6} /> {line.added ? 'যোগ করা' : 'মিলেছে'}</span>
          )}
          <button type="button" className="icon-btn sm" aria-label="মুছে ফেলুন" onClick={() => dispatch({ type: 'line/remove', key: line.key })}>
            <Icon name="x" size={16} />
          </button>
        </span>
      </div>

      {line.options && (
        <div className="chips">
          {line.options.map((id) => (
            <button
              type="button"
              key={id}
              className={'option' + (line.medId === id ? ' on' : '')}
              aria-pressed={line.medId === id}
              onClick={() => update({ medId: id })}
            >
              {findMedicine(id).brand}
            </button>
          ))}
        </div>
      )}

      <div className="dose-row">
        {SLOT_NAMES.map((s, i) => (
          <button
            type="button"
            key={s}
            className={'slot' + (line.slots[i] ? ' on' : '')}
            aria-pressed={!!line.slots[i]}
            onClick={() => update({ slots: line.slots.map((v, j) => (j === i ? (v ? 0 : 1) : v)) })}
          >
            {s}
          </button>
        ))}
        <button type="button" className="slot ghost" onClick={() => update({ food: line.food === 'আগে' ? 'পরে' : 'আগে' })}>
          খাবারের {line.food}
        </button>
        <label className="days">
          <span className="sr-only">কতদিন</span>
          <select value={line.days} onChange={(e) => update({ days: Number(e.target.value) })}>
            {DAY_OPTIONS.map((d) => (
              <option key={d} value={d}>{bn(d)} দিন</option>
            ))}
          </select>
        </label>
      </div>
      {line.note && <small className="muted">{line.note}</small>}
    </article>
  );
}

export function Confirm() {
  const { state, dispatch } = useStore();
  const [adding, setAdding] = useState(false);
  const [q, setQ] = useState('');
  const results = searchMedicines(q);
  const pending = state.reading.some((l) => !l.medId);
  const empty = state.reading.length === 0;

  return (
    <div className="screen">
      <TopBar back="/p/scan" title={`${bn(state.reading.length)}টা ওষুধ পাওয়া গেছে`} sub="একটা একটা করে মিলিয়ে নিন" />
      <div className="notice">ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করে মিলিয়ে নিন। আপনি নিশ্চিত না করা পর্যন্ত রিমাইন্ডার চালু হবে না।</div>
      <main className="pad stack grow">
        {state.reading.map((line) => (
          <MedLine key={line.key} line={line} />
        ))}

        {adding ? (
          <SearchBox
            autoFocus
            label="ওষুধ যোগ করুন"
            value={q}
            onChange={setQ}
            placeholder="ওষুধের নাম লিখুন"
            results={results}
            onPick={(id) => { dispatch({ type: 'line/add', medId: id }); setAdding(false); setQ(''); }}
          />
        ) : (
          <button type="button" className="add-line" onClick={() => setAdding(true)}>
            <Icon name="plus" size={16} stroke={2.4} /> ওষুধ যোগ করুন
          </button>
        )}
      </main>
      <footer className="footbar">
        {pending && <p className="hint center">হলুদ কার্ডের সঠিক নামটা বেছে নিন</p>}
        <Button
          size="lg"
          disabled={pending || empty}
          onClick={() => { dispatch({ type: 'confirm' }); go('/p/shops'); }}
        >
          সব ঠিক আছে · দোকান খুঁজুন
        </Button>
      </footer>
    </div>
  );
}

function MiniMap({ shops }) {
  return (
    <div className="map" aria-label="কাছের দোকানের ম্যাপ" role="img">
      <svg aria-hidden="true" viewBox="0 0 390 260" preserveAspectRatio="none">
        <path className="road" d="M-10 70 L400 115" strokeWidth="16" />
        <path className="road" d="M120 -10 L160 280" strokeWidth="12" />
        <path className="road" d="M-10 205 L400 180" strokeWidth="10" />
        <path className="road" d="M290 -10 L250 280" strokeWidth="8" />
        <rect className="block" x="178" y="10" width="64" height="48" rx="4" />
        <circle className="radius" cx="195" cy="140" r="78" strokeDasharray="4 5" />
        <circle className="you" cx="195" cy="140" r="7" strokeWidth="3" />
      </svg>
      {shops.map((s) => (
        <span key={s.id} className={'pin pin-' + s.status} style={{ left: s.x + '%', top: s.y + '%' }}>
          {s.pinText}
        </span>
      ))}
    </div>
  );
}

export function Shops({ medId }) {
  const { state, notify } = useStore();
  const meds = useMedList();
  const single = medId ? findMedicine(medId) : null;
  const total = single ? 1 : meds.length;
  const [asking, setAsking] = useState(true);

  useEffect(() => {
    setAsking(true);
    const t = setTimeout(() => setAsking(false), 2200);
    return () => clearTimeout(t);
  }, [medId]);

  const shops = useMemo(
    () =>
      SHOPS.map((s) => {
        if (!s.member) return { ...s, status: 'call', count: null, pinText: 'ফোন', label: 'অ্যাপে নেই, ফোন করে জানুন' };
        if (s.has === 'none') return { ...s, status: 'no', count: 0, pinText: '০', label: 'নেই বলেছে' };
        const count = s.has === 'all' || single ? total : Math.max(total - 1, 0);
        const full = count === total;
        return {
          ...s,
          status: full ? 'full' : 'part',
          count,
          pinText: single ? 'আছে' : `${bn(count)}/${bn(total)}`,
          label: single ? 'আছে' : full ? `${bn(total)}টাই আছে` : `${bn(count)}/${bn(total)} আছে`,
        };
      }),
    [single, total],
  );

  const answered = shops.filter((s) => s.member && s.status !== 'no');
  const [best, ...backups] = answered;
  const others = shops.filter((s) => s.status === 'no' || s.status === 'call');
  const title = single ? single.brand : `${bn(total)}টা ওষুধ`;

  return (
    <div className="screen">
      <TopBar back={single ? '/p/home' : '/p/confirm'} title={title} sub="১ কিমির মধ্যে খোঁজা হচ্ছে" />
      {asking ? (
        <main className="pad stack grow">
          <div className="asking card stack-sm" role="status">
            <b>কাছের ৩টা দোকানে জিজ্ঞেস করা হচ্ছে…</b>
            {SHOPS.filter((s) => s.member).map((s, i) => (
              <div key={s.id} className="ask-row" style={{ animationDelay: i * 0.5 + 's' }}>
                <span className="spinner sm" /> {s.name} <small className="muted">· {s.dist}</small>
              </div>
            ))}
          </div>
          <p className="hint">দোকানদার ফোনে এক চাপে উত্তর দেন: আছে / নেই</p>
        </main>
      ) : (
        <main className="stack grow">
          <MiniMap shops={shops} />
          <div className="pad stack">
            <h2 className="page-title sm">{bn(answered.length)}টা দোকানে পাওয়া যাবে</h2>
            {best && (
              <article className="card best stack-sm">
                <div className="row-between top">
                  <div>
                    <b className="shop-name">{best.name}</b>
                    <small className="muted">{best.dist} · {best.walk} হাঁটা</small>
                  </div>
                  <span className="tag tag-green">{best.label}</span>
                </div>
                <div className="meta-row">
                  <span>৮ মিনিট আগে নিশ্চিত</span>
                  <span>নির্ভরযোগ্যতা <b className="mono">{bn(best.reliability)}%</b></span>
                </div>
                <div className="row gap-sm">
                  <Button onClick={() => notify('ডেমো: আসল অ্যাপে এখানে ম্যাপে পথ খুলবে')} style={{ flex: 1 }}>
                    <Icon name="route" size={18} /> পথ দেখুন
                  </Button>
                  <Button variant="outline" onClick={() => notify('ডেমো: আসল অ্যাপে দোকানে ফোন যাবে')} aria-label="ফোন করুন">
                    <Icon name="phone" />
                  </Button>
                </div>
              </article>
            )}
            {backups.map((s) => (
              <article key={s.id} className="card row-between">
                <div>
                  <b>{s.name}</b>
                  <small className="muted">{s.dist} · ব্যাকআপ · নির্ভরযোগ্যতা {bn(s.reliability)}%</small>
                </div>
                <span className="mono green-strong">{s.pinText}</span>
              </article>
            ))}
            {others.map((s) => (
              <article key={s.id} className={'card row-between ' + (s.status === 'call' ? 'dashed' : 'faded')}>
                <div>
                  <b>{s.name}</b>
                  <small className="muted">{s.dist} · {s.label}</small>
                </div>
                {s.status === 'call' && (
                  <Button variant="outline" size="sm" onClick={() => notify('ডেমো: আসল অ্যাপে দোকানে ফোন যাবে')}>ফোন</Button>
                )}
              </article>
            ))}
            {!single && state.confirmed && (
              <a className="card tint row-between" href="#/p/routine">
                <span><b>রুটিন তৈরি হয়েছে</b><small className="muted">সময়মতো রিমাইন্ডার আসবে</small></span>
                <Icon name="next" />
              </a>
            )}
          </div>
        </main>
      )}
    </div>
  );
}

export function Routine() {
  const { state, dispatch, notify } = useStore();
  const meds = useMedList();
  const bySlot = SLOT_NAMES.map((_, i) => meds.filter((l) => l.slots[i]).map((l) => findMedicine(l.medId).brand));
  const status = (i) => state.doses[i] ?? (i === 0 ? 'taken' : null);
  const nightDone = status(2) != null;

  const week = [1, 1, 0.5, 1, 0.5, 1];
  const todayScore = (status(0) === 'taken' ? 0.5 : 0) + (status(2) === 'taken' ? 0.5 : 0);
  const takenCount = 11 + (status(2) === 'taken' ? 1 : 0);

  return (
    <div className="screen">
      {!nightDone && bySlot[2].length > 0 ? (
        <section className="reminder" aria-label="রিমাইন্ডার">
          <div className="row-between small-cap"><span>প্রতিশ্রুতি · রিমাইন্ডার</span><span>এখন</span></div>
          <b className="reminder-title">রাত ৯:০০ · ওষুধের সময়</b>
          <p>{bySlot[2].join(', ')} · খাবারের পরে</p>
          <div className="grid3">
            <button type="button" className="btn btn-primary" onClick={() => { dispatch({ type: 'dose', slot: 2, status: 'taken' }); notify('দারুণ! রাতের ওষুধ খাওয়া হয়েছে'); }}>খেয়েছি</button>
            <button type="button" className="btn btn-dark" onClick={() => notify('ঠিক আছে, ১৫ মিনিট পরে আবার মনে করাব')}>১৫ মি পরে</button>
            <button type="button" className="btn btn-dark-outline" onClick={() => { dispatch({ type: 'dose', slot: 2, status: 'skipped' }); notify('বাদ দেওয়া হিসেবে রাখা হলো'); }}>বাদ দিলাম</button>
          </div>
        </section>
      ) : (
        <section className="reminder done" aria-live="polite">
          <Icon name="check" size={20} stroke={2.6} /> আজকের সব ডোজের হিসাব রাখা হয়েছে
        </section>
      )}

      <main className="pad stack grow">
        <div className="row-between">
          <h2 className="page-title sm">আজকের রুটিন</h2>
          <button type="button" className="link" onClick={() => notify('ডেমো: আসল অ্যাপে এখানে সময় বদলানো যাবে')}>সময় বদলান</button>
        </div>
        <ol className="timeline">
          {bySlot.map((names, i) =>
            names.length === 0 ? null : (
              <li key={i} className={'tl-' + (status(i) ?? (i === 2 ? 'now' : 'idle'))}>
                <span className="tl-dot">{status(i) === 'taken' && <Icon name="check" size={12} stroke={3.2} />}</span>
                <div>
                  <span className="mono tl-time">{SLOT_TIMES[i]}{i === 2 && !status(i) ? ' · এখন' : ''}</span>
                  <b>{names.join(', ')}</b>
                  {status(i) === 'taken' && <small className="green">খেয়েছেন</small>}
                  {status(i) === 'skipped' && <small className="muted">বাদ দিয়েছেন</small>}
                  {i === 1 && <small className="muted">শুধু জ্বর থাকলে</small>}
                </div>
              </li>
            ),
          )}
        </ol>

        <section className="card stack-sm">
          <div className="row-between">
            <span className="section-label">এই সপ্তাহ</span>
            <span><b className="mono">{bn(takenCount)}/{bn(14)}</b> ডোজ খেয়েছেন</span>
          </div>
          <div className="week">
            {['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'আজ'].map((d, i) => {
              const v = i === 6 ? todayScore : week[i];
              return (
                <div key={d} className={i === 6 ? 'today' : ''}>
                  <span className={'cell v' + String(v).replace('.', '')} />
                  {d}
                </div>
              );
            })}
          </div>
        </section>

        <a className="card amber row-between" href="#/p/shops/seclo20">
          <span><b>Seclo 20</b> ২ দিনে শেষ হবে<small>কাছের দোকানে আছে কিনা দেখুন</small></span>
          <Icon name="next" />
        </a>
      </main>
      <BottomNav kind="patient" active="/p/routine" />
    </div>
  );
}
