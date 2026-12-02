import { Helmet } from 'react-helmet-async';
import MainLayout from '@/components/layout/MainLayout';
import SectionHeading from '@/components/ui/SectionHeading';
import ContactSection from '@/components/sections/ContactSection';

export default function ContactPage(): JSX.Element {
  return (
    <>
      <Helmet>
        <title>Hubungi Kami - Digital Studio</title>
        <meta
          name="description"
          content="Hubungi Digital Studio untuk konsultasi gratis tentang kebutuhan digital bisnis Anda."
        />
      </Helmet>

      <MainLayout>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#101B35] to-[#1a2d52] text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label="HUBUNGI KAMI"
              title="Mari Kita Bicara tentang Bisnis Anda"
              subtitle="Kami siap mendengarkan ide Anda dan memberikan solusi terbaik"
              centered
            />
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </MainLayout>
    </>
  );
}
