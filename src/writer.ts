import { makeContractCall, broadcastTransaction, uintCV, stringAsciiCV, AnchorMode, PostConditionMode } from "@stacks/transactions";
import { StacksMainnet, StacksTestnet } from "@stacks/network";
import type { PixClientConfig } from "./types";
import { isValidCoord, isValidHexColor } from "./utils";

export class ContractWriter {
  private readonly address: string;
  private readonly name: string;
  private readonly network: StacksMainnet | StacksTestnet;

  constructor(config: PixClientConfig) {
    this.address = config.contractAddress;
    this.name = config.contractName;
    this.network = config.network === "mainnet" ? new StacksMainnet() : new StacksTestnet();
  }

  async paintPixel(x: number, y: number, color: string, senderKey: string): Promise<string> {
    if (!isValidCoord(x, y)) throw new Error(`Invalid coordinates: (${x}, ${y})`);
    if (!isValidHexColor(color)) throw new Error(`Invalid hex color: ${color}`);
    const tx = await makeContractCall({
      contractAddress: this.address,
      contractName: this.name,
      functionName: "paint-pixel",
      functionArgs: [uintCV(x), uintCV(y), stringAsciiCV(color)],
      senderKey,
      network: this.network,
      anchorMode: AnchorMode.Any,
      postConditionMode: PostConditionMode.Deny,
      postConditions: [],
    });
    const result = await broadcastTransaction(tx, this.network);
    if ("error" in result) throw new Error(`Broadcast failed: ${result.error} - ${result.reason}`);
    return result.txid;
  }
}
