/**
 * @module @filozone/foc-devnet-info
 * 
 * Library for reading and validating foc-devnet configuration exports.
 */

import { readFileSync, existsSync } from "fs";
import { homedir } from "os";
import { join } from "path";
import { validateDevnetInfo, type VersionedDevnetInfo } from "./schema.js";
import type { Chain } from "viem";

/**
 * Environment variables generated from devnet info
 */
export interface DevnetEnvVars {
  RPC_URL: string;
  PRIVATE_KEY: string;
  EVM_ADDRESS: string;
  NATIVE_ADDRESS: string;
  MULTICALL3_ADDRESS: string;
  USDFC_ADDRESS: string;
  FWSS_PROXY_ADDRESS: string;
  PDP_VERIFIER_PROXY_ADDRESS: string;
  SP_REGISTRY_ADDRESS: string;
  FILECOIN_PAY_ADDRESS: string;
  ENDORSEMENTS_ADDRESS: string;
  RUN_ID: string;
  START_TIME: string;
}

/**
 * Get the default path to the latest devnet-info.json file.
 * @returns The default path
 */
export function getDefaultPath(): string {
  return join(homedir(), ".foc-devnet", "state", "latest", "devnet-info.json");
}

/**
 * Load and validate the devnet-info.json file.
 * 
 * @param filePath - Path to devnet-info.json. Defaults to ~/.foc-devnet/state/latest/devnet-info.json
 * @returns Validated devnet info: { version: number, info: DevnetInfoV1 }
 * @throws {Error} If file doesn't exist or validation fails
 */
export function loadDevnetInfo(filePath?: string): VersionedDevnetInfo {
  const path = filePath || getDefaultPath();

  if (!existsSync(path)) {
    throw new Error(`DevNet info file not found: ${path}`);
  }

  const content = readFileSync(path, "utf8");
  const data = JSON.parse(content);

  return validateDevnetInfo(data);
}

/**
 * Create a viem Chain object from devnet info.
 * This is compatible with viem and can be used with Synapse SDK.
 * 
 * @param devnetInfo - The devnet info from loadDevnetInfo()
 * @returns viem Chain object
 * 
 * @example
 * import { loadDevnetInfo, toViemChain } from '@filozone/foc-devnet-info';
 * import { createPublicClient, http } from 'viem';
 * 
 * const devnetInfo = loadDevnetInfo();
 * const chain = toViemChain(devnetInfo);
 * 
 * const client = createPublicClient({
 *   chain,
 *   transport: http()
 * });
 */
export function toViemChain(devnetInfo: VersionedDevnetInfo): Chain {
  const { info } = devnetInfo;
  const contracts = info.contracts;

  return {
    id: 31415926,
    name: "FOC DevNet",
    nativeCurrency: {
      decimals: 18,
      name: "Filecoin",
      symbol: "FIL",
    },
    rpcUrls: {
      default: { http: [info.lotus.host_rpc_url] },
      public: { http: [info.lotus.host_rpc_url] },
    },
    blockExplorers: {
      default: {
        name: "DevNet",
        url: "http://localhost:3000",
      },
    },
    contracts: {
      multicall3: {
        address: contracts.multicall3_addr as `0x${string}`,
        blockCreated: 0,
      },
      fwss: {
        address: contracts.fwss_service_proxy_addr as `0x${string}`,
        blockCreated: 0,
      },
      fwssStateView: {
        address: contracts.fwss_state_view_addr as `0x${string}`,
        blockCreated: 0,
      },
      fwssImpl: {
        address: contracts.fwss_impl_addr as `0x${string}`,
        blockCreated: 0,
      },
      pdpVerifier: {
        address: contracts.pdp_verifier_proxy_addr as `0x${string}`,
        blockCreated: 0,
      },
      pdpVerifierImpl: {
        address: contracts.pdp_verifier_impl_addr as `0x${string}`,
        blockCreated: 0,
      },
      serviceProviderRegistry: {
        address: contracts.service_provider_registry_proxy_addr as `0x${string}`,
        blockCreated: 0,
      },
      serviceProviderRegistryImpl: {
        address: contracts.service_provider_registry_impl_addr as `0x${string}`,
        blockCreated: 0,
      },
      filecoinPay: {
        address: contracts.filecoin_pay_v1_addr as `0x${string}`,
        blockCreated: 0,
      },
      endorsements: {
        address: contracts.endorsements_addr as `0x${string}`,
        blockCreated: 0,
      },
      usdfc: {
        address: contracts.mockusdfc_addr as `0x${string}`,
        blockCreated: 0,
      },
    },
  };
}

// Re-export schema types and validation for advanced usage
export { validateDevnetInfo } from "./schema.js";
export type {
  VersionedDevnetInfo,
  DevnetInfoV1,
  ContractsInfo,
  UserInfo,
  LotusInfo,
  LotusMinerInfo,
  CurioInfo,
  YugabyteInfo,
} from "./schema.js";

