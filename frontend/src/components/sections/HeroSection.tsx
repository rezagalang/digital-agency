import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function HeroSection(): JSX.Element {
  return (
    <section className="relative bg-neutral-white py-20 md:py-32">
      <div className="container mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-in fade-in slide-in-from-left-10 duration-700 order-2 lg:order-1">
            <div className="mb-6">
              <span className="inline-block text-primary-blue font-semibold text-sm uppercase tracking-wide">
                Welcome to Digital Studio
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
              Kami Membantu Bisnis Bertumbuh di Era Digital
            </h1>

            <p className="text-lg text-neutral-700 mb-8 leading-relaxed max-w-lg">
              Strategi, kreativitas, dan teknologi untuk membangun brand yang kuat serta
              menghasilkan pertumbuhan bisnis yang berkelanjutan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" variant="primary" className="w-full sm:w-auto">
                Mulai Konsultasi
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Lihat Portfolio
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-neutral-200">
              {[
                { number: '50+', label: 'Proyek Selesai' },
                { number: '30+', label: 'Klien Puas' },
                { number: '5+', label: 'Tahun Pengalaman' },
              ].map((stat, index) => (
                <div key={index}>
                  <p className="text-2xl md:text-3xl font-bold text-primary-blue">{stat.number}</p>
                  <p className="text-sm text-neutral-600 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="animate-in fade-in slide-in-from-right-10 duration-700 delay-300 order-1 lg:order-2">
            <div className="relative">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
                  alt="Digital Strategy"
                  className="w-full aspect-square object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&q=80';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
