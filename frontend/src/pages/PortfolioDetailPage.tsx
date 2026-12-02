import { Helmet } from 'react-helmet-async';
import { useParams, Navigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import { PORTFOLIO } from '@/data/content';
import { ArrowRight } from 'lucide-react';

export default function PortfolioDetailPage(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const project = PORTFOLIO.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/portfolio" />;
  }

  return (
    <>
      <Helmet>
        <title>{project.title} - Digital Studio</title>
        <meta name="description" content={project.description} />
      </Helmet>

      <MainLayout>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4 inline-block text-[#31C5D9] font-semibold text-sm uppercase tracking-widest">
              ← Kembali ke Portfolio
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{project.title}</h1>
            <p className="text-xl text-gray-300">{project.description}</p>
          </div>
        </section>

        {/* Project Content */}
        <section className="py-16 md:py-32 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Main Image */}
            <div className="rounded-xl overflow-hidden shadow-xl mb-12">
              <img
                src={project.image}
                alt={project.title}
                className="w-full aspect-video object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=1200&q=80';
                }}
              />
            </div>

            {/* Project Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-gradient-to-br from-[#F7F8FC] to-white rounded-xl p-6 border border-gray-200">
                <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-2">
                  Kategori
                </p>
                <p className="text-xl font-bold text-[#101B35]">{project.category}</p>
              </div>

              {project.technologies && (
                <div className="bg-gradient-to-br from-[#F7F8FC] to-white rounded-xl p-6 border border-gray-200">
                  <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-2">
                    Teknologi
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="inline-block bg-[#3563F6]/10 text-[#3563F6] px-3 py-1 rounded-full text-sm font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-gradient-to-br from-[#F7F8FC] to-white rounded-xl p-6 border border-gray-200">
                <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-2">
                  Status
                </p>
                <p className="text-xl font-bold text-[#31C5D9]">Selesai</p>
              </div>
            </div>

            {/* Full Description */}
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-bold text-[#101B35] mb-6">Tentang Proyek</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {project.fullDescription || project.description}
              </p>
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-red-50 to-red-100/50 rounded-xl p-8 border border-red-200">
                <h3 className="text-xl font-bold text-red-900 mb-4">🎯 Tantangan</h3>
                <p className="text-red-800 leading-relaxed">
                  Klien membutuhkan solusi digital yang dapat meningkatkan engagement, conversion,
                  dan memberikan hasil yang terukur dalam waktu singkat.
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-xl p-8 border border-green-200">
                <h3 className="text-xl font-bold text-green-900 mb-4">✓ Solusi</h3>
                <p className="text-green-800 leading-relaxed">
                  Kami mengembangkan strategi komprehensif yang menggabungkan design, development,
                  dan marketing untuk mencapai tujuan klien dengan hasil yang melampaui ekspektasi.
                </p>
              </div>
            </div>

            {/* Results */}
            <div className="bg-gradient-to-br from-[#3563F6]/10 to-[#31C5D9]/10 rounded-xl p-8 border border-[#3563F6]/20 mb-12">
              <h2 className="text-2xl font-bold text-[#101B35] mb-6">Hasil & Dampak</h2>
              <ul className="space-y-3">
                {[
                  'Peningkatan traffic organik sebesar 200%',
                  'Conversion rate meningkat 150%',
                  'User engagement naik 180%',
                  'ROI yang terukur dan sustainable',
                ].map((result, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="inline-block w-6 h-6 bg-[#3563F6] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-gray-700">{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-[#3563F6] to-[#31C5D9] rounded-xl p-8 md:p-12 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">Ingin Hasil Serupa untuk Bisnis Anda?</h2>
              <p className="text-lg mb-8 text-white/90">
                Hubungi kami untuk mendiskusikan bagaimana kami dapat membantu bisnis Anda mencapai
                tujuan digital.
              </p>
              <Button size="lg" variant="secondary">
                Hubungi Kami
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      </MainLayout>
    </>
  );
}
