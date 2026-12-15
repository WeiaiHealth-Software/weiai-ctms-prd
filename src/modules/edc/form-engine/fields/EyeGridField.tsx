import { classNames } from '../../../../lib/classNames'

type EyeGridValue = Record<string, { od: string; os: string }>

type EyeGridFieldProps = {
  label: string
  rows: string[]
  rowUnits?: Record<string, string>
  rowOptions?: Record<string, string[]>
  value: EyeGridValue
  readOnly?: boolean
  onChange: (value: EyeGridValue) => void
}

export default function EyeGridField({
  label,
  rows,
  rowUnits,
  rowOptions,
  value,
  readOnly,
  onChange,
}: EyeGridFieldProps) {
  const safeValue = value || {}

  const setCell = (row: string, eye: 'od' | 'os', next: string) => {
    onChange({
      ...safeValue,
      [row]: {
        ...(safeValue[row] || { od: '', os: '' }),
        [eye]: next,
      },
    })
  }

  const renderCell = (row: string, eye: 'od' | 'os', last: boolean) => {
    const options = rowOptions?.[row]
    const unit = rowUnits?.[row]
    const cellValue = safeValue[row]?.[eye] || ''

    return (
      <div className={classNames('flex items-center gap-1.5 px-3 py-2', !last && 'border-r border-slate-200')}>
        {options ? (
          <select
            value={cellValue}
            disabled={readOnly}
            onChange={(e) => setCell(row, eye, e.target.value)}
            className="h-9 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2 text-sm outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
          >
            <option value="">请选择</option>
            {options.map((op) => (
              <option key={op} value={op}>
                {op}
              </option>
            ))}
          </select>
        ) : (
          <input
            value={cellValue}
            readOnly={readOnly}
            onChange={(e) => setCell(row, eye, e.target.value)}
            className="h-9 min-w-0 flex-1 rounded-lg border border-slate-200 px-2 text-sm outline-none focus:border-blue-500 bg-white read-only:bg-slate-50 read-only:text-slate-500"
          />
        )}
        {unit && <span className="shrink-0 text-xs text-slate-400">{unit}</span>}
      </div>
    )
  }

  return (
    <div>
      <div className="text-sm text-slate-700 mb-2">{label}</div>
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-3 bg-slate-50 text-xs text-slate-500">
          <div className="px-3 py-2 border-r border-slate-200">检查项目</div>
          <div className="px-3 py-2 border-r border-slate-200">右眼（OD）</div>
          <div className="px-3 py-2">左眼（OS）</div>
        </div>

        {rows.map((row) => (
          <div key={row} className="grid grid-cols-3 border-t border-slate-200">
            <div className="px-3 py-2 text-sm text-slate-600 border-r border-slate-200 bg-slate-50/50">
              {row}
            </div>
            {renderCell(row, 'od', false)}
            {renderCell(row, 'os', true)}
          </div>
        ))}
      </div>
    </div>
  )
}
