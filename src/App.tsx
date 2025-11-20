import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { TopicBar } from './components/content/TopicBar';
import { CreatorBar } from './components/content/CreatorBar';
import { HeroSection } from './components/content/HeroSection';
import { VideoSection } from './components/content/VideoSection';
import { SidebarProvider } from './contexts/SidebarContext';

export default function App() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 w-0">
            <TopicBar />
            <CreatorBar />
            <HeroSection />
            <VideoSection />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}