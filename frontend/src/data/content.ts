import { Service, Portfolio, Testimonial, BlogPost } from '@/types/index';

// Services data
export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Website Development',
    description:
      'Kami membangun website responsif dan performa tinggi yang dioptimalkan untuk konversi dan user experience terbaik.',
    icon: 'Code2',
    slug: 'website-development',
  },
  {
    id: '2',
    title: 'Digital Marketing',
    description:
      'Strategi pemasaran digital komprehensif untuk meningkatkan visibilitas, engagement, dan penjualan bisnis Anda.',
    icon: 'Zap',
    slug: 'digital-marketing',
  },
  {
    id: '3',
    title: 'Branding & Identity',
    description:
      'Ciptakan identitas brand yang kuat dan konsisten untuk membedakan bisnis Anda di pasar yang kompetitif.',
    icon: 'Palette',
    slug: 'branding-identity',
  },
  {
    id: '4',
    title: 'UI/UX Design',
    description:
      'Desain interface yang intuitif dan aesthetic untuk memberikan pengalaman pengguna yang luar biasa.',
    icon: 'Layers',
    slug: 'uiux-design',
  },
  {
    id: '5',
    title: 'Search Engine Optimization',
    description:
      'Optimisasi teknis dan konten untuk meningkatkan ranking website Anda di hasil pencarian organik.',
    icon: 'Search',
    slug: 'seo',
  },
  {
    id: '6',
    title: 'Social Media Management',
    description:
      'Kelola media sosial Anda dengan strategi konten yang menarik untuk membangun komunitas loyal.',
    icon: 'Share2',
    slug: 'social-media',
  },
];

// Portfolio data
export const PORTFOLIO: Portfolio[] = [
  {
    id: '1',
    title: 'E-Commerce Platform Nusantara',
    category: 'Website Development',
    description: 'Platform e-commerce modern dengan integrasi pembayaran lokal',
    image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=800&q=80',
    slug: 'ecommerce-nusantara',
    fullDescription:
      'Platform e-commerce komprehensif yang kami kembangkan untuk Nusantara Retail. Fitur utama termasuk integrasi pembayaran lokal, inventory management real-time, dan dashboard analytics yang powerful.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
  },
  {
    id: '2',
    title: 'Corporate Identity Redesign',
    category: 'Branding & Identity',
    description: 'Rebranding lengkap untuk perusahaan fintech terkemuka',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    slug: 'corporate-identity',
    fullDescription:
      'Kami melakukan rebranding komprehensif yang mencakup logo, color palette, typography, dan brand guidelines. Hasilnya adalah identitas visual yang modern dan memorable.',
    technologies: ['Design', 'Branding', 'UI Design'],
  },
  {
    id: '3',
    title: 'SaaS Dashboard Application',
    category: 'UI/UX Design',
    description: 'Dashboard SaaS dengan analytics dan reporting features',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    slug: 'saas-dashboard',
    fullDescription:
      'Aplikasi SaaS dengan dashboard yang intuitif dan powerful untuk analytics, reporting, dan data visualization. User experience dirancang untuk maksimum productivity.',
    technologies: ['React', 'TypeScript', 'D3.js'],
  },
  {
    id: '4',
    title: 'Digital Marketing Campaign',
    category: 'Digital Marketing',
    description: 'Kampanye digital terintegrasi dengan hasil 300% ROI',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    slug: 'digital-marketing-campaign',
    fullDescription:
      'Kampanye digital terintegrasi mencakup social media, email marketing, dan paid advertising. Strategi data-driven menghasilkan peningkatan 300% dalam ROI.',
    technologies: ['SEO', 'SEM', 'Social Media'],
  },
  {
    id: '5',
    title: 'Mobile App Development',
    category: 'Website Development',
    description: 'Aplikasi mobile native untuk iOS dan Android',
    image: 'https://images.unsplash.com/photo-1512941691920-25bda36fda6b?w=800&q=80',
    slug: 'mobile-app',
    fullDescription:
      'Aplikasi mobile native yang kami develop untuk klien startup. Aplikasi ini telah diunduh lebih dari 100,000 kali dengan rating 4.8 bintang.',
    technologies: ['React Native', 'Firebase', 'iOS', 'Android'],
  },
  {
    id: '6',
    title: 'Website Optimization Project',
    category: 'Search Engine Optimization',
    description: 'Optimisasi website menghasilkan peningkatan traffic 250%',
    image: 'https://images.unsplash.com/photo-1455849318169-8c520022f371?w=800&q=80',
    slug: 'website-optimization',
    fullDescription:
      'Proyek optimisasi komprehensif yang kami lakukan menghasilkan peningkatan organic traffic sebesar 250% dalam 6 bulan. Fokus pada technical SEO dan content optimization.',
    technologies: ['SEO', 'Analytics', 'Technical Audit'],
  },
];

