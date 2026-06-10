import { useState, useCallback } from 'react';
import { AppShell } from './components/layout/AppShell';
import { ViewSkeleton } from './components/ui/Skeleton';
import { useViewTransition } from './hooks/useViewTransition';
import { MapView } from './views/MapView';
import { RegionAnalysisView } from './views/RegionAnalysisView';
import { IrarIndexView } from './views/IrarIndexView';
import { SocialImpactView } from './views/SocialImpactView';
import { ZeeSimulatorView } from './views/ZeeSimulatorView';
import type { ViewId, Region, BrazilState } from './data/mockData';
import { regions } from './data/mockData';

function App() {
  const [activeView, setActiveView] = useState<ViewId>('map');
  const [selectedRegion, setSelectedRegion] = useState<Region>(regions[0]);
  const [selectedStateId, setSelectedStateId] = useState<string | undefined>('MA');

  const { isTransitioning } = useViewTransition(activeView);

  const handleNavigate = useCallback((view: ViewId) => {
    setActiveView(view);
  }, []);

  const handleStateSelect = useCallback((state: BrazilState, region: Region | null) => {
    setSelectedStateId(state.id);
    if (region) {
      setSelectedRegion(region);
      setActiveView('region');
    }
  }, []);

  const renderView = () => {
    switch (activeView) {
      case 'map':
        return (
          <MapView
            onStateSelect={handleStateSelect}
            selectedStateId={selectedStateId}
            selectedRegionId={selectedRegion.id}
          />
        );
      case 'region':
        return <RegionAnalysisView region={selectedRegion} />;
      case 'irar':
        return <IrarIndexView />;
      case 'social':
        return <SocialImpactView />;
      case 'simulator':
        return <ZeeSimulatorView />;
      default:
        return null;
    }
  };

  return (
    <AppShell
      activeView={activeView}
      onNavigate={handleNavigate}
      activeRegion={selectedRegion}
      isTransitioning={isTransitioning}
      skeleton={<ViewSkeleton />}
    >
      {renderView()}
    </AppShell>
  );
}

export default App;
