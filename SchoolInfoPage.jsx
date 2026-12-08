export default function SchoolInfoPage({ eyebrow, title, description }) {
  return (
    <main className="school-info-page">
      <section className="page-hero">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
      <section className="school-info-content">
        <p>More information will be added soon.</p>
      </section>
    </main>
  );
}
