interface SectionHeadingProps {
  id: string;
  number: string;
  title: string;
  note?: string;
}

export function SectionHeading({ id, number, title, note }: SectionHeadingProps) {
  return (
    <header className="section-head">
      <div>
        <span className="eyebrow">{number} / Section</span>
        <h2 id={id} className="section-head__title">
          {title}
        </h2>
      </div>
      {note && <p className="section-head__note">{note}</p>}
    </header>
  );
}
