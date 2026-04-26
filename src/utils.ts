import { GRID_SIZE, TOTAL_PIXELS, STACKS_BLOCK_TIME_SECONDS } from "./constants";
import type { Coordinate } from "./types";

export function encodeCoord(x: number, y: number): string {
  return `${x},${y}`;
}

export function decodeCoord(key: string): Coordinate {
  const [x, y] = key.split(",").map(Number);
  return { x, y };
}

export function isValidCoord(x: number, y: number): boolean {
  return Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE;
}

export function isValidHexColor(color: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(color);
}

export function computeFillPercentage(paintedCount: number): number {
  return Math.round((paintedCount / TOTAL_PIXELS) * 10000) / 100;
}

export function estimateBlockHeight(anchorHeight: number, anchorTimestamp: number, nowMs: number = Date.now()): number {
  const elapsed = (nowMs - anchorTimestamp) / 1000;
  return anchorHeight + Math.floor(elapsed / STACKS_BLOCK_TIME_SECONDS);
}
