/**
 * Triggers a browser download for a given Blob.
 * @param blob The Blob to download.
 * @param filename The desired filename for the download.
 */
export const saveAs = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};