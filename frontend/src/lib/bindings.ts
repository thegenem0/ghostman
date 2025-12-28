import {
  Init,
  GetProviders,
  GetMetadata,
  Execute,
  GetEnvironments,
  SetEnvironment,
} from "../../wailsjs/go/main/App";
import type {
  Metadata,
  ExecuteResponse,
  InitializeResponse,
} from "../types/fantom";

// Re-export types for convenience
export type { Metadata, ExecuteResponse, InitializeResponse };

export const fantomAPI = {
  async initialize(): Promise<InitializeResponse> {
    const result = await Init();
    return {
      status: result.status as string,
      providers: result.providers as string[],
    };
  },

  async getProviders(): Promise<string[]> {
    return await GetProviders();
  },

  async getMetadata(provider: string): Promise<Metadata> {
    return (await GetMetadata(provider)) as Metadata;
  },

  async execute(
    provider: string,
    params: Record<string, unknown>,
  ): Promise<ExecuteResponse> {
    return (await Execute(provider, params)) as ExecuteResponse;
  },

  async getEnvironments(): Promise<string[]> {
    return await GetEnvironments();
  },

  async setEnvironment(name: string): Promise<void> {
    await SetEnvironment(name);
  },
};
