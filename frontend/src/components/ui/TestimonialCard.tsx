import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  position: string;
  company: string;
  image: string;
  text: string;
  rating: number;
}

export default function TestimonialCard({
  name,
  position,
  company,
  image,
  text,
  rating,
}: TestimonialCardProps): JSX.Element {
  return (
    <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      {/* Rating stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-[#3563F6] text-[#3563F6]" />
        ))}
      </div>

      {/* Testimonial text */}
      <p className="text-gray-600 mb-6 leading-relaxed italic">&ldquo;{text}&rdquo;</p>

      {/* Client info */}
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="w-14 h-14 rounded-full object-cover"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80';
          }}
        />
        <div>
          <p className="font-bold text-[#101B35]">{name}</p>
          <p className="text-sm text-gray-600">
            {position} at {company}
          </p>
        </div>
      </div>
    </div>
  );
}
