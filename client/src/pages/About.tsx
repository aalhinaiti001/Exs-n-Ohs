import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <HeroSection
        title="About Me"
        subtitle="Professional model, brand ambassador, and creative collaborator"
        backgroundImage="/manus-storage/hero-cinematic-fashion_30a48228.png"
      />

      <section className="py-20 md:py-32">
        <div className="container max-w-3xl">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl font-serif font-bold mb-6">Professional Journey</h2>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              With over 8 years of experience in the fashion industry, I have established myself as a versatile and professional model known for editorial excellence, runway presence, and commercial viability. My career spans international runways, luxury campaigns, beauty editorials, and brand collaborations.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Represented by elite agencies across North America and Europe, I bring professionalism, reliability, and a strong work ethic to every project. My portfolio reflects collaborations with top photographers, creative directors, and luxury brands.
            </p>

            <h3 className="text-2xl font-serif font-bold mt-12 mb-4">What I Offer</h3>
            <ul className="space-y-4 text-foreground/80">
              <li className="flex gap-4">
                <span className="text-accent font-bold">•</span>
                <span><strong>Runway Excellence:</strong> Professional runway presence with experience in fashion weeks and designer shows</span>
              </li>
              <li className="flex gap-4">
                <span className="text-accent font-bold">•</span>
                <span><strong>Editorial Versatility:</strong> Adaptability across beauty, lifestyle, and commercial editorials</span>
              </li>
              <li className="flex gap-4">
                <span className="text-accent font-bold">•</span>
                <span><strong>Campaign Expertise:</strong> Experience with luxury, beauty, and lifestyle brand campaigns</span>
              </li>
              <li className="flex gap-4">
                <span className="text-accent font-bold">•</span>
                <span><strong>Professional Reliability:</strong> Punctual, prepared, and collaborative on every shoot</span>
              </li>
              <li className="flex gap-4">
                <span className="text-accent font-bold">•</span>
                <span><strong>Brand Positioning:</strong> Strong personal brand aligned with luxury and editorial aesthetics</span>
              </li>
            </ul>

            <h3 className="text-2xl font-serif font-bold mt-12 mb-4">Specializations</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Runway",
                "Editorial",
                "Beauty",
                "Luxury Campaigns",
                "Commercial",
                "Swimwear",
                "Lifestyle",
                "E-commerce",
                "Social Media",
              ].map((spec, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 bg-accent/10 text-accent rounded-lg font-medium text-center"
                >
                  {spec}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
