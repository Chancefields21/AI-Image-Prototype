import { Point } from '@/editor/types';

/**
 * Converts a normalized polygon (points from 0 to 1) to a raster mask.
 * @param polygon The normalized polygon points.
 * @param width The width of the target mask.
 * @param height The height of the target mask.
 * @returns An ImageData object representing the mask.
 */
export const polygonToMask = (
  polygon: Point[],
  width: number,
  height: number,
): ImageData => {
  const maskData = new ImageData(width, height);
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d')!;

  // Scale polygon to canvas dimensions
  const scaledPolygon = polygon.map((p) => ({
    x: p.x * width,
    y: p.y * height,
  }));

  // Draw the polygon and fill it
  ctx.beginPath();
  ctx.moveTo(scaledPolygon[0].x, scaledPolygon[0].y);
  for (let i = 1; i < scaledPolygon.length; i++) {
    ctx.lineTo(scaledPolygon[i].x, scaledPolygon[i].y);
  }
  ctx.closePath();
  ctx.fillStyle = 'white'; // Mask is white on black
  ctx.fill();

  // Get the pixel data
  return ctx.getImageData(0, 0, width, height);
};