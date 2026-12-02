interface PortfolioCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  href?: string;
}

export default function PortfolioCard({
  title,
  category,
  description,
  image,
  href = '#',
}: PortfolioCardProps): JSX.Element {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-xl mb-5 bg-gray-200 aspect-video">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=800&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <a
            href={href}
            className="inline-flex items-center gap-2 bg-white text-[#101B35] font-semibold px-4 py-2 rounded-lg hover:bg-[#3563F6] hover:text-white transition-all duration-300"
          >
            Lihat Detail
            <span>→</span>
          </a>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-[#3563F6] uppercase tracking-wider">{category}</p>
        <h3 className="text-xl font-bold text-[#101B35] group-hover:text-[#3563F6] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
