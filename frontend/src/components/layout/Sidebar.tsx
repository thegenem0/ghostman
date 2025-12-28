import { Provider } from "../../types/provider";

interface SidebarProps {
  providers: Provider[];
  loading: boolean;
  error: string | null;
}

export function Sidebar({ providers, loading, error }: SidebarProps) {
  if (loading) {
    return (
      <div className="w-64 bg-gray-900 text-white p-4">
        <div className="flex items-center justify-center h-32">
          <div className="text-center">
            <div className="inline-block w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mb-2"></div>
            <p className="text-sm">Loading providers...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-64 bg-gray-900 text-white p-4">
        <div className="bg-red-900 bg-opacity-50 border border-red-700 rounded p-3">
          <p className="text-sm">Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-4xl font-bold">Fantom</h1>
        <p className="text-xs text-gray-400 mt-1">Protocol Execution Engine</p>
      </div>

      {/* Providers List */}
      <div className="flex-1 overflow-auto">
        <div className="p-4">
          <h2 className="text-sm font-semibold text-gray-400 uppercase mb-3">
            Providers ({providers.length})
          </h2>
          <div className="space-y-2">
            {providers.map((provider) => (
              <div
                key={provider.name}
                className="bg-gray-800 rounded p-3 hover:bg-gray-700 transition-colors"
              >
                <div className="font-medium text-sm">
                  {provider.metadata.Name}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  v{provider.metadata.Version}
                </div>
                <div className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {provider.metadata.Description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
