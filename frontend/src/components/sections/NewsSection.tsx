import { BLOG_POSTS } from '@/data/content';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function NewsSection(): JSX.Element {
  return (
    <section className="bg-neutral-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="text-center mb-12">
          <p className="text-primary-blue font-semibold text-sm uppercase tracking-wide mb-2">
            Blog & Insights
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900">
            Artikel & Tips Terbaru
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {BLOG_POSTS.map((post, index) => (
            <div
              key={post.id}
              className="animate-in fade-in slide-in-from-bottom-5 duration-700 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden rounded-lg mb-6 bg-neutral-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full aspect-video object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=600&q=80';
                  }}
                />
              </div>

              <div className="flex items-center gap-3 mb-3 text-sm text-neutral-600">
                <span className="font-semibold text-primary-blue">{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>

              <h3 className="text-xl font-bold text-neutral-900 mb-3 line-clamp-2 group-hover:text-primary-blue transition-colors duration-300">
                {post.title}
              </h3>

              <p className="text-neutral-600 mb-6 line-clamp-2">{post.excerpt}</p>

              <a
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-primary-blue font-semibold hover:gap-3 transition-all duration-300"
              >
                Baca Selengkapnya
                <span>→</span>
              </a>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline">
            Lihat Semua Artikel
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
