import { classNames } from '../../../../lib/classNames'
import InlineField from './InlineField'

type NumberFieldProps = {
  label: string
  value: string
  placeholder?: string
  required?: boolean
  readOnly?: boolean
  error?: string
  unit?: string
  /** 内联布局：标签在左、控件在右 */
  inline?: boolean
  labelWidth?: number
  onChange: (value: string) => void
}

export default function NumberField({
  label,
  value,
  placeholder,
  required,
  readOnly,
  error,
  unit,
  inline,
  labelWidth,
  onChange,
}: NumberFieldProps) {
  const readOnlyClass = 'read-only:bg-slate-50 read-only:text-slate-500'

  if (inline) {
    return (
      <InlineField label={label} labelWidth={labelWidth} required={required} error={error} unit={unit}>
        <input
          type="text"
          inputMode="decimal"
          value={value || ''}
          readOnly={readOnly}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={classNames(
            'h-full min-w-0 flex-1 rounded-lg bg-transparent px-3 text-sm outline-none placeholder:text-slate-400',
            readOnlyClass
          )}
        />
      </InlineField>
    )
  }

  return (
    <div>
      <label className="block text-sm text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-rose-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          type="number"
          value={value || ''}
          readOnly={readOnly}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={classNames(
            'w-full h-11 rounded-xl border px-3 text-sm outline-none bg-white',
            unit && 'pr-12',
            error ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-blue-500',
            readOnlyClass
          )}
        />
        {unit && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            {unit}
          </span>
        )}
      </div>
      {error && <div className="mt-1 text-xs text-rose-500">{error}</div>}
    </div>
  )
}
