import { BLOG_POSTS } from '@/data/content';
import BlogCard from '@/components/ui/BlogCard';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function BlogSection(): JSX.Element {
  return (
    <section className="py-16 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="BLOG & INSIGHTS"
          title="Artikel Terbaru Kami"
          subtitle="Dapatkan insights dan tips terkini tentang digital marketing, design, dan teknologi"
        />

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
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

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Lihat Semua Artikel
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
