export default function TrustExpertiseSection(): JSX.Element {
  const stats = [
    { number: '50+', label: 'Proyek Selesai' },
    { number: '30+', label: 'Klien Kepercayaan' },
    { number: '5+', label: 'Tahun Pengalaman' },
    { number: '12+', label: 'Ahli Kreatif' },
  ];

  return (
    <section className="bg-neutral-50 py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary-blue font-semibold text-sm uppercase tracking-wide mb-2">
              Kepercayaan & Keahlian
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900">
              Angka-Angka yang Berbicara
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-primary-blue mb-2">
                  {stat.number}
                </p>
                <p className="text-neutral-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-lg text-neutral-700 leading-relaxed">
            Dengan pengalaman lebih dari 5 tahun di industri digital, kami telah membantu puluhan
            klien mencapai tujuan bisnis mereka melalui strategi inovatif dan eksekusi sempurna.
          </p>
        </div>
      </div>
    </section>
  );
}
