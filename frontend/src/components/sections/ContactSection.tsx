import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import { BRAND_EMAIL, BRAND_PHONE, BRAND_ADDRESS } from '@/config/constants';

const contactSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(10, 'Nomor telepon tidak valid'),
  service: z.string().min(1, 'Pilih layanan'),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactSection(): JSX.Element {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData): Promise<void> => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form submitted:', data);
    setIsSubmitted(true);
    reset();
    setIsLoading(false);

    // Reset success state after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section className="py-16 md:py-32 bg-gradient-to-b from-[#F7F8FC] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="HUBUNGI KAMI"
          title="Mari Kita Ciptakan Sesuatu yang Luar Biasa"
          subtitle="Kami siap mendengarkan ide Anda dan memberikan solusi terbaik"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-16">
          {/* Contact Info */}
          <div className="space-y-8">
            {[
              {
                icon: Mail,
                title: 'Email',
                value: BRAND_EMAIL,
                href: `mailto:${BRAND_EMAIL}`,
              },
              {
                icon: Phone,
                title: 'Telepon',
                value: BRAND_PHONE,
                href: `tel:${BRAND_PHONE}`,
              },
              {
                icon: MapPin,
                title: 'Alamat',
                value: BRAND_ADDRESS,
                href: '#',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <a key={index} href={item.href} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-[#3563F6]/20 to-[#31C5D9]/20 flex items-center justify-center group-hover:from-[#3563F6] group-hover:to-[#31C5D9] transition-all duration-300">
                    <Icon className="w-6 h-6 text-[#3563F6] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#101B35]">{item.title}</p>
                    <p className="text-gray-600 text-sm hover:text-[#3563F6] transition-colors duration-300">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {isSubmitted ? (
              <div className="bg-gradient-to-br from-[#31C5D9] to-[#3563F6] rounded-xl p-12 text-white text-center animate-in fade-in duration-500">
                <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Terima Kasih!</h3>
                <p className="text-white/90">
                  Pesan Anda telah diterima. Tim kami akan menghubungi Anda dalam waktu 24 jam.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-[#101B35] mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      placeholder="Masukkan nama Anda"
                      {...register('name')}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#3563F6] focus:ring-2 focus:ring-[#3563F6]/20 outline-none transition-all duration-300"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-[#101B35] mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      {...register('email')}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#3563F6] focus:ring-2 focus:ring-[#3563F6]/20 outline-none transition-all duration-300"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-[#101B35] mb-2">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      placeholder="+62 (21) 1234-5678"
                      {...register('phone')}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#3563F6] focus:ring-2 focus:ring-[#3563F6]/20 outline-none transition-all duration-300"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-sm font-semibold text-[#101B35] mb-2">
                      Layanan
                    </label>
                    <select
                      {...register('service')}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#3563F6] focus:ring-2 focus:ring-[#3563F6]/20 outline-none transition-all duration-300 bg-white"
                    >
                      <option value="">Pilih layanan...</option>
                      <option value="website-development">Website Development</option>
                      <option value="digital-marketing">Digital Marketing</option>
                      <option value="branding">Branding & Identity</option>
                      <option value="ui-ux">UI/UX Design</option>
                      <option value="seo">Search Engine Optimization</option>
                      <option value="social-media">Social Media Management</option>
                    </select>
                    {errors.service && (
                      <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#101B35] mb-2">Pesan</label>
                  <textarea
                    placeholder="Ceritakan kebutuhan Anda..."
                    rows={5}
                    {...register('message')}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#3563F6] focus:ring-2 focus:ring-[#3563F6]/20 outline-none transition-all duration-300 resize-none"
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  variant="primary"
                  className="w-full"
                  isLoading={isLoading}
                  disabled={isLoading}
                >
                  Kirim Pesan
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
