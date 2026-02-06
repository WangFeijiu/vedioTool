import { useState } from 'react';
import Hero from './sections/Hero';
import FeatureCards from './sections/FeatureCards';
import DouyinDownloader from './sections/DouyinDownloader';
import TiktokDownloader from './sections/TiktokDownloader';
import BilibiliDownloader from './sections/BilibiliDownloader';
import AITrimmer from './sections/AITrimmer';
import Footer from './sections/Footer';

export type ActiveTab = 'home' | 'douyin' | 'tiktok' | 'bilibili' | 'aitrimmer';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'douyin':
        return <DouyinDownloader onBack={() => setActiveTab('home')} />;
      case 'tiktok':
        return <TiktokDownloader onBack={() => setActiveTab('home')} />;
      case 'bilibili':
        return <BilibiliDownloader onBack={() => setActiveTab('home')} />;
      case 'aitrimmer':
        return <AITrimmer onBack={() => setActiveTab('home')} />;
      default:
        return (
          <>
            <Hero />
            <FeatureCards onSelect={setActiveTab} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#222222]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 text-[#f5f5f5] font-semibold text-lg hover:text-gold transition-colors"
          >
            <span className="text-gold">◆</span>
            视频工具箱
          </button>
          <nav className="hidden sm:flex items-center gap-6">
            {[
              { id: 'douyin' as ActiveTab, label: '抖音下载' },
              { id: 'tiktok' as ActiveTab, label: 'TikTok下载' },
              { id: 'bilibili' as ActiveTab, label: 'B站下载' },
              { id: 'aitrimmer' as ActiveTab, label: 'AI剪辑' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm transition-colors ${
                  activeTab === item.id ? 'text-gold' : 'text-[#888888] hover:text-[#f5f5f5]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {renderContent()}
      </main>

      {/* Footer */}
      {activeTab === 'home' && <Footer />}
    </div>
  );
}

export default App;
