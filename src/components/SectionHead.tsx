type Props = {
  eyebrow: string;
  title: string;
  titleId: string;
  lead?: string;
  // For sections with a dark background.
  light?: boolean;
};

export default function SectionHead({ eyebrow, title, titleId, lead, light = false }: Props) {
  return (
    <div className="max-w-160">
      <p
        className={`mb-3.5 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase ${light ? 'text-accent-light' : 'text-accent-dark'}`}
      >
        {eyebrow}
      </p>
      <h2 id={titleId} className="text-[clamp(2rem,4.2vw,3.1rem)]">
        {title}
      </h2>
      {lead && <p className={`mt-4 text-lead ${light ? 'text-white/80' : 'text-muted'}`}>{lead}</p>}
    </div>
  );
}
