import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import PortfolioGrid from "@/components/PortfolioGrid";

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
          <PortfolioGrid items={portfolioItems} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
