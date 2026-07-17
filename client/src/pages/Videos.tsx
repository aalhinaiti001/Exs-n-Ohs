import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import { Play } from "lucide-react";
import PlaceholderGallery from "@/components/PlaceholderGallery";
import { AlertCircle } from "lucide-react";

interface VideoItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  duration: string;
}

export default function Videos() {
  const videos: VideoItem[] = [
    {
      id: "1",
      title: "Fashion Week Runway",
      category: "Runway",
      thumbnail: "/manus-storage/portfolio-runway-editorial_636fd286.png",
      duration: "2:45",
    },
    {
      id: "2",
      title: "Luxury Brand Campaign",
      category: "Campaign",
      thumbnail: "/manus-storage/portfolio-beauty-campaign_1e7db910.png",
      duration: "1:30",
    },
    {
      id: "3",
      title: "Behind the Scenes",
      category: "BTS",
      thumbnail: "/manus-storage/portfolio-lifestyle-elegant_0ef08309.png",
      duration: "3:20",
    },
    {
      id: "4",
      title: "Editorial Shoot",
      category: "Editorial",
      thumbnail: "/manus-storage/portfolio-runway-editorial_636fd286.png",
      duration: "2:15",
    },
    {
      id: "5",
      title: "Beauty Campaign",
      category: "Campaign",
      thumbnail: "/manus-storage/portfolio-beauty-campaign_1e7db910.png",
      duration: "1:45",
    },
    {
      id: "6",
      title: "Runway Show Highlights",
      category: "Runway",
      thumbnail: "/manus-storage/portfolio-lifestyle-elegant_0ef08309.png",
      duration: "2:30",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <HeroSection
        title="Videos & Motion"
        subtitle="Runway clips, campaign videos, and behind-the-scenes content"
        backgroundImage="/manus-storage/hero-cinematic-fashion_30a48228.png"
      />

      <section className="py-20 md:py-32">
        <div className="container">
          <div className="mb-12">
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-6 mb-8 flex gap-4">
              <AlertCircle size={24} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium mb-2">🎬 Video & Motion Content</p>
                <p className="text-sm text-foreground/70 mb-3">
                  Add runway clips, campaign videos, behind-the-scenes content, and GIF-style motion previews. Videos should be muted, loop smoothly, and showcase your professional presence.
                </p>
                <p className="text-sm text-foreground/70">
                  <strong>To add videos:</strong> Replace thumbnail images with screenshots from your videos, then update video URLs in the page code to link to YouTube/Vimeo hosted content.
                </p>
              </div>
            </div>

            <PlaceholderGallery
              title="Video Content Placeholders"
              description="Replace these thumbnail images with screenshots from your actual runway clips, campaign videos, and behind-the-scenes content."
              items={[
                { id: "1", label: "Fashion Week Runway", category: "Runway presence & movement" },
                { id: "2", label: "Luxury Brand Campaign", category: "Campaign video highlights" },
                { id: "3", label: "Behind the Scenes", category: "BTS & professional content" },
                { id: "4", label: "Editorial Shoot", category: "Editorial motion content" },
                { id: "5", label: "Beauty Campaign", category: "Beauty brand video" },
                { id: "6", label: "Runway Show Highlights", category: "Runway compilation" },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, idx) => (
              <div
                key={video.id}
                className={`group relative overflow-hidden rounded-lg aspect-video hover-lift animate-fade-in stagger-${(idx % 6) + 1}`}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300 flex items-center justify-center">
                  <Play
                    size={48}
                    className="text-white opacity-80 group-hover:opacity-100 transition-opacity"
                    fill="white"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-white text-sm font-medium">{video.title}</p>
                  <p className="text-white/70 text-xs">{video.duration}</p>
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
