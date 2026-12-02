export default function TrustStatementsSection(): JSX.Element {
  const statements = [
    'Strategi berbasis data dan riset mendalam',
    'Tim ahli berpengalaman di berbagai bidang digital',
    'Fokus pada hasil terukur dan ROI',
    'Pendekatan personal untuk setiap klien',
  ];

  return (
    <section className="bg-neutral-50 py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statements.map((statement, index) => (
            <div
              key={index}
              className="animate-in fade-in slide-in-from-bottom-5 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 mt-1">
                  <svg
                    className="w-full h-full text-primary-blue"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-neutral-700 font-medium">{statement}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
