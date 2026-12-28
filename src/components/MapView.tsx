import { useEffect, useRef, useState } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { fromLonLat } from 'ol/proj';
import { pointer$ } from '../services/pointerService';

export default function MapView() {
  const target = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState('');

  useEffect(() => {
    const map = new Map({
      target: target.current!,
      layers: [new TileLayer({ source: new OSM() })],
      view: new View({ center: fromLonLat([77.21, 28.61]), zoom: 5 }),
    });
    const subscription = pointer$(map).subscribe(([lon, lat]) =>
      setPosition(`${lat.toFixed(4)}, ${lon.toFixed(4)}`),
    );
    return () => {
      subscription.unsubscribe();
      map.setTarget(undefined);
    };
  }, []);

  return (
    <>
      <div ref={target} className="map" />
      <output>{position}</output>
    </>
  );
}