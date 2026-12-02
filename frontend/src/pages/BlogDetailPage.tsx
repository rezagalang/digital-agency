import { Helmet } from 'react-helmet-async';
import { useParams, Navigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import { BLOG_POSTS } from '@/data/content';
import { ArrowRight } from 'lucide-react';

export default function BlogDetailPage(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" />;
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - Digital Studio Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <MainLayout>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4 inline-block text-[#31C5D9] font-semibold text-sm uppercase tracking-widest">
              ← Kembali ke Blog
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{post.title}</h1>
            <div className="flex items-center gap-4 text-gray-300">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.category}</span>
              <span>•</span>
              <span>Oleh {post.author || 'Tim Digital Studio'}</span>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16 md:py-32 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Featured Image */}
            <div className="rounded-xl overflow-hidden shadow-xl mb-12">
              <img
                src={post.image}
                alt={post.title}
                className="w-full aspect-video object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=1200&q=80';
                }}
              />
            </div>

            {/* Article Text */}
            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-xl text-gray-600 leading-relaxed mb-8">{post.excerpt}</p>

              <h2>Pendahuluan</h2>
              <p>
                Dunia digital terus berkembang dengan pesat. Strategi yang efektif hari ini mungkin
                tidak berlaku besok. Oleh karena itu, penting untuk selalu update dan mengadaptasi
                pendekatan kita terhadap tren dan perubahan di industri.
              </p>

              <h2>Poin-Poin Penting</h2>
              <ul>
                <li>Pahami target audience Anda dengan mendalam</li>
                <li>Gunakan data dan analytics untuk membuat keputusan</li>
                <li>Test dan optimize secara berkelanjutan</li>
                <li>Fokus pada user experience dan engagement</li>
                <li>Adaptasi dengan perubahan teknologi dan trend</li>
              </ul>

              <h2>Implementasi Praktis</h2>
              <p>Untuk memulai, ada beberapa langkah praktis yang dapat Anda lakukan:</p>
              <ol>
                <li>Audit strategi digital Anda saat ini</li>
                <li>Identifikasi area yang perlu improvement</li>
                <li>Set KPI yang jelas dan terukur</li>
                <li>Implementasikan changes secara bertahap</li>
                <li>Monitor dan measure hasil secara konsisten</li>
              </ol>

              <h2>Kesimpulan</h2>
              <p>
                Kesuksesan di era digital membutuhkan kombinasi strategi yang tepat, tools yang
                sesuai, dan tim yang dedikasi. Dengan mengikuti best practices dan terus berinovasi,
                Anda dapat mencapai pertumbuhan yang sustainable untuk bisnis Anda.
              </p>
            </div>

            {/* Meta Info */}
            <div className="bg-gradient-to-br from-[#F7F8FC] to-white rounded-xl p-8 border border-gray-200 mb-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-2">
                    Kategori
                  </p>
                  <p className="text-lg font-bold text-[#101B35]">{post.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-2">
                    Penulis
                  </p>
                  <p className="text-lg font-bold text-[#101B35]">
                    {post.author || 'Tim Digital Studio'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-2">
                    Tanggal
                  </p>
                  <p className="text-lg font-bold text-[#101B35]">{post.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-2">
                    Waktu Baca
                  </p>
                  <p className="text-lg font-bold text-[#101B35]">5 min</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-[#3563F6] to-[#31C5D9] rounded-xl p-8 md:p-12 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">Butuh Bantuan?</h2>
              <p className="text-lg mb-8 text-white/90">
                Hubungi kami untuk mendiskusikan bagaimana digital strategy yang tepat dapat
                membantu bisnis Anda.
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
