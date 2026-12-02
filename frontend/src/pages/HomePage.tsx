import { Helmet } from 'react-helmet-async';
import MainLayout from '@/components/layout/MainLayout';
import HeroSection from '@/components/sections/HeroSection';
import TrustedBySection from '@/components/sections/TrustedBySection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import BlogSection from '@/components/sections/BlogSection';
import CTABannerSection from '@/components/sections/CTABannerSection';
import ContactSection from '@/components/sections/ContactSection';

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
        <TrustedBySection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <ProcessSection />
        <PortfolioSection />
        <TestimonialsSection />
        <BlogSection />
        <CTABannerSection />
        <ContactSection />
      </MainLayout>
    </>
  );
}
