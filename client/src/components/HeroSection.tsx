interface HeroSectionProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  ctaButtons?: Array<{ label: string; href: string; variant?: "primary" | "secondary" }>;
}

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
  ctaButtons,
}: HeroSectionProps) {
  return (
    <section className="relative w-full h-screen overflow-hidden pt-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="container max-w-3xl text-center text-white animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-lg md:text-xl font-light mb-8 opacity-90 max-w-2xl mx-auto">
            {subtitle}
          </p>

          {/* CTA Buttons */}
          {ctaButtons && ctaButtons.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {ctaButtons.map((btn, idx) => (
                <a
                  key={idx}
                  href={btn.href}
                  className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
                    btn.variant === "secondary"
                      ? "bg-white/20 backdrop-blur-sm hover:bg-white/30 border border-white/30"
                      : "bg-accent text-background hover:bg-accent/90 active:scale-95"
                  }`}
                >
                  {btn.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
