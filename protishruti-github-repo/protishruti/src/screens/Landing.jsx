import Icon, { CapsuleMotif, Logo } from '../components/Icon.jsx';

export default function Landing() {
  return (
    <div className="screen landing">
      <section className="hero">
        <CapsuleMotif size={220} />
        <Logo size={52} />
        <h1 className="wordmark">প্রতিশ্রুতি</h1>
        <p>দরকারি ওষুধ কোন দোকানে আছে, ঘোরার আগেই জানুন। তারপর সময়মতো খেতে মনে করিয়ে দেবে।</p>
      </section>

      <main className="pad stack">
        <h2 className="section-label">আপনি কে?</h2>
        <a className="role-card" href="#/p/login">
          <span className="role-icon"><Icon name="user" size={24} /></span>
          <span>
            <b>আমি রোগী</b>
            <small>প্রেসক্রিপশনের ছবি দিয়ে ওষুধ খুঁজুন</small>
          </span>
          <Icon name="next" />
        </a>
        <a className="role-card" href="#/s/login">
          <span className="role-icon"><Icon name="shop" size={24} /></span>
          <span>
            <b>আমি দোকানদার</b>
            <small>এক চাপে রোগীর খোঁজের উত্তর দিন</small>
          </span>
          <Icon name="next" />
        </a>
      </main>

    </div>
  );
}
