export interface PixelData {
  readonly color: string;
  readonly painter: string;
}

export interface Coordinate {
  readonly x: number;
  readonly y: number;
}

export interface PaintEvent {
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly painter: string;
  readonly timestamp: number;
}

export interface GridSnapshot {
  readonly pixels: ReadonlyMap<string, PixelData>;
  readonly totalPainted: number;
  readonly fetchedAt: number;
}

export interface LiveState {
  readonly grid: GridSnapshot;
  readonly uptimeSeconds: number;
  readonly fillPercentage: number;
  readonly uniqueColors: number;
  readonly estimatedBlockHeight: number;
}

export interface PixClientConfig {
  readonly contractAddress: string;
  readonly contractName: string;
  readonly network: "mainnet" | "testnet";
  readonly apiBase?: string;
}

export type PixelResult = PixelData | null;
