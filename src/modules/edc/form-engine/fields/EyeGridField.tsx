import { ChevronDown } from 'lucide-react'
import { classNames } from '../../../../lib/classNames'
import type { DynamicFormValue, EyeGridRowFormula } from '../../../../types/form-field'

type EyeGridValue = Record<string, { od: string; os: string }>

type EyeGridFieldProps = {
  label: string
  rows: string[]
  rowUnits?: Record<string, string>
  rowOptions?: Record<string, string[]>
  rowPlaceholders?: Record<string, string>
  rowReadOnly?: string[]
  rowFormulas?: Record<string, EyeGridRowFormula>
  /** 表头首格显示表格标题（替代「检查项目」，且不再在表格上方显示字段名） */
  titleInHeader?: boolean
  /** 表头首格文字：为空字符串时该单元格留空；未设置时按 titleInHeader 取字段名或「检查项目」 */
  labelColumnHeader?: string
  /** 多选行：这些行渲染为可多选的标签，单元格值以英文逗号连接存储 */
  rowMultiSelect?: string[]
  placeholder?: string
  value: EyeGridValue
  readOnly?: boolean
  /** 同一份表单的完整数据，供行公式跨表格引用其他字段 */
  context?: DynamicFormValue
  onChange: (value: EyeGridValue) => void
}

// 左侧检查项目列固定宽度，数据列等分剩余空间；窄屏下整表保持 min-w-[600px] 并横向滚动、左列 sticky 固定
const LABEL_COL_WIDTH = 200

