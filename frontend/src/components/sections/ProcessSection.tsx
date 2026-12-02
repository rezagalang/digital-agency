import { Compass, Lightbulb, Palette, Rocket } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { PROCESS_STEPS } from '@/data/content';

const iconMap: Record<string, typeof Compass> = {
  Compass,
  Lightbulb,
  Palette,
  Rocket,
};

export default function ProcessSection(): JSX.Element {
  return (
    <section className="py-16 md:py-32 bg-gradient-to-b from-white to-[#F7F8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="PROSES KERJA"
          title="Bagaimana Kami Bekerja Bersama Anda"
          subtitle="Proses yang terstruktur dan transparan untuk hasil yang maksimal"
        />

        {/* Process Timeline */}
        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, index) => {
              const IconComponent = iconMap[step.icon];
              return (
                <div key={step.id} className="relative">
                  {/* Card */}
                  <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                    {/* Step number */}
                    <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gradient-to-br from-[#3563F6] to-[#31C5D9] text-white flex items-center justify-center font-bold">
                      {step.id}
                    </div>

                    {/* Icon */}
                    <div className="mb-6 inline-flex p-3 bg-gradient-to-br from-[#3563F6]/10 to-[#31C5D9]/10 rounded-lg">
                      {IconComponent && <IconComponent className="w-6 h-6 text-[#3563F6]" />}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-[#101B35] mb-3">{step.title}</h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>

                  {/* Arrow connector */}
                  {index < PROCESS_STEPS.length - 1 && (
                    <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2 text-[#3563F6] text-2xl">
                      →
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
