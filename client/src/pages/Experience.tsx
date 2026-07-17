import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  type: "campaign" | "show" | "editorial" | "award";
}

export default function Experience() {
  const timeline: TimelineItem[] = [
    {
      year: "2024",
      title: "Luxury Brand Campaign",
      description: "Featured in global campaign for premium luxury fashion house",
      type: "campaign",
    },
    {
      year: "2024",
      title: "Fashion Week Runway",
      description: "Walked for 5 designers during New York Fashion Week",
      type: "show",
    },
    {
      year: "2023",
      title: "Magazine Editorial",
      description: "Featured in Vogue editorial spread",
      type: "editorial",
    },
    {
      year: "2023",
      title: "Beauty Campaign",
      description: "Face of luxury beauty brand campaign",
      type: "campaign",
    },
    {
      year: "2022",
      title: "International Runway",
      description: "Walked in Milan and Paris Fashion Weeks",
      type: "show",
    },
    {
      year: "2022",
      title: "Model of the Year",
      description: "Recognized as Model of the Year by industry publication",
      type: "award",
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "campaign":
        return "bg-accent/20 text-accent";
      case "show":
        return "bg-blue-100 text-blue-700";
      case "editorial":
        return "bg-purple-100 text-purple-700";
      case "award":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <HeroSection
        title="Career Highlights"
        subtitle="Professional achievements, campaigns, and milestones"
        backgroundImage="/manus-storage/hero-cinematic-fashion_30a48228.png"
      />

      <section className="py-20 md:py-32">
        <div className="container max-w-3xl">
          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <div
                key={idx}
                className="flex gap-6 animate-fade-in-up stagger-{(idx % 6) + 1}"
              >
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-accent mt-2" />
                  {idx < timeline.length - 1 && (
                    <div className="w-0.5 h-24 bg-border mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-bold text-accent">{item.year}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                      {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
