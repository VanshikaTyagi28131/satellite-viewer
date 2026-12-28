import { useState } from 'react';
import MapView from '../components/MapView';
import GlobeView from '../components/GlobeView';

export default function ViewerPage() {
  const [mode, setMode] = useState<'2D' | '3D'>('2D');

  return (
    <main>
      <div className="toolbar">
        {(['2D', '3D'] as const).map((option) => (
          <button key={option} type="button" aria-pressed={mode === option} onClick={() => setMode(option)}>
            {option}
          </button>
        ))}
      </div>
      {/* The 2D map stays mounted so it keeps its position while viewing the globe. */}
      <div className="view" hidden={mode !== '2D'}>
        <MapView />
      </div>
      {mode === '3D' && (
        <div className="view">
          <GlobeView />
        </div>
      )}
    </main>
  );
}