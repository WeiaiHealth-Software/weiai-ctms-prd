import { ChevronDown } from 'lucide-react'
import Select from '../../../../components/form/Select'
import InlineField from './InlineField'

type SelectFieldProps = {
  label: string
  value: string
  required?: boolean
  options: string[]
  placeholder?: string
  readOnly?: boolean
  error?: string
  /** 内联布局：标签在左、控件在右 */
  inline?: boolean
  labelWidth?: number
  onChange: (value: string) => void
}

export default function SelectField({
  label,
  value,
  required,
  options,
  placeholder,
  readOnly,
  error,
  inline,
  labelWidth,
  onChange,
}: SelectFieldProps) {
  if (inline) {
    return (
      <InlineField label={label} labelWidth={labelWidth} required={required} error={error}>
        <div className="relative flex h-full min-w-0 flex-1 items-center">
          <select
            value={value || ''}
            disabled={readOnly}
            onChange={(e) => onChange(e.target.value)}
            className="h-full w-full appearance-none truncate bg-transparent pl-3 pr-8 text-sm text-slate-700 outline-none disabled:text-slate-400"
          >
            <option value="">{placeholder || '请选择'}</option>
            {options.map((op) => (
              <option key={op} value={op}>
                {op}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-400" />
        </div>
      </InlineField>
    )
  }

  return (
    <div>
      <label className="block text-sm text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-rose-500 ml-1">*</span>}
      </label>
      <Select
        value={value || ''}
        onChange={onChange}
        disabled={readOnly}
        options={options.map((op) => ({ value: op, label: op }))}
        placeholder="请选择"
        triggerClassName={error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-400' : undefined}
      />
      {error && <div className="mt-1 text-xs text-rose-500">{error}</div>}
    </div>
  )
}
