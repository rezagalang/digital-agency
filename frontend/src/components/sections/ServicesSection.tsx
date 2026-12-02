import { SERVICES } from '@/data/content';
import ServiceCard from '@/components/ui/ServiceCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function ServicesSection(): JSX.Element {
  return (
    <section className="py-16 md:py-32 bg-gradient-to-b from-white to-[#F7F8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="LAYANAN KAMI"
          title="Solusi Digital Lengkap untuk Bisnis Anda"
          subtitle="Dari strategi hingga eksekusi, kami menyediakan layanan terintegrasi untuk pertumbuhan bisnis Anda"
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="animate-in fade-in slide-in-from-bottom-5 duration-700"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <ServiceCard {...service} href={`/services/${service.slug}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
