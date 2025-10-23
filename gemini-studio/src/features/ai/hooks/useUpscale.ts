import { useAI } from '@/app/providers/AIProvider';
import { useEditorStore } from '@/editor/store/editor.store';
import { AITaskService } from '../services/AITasks';
import { useGeminiTask } from './useGeminiTask';

export const useUpscale = () => {
  const { client, model } = useAI();
  const { layers, activeLayerId, addLayer } = useEditorStore((s) => ({
    layers: s.layers,
    activeLayerId: s.activeLayerId,
    addLayer: s.addLayer,
  }));

  const upscaleTask = async (factor: number) => {
    if (!client || !activeLayerId) {
      alert('Please select an image layer to upscale.');
      return;
    }

    const activeLayer = layers.find((l) => l.id === activeLayerId);
    if (!activeLayer || activeLayer.type !== 'image') {
      alert('Please select an image layer.');
      return;
    }

    const service = new AITaskService(client, model);
    const upscaledBitmap = await service.upscale(activeLayer.data, factor);

    addLayer({
      type: 'image',
      name: `${activeLayer.name} (Upscaled ${factor}x)`,
      visible: true,
      opacity: 1,
      x: activeLayer.x,
      y: activeLayer.y,
      data: upscaledBitmap,
    });
  };

  return useGeminiTask(upscaleTask);
};