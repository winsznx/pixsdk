import { callReadOnlyFunction, ClarityType, cvToValue, standardPrincipalCV, uintCV } from "@stacks/transactions";
import type { PixClientConfig, PixelResult } from "./types";
import { API_ENDPOINTS } from "./constants";

export class ContractReader {
  private readonly address: string;
  private readonly name: string;
  private readonly network: string;

  constructor(config: PixClientConfig) {
    this.address = config.contractAddress;
    this.name = config.contractName;
    this.network = config.network;
  }

  private async call(fn: string, args: any[] = []): Promise<any> {
    return callReadOnlyFunction({
      contractAddress: this.address,
      contractName: this.name,
      functionName: fn,
      functionArgs: args,
      senderAddress: this.address,
      network: this.network as any,
    });
  }

  async getPixel(x: number, y: number): Promise<PixelResult> {
    const result = await this.call("get-pixel", [uintCV(x), uintCV(y)]);
    if (result.type === ClarityType.OptionalNone) return null;
    const val = result.value;
    return { color: val.data.color.data as string, painter: cvToValue(val.data.painter) as string };
  }

  async getTotalPainted(): Promise<number> {
    const result = await this.call("get-total-painted");
    return Number(cvToValue(result).value);
  }

  async getPainterCount(principal: string): Promise<number> {
    const result = await this.call("get-painter-count", [standardPrincipalCV(principal)]);
    return Number(cvToValue(result).value);
  }

  async getGridSize(): Promise<number> {
    const result = await this.call("get-grid-size");
    return Number(cvToValue(result).value);
  }

  async isPixelPainted(x: number, y: number): Promise<boolean> {
    const result = await this.call("is-pixel-painted", [uintCV(x), uintCV(y)]);
    return cvToValue(result).value as boolean;
  }
}
