import { useState } from 'react'
import { ExecuteResponse } from '../../lib/bindings'

interface ResponseViewerProps {
  response: ExecuteResponse | null
  loading: boolean
  error: string | null
}

export function ResponseViewer({ response, loading, error }: ResponseViewerProps) {
  const [activeTab, setActiveTab] = useState<'body' | 'headers'>('body')

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
          <p className="text-gray-600">Executing request...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <h3 className="text-red-800 font-semibold mb-2">Error</h3>
        <pre className="text-sm text-red-700 whitespace-pre-wrap">{error}</pre>
      </div>
    )
  }

  if (!response) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
        <p className="text-gray-500">No response yet. Send a request to see results.</p>
      </div>
    )
  }

  const getStatusColor = (statusCode: number) => {
    if (statusCode >= 200 && statusCode < 300) return 'text-green-600'
    if (statusCode >= 300 && statusCode < 400) return 'text-blue-600'
    if (statusCode >= 400 && statusCode < 500) return 'text-yellow-600'
    return 'text-red-600'
  }

  const formatBody = (body: string) => {
    try {
      const parsed = JSON.parse(body)
      return JSON.stringify(parsed, null, 2)
    } catch {
      return body
    }
  }

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      {/* Status Bar */}
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">Status:</span>
          <span className={`font-semibold ${getStatusColor(response.StatusCode)}`}>
            {response.StatusCode} {response.Status}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-gray-50">
        <button
          onClick={() => setActiveTab('body')}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === 'body'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Body
        </button>
        <button
          onClick={() => setActiveTab('headers')}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === 'headers'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Headers ({Object.keys(response.Headers || {}).length})
        </button>
      </div>

      {/* Content */}
      <div className="p-4 bg-white">
        {activeTab === 'body' ? (
          <pre className="text-sm font-mono bg-gray-900 text-gray-100 p-4 rounded overflow-auto max-h-96">
            {formatBody(response.Body)}
          </pre>
        ) : (
          <div className="space-y-2">
            {Object.entries(response.Headers || {}).map(([key, value]) => (
              <div key={key} className="flex border-b border-gray-100 py-2">
                <div className="w-1/3 font-medium text-sm text-gray-700">{key}</div>
                <div className="w-2/3 text-sm text-gray-600 font-mono">{value}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {response.Error && (
        <div className="p-4 bg-red-50 border-t border-red-200">
          <h4 className="text-red-800 font-semibold mb-1">Provider Error</h4>
          <p className="text-sm text-red-700">{response.Error}</p>
        </div>
      )}
    </div>
  )
}
