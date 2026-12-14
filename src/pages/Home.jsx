import { Link } from "react-router-dom";

const schoolLogo = `${import.meta.env.BASE_URL}assets/goodwill-school-logo.png`;

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Welcome to</p>
          <h1><span>Good Will Nursery</span>{" "}<strong>And Primary School</strong></h1>
          <p className="hero-motto">Shaped to Shape</p>
          <p className="hero-text">Nurturing young minds today, for a brighter tomorrow.</p>
          <div className="hero-actions">
            <Link className="button button-light" to="/about">Discover Our School <span aria-hidden="true">→</span></Link>
            <Link className="button button-outline" to="/programmes">Explore Our Programmes <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="hero-emblem">
          <div className="hero-emblem-mark">
            <img src={schoolLogo} alt="Good Will Nursery And Primary School" />
          </div>
          <p className="hero-emblem-motto">Shaped to Shape</p>
        </div>
        <svg className="hero-swoosh" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="hero-swoosh-green"
            d="M400 0H350C320 128 282 255 206 340C137 417 67 458 0 474V500H400Z"
          />
          <path
            className="hero-swoosh-red"
            d="M400 157C350 245 307 315 209 371C132 415 62 450 0 462V480C69 466 142 431 218 388C315 333 359 260 400 191Z"
          />
        </svg>
        <span className="hero-wave" aria-hidden="true" />
      </section>

      <section className="about-preview">
        <div className="about-preview-title">
          <p className="eyebrow">About Good Will Nursery And Primary School</p>
          <h2>Building a Strong Foundation</h2>
        </div>
        <p className="about-preview-copy">
          At Good Will Nursery And Primary School, we provide a safe, stimulating and caring
          environment where every child thrives. Our approach to early education
          is rooted in values, discipline and a commitment to excellence.
        </p>
        <div className="motto-card">
          <span>Our Motto</span>
          <strong>Shaped to Shape</strong>
          <i aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
