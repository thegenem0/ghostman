import { JSONSchemaProperty } from '../../types/provider'

interface SchemaFormProps {
  schema: Record<string, unknown>
  values: Record<string, unknown>
  onChange: (values: Record<string, unknown>) => void
}

export function SchemaForm({ schema, values, onChange }: SchemaFormProps) {
  const properties = (schema.properties as Record<string, JSONSchemaProperty>) || {}
  const required = (schema.required as string[]) || []

  const handleFieldChange = (field: string, value: unknown) => {
    onChange({ ...values, [field]: value })
  }

  return (
    <div className="space-y-4">
      {Object.entries(properties).map(([fieldName, fieldSchema]) => (
        <SchemaField
          key={fieldName}
          name={fieldName}
          schema={fieldSchema}
          value={values[fieldName]}
          required={required.includes(fieldName)}
          onChange={(value) => handleFieldChange(fieldName, value)}
        />
      ))}
    </div>
  )
}

interface SchemaFieldProps {
  name: string
  schema: JSONSchemaProperty
  value: unknown
  required: boolean
  onChange: (value: unknown) => void
}

function SchemaField({ name, schema, value, required, onChange }: SchemaFieldProps) {
  const renderField = () => {
    // Enum field (dropdown)
    if (schema.enum) {
      return (
        <select
          value={value as string || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required={required}
        >
          <option value="">Select {name}</option>
          {schema.enum.map((option) => (
            <option key={String(option)} value={String(option)}>
              {String(option)}
            </option>
          ))}
        </select>
      )
    }

    // Object field (nested form)
    if (schema.type === 'object' && schema.properties) {
      return (
        <div className="pl-4 border-l-2 border-gray-200">
          <SchemaForm
            schema={schema as Record<string, unknown>}
            values={(value as Record<string, unknown>) || {}}
            onChange={onChange}
          />
        </div>
      )
    }

    // Number field
    if (schema.type === 'number' || schema.type === 'integer') {
      return (
        <input
          type="number"
          value={value as number || ''}
          onChange={(e) => onChange(e.target.valueAsNumber)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required={required}
        />
      )
    }

    // Boolean field
    if (schema.type === 'boolean') {
      return (
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={value as boolean || false}
            onChange={(e) => onChange(e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
        </div>
      )
    }

    // String field (default)
    return (
      <input
        type="text"
        value={value as string || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        required={required}
      />
    )
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {name}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {schema.description && (
        <p className="text-xs text-gray-500 mb-2">{schema.description}</p>
      )}
      {renderField()}
    </div>
  )
}
