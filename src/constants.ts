export const GRID_SIZE = 100 as const;
export const TOTAL_PIXELS = GRID_SIZE * GRID_SIZE;
export const STACKS_BLOCK_TIME_SECONDS = 600;
export const API_ENDPOINTS = {
  mainnet: "https://api.hiro.so",
  testnet: "https://api.testnet.hiro.so",
} as const;
export const CONTRACT_ERRORS = {
  OUT_OF_BOUNDS: 100,
  INVALID_COLOR: 101,
} as const;
