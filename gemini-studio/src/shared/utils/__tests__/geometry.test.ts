import { describe, it, expect } from 'vitest';
import { polygonToMask } from '../geometry';

describe('geometry utils', () => {
  it('polygonToMask should create a mask of the correct size', () => {
    const polygon = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ];
    const mask = polygonToMask(polygon, 100, 200);
    expect(mask.width).toBe(100);
    expect(mask.height).toBe(200);
  });
});