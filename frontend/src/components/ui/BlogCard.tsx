interface BlogCardProps {
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
  href?: string;
}

export default function BlogCard({
  title,
  category,
  date,
  image,
  excerpt,
  href = '#',
}: BlogCardProps): JSX.Element {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#3563F6]">
      {/* Image */}
      <div className="relative overflow-hidden h-48 bg-gray-200">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=800&q=80';
          }}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
          <span className="text-[#3563F6] font-semibold">{category}</span>
          <span>•</span>
          <span>{date}</span>
        </div>

        <h3 className="text-xl font-bold text-[#101B35] mb-3 line-clamp-2 group-hover:text-[#3563F6] transition-colors duration-300">
          {title}
        </h3>

        <p className="text-gray-600 mb-5 line-clamp-2">{excerpt}</p>

        <a
          href={href}
          className="inline-flex items-center gap-2 text-[#3563F6] font-semibold hover:gap-3 transition-all duration-300"
        >
          Baca Selengkapnya
          <span className="transform group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>
        </a>
      </div>
    </div>
  );
}
