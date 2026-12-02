export default function BenefitsSection(): JSX.Element {
  const benefits = [
    {
      title: 'Meningkatkan Visibilitas Digital',
      description: 'Tingkatkan online presence Anda dengan strategi digital yang proven',
    },
    {
      title: 'Memperkuat Identitas Brand',
      description: 'Bangun brand yang kuat dan memorable di benak konsumen',
    },
    {
      title: 'Menghasilkan Prospek Berkualitas',
      description: 'Dapatkan leads qualified yang siap untuk konversi',
    },
    {
      title: 'Mengoptimalkan Pertumbuhan Bisnis',
      description: 'Capai target revenue dengan strategi yang terukur dan efisien',
    },
  ];

  return (
    <section className="bg-neutral-50 py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="text-center mb-12">
          <p className="text-primary-blue font-semibold text-sm uppercase tracking-wide mb-2">
            Manfaat Bekerja Sama
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900">
            Apa yang Anda Dapatkan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="animate-in fade-in slide-in-from-bottom-5 duration-700 flex gap-6"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-blue text-neutral-white">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{benefit.title}</h3>
                <p className="text-neutral-600">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
