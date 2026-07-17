import { AlertCircle } from "lucide-react";

interface PlaceholderGalleryProps {
  title: string;
  description: string;
  items: Array<{
    id: string;
    label: string;
    category: string;
  }>;
}

export default function PlaceholderGallery({
  title,
  description,
  items,
}: PlaceholderGalleryProps) {
  return (
    <div className="bg-accent/5 border-2 border-dashed border-accent/30 rounded-lg p-8 mb-8">
      <div className="flex gap-3 mb-4">
        <AlertCircle size={24} className="text-accent flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-serif font-bold text-lg mb-2">{title}</h3>
          <p className="text-foreground/70 text-sm mb-4">{description}</p>
        </div>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white/50 p-3 rounded-lg"
          >
            <div>
              <p className="font-medium text-sm">{item.label}</p>
              <p className="text-xs text-foreground/60">{item.category}</p>
            </div>
            <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
              Placeholder
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

