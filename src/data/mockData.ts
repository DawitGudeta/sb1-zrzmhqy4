import { Creator, Video } from '@/types';

export const mockCreators: Creator[] = [
  {
    id: '1',
    name: 'TechMaster',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    followers: '2.5M',
    isLive: true
  },
  {
    id: '2',
    name: 'MusicPro',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    followers: '1.8M'
  },
  {
    id: '3',
    name: 'GamingGuru',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop',
    followers: '3.1M',
    isLive: true
  },
  {
    id: '4',
    name: 'ArtistLife',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    followers: '890K'
  },
];

export const mockVideos: Video[] = [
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