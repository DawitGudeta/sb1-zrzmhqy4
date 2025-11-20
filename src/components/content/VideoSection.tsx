import { VideoList } from './VideoList';
import { mockVideos } from '@/data/mockData';

export function VideoSection() {
  return (
    <div className="space-y-8">
      <VideoList 
        title="Trending Now" 
        videos={mockVideos} 
      />
      <VideoList 
        title="Recently Added"
        videos={mockVideos.slice().reverse()}
      />
      <VideoList 
        title="Most Popular"
        videos={mockVideos.sort((a, b) => 
          parseInt(b.views.replace('M', '000000')) - 
          parseInt(a.views.replace('M', '000000'))
        )}
      />
    </div>
  );
}