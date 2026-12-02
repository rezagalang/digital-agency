import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '@/data/content';
import TestimonialCard from '@/components/ui/TestimonialCard';
import SectionHeading from '@/components/ui/SectionHeading';

export default function TestimonialsSection(): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = (): void => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = (): void => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Desktop grid, mobile carousel
  return (
    <section className="py-16 md:py-32 bg-gradient-to-b from-[#F7F8FC] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="TESTIMONIAL"
          title="Apa Kata Klien Kami"
          subtitle="Kepuasan klien adalah prioritas utama kami"
        />

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="animate-in fade-in slide-in-from-bottom-5 duration-700"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden mt-12">
          <div className="mb-8">
            <TestimonialCard {...TESTIMONIALS[activeIndex]} />
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full border-2 border-[#3563F6] text-[#3563F6] hover:bg-[#3563F6] hover:text-white transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex ? 'bg-[#3563F6] w-6' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full border-2 border-[#3563F6] text-[#3563F6] hover:bg-[#3563F6] hover:text-white transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
