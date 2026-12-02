import { Helmet } from 'react-helmet-async';
import MainLayout from '@/components/layout/MainLayout';
import HeroSection from '@/components/sections/HeroSection';
import TrustStatementsSection from '@/components/sections/TrustStatementsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutSection from '@/components/sections/AboutSection';
import TargetClientsSection from '@/components/sections/TargetClientsSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import TestimonialHighlightSection from '@/components/sections/TestimonialHighlightSection';
import TrustExpertiseSection from '@/components/sections/TrustExpertiseSection';
import CaseStudiesSection from '@/components/sections/CaseStudiesSection';
import CTASection from '@/components/sections/CTASection';
import TrustedBySection from '@/components/sections/TrustedBySection';
import NewsSection from '@/components/sections/NewsSection';

export default function HomePage(): JSX.Element {
  return (
    <>
      <Helmet>
        <title>Digital Studio - Solusi Digital untuk Pertumbuhan Bisnis</title>
        <meta
          name="description"
          content="Agensi digital terpadu yang membantu bisnis bertumbuh dengan strategi, kreativitas, dan teknologi terdepan."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>

      <MainLayout>
        <HeroSection />
        <TrustStatementsSection />
        <ServicesSection />
        <AboutSection />
        <TargetClientsSection />
        <BenefitsSection />
        <TestimonialHighlightSection />
        <TrustExpertiseSection />
        <CaseStudiesSection />
        <CTASection />
        <TrustedBySection />
        <NewsSection />
      </MainLayout>
    </>
  );
}
