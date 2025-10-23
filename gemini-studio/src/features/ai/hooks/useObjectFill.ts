import { useAI } from '@/app/providers/AIProvider';
import { useEditorStore } from '@/editor/store/editor.store';
import { AITaskService } from '../services/AITasks';
import { useGeminiTask } from './useGeminiTask';
import { getActiveLayerCanvas } from '@/editor/canvas/canvas.api';

export const useObjectFill = () => {
  const { client, model } = useAI();
  const { layers, activeLayerId, selection, addLayer } = useEditorStore((s) => ({
    layers: s.layers,
    activeLayerId: s.activeLayerId,
    selection: s.selection,
    addLayer: s.addLayer,
  }));

  const objectFillTask = async (prompt: string) => {
    if (!client || !activeLayerId || !selection) {
      alert('Please select an image layer and make a selection.');
      return;
    }

    const activeLayer = layers.find((l) => l.id === activeLayerId);
    if (!activeLayer || activeLayer.type !== 'image') {
      alert('Please select an image layer.');
      return;
    }

    // Create a mask from the selection
    const selectionMask = new ImageData(activeLayer.data.width, activeLayer.data.height);
    for (let y = selection.y; y < selection.y + selection.height; y++) {
        for (let x = selection.x; x < selection.x + selection.width; x++) {
            const i = (y * activeLayer.data.width + x) * 4;
            selectionMask.data[i] = 255;
            selectionMask.data[i+3] = 255;
        }
    }


    const service = new AITaskService(client, model);
    const filledImageData = await service.objectFill(activeLayer.data, selectionMask, prompt);

    const originalCanvas = getActiveLayerCanvas(activeLayer);
    const ctx = originalCanvas.getContext('2d')!;
    ctx.putImageData(filledImageData, 0, 0);

    const newBitmap = await createImageBitmap(originalCanvas);

    addLayer({
        ...activeLayer,
        name: `${activeLayer.name} (Filled)`,
        data: newBitmap
    })
  };

  return useGeminiTask(objectFillTask);
};