const contacts = [
  { number: "0760402960", whatsapp: "https://wa.me/256760402960" },
  { number: "0753515085", whatsapp: "https://wa.me/256753515085" },
  { number: "0746549215", whatsapp: "https://wa.me/256746549215" },
];

function openWhatsAppMessage(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const message = [
    "Hello, I would like to contact Good Will Nursery And Primary School.",
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    formData.get("phone") && `Phone: ${formData.get("phone")}`,
    formData.get("subject") && `Subject: ${formData.get("subject")}`,
    `Message: ${formData.get("message")}`,
  ].filter(Boolean).join("\n");

  window.open(
    `${contacts[1].whatsapp}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
}

export default function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <p className="eyebrow">GET IN TOUCH</p>
          <h1>Contact <span>Us</span></h1>
          <p className="contact-hero-tagline">We'd love to hear from you!</p>
          <p className="contact-hero-description">
            Whether you have a question about enrolling your child or want to learn more about our school, our team is here to help.
          </p>
        </div>
        <span className="contact-hero-wave" aria-hidden="true" />
      </section>

      <div className="contact-main">
        <section className="contact-panel contact-details" aria-labelledby="contact-details-title">
          <h2 className="contact-panel-title" id="contact-details-title">Our Contact Details</h2>
          <p className="contact-panel-intro">Choose a number to start a WhatsApp conversation with our school team.</p>
          <div className="contact-detail-list">
            {contacts.map(({ number, whatsapp }, index) => (
              <a
                className="contact-detail-link"
                href={whatsapp}
                key={number}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-detail-icon" aria-hidden="true">↗</span>
                <span className="contact-detail-copy">
                  <strong>WhatsApp {String(index + 1).padStart(2, "0")}</strong>
                  <span>{number}</span>
                </span>
                <span className="contact-detail-arrow" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
          <p className="contact-details-note">All three numbers open directly in WhatsApp.</p>
        </section>

        <section className="contact-panel contact-message" aria-labelledby="contact-message-title">
          <h2 className="contact-panel-title" id="contact-message-title">Send Us a Message</h2>
          <p className="contact-panel-intro">
            Fill in the form and we'll open WhatsApp with your message ready to send.
          </p>
          <form className="contact-form" onSubmit={openWhatsAppMessage}>
            <div className="contact-form-grid">
              <label>
                Your Name <span aria-hidden="true">*</span>
                <input name="name" autoComplete="name" placeholder="Your name" required />
              </label>
              <label>
                Your Email <span aria-hidden="true">*</span>
                <input name="email" type="email" autoComplete="email" placeholder="Your email" required />
              </label>
              <label>
                Phone Number
                <input name="phone" type="tel" autoComplete="tel" placeholder="Phone number (optional)" />
              </label>
              <label>
                Subject
                <input name="subject" placeholder="Subject (optional)" />
              </label>
              <label className="contact-message-field">
                Your Message <span aria-hidden="true">*</span>
                <textarea name="message" placeholder="How can we help?" required />
              </label>
            </div>
            <button className="contact-submit" type="submit">
              <span aria-hidden="true">↗</span> Send Message on WhatsApp
            </button>
            <p className="contact-form-note">Your message opens in WhatsApp; it is only sent when you press send there.</p>
          </form>
        </section>
      </div>

      <section className="contact-help-strip">
        <span className="contact-help-mark" aria-hidden="true">GW</span>
        <div className="contact-help-copy">
          <h2>Need immediate assistance?</h2>
          <p>Message our school team on WhatsApp. We're always happy to help.</p>
        </div>
        <a href={contacts[1].whatsapp} target="_blank" rel="noreferrer">
          <span aria-hidden="true">↗</span> Chat on WhatsApp
        </a>
      </section>
    </main>
  );
}
