import { useState } from 'react';
import { useForm } from 'react-hook-form';
import MapView from '../components/MapView';
import { readTiffInfo, type TiffInfo } from '../services/geotiffService';

export default function ViewerPage() {
  const { register, handleSubmit } = useForm<{ url: string }>();
  const [url, setUrl] = useState('');
  const [info, setInfo] = useState<TiffInfo>();
  const [error, setError] = useState('');

  const load = handleSubmit(async (values) => {
    const next = values.url.trim();
    setError('');
    setInfo(undefined);
    setUrl('');
    try {
      setInfo(await readTiffInfo(next));
      setUrl(next);
    } catch {
      setError('Could not read that file. Check the URL and that the server allows CORS.');
    }
  });

  return (
    <main>
      <form onSubmit={load}>
        <input type="url" placeholder="GeoTIFF (COG) URL" aria-label="GeoTIFF URL" required {...register('url')} />
        <button type="submit">Load image</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {info && <p>{info.width} × {info.height} px, {info.bands} band(s)</p>}
      <MapView url={url} />
    </main>
  );
}
