import { Helmet } from 'react-helmet-async';
import MainLayout from '@/components/layout/MainLayout';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/ui/ServiceCard';
import { SERVICES } from '@/data/content';

export default function ServicesPage(): JSX.Element {
  return (
    <>
      <Helmet>
        <title>Layanan - Digital Studio</title>
        <meta
          name="description"
          content="Jelajahi layanan digital lengkap kami: Website Development, Digital Marketing, Branding, UI/UX Design, SEO, dan Social Media Management."
        />
      </Helmet>

      <MainLayout>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="LAYANAN KAMI"
              title="Solusi Digital Lengkap untuk Bisnis Anda"
              subtitle="Dari strategi hingga eksekusi, kami siap membantu pertumbuhan digital Anda"
              centered
            />
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-32 bg-gradient-to-b from-white to-[#F7F8FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

        {/* Why Our Services */}
        <section className="py-16 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="MENGAPA MEMILIH LAYANAN KAMI"
              title="Keunggulan yang Kami Tawarkan"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
              {[
                {
                  title: 'Expertise & Experience',
                  description:
                    'Tim kami memiliki pengalaman bertahun-tahun dan sertifikasi di bidangnya masing-masing.',
                },
                {
                  title: 'Custom Solutions',
                  description:
                    'Setiap solusi dirancang khusus sesuai kebutuhan unik bisnis dan target market Anda.',
                },
                {
                  title: 'Data-Driven Approach',
                  description:
                    'Kami menggunakan analytics dan research mendalam untuk setiap keputusan strategis.',
                },
                {
                  title: 'Continuous Support',
                  description:
                    'Dukungan berkelanjutan dan optimisasi setelah launch untuk hasil maksimal jangka panjang.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#F7F8FC] to-white rounded-xl p-8 border border-gray-200"
                >
                  <h3 className="text-xl font-bold text-[#101B35] mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </MainLayout>
    </>
  );
}
