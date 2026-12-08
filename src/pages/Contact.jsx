const contacts = [
  { number: "0760402960", whatsapp: "https://wa.me/256760402960" },
  { number: "0753515085", whatsapp: "https://wa.me/256753515085" },
  { number: "0746549215", whatsapp: "https://wa.me/256746549215" },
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
          <a
            className="contact-hero-link"
            href={contacts[0].whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Message us on WhatsApp <span aria-hidden="true">→</span>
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
          <p>Choose any number to start a WhatsApp conversation with the school.</p>
        </div>
        <div className="contact-grid">
          {contacts.map(({ number, whatsapp }, index) => (
            <article className={`contact-card${index === 1 ? " contact-card-featured" : ""}`} key={number}>
              <div className="contact-card-top">
                <span className="contact-card-index">{String(index + 1).padStart(2, "0")}</span>
                <p className="contact-card-label">WHATSAPP CONTACT</p>
              </div>
              <a className="contact-phone" href={whatsapp} target="_blank" rel="noreferrer">{number}</a>
              <p className="contact-card-description">Tap to start a WhatsApp chat with the school.</p>
              <div className="contact-card-actions">
                <a
                  className="contact-whatsapp"
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  Message on WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
