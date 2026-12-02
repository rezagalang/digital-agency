import { SERVICES } from '@/data/content';
import { LucideIcon, Code2, Zap, Palette, Layers, Search, Share2 } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Zap,
  Palette,
  Layers,
  Search,
  Share2,
};

export default function ServicesSection(): JSX.Element {
  return (
    <section className="bg-neutral-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="text-center mb-12">
          <p className="text-primary-blue font-semibold text-sm uppercase tracking-wide mb-2">
            Layanan Kami
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Solusi Digital Lengkap
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Dari strategi hingga eksekusi, kami menyediakan layanan terintegrasi untuk pertumbuhan
            bisnis Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="animate-in fade-in slide-in-from-bottom-5 duration-700 group p-8 rounded-lg border border-neutral-100 hover:border-primary-blue hover:shadow-lg transition-all duration-300 bg-neutral-white"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6 inline-flex p-4 bg-primary-blue/10 rounded-lg group-hover:bg-primary-blue/20 transition-colors duration-300">
                  {IconComponent && <IconComponent className="w-6 h-6 text-primary-blue" />}
                </div>

                <h3 className="text-xl font-bold text-neutral-900 mb-3">{service.title}</h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">{service.description}</p>

                <a
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-primary-blue font-semibold hover:gap-3 transition-all duration-300"
                >
                  Pelajari Lebih Lanjut
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