// Testimonials data
export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Budi Santoso',
    position: 'CEO & Founder',
    company: 'PT Maju Jaya Teknologi',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    text: 'Digital Studio telah membantu kami meningkatkan online presence secara signifikan. Tim mereka profesional, responsif, dan hasil kerjanya melampaui ekspektasi kami.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Siti Nurhaliza',
    position: 'Marketing Manager',
    company: 'CV Kreatif Digital',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    text: 'Kampanye digital yang kami jalankan bersama Digital Studio menghasilkan ROI yang luar biasa. Sangat merekomendasikan layanan mereka untuk bisnis apapun.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Rudi Wijaya',
    position: 'Director',
    company: 'StartUp Innovate',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    text: 'Kerja sama dengan Digital Studio sangat smooth. Mereka memahami visi kami dengan baik dan mengeksekusi dengan sempurna. Jadilah partner bisnis kami yang terpercaya.',
    rating: 5,
  },
];

// Blog posts data
export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Strategi Digital Marketing di Era 2024: Tren Terbaru dan Best Practices',
    slug: 'strategi-digital-marketing-2024',
    category: 'Digital Marketing',
    date: '15 November 2024',
    image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=800&q=80',
    excerpt:
      'Pelajari strategi digital marketing terbaru yang terbukti efektif meningkatkan brand awareness dan konversi. Panduan lengkap untuk 2024.',
    author: 'Tim Digital Studio',
  },
  {
    id: '2',
    title: 'Website Design Trends 2024: Inspirasi untuk Redesign Website Anda',
    slug: 'website-design-trends-2024',
    category: 'Web Design',
    date: '10 November 2024',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    excerpt:
      'Discover tren desain website terbaru yang akan membuat bisnis Anda look lebih modern dan profesional. Inspirasi dari brand-brand top dunia.',
    author: 'Tim Digital Studio',
  },
  {
    id: '3',
    title: 'Panduan SEO Teknis: Optimisasi Website untuk Ranking Google Lebih Tinggi',
    slug: 'panduan-seo-teknis',
    category: 'SEO',
    date: '5 November 2024',
    image: 'https://images.unsplash.com/photo-1455849318169-8c520022f371?w=800&q=80',
    excerpt:
      'Panduan lengkap tentang technical SEO yang sering diabaikan tapi sangat penting untuk performa website. Tips praktis yang bisa langsung diaplikasikan.',
    author: 'Tim Digital Studio',
  },
];

// Client logos (dummy)
export const CLIENT_LOGOS = [
  { name: 'TechCorp', initials: 'TC' },
  { name: 'Innovate', initials: 'IN' },
  { name: 'Digital Plus', initials: 'DP' },
  { name: 'Growth Hub', initials: 'GH' },
  { name: 'NextGen', initials: 'NG' },
  { name: 'Digital Wave', initials: 'DW' },
];

// Process steps
export const PROCESS_STEPS = [
  {
    id: 1,
    title: 'Discovery & Consultation',
    description:
      'Kami memahami kebutuhan, goals, dan challenges bisnis Anda melalui konsultasi mendalam.',
    icon: 'Compass',
  },
  {
    id: 2,
    title: 'Strategy & Planning',
    description:
      'Membuat strategi komprehensif dan roadmap yang jelas untuk mencapai tujuan bisnis Anda.',
    icon: 'Lightbulb',
  },
  {
    id: 3,
    title: 'Design & Development',
    description:
      'Eksekusi dengan design yang beautiful dan development yang robust menggunakan best practices.',
    icon: 'Palette',
  },
  {
    id: 4,
    title: 'Launch & Optimization',
    description:
      'Peluncuran yang smooth dengan monitoring dan optimisasi berkelanjutan untuk hasil maksimal.',
    icon: 'Rocket',
  },
];

// Why choose us
export const WHY_CHOOSE_US = [
  {
    title: 'Strategi Berbasis Data',
    description:
      'Setiap keputusan kami didukung oleh data analytics dan market research yang mendalam untuk hasil optimal.',
    icon: 'TrendingUp',
  },
  {
    title: 'Tim Profesional & Berpengalaman',
    description:
      'Tim kami terdiri dari experts di berbagai bidang dengan pengalaman bertahun-tahun di industri digital.',
    icon: 'Users',
  },
  {
    title: 'Solusi Sesuai Kebutuhan',
    description:
      'Kami tidak percaya pada one-size-fits-all. Setiap solusi kami customize sesuai kebutuhan unik bisnis Anda.',
    icon: 'Settings',
  },
  {
    title: 'Fokus pada Hasil & Pertumbuhan',
    description:
      'KPI dan growth metrics yang jelas adalah prioritas kami untuk memastikan kesuksesan proyek Anda.',
    icon: 'Target',
  },
];
