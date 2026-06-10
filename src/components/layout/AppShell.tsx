import type { ReactNode } from 'react';
import type { ViewId, Region } from '../../data/mockData';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ParticlesBackground } from '../ui/ParticlesBackground';

interface AppShellProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  activeRegion: Region;
  children: ReactNode;
  isTransitioning?: boolean;
  skeleton?: ReactNode;
}

export function AppShell({ activeView, onNavigate, activeRegion, children, isTransitioning, skeleton }: AppShellProps) {
  return (
    <>
      <ParticlesBackground />
      <div className="app-shell">
        <Sidebar activeView={activeView} onNavigate={onNavigate} activeRegion={activeRegion} />
        <div className="app-main">
          <Header activeView={activeView} />
          <main className="app-content">
            {isTransitioning && skeleton}
            <div className={isTransitioning ? '' : 'view-enter'} style={{ opacity: isTransitioning ? 0.3 : 1, transition: 'opacity 0.3s' }}>
              {children}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
