import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import { Mail, Linkedin, Instagram, Music } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    bookingType: "",
    budget: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({
      name: "",
      company: "",
      email: "",
      bookingType: "",
      budget: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <HeroSection
        title="Get in Touch"
        subtitle="Book for campaigns, runway shows, editorial features, and brand collaborations"
        backgroundImage="/manus-storage/hero-cinematic-fashion_30a48228.png"
      />

      <section className="py-20 md:py-32">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="animate-fade-in-up">
              <h2 className="text-3xl font-serif font-bold mb-8">Contact Information</h2>

              <div className="space-y-6 mb-12">
                <div>
                  <h3 className="font-serif font-bold mb-2">Email</h3>
                  <a
                    href="mailto:contact@example.com"
                    className="text-accent hover:underline flex items-center gap-2"
                  >
                    <Mail size={20} />
                    contact@example.com
                  </a>
                </div>

                <div>
                  <h3 className="font-serif font-bold mb-2">Agency</h3>
                  <p className="text-foreground/70">Elite Model Management</p>
                  <p className="text-foreground/70 text-sm">New York, USA</p>
                </div>

                <div>
                  <h3 className="font-serif font-bold mb-2">Social Media</h3>
                  <div className="flex gap-4">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:opacity-70 transition-opacity"
                    >
                      <Instagram size={24} />
                    </a>
                    <a
                      href="https://tiktok.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:opacity-70 transition-opacity"
                    >
                      <Music size={24} />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:opacity-70 transition-opacity"
                    >
                      <Linkedin size={24} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
                <p className="text-sm text-foreground/70">
                  <strong>Response Time:</strong> Typically within 24-48 hours during business days.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-in-up">
              <h2 className="text-3xl font-serif font-bold mb-8">Booking Inquiry</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Company / Agency *</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Type of Booking *</label>
                  <select
                    name="bookingType"
                    value={formData.bookingType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select booking type</option>
                    <option value="runway">Runway Show</option>
                    <option value="campaign">Campaign</option>
                    <option value="editorial">Editorial</option>
                    <option value="beauty">Beauty</option>
                    <option value="commercial">Commercial</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Budget Range</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select budget range</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k+">$50,000+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent/90 active:scale-95 transition-all duration-200"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

