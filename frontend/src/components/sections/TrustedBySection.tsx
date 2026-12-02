import { CLIENT_LOGOS } from '@/data/content';

export default function TrustedBySection(): JSX.Element {
  return (
    <section className="bg-neutral-50 py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="text-center mb-12">
          <p className="text-neutral-600 font-medium mb-2">Dipercaya oleh</p>
          <h2 className="text-3xl font-bold text-neutral-900">30+ Klien Terkemuka</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {CLIENT_LOGOS.map((client, index) => (
            <div
              key={index}
              className="animate-in fade-in slide-in-from-bottom-5 duration-700 flex items-center justify-center p-6 rounded-lg bg-neutral-white border border-neutral-100 hover:border-primary-blue hover:shadow-md transition-all duration-300 cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-primary-blue to-primary-blue/70 flex items-center justify-center mb-2">
                  <span className="text-neutral-white font-bold text-sm">{client.initials}</span>
                </div>
                <p className="text-sm font-semibold text-neutral-900">{client.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
