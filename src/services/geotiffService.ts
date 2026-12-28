import { fromUrl } from 'geotiff';

export interface TiffInfo { width: number; height: number; bands: number }

export async function readTiffInfo(url: string): Promise<TiffInfo> {
  const image = await (await fromUrl(url)).getImage();
  return { width: image.getWidth(), height: image.getHeight(), bands: image.getSamplesPerPixel() };
}
