export default function AboutSection(): JSX.Element {
  return (
    <section className="bg-neutral-50 py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative animate-in fade-in slide-in-from-left-10 duration-700">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
                alt="Tentang Digital Studio"
                className="w-full aspect-square object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80';
                }}
              />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-6 bg-neutral-white rounded-lg shadow-lg p-6 max-w-xs border border-neutral-100">
              <p className="text-3xl font-bold text-primary-blue mb-1">12+</p>
              <p className="text-neutral-900 font-semibold">Ahli Kreatif</p>
              <p className="text-sm text-neutral-600">Siap mewujudkan visi digital Anda</p>
            </div>
          </div>

          {/* Content */}
          <div className="animate-in fade-in slide-in-from-right-10 duration-700">
            <p className="text-primary-blue font-semibold text-sm uppercase tracking-wide mb-3">
              Tentang Kami
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
              Partner Digital untuk Masa Depan Bisnis Anda
            </h2>

            <p className="text-lg text-neutral-700 leading-relaxed mb-6">
              Digital Studio adalah agensi digital terpadu yang membantu bisnis berkembang di era
              transformasi digital. Dengan pengalaman lebih dari 5 tahun, kami telah membantu 30+
              klien mencapai tujuan bisnis mereka melalui strategi yang data-driven dan eksekusi
              yang sempurna.
            </p>

            <p className="text-lg text-neutral-700 leading-relaxed mb-8">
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
                  <p className="text-3xl font-bold text-primary-blue">{stat.number}</p>
                  <p className="text-neutral-600 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
