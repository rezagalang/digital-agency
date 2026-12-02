import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function HeroSection(): JSX.Element {
  return (
    <section className="relative overflow-hidden pt-20 pb-20 md:pt-32 md:pb-32">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#3563F6]/10 to-[#31C5D9]/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#101B35]/5 to-[#3563F6]/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-in fade-in slide-in-from-left-10 duration-700">
            <div className="inline-flex items-center gap-2 bg-[#3563F6]/10 text-[#3563F6] px-4 py-2 rounded-full mb-6 border border-[#3563F6]/20">
              <span className="w-2 h-2 bg-[#3563F6] rounded-full" />
              <span className="text-sm font-semibold">Selamat datang di Digital Studio</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-[#101B35] mb-6 leading-tight">
              Kami Membantu Bisnis{' '}
              <span className="bg-gradient-to-r from-[#3563F6] to-[#31C5D9] bg-clip-text text-transparent">
                Bertumbuh
              </span>{' '}
              di Era Digital
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
              Strategi, kreativitas, dan teknologi untuk membangun brand yang kuat serta
              menghasilkan pertumbuhan bisnis yang berkelanjutan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="primary">
                Mulai Konsultasi
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline">
                Lihat Portfolio
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-200">
              {[
                { number: '50+', label: 'Proyek Selesai' },
                { number: '30+', label: 'Klien Puas' },
                { number: '5+', label: 'Tahun Pengalaman' },
              ].map((stat, index) => (
                <div key={index}>
                  <p className="text-3xl font-bold text-[#3563F6]">{stat.number}</p>
                  <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-in fade-in slide-in-from-right-10 duration-700 delay-300">
            <div className="relative">
              {/* Floating cards background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#3563F6]/20 to-[#31C5D9]/20 rounded-3xl blur-2xl" />

              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
                  alt="Hero"
                  className="w-full aspect-square object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&q=80';
                  }}
                />
              </div>

              {/* Floating decoration */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs animate-bounce border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-[#31C5D9] rounded-full" />
                  <span className="font-semibold text-[#101B35]">Strategi Berbasis Data</span>
                </div>
                <p className="text-sm text-gray-600">
                  Setiap keputusan didukung oleh analytics dan research mendalam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
