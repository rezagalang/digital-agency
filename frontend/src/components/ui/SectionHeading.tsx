interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps): JSX.Element {
  return (
    <div className={`${centered ? 'text-center' : ''}`}>
      {label && (
        <p className="inline-block text-[#3563F6] font-semibold text-sm uppercase tracking-widest mb-3">
          {label}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl font-bold text-[#101B35] mb-4 leading-tight">{title}</h2>
      {subtitle && <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
