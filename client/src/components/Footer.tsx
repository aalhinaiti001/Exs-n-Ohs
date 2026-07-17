import { Link } from "wouter";
import { Instagram, Linkedin, Mail, Music } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img
              src="/manus-storage/logo-rose-mark_2c720843.png"
              alt="Logo"
              className="w-8 h-8 mb-4 invert"
            />
            <p className="text-sm opacity-70">
              Premium fashion model portfolio and professional booking platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/portfolio" className="opacity-70 hover:opacity-100 transition-opacity">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-70 hover:opacity-100 transition-opacity">
                  About
                </Link>
              </li>
              <li>
                <Link href="/experience" className="opacity-70 hover:opacity-100 transition-opacity">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/comp-card" className="opacity-70 hover:opacity-100 transition-opacity">
                  Comp Card
                </Link>
              </li>
            </ul>
          </div>

          {/* Professional */}
          <div>
            <h3 className="font-serif font-bold mb-4">Professional</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/videos" className="opacity-70 hover:opacity-100 transition-opacity">
                  Videos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-70 hover:opacity-100 transition-opacity">
                  Book Now
                </Link>
              </li>
              <li>
                <a href="#" className="opacity-70 hover:opacity-100 transition-opacity">
                  Press Kit
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-serif font-bold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                <Music size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:contact@example.com"
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-70">
          <p>&copy; {currentYear} Premium Fashion Model Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
