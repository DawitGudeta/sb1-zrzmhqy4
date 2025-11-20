import { Heart, MessageCircle, Share2, ShoppingCart } from 'lucide-react';
import { Video } from '@/types';
import { VideoActionButton } from '@/components/ui/VideoActionButton';

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <div className="flex flex-col bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="relative group">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full aspect-[9/16] object-cover rounded-t-lg"
        />
        <span className="absolute bottom-2 right-2 px-2 py-1 text-xs text-white bg-black/75 rounded">
          {video.duration}
        </span>
        <button 
          className="absolute top-2 right-2 p-2 bg-white/90 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          title="Add to cart"
        >
          <ShoppingCart className="w-4 h-4 text-gray-900" />
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex items-start gap-3">
          <img
            src={video.creator.avatar}
            alt={video.creator.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate">
              {video.title}
            </h3>
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <span className="truncate">{video.creator.name}</span>
              {video.creator.verified && (
                <span className="inline-block w-4 h-4 bg-blue-500 text-white rounded-full text-xs flex items-center justify-center">
                  ✓
                </span>
              )}
            </div>
            <div className="text-sm text-gray-500">
              {video.views} views
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <VideoActionButton 
            icon={Heart} 
            count={video.likes} 
          />
          <VideoActionButton 
            icon={MessageCircle} 
            count={video.comments} 
          />
          <VideoActionButton 
            icon={Share2} 
            label="Share" 
          />
          <VideoActionButton 
            icon={ShoppingCart} 
            label="Buy" 
            className="text-blue-600 hover:text-blue-700"
          />
        </div>
      </div>
    </div>
  );
}