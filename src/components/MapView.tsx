import { useEffect, useRef, useState } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import WebGLTileLayer from 'ol/layer/WebGLTile';
import OSM from 'ol/source/OSM';
import GeoTIFF from 'ol/source/GeoTIFF';
import { fromLonLat, get as getProjection, transformExtent } from 'ol/proj';
import { register } from 'ol/proj/proj4';
import proj4 from 'proj4';
import { pointer$ } from '../services/pointerService';

// Register all WGS84 UTM zones, the usual projection for satellite scenes.
for (let zone = 1; zone <= 60; zone++) {
  proj4.defs(`EPSG:${32600 + zone}`, `+proj=utm +zone=${zone} +datum=WGS84 +units=m`);
  proj4.defs(`EPSG:${32700 + zone}`, `+proj=utm +zone=${zone} +south +datum=WGS84 +units=m`);
}
register(proj4);

export default function MapView({ url }: { url: string }) {
  const target = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<Map>();
  const [position, setPosition] = useState('');

  useEffect(() => {
    const instance = new Map({
      target: target.current!,
      layers: [new TileLayer({ source: new OSM() })],
      view: new View({ center: fromLonLat([77.21, 28.61]), zoom: 5 }),
    });
    const subscription = pointer$(instance).subscribe(([lon, lat]) =>
      setPosition(`${lat.toFixed(4)}, ${lon.toFixed(4)}`),
    );
    setMap(instance);
    return () => {
      subscription.unsubscribe();
      instance.setTarget(undefined);
    };
  }, []);

  useEffect(() => {
    if (!map || !url) return;
    let active = true;
    const source = new GeoTIFF({ sources: [{ url }] });
    const layer = new WebGLTileLayer({ source });
    map.addLayer(layer);
    source.getView().then(({ extent, projection }) => {
      const code = getProjection(projection!);
      if (!active || !extent || !code) return;
      const view = new View({ center: fromLonLat([0, 0]), zoom: 2 });
      map.setView(view);
      const bounds = transformExtent(extent, code, view.getProjection());
      view.fit(bounds, { padding: [20, 20, 20, 20] });
    });
    return () => {
      active = false;
      map.removeLayer(layer);
    };
  }, [map, url]);

  return (
    <>
      <div ref={target} className="map" />
      <output>{position}</output>
    </>
  );
}
