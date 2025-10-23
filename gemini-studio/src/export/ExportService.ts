/**
 * Exports the content of a canvas to a Blob.
 * @param canvas The canvas element to export.
 * @param format The desired image format ('image/png' or 'image/jpeg').
 * @param quality For JPEG, the quality from 0 to 1.
 * @returns A promise that resolves with the image Blob.
 */
export const exportCanvas = (
  canvas: HTMLCanvasElement,
  format: 'image/png' | 'image/jpeg',
  quality?: number,
): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Canvas toBlob operation failed.'));
        }
      },
      format,
      quality,
    );
  });
};