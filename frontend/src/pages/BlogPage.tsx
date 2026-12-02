import { Helmet } from 'react-helmet-async';
import MainLayout from '@/components/layout/MainLayout';
import SectionHeading from '@/components/ui/SectionHeading';
import BlogCard from '@/components/ui/BlogCard';
import { BLOG_POSTS } from '@/data/content';

export default function BlogPage(): JSX.Element {
  return (
    <>
      <Helmet>
        <title>Blog - Digital Studio</title>
        <meta
          name="description"
          content="Baca artikel dan insights terbaru kami tentang digital marketing, design, dan teknologi."
        />
      </Helmet>

      <MainLayout>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="BLOG & INSIGHTS"
              title="Artikel & Tips Terbaru"
              subtitle="Pelajari strategi, tips, dan insights tentang digital marketing, design, dan teknologi"
              centered
            />
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16 md:py-32 bg-gradient-to-b from-white to-[#F7F8FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {BLOG_POSTS.map((post, index) => (
                <div
                  key={post.id}
                  className="animate-in fade-in slide-in-from-bottom-5 duration-700"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <BlogCard {...post} href={`/blog/${post.slug}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#101B35] mb-8 text-center">Kategori</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {['Semua', 'Digital Marketing', 'Web Design', 'SEO'].map((category) => (
                <button
                  key={category}
                  className="px-6 py-3 rounded-full font-semibold border-2 border-gray-200 text-[#101B35] hover:border-[#3563F6] hover:text-[#3563F6] transition-all duration-300"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>
      </MainLayout>
    </>
  );
}
