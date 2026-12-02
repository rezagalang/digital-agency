export default function TargetClientsSection(): JSX.Element {
  const segments = [
    {
      title: 'Startup & UMKM',
      description: 'Solusi digital terjangkau untuk bisnis yang baru berkembang',
      icon: '🚀',
    },
    {
      title: 'Bisnis Berkembang',
      description: 'Strategi scaling dan optimisasi untuk pertumbuhan eksponensial',
      icon: '📈',
    },
    {
      title: 'Perusahaan Korporasi',
      description: 'Transformasi digital komprehensif untuk enterprise level',
      icon: '🏢',
    },
  ];

  return (
    <section className="bg-neutral-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="text-center mb-12">
          <p className="text-primary-blue font-semibold text-sm uppercase tracking-wide mb-2">
            Target Pasar Kami
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900">Siapa Klien Kami</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="animate-in fade-in slide-in-from-bottom-5 duration-700 p-8 rounded-lg border border-neutral-100 hover:border-primary-blue hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4">{segment.icon}</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">{segment.title}</h3>
              <p className="text-neutral-600">{segment.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
