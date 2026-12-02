export default function TestimonialHighlightSection(): JSX.Element {
  return (
    <section className="bg-primary-blue text-neutral-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <svg
              className="w-12 h-12 mx-auto text-neutral-white/50"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.4-5-7-5s-7 3.75-7 5c0 6-2 7-2 8s.5 4 7 4c6.5 0 7 0 7-4s.5-7-7-7c-4.3 0-7 .9-7 4" />
            </svg>
          </div>
          <blockquote className="text-2xl md:text-3xl font-semibold mb-6 leading-relaxed">
            &ldquo;Tim Digital Studio membantu kami meningkatkan online presence secara signifikan.
            Hasil yang mereka capai melampaui ekspektasi kami.&rdquo;
          </blockquote>
          <div>
            <p className="font-semibold text-lg">Budi Santoso</p>
            <p className="text-neutral-white/80">CEO & Founder, PT Maju Jaya Teknologi</p>
          </div>
        </div>
      </div>
    </section>
  );
}