export default function EyeGridField({
  label,
  rows,
  rowUnits,
  rowOptions,
  rowPlaceholders,
  rowReadOnly,
  rowFormulas,
  titleInHeader,
  labelColumnHeader,
  rowMultiSelect,
  placeholder,
  value,
  readOnly,
  context,
  onChange,
}: EyeGridFieldProps) {
  const safeValue = value || {}
  const gridTemplateColumns = `${LABEL_COL_WIDTH}px repeat(2, minmax(0, 1fr))`
  /** 表头强调（加粗）与上方字段名的显隐：自定义首列文字或标题入表头时均视为强调表头 */
  const hasHeaderLabel = labelColumnHeader !== undefined || !!titleInHeader
  const headerFirstCell = labelColumnHeader !== undefined ? labelColumnHeader : titleInHeader ? label : '检查项目'

  const setCell = (row: string, eye: 'od' | 'os', next: string) => {
    onChange({
      ...safeValue,
      [row]: {
        ...(safeValue[row] || { od: '', os: '' }),
        [eye]: next,
      },
    })
  }

  /** 将单元格原始值转为数字，空值/非数字返回 null */
  const toNumber = (raw: unknown) => {
    if (raw === undefined || raw === null || raw === '') return null
    const num = Number(raw)
    return Number.isNaN(num) ? null : num
  }

  /** 解析公式操作数：数字常量、本表行值（含公式行），或其他 eyeGrid 字段的行值（均按当前眼位取值） */
  const resolveOperand = (operand: EyeGridRowFormula['operands'][number], eye: 'od' | 'os'): number | null => {
    if (typeof operand === 'number') return operand
    if ('key' in operand) {
      const source = context?.[operand.key] as EyeGridValue | undefined
      return toNumber(source?.[operand.row]?.[eye])
    }
    const rowFormula = rowFormulas?.[operand.row]
    if (rowFormula) return computeRowValue(rowFormula, eye)
    return toNumber(safeValue?.[operand.row]?.[eye])
  }

  /** 按公式与眼位算出数值（未格式化）；任一分量缺失或除零返回 null */
  const computeRowValue = (formula: EyeGridRowFormula, eye: 'od' | 'os'): number | null => {
    const nums = formula.operands.map((operand) => resolveOperand(operand, eye))
    if (nums.length === 0 || nums.some((n) => n === null)) return null
    const values = nums as number[]
    const [first = 0, ...rest] = values

    let result: number
    switch (formula.op) {
      case 'add':
        result = rest.reduce((acc, n) => acc + n, first)
        break
      case 'sub':
        result = rest.reduce((acc, n) => acc - n, first)
        break
      case 'mul':
        result = rest.reduce((acc, n) => acc * n, first)
        break
      case 'div':
        if (rest.some((n) => n === 0)) return null
        result = rest.reduce((acc, n) => acc / n, first)
        break
      case 'avg':
        result = values.reduce((acc, n) => acc + n, 0) / values.length
        break
      default:
        return null
    }

    return Number.isFinite(result) ? result : null
  }

  /** 公式行展示文本：按精度格式化，无法计算时留空 */
  const formatRow = (formula: EyeGridRowFormula, eye: 'od' | 'os') => {
    const result = computeRowValue(formula, eye)
    return result === null ? '' : result.toFixed(formula.precision ?? 2)
  }

  const renderCell = (row: string, eye: 'od' | 'os', last: boolean) => {
    const options = rowOptions?.[row]
    const unit = rowUnits?.[row]
    const formula = rowFormulas?.[row]
    const isDisplayRow = !!formula || !!rowReadOnly?.includes(row)
    const isMultiSelectRow = !!rowMultiSelect?.includes(row)
    const cellValue = safeValue[row]?.[eye] || ''
    const selectedList = cellValue ? cellValue.split(',').filter(Boolean) : []

    return (
      <div className={classNames('flex items-center px-2 py-1.5', !last && 'border-r border-slate-200')}>
        {isDisplayRow ? (
          <div className="flex h-9 w-full min-w-0 items-center px-2 text-sm text-slate-600">
            {formula ? formatRow(formula, eye) : cellValue}
          </div>
        ) : isMultiSelectRow ? (
          <div className="flex min-h-9 w-full min-w-0 flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white px-1.5 py-1">
            {(options || []).map((opt) => {
              const on = selectedList.includes(opt)
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={readOnly}
                  onClick={() => {
                    const next = on ? selectedList.filter((v) => v !== opt) : [...selectedList, opt]
                    setCell(row, eye, next.join(','))
                  }}
                  className={classNames(
                    'rounded-md border px-1.5 py-0.5 text-xs transition-colors disabled:cursor-default',
                    on
                      ? 'border-brand-200 bg-brand-50 text-brand-700'
                      : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300',
                  )}
                >
                  {opt}
                </button>
              )
            })}
          </div>
        ) : (
          <div className="flex h-9 w-full min-w-0 items-center overflow-hidden rounded-lg border border-slate-200 bg-white focus-within:border-blue-500">
            {options ? (
              <div className="relative h-full w-full min-w-0">
                <select
                  value={cellValue}
                  disabled={readOnly}
                  onChange={(e) => setCell(row, eye, e.target.value)}
                  className={classNames(
                    'h-full w-full appearance-none bg-transparent pl-2 pr-7 text-sm outline-none',
                    'disabled:bg-slate-50 disabled:text-slate-500',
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
                readOnly={readOnly}
                placeholder={rowPlaceholders?.[row] || placeholder}
                onChange={(e) => setCell(row, eye, e.target.value)}
                className={classNames(
                  'h-full min-w-0 flex-1 bg-transparent px-2 text-sm outline-none',
                  'placeholder:text-slate-400 read-only:bg-slate-50 read-only:text-slate-500',
                )}
              />
            )}
            {unit && (
              <span className="flex h-full shrink-0 items-center border-l border-slate-200 bg-slate-50 px-2 text-xs text-slate-500">
                {unit}
              </span>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      {labelColumnHeader === undefined && !titleInHeader && (
        <div className="text-sm text-slate-700 mb-2">{label}</div>
      )}
      <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200">
        <div className="w-full min-w-[600px]">
          <div
            className={classNames(
              'grid bg-slate-50',
              hasHeaderLabel ? 'text-sm font-semibold text-slate-800' : 'text-xs text-slate-500',
            )}
            style={{ gridTemplateColumns }}
          >
            <div
              className={classNames(
                'sticky left-0 z-20 bg-slate-50 px-2 border-r border-slate-200',
                hasHeaderLabel ? 'py-3' : 'py-1.5',
              )}
            >
              {headerFirstCell}
            </div>
            <div className={classNames('px-2 border-r border-slate-200 whitespace-nowrap', hasHeaderLabel ? 'py-3' : 'py-1.5')}>
              右眼（OD）
            </div>
            <div className={classNames('px-2 whitespace-nowrap', hasHeaderLabel ? 'py-3' : 'py-1.5')}>左眼（OS）</div>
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
