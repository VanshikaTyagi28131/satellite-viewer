import { fromEventPattern, map, throttleTime, type Observable } from 'rxjs';
import type OlMap from 'ol/Map';
import type MapBrowserEvent from 'ol/MapBrowserEvent';
import { toLonLat } from 'ol/proj';

/** Pointer position as [lon, lat], like an Angular service exposing an Observable. */
export function pointer$(olMap: OlMap): Observable<number[]> {
  return fromEventPattern<MapBrowserEvent>(
    (handler) => olMap.on('pointermove', handler),
    (handler) => olMap.un('pointermove', handler),
  ).pipe(
    throttleTime(100),
    map((event) => toLonLat(event.coordinate, olMap.getView().getProjection())),
  );
}
