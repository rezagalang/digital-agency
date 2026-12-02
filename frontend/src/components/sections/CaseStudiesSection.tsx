import { PORTFOLIO } from '@/data/content';

export default function CaseStudiesSection(): JSX.Element {
  const caseStudies = PORTFOLIO.slice(0, 3);

  return (
    <section className="bg-neutral-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="text-center mb-12">
          <p className="text-primary-blue font-semibold text-sm uppercase tracking-wide mb-2">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900">
            Studi Kasus & Kesuksesan Klien
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((project, index) => (
            <div
              key={project.id}
              className="animate-in fade-in slide-in-from-bottom-5 duration-700 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full aspect-video object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&q=80';
                  }}
                />
              </div>
              <p className="text-sm font-semibold text-primary-blue uppercase tracking-wide mb-2">
                {project.category}
              </p>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">{project.title}</h3>
              <p className="text-neutral-600">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
