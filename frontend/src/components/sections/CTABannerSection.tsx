import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function CTABannerSection(): JSX.Element {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-[#101B35] to-[#1a2d52]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Siap Mengembangkan Bisnis Anda?
        </h2>

        <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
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
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-lg hover:bg-white hover:text-[#101B35] transition-all duration-300"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </section>
  );
}
