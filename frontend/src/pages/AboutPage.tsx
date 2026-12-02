import { Helmet } from 'react-helmet-async';
import MainLayout from '@/components/layout/MainLayout';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function AboutPage(): JSX.Element {
  return (
    <>
      <Helmet>
        <title>Tentang Kami - Digital Studio</title>
        <meta
          name="description"
          content="Pelajari lebih lanjut tentang Digital Studio, tim ahli kami, dan komitmen kami terhadap kesuksesan bisnis Anda."
        />
      </Helmet>

      <MainLayout>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="TENTANG KAMI"
              title="Siapa Kami dan Apa yang Kami Lakukan"
              subtitle="Membangun masa depan digital bersama klien-klien kami"
              centered
            />
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-[#3563F6]/10 to-[#31C5D9]/10 rounded-xl p-8 border border-[#3563F6]/20">
                <h3 className="text-2xl font-bold text-[#101B35] mb-4">Misi Kami</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Menyediakan solusi digital berkualitas tinggi yang membantu bisnis bertransformasi
                  dan berkembang pesat di era digital. Kami berkomitmen untuk memberikan hasil yang
                  melebihi ekspektasi klien kami.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Dengan pendekatan yang strategis dan inovatif, kami menciptakan solusi digital
                  yang tidak hanya indah secara visual, tetapi juga menghasilkan pertumbuhan bisnis
                  yang terukur.
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#101B35]/10 to-[#3563F6]/10 rounded-xl p-8 border border-[#101B35]/20">
                <h3 className="text-2xl font-bold text-[#101B35] mb-4">Visi Kami</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Menjadi agensi digital terpercaya yang menjadi partner strategis untuk
                  bisnis-bisnis di seluruh Indonesia dalam mencapai tujuan digital mereka.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Kami percaya bahwa teknologi dan kreativitas yang tepat dapat mengubah cara bisnis
                  beroperasi dan berinteraksi dengan pelanggan mereka.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team & Values */}
        <section className="py-16 md:py-32 bg-gradient-to-b from-[#F7F8FC] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="TIM KAMI"
              title="Para Ahli yang Berdedikasi"
              subtitle="Tim multidisiplin kami terdiri dari experts yang passionate tentang digital"
            />

            {/* Core Values */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-[#101B35] mb-8 text-center">
                Nilai-Nilai Inti Kami
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: 'Integritas',
                    description:
                      'Kami berkomitmen pada transparansi dan kejujuran dalam setiap interaksi',
                  },
                  {
                    title: 'Inovasi',
                    description:
                      'Terus berinovasi dan mengadopsi teknologi terbaru untuk solusi terbaik',
                  },
                  {
                    title: 'Kolaborasi',
                    description:
                      'Bekerja sama erat dengan klien untuk memahami dan mencapai tujuan bersama',
                  },
                  {
                    title: 'Keunggulan',
                    description:
                      'Memberikan hasil berkualitas tinggi yang melampaui ekspektasi klien',
                  },
                ].map((value, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                  >
                    <h4 className="text-lg font-bold text-[#101B35] mb-3">{value.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Mari Berkerjasama dengan Kami</h2>
            <p className="text-xl text-gray-300 mb-10">
              Hubungi tim kami hari ini untuk memulai transformasi digital bisnis Anda.
            </p>
            <Button size="lg" variant="secondary">
              Hubungi Kami
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </section>
      </MainLayout>
    </>
  );
}
