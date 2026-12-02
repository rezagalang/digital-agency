import { LucideIcon, Code2, Zap, Palette, Layers, Search, Share2 } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href?: string;
}

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Zap,
  Palette,
  Layers,
  Search,
  Share2,
};

export default function ServiceCard({
  title,
  description,
  icon,
  href = '#',
}: ServiceCardProps): JSX.Element {
  const IconComponent = iconMap[icon];

  return (
    <div className="group bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#3563F6]">
      <div className="mb-5 inline-flex p-3 bg-gradient-to-br from-[#101B35]/10 to-[#3563F6]/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
        {IconComponent && <IconComponent className="text-[#3563F6] w-6 h-6" />}
      </div>

      <h3 className="text-xl font-bold text-[#101B35] mb-3">{title}</h3>
      <p className="text-gray-600 mb-5 leading-relaxed">{description}</p>

      <a
        href={href}
        className="inline-flex items-center gap-2 text-[#3563F6] font-semibold hover:gap-3 transition-all duration-300"
      >
        Pelajari Lebih Lanjut
        <span className="transform group-hover:translate-x-1 transition-transform duration-300">
          →
        </span>
      </a>
    </div>
  );
}
