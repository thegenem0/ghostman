import { Metadata, ExecuteResponse } from '../lib/bindings'

export interface JSONSchema {
  type: string
  properties?: Record<string, JSONSchemaProperty>
  required?: string[]
  [key: string]: unknown
}

export interface JSONSchemaProperty {
  type: string
  description?: string
  enum?: unknown[]
  default?: unknown
  items?: JSONSchemaProperty
  properties?: Record<string, JSONSchemaProperty>
  [key: string]: unknown
}

export interface Provider {
  name: string
  metadata: Metadata
}

export interface RequestConfig {
  provider: string
  params: Record<string, unknown>
}

export interface RequestHistoryItem {
  id: string
  timestamp: number
  provider: string
  params: Record<string, unknown>
  response?: ExecuteResponse
  error?: string
}
