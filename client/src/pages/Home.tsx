import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProfileSection from "@/components/ProfileSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import StatsCard from "@/components/StatsCard";
import TestimonialCard from "@/components/TestimonialCard";
import PlaceholderGallery from "@/components/PlaceholderGallery";
import { AlertCircle } from "lucide-react";

export default function Home() {
  const portfolioItems = [
    {
      id: "1",
      image: "/manus-storage/portfolio-runway-editorial_636fd286.png",
      category: "Runway",
      title: "Fashion Week",
    },
    {
      id: "2",
      image: "/manus-storage/portfolio-beauty-campaign_1e7db910.png",
      category: "Beauty",
      title: "Luxury Beauty",
    },
    {
      id: "3",
      image: "/manus-storage/portfolio-lifestyle-elegant_0ef08309.png",
      category: "Lifestyle",
      title: "Editorial",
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
  ];

  const testimonials = [
    {
      quote: "A true professional with exceptional presence and versatility.",
      author: "Sarah Mitchell",
      role: "Lead Photographer",
      rating: 5,
    },
    {
      quote: "Outstanding work on our luxury campaign. Highly recommended.",
      author: "James Chen",
      role: "Creative Director",
      rating: 5,
    },
    {
      quote: "Consistently delivers excellence on every project.",
      author: "Emma Rodriguez",
      role: "Fashion Editor",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <HeroSection
        title="Runway. Editorial. Campaigns."
        subtitle="Premium fashion model portfolio showcasing editorial excellence, professional credibility, and commercial viability."
        backgroundImage="/manus-storage/hero-cinematic-fashion_30a48228.png"
        ctaButtons={[
          { label: "View Portfolio", href: "/portfolio", variant: "primary" },
          { label: "Book Now", href: "/contact", variant: "secondary" },
        ]}
      />

      {/* Professional Profile */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/20">
        <div className="container">
          <div className="mb-12 bg-accent/5 border border-accent/20 rounded-lg p-6 flex gap-4">
            <AlertCircle size={24} className="text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium mb-2">📸 Replace Placeholder Images</p>
              <p className="text-sm text-foreground/70">
                Hover over any image in the portfolio grid below to upload your real photos. The site is fully editable—just drag and drop your model photos to replace placeholders.
              </p>
            </div>
          </div>
          <ProfileSection
            name="Alexandra Sterling"
            location="New York, USA"
            bio="Internationally recognized fashion model with 8+ years of experience in runway, editorial, and luxury campaigns. Represented by top agencies across North America and Europe. Specializing in high-fashion editorial, luxury brands, and runway shows."
            agencyStatus="Represented by Elite Model Management"
            experience="8+ Years"
            specialties={[
              "Runway",
              "Editorial",
              "Beauty",
              "Luxury Campaigns",
              "Commercial",
              "Swimwear",
            ]}
          />
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="mb-16 text-center animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Featured Work
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              A curated selection of editorial, runway, and campaign work across luxury brands and publications.
            </p>
          </div>
          <PortfolioGrid items={portfolioItems} />
        </div>
      </section>

      {/* Model Stats */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="mb-12 text-center animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Model Statistics
            </h2>
          </div>
          <StatsCard
            stats={[
              { label: "Height", value: "5'10\"" },
              { label: "Bust", value: "32\"" },
              { label: "Waist", value: "24\"" },
              { label: "Hips", value: "34\"" },
            ]}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="mb-16 text-center animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Professional Endorsements
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Trusted by photographers, agencies, brands, and creative directors worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="animate-fade-in stagger-{idx + 1}">
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-accent/10 to-accent/5">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 animate-fade-in-up">
            Ready to Collaborate?
          </h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto animate-fade-in-up">
            Book for campaigns, runway shows, editorial features, and brand collaborations.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-accent text-white font-medium rounded-lg hover:bg-accent/90 active:scale-95 transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
