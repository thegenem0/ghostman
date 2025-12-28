import { useState } from 'react'
import { Provider } from '../../types/provider'
import { SchemaForm } from '../schema/SchemaForm'
import { ResponseViewer } from '../response/ResponseViewer'
import { fantomAPI, ExecuteResponse } from '../../lib/bindings'

interface RequestBuilderProps {
  providers: Provider[]
}

export function RequestBuilder({ providers }: RequestBuilderProps) {
  const [selectedProvider, setSelectedProvider] = useState<string>('')
  const [params, setParams] = useState<Record<string, unknown>>({})
  const [response, setResponse] = useState<ExecuteResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const currentProvider = providers.find((p) => p.name === selectedProvider)

  const handleSend = async () => {
    if (!selectedProvider) {
      setError('Please select a provider')
      return
    }

    try {
      setLoading(true)
      setError(null)
      setResponse(null)

      const result = await fantomAPI.execute(selectedProvider, params)
      setResponse(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header with Provider Selector and Send Button */}
      <div className="flex items-center space-x-4 p-4 bg-white border-b border-gray-200">
        <select
          value={selectedProvider}
          onChange={(e) => {
            setSelectedProvider(e.target.value)
            setParams({})
            setResponse(null)
            setError(null)
          }}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[200px]"
        >
          <option value="">Select Provider</option>
          {providers.map((provider) => (
            <option key={provider.name} value={provider.name}>
              {provider.metadata.Name} v{provider.metadata.Version}
            </option>
          ))}
        </select>

        <button
          onClick={handleSend}
          disabled={!selectedProvider || loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
        >
          {loading ? 'Sending...' : 'Send'}
        </button>

        {currentProvider && (
          <div className="flex-1 text-sm text-gray-600">
            {currentProvider.metadata.Description}
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-2 gap-6 p-6 h-full">
          {/* Left: Request Configuration */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Request</h2>

            {currentProvider ? (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                {currentProvider.metadata.Schema &&
                 Object.keys(currentProvider.metadata.Schema).length > 0 ? (
                  <SchemaForm
                    schema={currentProvider.metadata.Schema}
                    values={params}
                    onChange={setParams}
                  />
                ) : (
                  <p className="text-gray-500 text-sm">
                    This provider has no configurable parameters.
                  </p>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 bg-gray-50 border border-gray-200 rounded-lg">
                <p className="text-gray-500">Select a provider to configure the request</p>
              </div>
            )}
          </div>

          {/* Right: Response */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Response</h2>
            <ResponseViewer response={response} loading={loading} error={error} />
          </div>
        </div>
      </div>
    </div>
  )
}
