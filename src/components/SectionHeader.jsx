export default function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  return (
    <header className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <p className="text-sm font-black uppercase tracking-[0.22em] text-forest">{eyebrow}</p>
      )}
      <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-700">{description}</p>}
    </header>
  );
}
