import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';

// Mock browser APIs not implemented in JSDOM
class MockImageData {
  width: number;
  height: number;
  data: Uint8ClampedArray;
  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.data = new Uint8ClampedArray(width * height * 4);
  }
}
vi.stubGlobal('ImageData', MockImageData);

class MockOffscreenCanvas {
    width: number;
    height: number;
    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }
    getContext() {
        return {
            fillRect: vi.fn(),
            drawImage: vi.fn(),
            getImageData: vi.fn(() => new MockImageData(this.width, this.height)),
            putImageData: vi.fn(),
            beginPath: vi.fn(),
            moveTo: vi.fn(),
            lineTo: vi.fn(),
            closePath: vi.fn(),
            fill: vi.fn(),
        };
    }
    transferToImageBitmap() {
        return {} as ImageBitmap;
    }
}
vi.stubGlobal('OffscreenCanvas', MockOffscreenCanvas)


// runs a cleanup after each test case (e.g. clearing jsdom)
afterEach(() => {
  cleanup();
});