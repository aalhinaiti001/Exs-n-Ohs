import { Upload, X } from "lucide-react";
import { useState } from "react";

interface ImageUploadManagerProps {
  onImageSelect?: (file: File) => void;
  placeholder: string;
  alt: string;
  category?: string;
}

export default function ImageUploadManager({
  onImageSelect,
  placeholder,
  alt,
  category,
}: ImageUploadManagerProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
        onImageSelect?.(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleClear = () => {
    setPreview(null);
  };

  return (
    <div className="relative group">
      <img
        src={preview || placeholder}
        alt={alt}
        className="w-full h-full object-cover"
      />

      {/* Overlay on hover */}
      <div
        className={`absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 cursor-pointer ${
          isDragging ? "opacity-100 bg-black/80" : ""
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload size={32} className="text-white" />
        <p className="text-white text-sm font-medium text-center px-4">
          {isDragging ? "Drop image here" : "Drag to upload or click"}
        </p>
        {category && (
          <p className="text-white/70 text-xs">{category}</p>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>

      {/* Clear button if preview exists */}
      {preview && (
        <button
          onClick={handleClear}
          className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors z-10"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
