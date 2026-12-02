import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function CTASection(): JSX.Element {
  return (
    <section className="bg-gradient-to-r from-neutral-900 to-neutral-800 text-neutral-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Siap Mengembangkan Bisnis Anda?</h2>
          <p className="text-lg text-neutral-300 mb-10 leading-relaxed">
            Diskusikan kebutuhan digital bisnis Anda bersama tim kami. Kami siap membantu mewujudkan
            visi Anda menjadi kenyataan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Jadwalkan Konsultasi
              <ArrowRight className="w-5 h-5" />
            </Button>
            <a
              href="mailto:hello@digitalstudio.com"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-neutral-white border-2 border-neutral-white rounded-base hover:bg-neutral-white hover:text-neutral-900 transition-all duration-300"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
