import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  rating?: number;
}

export default function TestimonialCard({
  quote,
  author,
  role,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-border rounded-lg p-8 hover-lift">
      {/* Rating */}
      {rating && (
        <div className="flex gap-1 mb-4">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} size={16} className="fill-accent text-accent" />
          ))}
        </div>
      )}

      {/* Quote */}
      <p className="text-foreground/80 italic mb-6 leading-relaxed">"{quote}"</p>

      {/* Author */}
      <div className="border-t border-border pt-4">
        <p className="font-serif font-bold text-foreground">{author}</p>
        <p className="text-sm text-foreground/60">{role}</p>
      </div>
    </div>
  );
}
