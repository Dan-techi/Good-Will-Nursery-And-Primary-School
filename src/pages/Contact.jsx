const contacts = [
  { number: "0760402960", tel: "+256760402960" },
  {
    number: "0753515085",
    tel: "+256753515085",
    whatsapp: "https://wa.me/256753515085",
  },
  { number: "0746549215", tel: "+256746549215" },
];

export default function Contact() {
  return (
    <main className="school-info-page contact-page">
      <section className="page-hero contact-hero">
        <div className="contact-hero-copy">
          <p className="eyebrow">CONTACT GOOD WILL</p>
          <h1>We'd love to hear from you.</h1>
          <p className="contact-hero-description">
            Whether you have a question about admissions or school life, our team is ready to help.
          </p>
          <a className="contact-hero-link" href={`tel:${contacts[0].tel}`}>
            Call the school <span aria-hidden="true">→</span>
          </a>
        </div>
        <aside className="contact-hero-panel">
          <span className="contact-hero-kicker">GOOD WILL NURSERY AND PRIMARY SCHOOL</span>
          <span className="contact-hero-mark" aria-hidden="true">GW</span>
          <h2>Here to help</h2>
          <p>Get in touch with our school team. We look forward to speaking with you.</p>
          <span className="contact-hero-motto">Shaped to Shape</span>
        </aside>
      </section>
      <section className="school-info-content contact-content" id="contact-options">
        <div className="contact-heading">
          <div>
            <p className="eyebrow">DIRECT CONTACT</p>
            <h2>Choose how to connect</h2>
          </div>
          <p>Call any of our school numbers. The second line is also available on WhatsApp.</p>
        </div>
        <div className="contact-grid">
          {contacts.map(({ number, tel, whatsapp }, index) => (
            <article className={`contact-card${whatsapp ? " contact-card-featured" : ""}`} key={number}>
              <div className="contact-card-top">
                <span className="contact-card-index">{String(index + 1).padStart(2, "0")}</span>
                <p className="contact-card-label">{whatsapp ? "CALL OR WHATSAPP" : "SCHOOL PHONE"}</p>
              </div>
              <a className="contact-phone" href={`tel:${tel}`}>{number}</a>
              <p className="contact-card-description">Speak directly with the school team.</p>
              <div className="contact-card-actions">
                <a className="contact-call" href={`tel:${tel}`}>
                  Call now <span aria-hidden="true">→</span>
                </a>
                {whatsapp && (
                  <a
                    className="contact-whatsapp"
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
