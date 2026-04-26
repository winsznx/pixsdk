import type { PixClientConfig, PixelResult, GridSnapshot, LiveState } from "./types";
import { ContractReader } from "./reader";
import { ContractWriter } from "./writer";
import { computeFillPercentage, estimateBlockHeight } from "./utils";

export class PixClient {
  private readonly reader: ContractReader;
  private readonly writer: ContractWriter;
  private snapshotCache: GridSnapshot | null = null;

  constructor(config: PixClientConfig) {
    this.reader = new ContractReader(config);
    this.writer = new ContractWriter(config);
  }

  async getPixel(x: number, y: number): Promise<PixelResult> {
    return this.reader.getPixel(x, y);
  }

  async getTotalPainted(): Promise<number> {
    return this.reader.getTotalPainted();
  }

  async getPainterCount(principal: string): Promise<number> {
    return this.reader.getPainterCount(principal);
  }

  async isPixelPainted(x: number, y: number): Promise<boolean> {
    return this.reader.isPixelPainted(x, y);
  }

  async paintPixel(x: number, y: number, color: string, senderKey: string): Promise<string> {
    return this.writer.paintPixel(x, y, color, senderKey);
  }

  async getLiveState(): Promise<LiveState> {
    const totalPainted = await this.reader.getTotalPainted();
    const nowMs = Date.now();
    const snapshot: GridSnapshot = this.snapshotCache ?? { pixels: new Map(), totalPainted, fetchedAt: nowMs };
    this.snapshotCache = { ...snapshot, totalPainted, fetchedAt: nowMs };
    const uptimeSeconds = Math.floor((nowMs - snapshot.fetchedAt) / 1000);
    const fillPercentage = computeFillPercentage(totalPainted);
    const estimatedBlockHeight = estimateBlockHeight(180000, 1710000000000, nowMs);
    const colorSet = new Set<string>();
    snapshot.pixels.forEach((p) => colorSet.add(p.color));
    return { grid: this.snapshotCache, uptimeSeconds, fillPercentage, uniqueColors: colorSet.size, estimatedBlockHeight };
  }
}
