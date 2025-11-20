import { Heart, MessageCircle, Share2 } from 'lucide-react';

interface Creator {
  id: string;
  name: string;
  avatar: string;
  followers: string;
  verified: boolean;
}

interface Video {
  id: string;
  title: string;
  creator: Creator;
  thumbnail: string;
  views: string;
  duration: string;
  likes: string;
  comments: string;
}

const videos: Video[] = [
  {
    id: '1',
    title: 'Amazing Dance Moves Tutorial',
    creator: {
      id: '1',
      name: 'DanceProX',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
      followers: '1.2M',
      verified: true
    },
    thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=600&fit=crop',
    views: '1.2M',
    duration: '1:30',
    likes: '45K',
    comments: '1.2K'
  },
  {
    id: '2',
    title: 'Tech Review: Latest Gadgets',
    creator: {
      id: '2',
      name: 'TechMaster',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      followers: '850K',
      verified: true
    },
    thumbnail: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=600&fit=crop',
    views: '850K',
    duration: '2:15',
    likes: '32K',
    comments: '894'
  },
  {
    id: '3',
    title: 'Cooking Masterclass',
    creator: {
      id: '3',
      name: 'ChefLife',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop',
      followers: '2.1M',
      verified: true
    },
    thumbnail: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=600&fit=crop',
    views: '2.1M',
    duration: '1:45',
    likes: '78K',
    comments: '2.3K'
  },
  {
    id: '4',
    title: 'Travel Vlog: Hidden Gems',
    creator: {
      id: '4',
      name: 'Wanderlust',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      followers: '925K',
      verified: false
    },
    thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=600&fit=crop',
    views: '925K',
    duration: '2:00',
    likes: '56K',
    comments: '1.5K'
  },
];

export function VideoGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
      {videos.map((video) => (
        <div key={video.id} className="flex flex-col bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <div className="relative">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full aspect-[9/16] object-cover rounded-t-lg"
            />
            <span className="absolute bottom-2 right-2 px-2 py-1 text-xs text-white bg-black/75 rounded">
              {video.duration}
            </span>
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
              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
                <Heart className="w-4 h-4" />
                {video.likes}
              </button>
              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
                <MessageCircle className="w-4 h-4" />
                {video.comments}
              </button>
              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}