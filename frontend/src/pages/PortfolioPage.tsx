import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import SectionHeading from '@/components/ui/SectionHeading';
import PortfolioCard from '@/components/ui/PortfolioCard';
import { PORTFOLIO } from '@/data/content';

export default function PortfolioPage(): JSX.Element {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = ['Semua', ...new Set(PORTFOLIO.map((item) => item.category))];
  const filteredPortfolio = activeCategory
    ? PORTFOLIO.filter((item) => item.category === activeCategory)
    : PORTFOLIO;

  return (
    <>
      <Helmet>
        <title>Portfolio - Digital Studio</title>
        <meta
          name="description"
          content="Lihat portfolio proyek-proyek kami yang telah membantu klien mencapai tujuan digital mereka."
        />
      </Helmet>

      <MainLayout>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="PORTFOLIO"
              title="Proyek-Proyek Terbaik Kami"
              subtitle="Lihat bagaimana kami membantu klien mencapai tujuan digital mereka"
              centered
            />
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="py-16 md:py-32 bg-gradient-to-b from-white to-[#F7F8FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category === 'Semua' ? null : category)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                    (category === 'Semua' && activeCategory === null) || activeCategory === category
                      ? 'bg-gradient-to-r from-[#3563F6] to-[#31C5D9] text-white shadow-lg'
                      : 'bg-white text-[#101B35] border-2 border-gray-200 hover:border-[#3563F6]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPortfolio.map((project, index) => (
                <div
                  key={project.id}
                  className="animate-in fade-in slide-in-from-bottom-5 duration-500"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <PortfolioCard {...project} href={`/portfolio/${project.slug}`} />
                </div>
              ))}
            </div>

            {filteredPortfolio.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600">Tidak ada proyek untuk kategori ini.</p>
              </div>
            )}
          </div>
        </section>
      </MainLayout>
    </>
  );
}
