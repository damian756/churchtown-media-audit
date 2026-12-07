/** The opening of an inner page: the deep panel with a label, the page's heading and, where it helps, one line. */
export default function SlimHero({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <section className="hero slim">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </section>
  );
}
