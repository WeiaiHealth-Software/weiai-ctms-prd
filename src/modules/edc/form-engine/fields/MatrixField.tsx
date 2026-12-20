import { classNames } from '../../../../lib/classNames'

type MatrixValue = Record<string, Record<string, string>>

type MatrixFieldProps = {
  label: string
  rows: string[]
  cols: string[]
  rowUnits?: Record<string, string>
  value: MatrixValue
  readOnly?: boolean
  onChange: (value: MatrixValue) => void
}

// 左侧维度列固定宽度，数据列等分剩余空间；窄屏下整表保持 min-w-[600px] 并横向滚动、左列 sticky 固定
const LABEL_COL_WIDTH = 200

export default function MatrixField({
  label,
  rows,
  cols,
  rowUnits,
  value,
  readOnly,
  onChange,
}: MatrixFieldProps) {
  const safeValue = value || {}
  const gridTemplateColumns = `${LABEL_COL_WIDTH}px repeat(${cols.length}, minmax(0, 1fr))`

  return (
    <div>
      <div className="text-sm text-slate-700 mb-2">{label}</div>

      <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200">
        <div className="w-full min-w-[600px]">
          <div className="grid bg-slate-50 text-xs text-slate-500" style={{ gridTemplateColumns }}>
            <div className="sticky left-0 z-20 bg-slate-50 px-2 py-1.5 border-r border-slate-200">维度</div>
            {cols.map((col) => (
              <div key={col} className="px-2 py-1.5 border-r last:border-r-0 border-slate-200 whitespace-nowrap">
                {col}
              </div>
            ))}
          </div>

          {rows.map((row) => (
            <div
              key={row}
              className="grid border-t border-slate-200"
              style={{ gridTemplateColumns }}
            >
              <div className="sticky left-0 z-10 bg-slate-50 px-2 py-1.5 text-sm text-slate-600 border-r border-slate-200">
                {row}
              </div>

              {cols.map((col) => (
                <div
                  key={`${row}-${col}`}
                  className={classNames(
                    'flex items-center px-2 py-1.5 border-slate-200',
                    'border-r last:border-r-0',
                  )}
                >
                  <div className="relative w-full min-w-0">
                    <input
                      value={safeValue[row]?.[col] || ''}
                      readOnly={readOnly}
                      onChange={(e) =>
                        onChange({
                          ...safeValue,
                          [row]: {
                            ...(safeValue[row] || {}),
                            [col]: e.target.value,
                          },
                        })
                      }
                      className={classNames(
                        'h-9 w-full min-w-[64px] rounded-lg border border-slate-200 px-2 text-sm outline-none',
                        'focus:border-blue-500 bg-white read-only:bg-slate-50 read-only:text-slate-500',
                        rowUnits?.[row] && 'pr-7',
                      )}
                    />
                    {rowUnits?.[row] && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
                        {rowUnits[row]}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
