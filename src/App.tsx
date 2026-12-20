import { useState } from 'react';
import { AppPreviewModal } from './components/AppPreviewModal';
import { AppsShowcase } from './components/AppsShowcase';
import { ContactModal } from './components/ContactModal';
import { FeedbackModal } from './components/FeedbackModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LegalDirectory } from './components/LegalDirectory';
import { LegalPage } from './components/LegalPage';
import {
  MorphingParticleCanvas,
  type StudioMood,
} from './components/MorphingParticleCanvas';
import { Navbar } from './components/Navbar';
import { ReviewsStrip } from './components/ReviewsStrip';
import { APPS, type AppItem } from './data/apps';
import { useHashRoute } from './hooks/useHashRoute';
import { usePlayStats } from './hooks/usePlayStats';

export default function App() {
  const { route, navigate, navigateHomeSection } = useHashRoute();
  const stats = usePlayStats();
  const [activeApp, setActiveApp] = useState<AppItem>(APPS[0]);
  const [previewApp, setPreviewApp] = useState<AppItem | null>(null);
  const [mood, setMood] = useState<StudioMood>('daylight');
  const [contactOpen, setContactOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackApp, setFeedbackApp] = useState<string | undefined>(undefined);

  const openFeedback = (appName?: string) => {
    setFeedbackApp(appName);
    setFeedbackOpen(true);
  };

  const isLegalPage = route.page === 'legal';

  const cycleMood = () => {
    setMood((prev) =>
      prev === 'daylight' ? 'sunset' : prev === 'sunset' ? 'aurora' : 'daylight'
    );
  };

  return (
    <div className="relative min-h-screen bg-[#f7f8fc] text-slate-900">
      {/* 60fps Morphing Particle Icon Hologram + Interactive Constellation Backdrop */}
      <MorphingParticleCanvas
        shape={activeApp.iconKey}
        colors={activeApp.particleColors}
        mood={mood}
        dimmed={isLegalPage}
      />

      {/* Fixed editorial navigation */}
      <Navbar
        lightSurface={isLegalPage}
        onNavigateHome={navigateHomeSection}
        onOpenContact={() => setContactOpen(true)}
      />

      {isLegalPage ? (
        <LegalPage
          slug={route.slug}
          doc={route.doc}
          onNavigate={navigate}
          onBackHome={() => navigateHomeSection('apps')}
        />
      ) : (
        <main>
          <Hero
            activeApp={activeApp}
            stats={stats}
            mood={mood}
            onSelectApp={setActiveApp}
            onPreviewApp={setPreviewApp}
            onCycleMood={cycleMood}
            onScrollToSection={(sectionId) => navigateHomeSection(sectionId)}
            onOpenLegal={navigate}
          />
          <AppsShowcase
            stats={stats}
            onOpenLegal={navigate}
            onPreviewApp={setPreviewApp}
            onOpenFeedback={openFeedback}
          />
          <ReviewsStrip />
          <LegalDirectory onOpenLegal={navigate} />
        </main>
      )}

      <Footer
        onOpenLegal={navigate}
        onNavigateHome={navigateHomeSection}
      />

      <AppPreviewModal
        app={previewApp}
        downloadBadge={previewApp ? stats.perApp[previewApp.slug]?.badge : undefined}
        onClose={() => setPreviewApp(null)}
        onOpenLegal={navigate}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onOpenFeedback={() => {
          setContactOpen(false);
          openFeedback();
        }}
      />

      <FeedbackModal
        open={feedbackOpen}
        defaultAppName={feedbackApp}
        onClose={() => setFeedbackOpen(false)}
      />
    </div>
  );
}
