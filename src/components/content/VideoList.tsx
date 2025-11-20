import { Video } from '@/types';
import { VideoCard } from './VideoCard';

interface VideoListProps {
  title: string;
  videos: Video[];
}

export function VideoList({ title, videos }: VideoListProps) {
  return (
    <section className="px-4">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}