import { CLIENT_LOGOS } from '@/data/content';

export default function TrustedBySection(): JSX.Element {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-[#F7F8FC] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gray-600 font-medium mb-2">Dipercaya oleh</p>
          <h2 className="text-2xl font-bold text-[#101B35]">30+ Klien Terkemuka</h2>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {CLIENT_LOGOS.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 rounded-lg bg-white border border-gray-200 hover:border-[#3563F6] hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-[#3563F6] to-[#31C5D9] flex items-center justify-center mb-2">
                  <span className="text-white font-bold text-sm">{client.initials}</span>
                </div>
                <p className="text-sm font-semibold text-[#101B35]">{client.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
