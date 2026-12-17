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

// 左侧检查项目列固定宽度，数据列固定宽度，窄屏下整表横向滚动、左列 sticky 固定
const LABEL_COL_WIDTH = 104
const DATA_COL_WIDTH = 96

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
  const gridTemplateColumns = `${LABEL_COL_WIDTH}px repeat(2, ${DATA_COL_WIDTH}px)`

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
    const fieldClass = classNames(
      'h-9 w-full min-w-[64px] rounded-lg border border-slate-200 bg-white px-2 text-sm outline-none focus:border-blue-500',
      unit && 'pr-7',
      'read-only:bg-slate-50 read-only:text-slate-500 disabled:bg-slate-50 disabled:text-slate-500',
    )

    return (
      <div className={classNames('flex items-center px-2 py-1.5', !last && 'border-r border-slate-200')}>
        <div className="relative w-full min-w-0">
          {options ? (
            <select
              value={cellValue}
              disabled={readOnly}
              onChange={(e) => setCell(row, eye, e.target.value)}
              className={fieldClass}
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
              className={fieldClass}
            />
          )}
          {unit && (
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
              {unit}
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="text-sm text-slate-700 mb-2">{label}</div>
      <div className="rounded-xl border border-slate-200 overflow-x-auto">
        <div className="w-max min-w-full">
          <div className="grid bg-slate-50 text-xs text-slate-500" style={{ gridTemplateColumns }}>
            <div className="sticky left-0 z-20 bg-slate-50 px-2 py-1.5 border-r border-slate-200">检查项目</div>
            <div className="px-2 py-1.5 border-r border-slate-200 whitespace-nowrap">右眼（OD）</div>
            <div className="px-2 py-1.5 whitespace-nowrap">左眼（OS）</div>
          </div>

          {rows.map((row) => (
            <div key={row} className="grid border-t border-slate-200" style={{ gridTemplateColumns }}>
              <div className="sticky left-0 z-10 bg-slate-50 px-2 py-1.5 text-sm text-slate-600 border-r border-slate-200">
                {row}
              </div>
              {renderCell(row, 'od', false)}
              {renderCell(row, 'os', true)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
