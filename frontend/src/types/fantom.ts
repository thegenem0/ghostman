// Types that mirror the Go structs from internal/shared

export interface Metadata {
  Name: string
  Version: string
  Description: string
  Schema: Record<string, unknown>
}

export interface ExecuteResponse {
  Status: string
  StatusCode: number
  Headers: Record<string, string>
  Body: string
  Error: string
}

export interface Provider {
  name: string
  metadata: Metadata
}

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

export interface InitializeResponse {
  status: string
  providers: string[]
}
