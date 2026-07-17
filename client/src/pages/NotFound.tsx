import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="container text-center py-20">
        <h1 className="text-7xl md:text-9xl font-serif font-bold text-accent mb-4">404</h1>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Page Not Found</h2>
        <p className="text-lg text-foreground/70 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link href="/" className="inline-block px-8 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent/90 transition-colors">
          Return Home
        </Link>
      </div>
    </div>
  );
}
