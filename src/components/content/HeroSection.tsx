import { Play, Heart, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  return (
    <div className="relative h-[500px] bg-gradient-to-r from-purple-500 to-pink-500 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1920"
        alt="Hero background"
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40" />
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Discover Amazing Content
            </h1>
            <p className="text-lg text-white/90 mb-8">
              Watch and create amazing short videos that inspire, entertain, and connect with millions of creators worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="flex items-center gap-2 bg-white text-black hover:bg-white/90">
                <Play className="w-5 h-5" />
                Watch Now
              </Button>
              <Button variant="ghost" className="flex items-center gap-2 text-white border-2 border-white hover:bg-white/20">
                <Heart className="w-5 h-5" />
                Follow
              </Button>
              <Button variant="ghost" className="flex items-center gap-2 text-white border-2 border-white hover:bg-white/20">
                <Share2 className="w-5 h-5" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}