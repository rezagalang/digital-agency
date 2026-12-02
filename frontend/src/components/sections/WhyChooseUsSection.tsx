import { TrendingUp, Users, Settings, Target } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { WHY_CHOOSE_US } from '@/data/content';

const iconMap: Record<string, typeof TrendingUp> = {
  TrendingUp,
  Users,
  Settings,
  Target,
};

export default function WhyChooseUsSection(): JSX.Element {
  return (
    <section className="py-16 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-in fade-in slide-in-from-left-10 duration-700">
            <SectionHeading
              label="MENGAPA MEMILIH KAMI"
              title="Alasan Klien Mempercayai Digital Studio"
              centered={false}
            />

            <div className="mt-10 space-y-6">
              {WHY_CHOOSE_US.map((item, index) => {
                const IconComponent = iconMap[item.icon];
                return (
                  <div
                    key={index}
                    className="flex gap-4 p-4 rounded-lg hover:bg-[#F7F8FC] transition-colors duration-300"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#3563F6]/20 to-[#31C5D9]/20 flex items-center justify-center">
                        {IconComponent && <IconComponent className="w-6 h-6 text-[#3563F6]" />}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#101B35] mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-in fade-in slide-in-from-right-10 duration-700">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
                alt="Tim kami"
                className="w-full aspect-square object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
