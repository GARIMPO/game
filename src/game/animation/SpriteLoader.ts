import type { SpriteFrameMeta } from '../types';

/**
 * Carregador assíncrono de sprites PNG de Marcos com cache por URL.
 */
export class SpriteLoader {
  private images = new Map<string, HTMLImageElement>();
  private ready = new Set<string>();
  private failed = new Set<string>();
  private loadedCount = 0;
  private totalCount = 0;

  public async preload(frames: SpriteFrameMeta[]): Promise<void> {
    this.totalCount = frames.length;
    const tasks = frames.map(
      (frame) =>
        new Promise<void>((resolve) => {
          if (this.images.has(frame.src)) {
            resolve();
            return;
          }

          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            this.ready.add(frame.src);
            this.loadedCount += 1;
            resolve();
          };
          img.onerror = () => {
            this.failed.add(frame.src);
            resolve();
          };
          img.src = frame.src;
          this.images.set(frame.src, img);
        }),
    );

    await Promise.all(tasks);
  }

  public getImage(src: string): HTMLImageElement | null {
    if (!this.ready.has(src)) return null;
    return this.images.get(src) ?? null;
  }

  public hasFailed(src: string): boolean {
    return this.failed.has(src);
  }

  public isAllReady(): boolean {
    return this.totalCount > 0 && this.loadedCount + this.failed.size >= this.totalCount;
  }
}
