interface Creator {
  id: string;
  name: string;
  avatar: string;
  followers: string;
}

const creators: Creator[] = [
  {
    id: '1',
    name: 'TechMaster',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    followers: '2.5M'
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
    followers: '3.1M'
  },
  {
    id: '4',
    name: 'ArtistLife',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    followers: '890K'
  },
    {
    id: '5',
    name: 'TechMaster',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    followers: '2.5M'
  },
  {
    id: '6',
    name: 'MusicPro',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    followers: '1.8M'
  },
  {
    id: '7',
    name: 'GamingGuru',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop',
    followers: '3.1M'
  },
  {
    id: '8',
    name: 'ArtistLife',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    followers: '890K'
  },
    {
    id: '9',
    name: 'TechMaster',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    followers: '2.5M'
  },
  {
    id: '10',
    name: 'MusicPro',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    followers: '1.8M'
  },
 
];

export function CreatorBar() {
  return (
    <div className="flex gap-4 p-4 overflow-x-auto">
      {creators.map((creator) => (
        <div key={creator.id} className="flex flex-col items-center min-w-[100px]">
          <img
            src={creator.avatar}
            alt={creator.name}
            className="w-16 h-16 rounded-full mb-2"
          />
          <h3 className="text-sm font-medium text-gray-900">{creator.name}</h3>
          <p className="text-xs text-gray-500">{creator.followers} followers</p>
        </div>
      ))}
    </div>
  );
}