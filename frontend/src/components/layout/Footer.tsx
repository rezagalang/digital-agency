import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2 } from 'lucide-react';
import { BRAND_NAME, BRAND_EMAIL, BRAND_PHONE, BRAND_ADDRESS } from '@/config/constants';

export default function Footer(): JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#101B35] to-[#0a0f1f] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3563F6] to-[#31C5D9] flex items-center justify-center">
                <span className="text-white font-bold text-lg">DS</span>
              </div>
              <span className="font-bold text-xl">{BRAND_NAME}</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Solusi digital terpadu untuk membantu bisnis Anda bertumbuh di era digital dengan
              strategi, kreativitas, dan teknologi terdepan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Navigasi</h4>
            <nav className="space-y-3">
              {[
                { label: 'Beranda', href: '/' },
                { label: 'Tentang Kami', href: '/about' },
                { label: 'Layanan', href: '/services' },
                { label: 'Portfolio', href: '/portfolio' },
                { label: 'Blog', href: '/blog' },
                { label: 'Kontak', href: '/contact' },
              ].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-gray-400 hover:text-[#31C5D9] transition-colors duration-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">Layanan</h4>
            <nav className="space-y-3">
              {[
                'Website Development',
                'Digital Marketing',
                'Branding & Identity',
                'UI/UX Design',
                'Search Engine Optimization',
                'Social Media Management',
              ].map((service) => (
                <Link
                  key={service}
                  to="/services"
                  className="text-gray-400 hover:text-[#31C5D9] transition-colors duration-300"
                >
                  {service}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Hubungi Kami</h4>
            <div className="space-y-4">
              <a
                href={`mailto:${BRAND_EMAIL}`}
                className="flex items-start gap-3 text-gray-400 hover:text-[#31C5D9] transition-colors duration-300"
              >
                <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>{BRAND_EMAIL}</span>
              </a>
              <a
                href={`tel:${BRAND_PHONE}`}
                className="flex items-start gap-3 text-gray-400 hover:text-[#31C5D9] transition-colors duration-300"
              >
                <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>{BRAND_PHONE}</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>{BRAND_ADDRESS}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex justify-center gap-6">
          {[
            { icon: Share2, label: 'Social' },
            { icon: Share2, label: 'Social' },
            { icon: Share2, label: 'Social' },
            { icon: Share2, label: 'Social' },
          ].map(({ icon: Icon, label }, index) => (
            <a
              key={index}
              href="#"
              aria-label={label}
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-[#3563F6] hover:border-[#3563F6] transition-all duration-300"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#0a0f1f] border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500 text-sm">
          <p>
            © {currentYear} {BRAND_NAME}. Semua hak cipta dilindungi. | Dibuat dengan ❤️ untuk
            bisnis Anda
          </p>
        </div>
      </div>
    </footer>
  );
}
