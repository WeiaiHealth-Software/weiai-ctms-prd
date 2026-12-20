import { ChevronDown } from 'lucide-react'
import { classNames } from '../../../../lib/classNames'

type LabelTableValue = Record<string, string>

type LabelTableFieldProps = {
  /** 表头首列的列名（如「方案」「眼别」） */
  labelColumnHeader?: string
  /** 数据列名，取第一项作为唯一数据列表头（如「次数 (次)」「遮盖情况」） */
  columns?: string[]
  rows: string[]
  rowUnits?: Record<string, string>
  rowOptions?: Record<string, string[]>
  rowPlaceholders?: Record<string, string>
  rowReadOnly?: string[]
  placeholder?: string
  value: LabelTableValue
  readOnly?: boolean
  onChange: (value: LabelTableValue) => void
}

// 左侧项目列固定宽度，右侧数据列占满剩余空间；窄屏下整表保持 min-w-[600px] 并横向滚动、左列 sticky 固定
const LABEL_COL_WIDTH = 200

/** 单列表格：首列为项目名，右侧一列可填写的值（支持下拉、单位、只读） */
export default function LabelTableField({
  labelColumnHeader = '',
  columns = [],
  rows,
  rowUnits,
  rowOptions,
  rowPlaceholders,
  rowReadOnly,
  placeholder,
  value,
  readOnly,
  onChange,
}: LabelTableFieldProps) {
  const safeValue = value || {}
  const columnHeader = columns[0] || ''
  const gridTemplateColumns = `${LABEL_COL_WIDTH}px minmax(0, 1fr)`

  const setCell = (row: string, next: string) => {
    onChange({ ...safeValue, [row]: next })
  }

  const renderCell = (row: string) => {
    const options = rowOptions?.[row]
    const unit = rowUnits?.[row]
    const isReadOnly = readOnly || rowReadOnly?.includes(row)
    const cellValue = safeValue[row] || ''

    if (isReadOnly) {
      return <div className="flex h-9 w-full min-w-0 items-center px-2 text-sm text-slate-600">{cellValue}</div>
    }

    return (
      <div className="flex h-9 w-full min-w-0 items-center overflow-hidden rounded-lg border border-slate-200 bg-white focus-within:border-blue-500">
        {options ? (
          <div className="relative h-full w-full min-w-0">
            <select
              value={cellValue}
              onChange={(e) => setCell(row, e.target.value)}
              className={classNames(
                'h-full w-full appearance-none bg-transparent pl-2 pr-7 text-sm outline-none',
                cellValue ? 'text-slate-800' : 'text-slate-400',
              )}
            >
              <option value="">请选择</option>
              {options.map((op) => (
                <option key={op} value={op}>
                  {op}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-1.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>
        ) : (
          <input
            value={cellValue}
            placeholder={rowPlaceholders?.[row] || placeholder}
            onChange={(e) => setCell(row, e.target.value)}
            className="h-full min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-slate-400"
          />
        )}
        {unit && (
          <span className="flex h-full shrink-0 items-center border-l border-slate-200 bg-slate-50 px-2 text-xs text-slate-500">
            {unit}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200">
      <div className="w-full min-w-[600px]">
        <div className="grid bg-slate-50 text-sm font-semibold text-slate-800" style={{ gridTemplateColumns }}>
          <div className="sticky left-0 z-20 border-r border-slate-200 bg-slate-50 px-2 py-3">{labelColumnHeader}</div>
          <div className="border-slate-200 px-2 py-3">{columnHeader}</div>
        </div>

        {rows.map((row) => (
          <div key={row} className="grid border-t border-slate-200" style={{ gridTemplateColumns }}>
            <div className="sticky left-0 z-10 border-r border-slate-200 bg-slate-50 px-2 py-1.5 text-sm text-slate-600">
              {row}
            </div>
            <div className="flex items-center px-2 py-1.5">{renderCell(row)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
