import SectionHeading from '@/components/ui/SectionHeading';

export default function AboutSection(): JSX.Element {
  return (
    <section className="py-16 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative animate-in fade-in slide-in-from-left-10 duration-700">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
                alt="Tentang Kami"
                className="w-full aspect-square object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80';
                }}
              />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs border border-gray-100">
              <p className="text-3xl font-bold text-[#3563F6] mb-1">12+</p>
              <p className="text-[#101B35] font-semibold">Ahli Kreatif</p>
              <p className="text-sm text-gray-600">Siap mewujudkan visi digital Anda</p>
            </div>
          </div>

          {/* Content */}
          <div className="animate-in fade-in slide-in-from-right-10 duration-700">
            <SectionHeading
              label="TENTANG KAMI"
              title="Partner Digital untuk Masa Depan Bisnis Anda"
              centered={false}
            />

            <p className="text-lg text-gray-600 mt-8 leading-relaxed mb-6">
              Digital Studio adalah agensi digital terpadu yang membantu bisnis berkembang di era
              transformasi digital. Dengan pengalaman lebih dari 5 tahun, kami telah membantu 30+
              klien mencapai tujuan bisnis mereka melalui strategi yang data-driven dan eksekusi
              yang sempurna.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Tim kami terdiri dari experts di berbagai bidang - dari strategist, designer,
              developer, hingga digital marketer. Kami percaya bahwa kolaborasi yang erat dengan
              klien adalah kunci kesuksesan setiap proyek.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '50+', label: 'Proyek Selesai' },
                { number: '30+', label: 'Klien Puas' },
                { number: '5+', label: 'Tahun Pengalaman' },
                { number: '12+', label: 'Ahli Kreatif' },
              ].map((stat, index) => (
                <div key={index}>
                  <p className="text-3xl font-bold text-[#3563F6]">{stat.number}</p>
                  <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
