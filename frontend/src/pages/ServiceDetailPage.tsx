import { Helmet } from 'react-helmet-async';
import { useParams, Navigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import { SERVICES } from '@/data/content';
import { ArrowRight } from 'lucide-react';

export default function ServiceDetailPage(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" />;
  }

  return (
    <>
      <Helmet>
        <title>{service.title} - Digital Studio</title>
        <meta name="description" content={service.description} />
      </Helmet>

      <MainLayout>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4 inline-block text-[#31C5D9] font-semibold text-sm uppercase tracking-widest">
              ← Kembali ke Layanan
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{service.title}</h1>
            <p className="text-xl text-gray-300 max-w-2xl">{service.description}</p>
          </div>
        </section>

        {/* Service Content */}
        <section className="py-16 md:py-32 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Service Details */}
            <div className="bg-gradient-to-br from-[#F7F8FC] to-white rounded-xl p-8 md:p-12 border border-gray-200 mb-12">
              <h2 className="text-3xl font-bold text-[#101B35] mb-6">Tentang Layanan Ini</h2>

              <p className="text-lg text-gray-600 leading-relaxed mb-6">{service.description}</p>

              <p className="text-lg text-gray-600 leading-relaxed">
                Layanan {service.title.toLowerCase()} kami dirancang dengan cermat untuk memberikan
                nilai maksimal bagi bisnis Anda. Dengan kombinasi expertise, teknologi terkini, dan
                pemahaman mendalam tentang market, kami siap membantu Anda mencapai tujuan digital.
              </p>
            </div>

            {/* Benefits */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-[#101B35] mb-8">Manfaat Layanan Kami</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  'Peningkatan visibilitas online yang signifikan',
                  'ROI yang terukur dan sustainable',
                  'Solusi yang disesuaikan dengan kebutuhan spesifik Anda',
                  'Tim expert yang dedicated untuk kesuksesan Anda',
                  'Dukungan dan monitoring berkelanjutan',
                  'Teknologi dan tools terkini dalam industri',
                ].map((benefit, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-[#3563F6] text-white">
                        ✓
                      </div>
                    </div>
                    <p className="text-gray-600">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-[#101B35] mb-8">Proses Kami</h2>

              <div className="space-y-4">
                {[
                  {
                    step: '01',
                    title: 'Discovery & Consultation',
                    description:
                      'Kami memahami kebutuhan, goals, dan challenges bisnis Anda melalui konsultasi mendalam.',
                  },
                  {
                    step: '02',
                    title: 'Strategy & Planning',
                    description:
                      'Membuat strategi komprehensif dan roadmap yang jelas untuk mencapai tujuan bisnis Anda.',
                  },
                  {
                    step: '03',
                    title: 'Implementation',
                    description:
                      'Eksekusi dengan profesional menggunakan best practices dan teknologi terkini.',
                  },
                  {
                    step: '04',
                    title: 'Monitoring & Optimization',
                    description:
                      'Monitoring berkelanjutan dan optimisasi untuk memastikan hasil maksimal jangka panjang.',
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 border-l-4 border-[#3563F6] hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-3xl font-bold text-[#3563F6]">{item.step}</div>
                      <div>
                        <h3 className="text-lg font-bold text-[#101B35] mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-[#3563F6] to-[#31C5D9] rounded-xl p-8 md:p-12 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">Siap Memulai?</h2>
              <p className="text-lg mb-8 text-white/90">
                Hubungi kami hari ini untuk konsultasi gratis tentang layanan{' '}
                {service.title.toLowerCase()}.
              </p>
              <Button size="lg" variant="secondary">
                Jadwalkan Konsultasi
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      </MainLayout>
    </>
  );
}
