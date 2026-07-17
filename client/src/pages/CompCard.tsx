import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import { Download } from "lucide-react";
import PlaceholderGallery from "@/components/PlaceholderGallery";
import { AlertCircle } from "lucide-react";

export default function CompCard() {
  const stats = [
    { label: "Height", value: "5'10\"" },
    { label: "Bust", value: "32\"" },
    { label: "Waist", value: "24\"" },
    { label: "Hips", value: "34\"" },
    { label: "Shoe Size", value: "8.5" },
    { label: "Hair Color", value: "Brunette" },
    { label: "Eye Color", value: "Hazel" },
    { label: "Dress Size", value: "XS-S" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <HeroSection
        title="Comp Card"
        subtitle="Professional model statistics and specifications"
        backgroundImage="/manus-storage/hero-cinematic-fashion_30a48228.png"
      />

      <section className="py-20 md:py-32">
        <div className="container max-w-4xl">
          <div className="mb-12 bg-accent/5 border border-accent/20 rounded-lg p-6 flex gap-4">
            <AlertCircle size={24} className="text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium mb-2">📸 Comp Card Photo</p>
              <p className="text-sm text-foreground/70">
                Replace the placeholder image with a professional headshot or full-body comp card photo. This should showcase your professional look and be suitable for agency submissions.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Image */}
            <div className="animate-fade-in-up">
              <img
                src="/manus-storage/portfolio-runway-editorial_636fd286.png"
                alt="Comp Card"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up">
              <h2 className="text-3xl font-serif font-bold mb-8">Alexandra Sterling</h2>
              <div className="grid grid-cols-2 gap-6 mb-12">
                {stats.map((stat, idx) => (
                  <div key={idx}>
                    <p className="text-sm text-foreground/60 font-medium mb-1">{stat.label}</p>
                    <p className="text-lg font-serif font-bold">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 mb-8">
                <p className="text-sm text-foreground/70 mb-4">
                  <strong>Location:</strong> New York, USA
                </p>
                <p className="text-sm text-foreground/70 mb-4">
                  <strong>Agency:</strong> Elite Model Management
                </p>
                <p className="text-sm text-foreground/70">
                  <strong>Availability:</strong> Year-round for campaigns, runway, and editorial work
                </p>
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
              >
                <Download size={20} />
                Download Comp Card (PDF)
              </a>
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-white/80 backdrop-blur-md border border-border rounded-2xl p-8">
            <h3 className="text-2xl font-serif font-bold mb-6">Additional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-serif font-bold mb-3">Languages</h4>
                <ul className="space-y-2 text-foreground/70">
                  <li>English (Native)</li>
                  <li>French (Fluent)</li>
                  <li>Spanish (Conversational)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-serif font-bold mb-3">Special Skills</h4>
                <ul className="space-y-2 text-foreground/70">
                  <li>Runway Experience</li>
                  <li>Video/Commercial</li>
                  <li>Social Media</li>
                  <li>Styling & Wardrobe</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
