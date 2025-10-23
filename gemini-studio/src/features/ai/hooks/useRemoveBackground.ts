import { useAI } from '@/app/providers/AIProvider';
import { useEditorStore } from '@/editor/store/editor.store';
import { AITaskService } from '../services/AITasks';
import { useGeminiTask } from './useGeminiTask';
import { getActiveLayerCanvas } from '@/editor/canvas/canvas.api';

export const useRemoveBackground = () => {
  const { client, model } = useAI();
  const { layers, activeLayerId, addLayer } = useEditorStore((s) => ({
    layers: s.layers,
    activeLayerId: s.activeLayerId,
    addLayer: s.addLayer,
  }));

  const removeBackgroundTask = async () => {
    if (!client || !activeLayerId) return;

    const activeLayer = layers.find((l) => l.id === activeLayerId);
    if (!activeLayer || activeLayer.type !== 'image') {
      alert('Please select an image layer.');
      return;
    }

    const service = new AITaskService(client, model);
    const { mask } = await service.removeBackground(activeLayer.data);

    const originalCanvas = getActiveLayerCanvas(activeLayer);
    const ctx = originalCanvas.getContext('2d')!;
    const imageData = ctx.getImageData(0, 0, originalCanvas.width, originalCanvas.height);

    for (let i = 0; i < imageData.data.length; i += 4) {
      // Use the red channel of the mask to determine opacity
      imageData.data[i + 3] = mask.data[i];
    }
    ctx.putImageData(imageData, 0, 0);

    const newBitmap = await createImageBitmap(originalCanvas);

    addLayer({
        ...activeLayer,
        name: `${activeLayer.name} (Background Removed)`,
        data: newBitmap
    })

  };

  return useGeminiTask(removeBackgroundTask);
};