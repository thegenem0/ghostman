import { useState, useEffect } from "react";
import { fantomAPI } from "../lib/bindings";

import { Provider } from "../types/provider";

export function useProviders() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeProviders();
  }, []);

  const initializeProviders = async () => {
    try {
      setLoading(true);
      setError(null);

      // Initialize Fantom
      await fantomAPI.initialize();

      // Get provider list
      const providerNames = await fantomAPI.getProviders();

      // Fetch metadata for each provider
      const providerData = await Promise.all(
        providerNames.map(async (name) => {
          const metadata = await fantomAPI.getMetadata(name);
          return { name, metadata };
        }),
      );

      setProviders(providerData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load providers");
    } finally {
      setLoading(false);
    }
  };

  const getProvider = (name: string) => {
    return providers.find((p) => p.name === name);
  };

  return {
    providers,
    loading,
    error,
    refresh: initializeProviders,
    getProvider,
  };
}
