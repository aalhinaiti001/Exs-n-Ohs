import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import PlaceholderGallery from "@/components/PlaceholderGallery";
import { AlertCircle } from "lucide-react";

export default function Portfolio() {
  const portfolioItems = [
    {
      id: "1",
      image: "/manus-storage/portfolio-runway-editorial_636fd286.png",
      category: "Runway",
      title: "Fashion Week Show",
    },
    {
      id: "2",
      image: "/manus-storage/portfolio-beauty-campaign_1e7db910.png",
      category: "Beauty",
      title: "Luxury Beauty Campaign",
    },
    {
      id: "3",
      image: "/manus-storage/portfolio-lifestyle-elegant_0ef08309.png",
      category: "Lifestyle",
      title: "Editorial Feature",
    },
    {
      id: "4",
      image: "/manus-storage/portfolio-runway-editorial_636fd286.png",
      category: "Runway",
      title: "Couture Show",
    },
    {
      id: "5",
      image: "/manus-storage/portfolio-beauty-campaign_1e7db910.png",
      category: "Commercial",
      title: "Brand Campaign",
    },
    {
      id: "6",
      image: "/manus-storage/portfolio-lifestyle-elegant_0ef08309.png",
      category: "Swimwear",
      title: "Resort Collection",
    },
    {
      id: "7",
      image: "/manus-storage/portfolio-runway-editorial_636fd286.png",
      category: "Runway",
      title: "Designer Showcase",
    },
    {
      id: "8",
      image: "/manus-storage/portfolio-beauty-campaign_1e7db910.png",
      category: "Beauty",
      title: "Makeup Campaign",
    },
    {
      id: "9",
      image: "/manus-storage/portfolio-lifestyle-elegant_0ef08309.png",
      category: "Commercial",
      title: "Fashion Brand",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <HeroSection
        title="Editorial Portfolio"
        subtitle="A comprehensive collection of runway, editorial, and campaign work across luxury brands and publications."
        backgroundImage="/manus-storage/hero-cinematic-fashion_30a48228.png"
      />

      <section className="py-20 md:py-32">
        <div className="container">
          <div className="mb-12">
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-6 mb-8 flex gap-4">
              <AlertCircle size={24} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium mb-2">📸 Styling Direction: Daring High-Fashion Editorial</p>
                <p className="text-sm text-foreground/70 mb-3">
                  Showcase confident, sensual, and powerful imagery across lingerie-inspired, swimwear, runway, beauty, and editorial categories. All images should feel like luxury campaigns and editorial spreads—professional, elegant, and commercially viable.
                </p>
                <p className="text-sm text-foreground/70">
                  <strong>Hover over images to upload your real photos.</strong> See IMAGE_REPLACEMENT_GUIDE.md for detailed styling recommendations.
                </p>
              </div>
            </div>

            <PlaceholderGallery
              title="Portfolio Categories"
              description="Replace these placeholder images with your real portfolio photos. Each category should showcase your range and professional appeal."
              items={[
                { id: "1", label: "Runway Show", category: "High-fashion runway presence" },
                { id: "2", label: "Luxury Beauty", category: "Editorial beauty & makeup artistry" },
                { id: "3", label: "Editorial Feature", category: "Lifestyle & editorial spreads" },
                { id: "4", label: "Couture Show", category: "Designer runway experience" },
                { id: "5", label: "Brand Campaign", category: "Commercial & brand partnerships" },
                { id: "6", label: "Resort Collection", category: "Swimwear & resort wear" },
                { id: "7", label: "Designer Showcase", category: "Runway versatility" },
                { id: "8", label: "Makeup Campaign", category: "Beauty brand collaboration" },
                { id: "9", label: "Fashion Brand", category: "Commercial & lifestyle" },
              ]}
            />
          </div>
          <PortfolioGrid items={portfolioItems} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
