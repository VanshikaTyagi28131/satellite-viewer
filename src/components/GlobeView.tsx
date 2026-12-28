import { useEffect, useRef, useState } from 'react';
import { Map, NavigationControl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export default function GlobeView() {
  const target = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState('');

  useEffect(() => {
    const map = new Map({
      container: target.current!,
      center: [77.21, 28.61],
      zoom: 2,
      style: {
        version: 8,
        projection: { type: 'globe' },
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            maxzoom: 19,
            attribution: '© OpenStreetMap contributors',
          },
        },
        layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
      },
    });
    map.addControl(new NavigationControl(), 'top-left');
    map.on('mousemove', ({ lngLat }) => {
      const { lat, lng } = lngLat.wrap();
      setPosition(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    });
    return () => map.remove();
  }, []);

  return (
    <>
      <div ref={target} className="map globe" />
      <output>{position}</output>
    </>
  );
}