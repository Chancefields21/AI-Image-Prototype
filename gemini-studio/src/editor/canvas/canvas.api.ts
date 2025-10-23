import { Layer } from '../store/layers-lite.slice';

export const getActiveLayerCanvas = (layer: Layer): OffscreenCanvas => {
  if (layer.type !== 'image' || !(layer.data instanceof ImageBitmap)) {
    throw new Error('Invalid layer type for canvas extraction.');
  }

  const canvas = new OffscreenCanvas(layer.data.width, layer.data.height);
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(layer.data, 0, 0);
  return canvas;
};