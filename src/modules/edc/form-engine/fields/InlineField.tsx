import type { ReactNode } from 'react'
import { classNames } from '../../../../lib/classNames'

type InlineFieldProps = {
  label: string
  /** 标签列宽度（px） */
  labelWidth?: number
  required?: boolean
  error?: string
  /** 控件右侧的独立单位格（如 △/D、度、弧秒） */
  unit?: string
  /** 控件：应填满剩余宽度，自身不带边框 */
  children: ReactNode
}

/** 内联字段：标签在左（右对齐）、控件在右，可选独立单位格 */
export default function InlineField({
  label,
  labelWidth = 120,
  required,
  error,
  unit,
  children,
}: InlineFieldProps) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-3">
        <span className="shrink-0 text-right text-sm text-slate-600" style={{ width: labelWidth }}>
          {label}:
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </span>
        <div
          className={classNames(
            'flex h-10 min-w-0 flex-1 items-stretch rounded-lg border bg-white focus-within:border-brand-500',
            error ? 'border-rose-400' : 'border-slate-200'
          )}
        >
          {children}
          {unit && (
            <span className="flex shrink-0 items-center rounded-r-lg border-l border-slate-200 px-3 text-sm text-slate-500">
              {unit}
            </span>
          )}
        </div>
      </div>
      {error && <div className="mt-1 text-right text-xs text-rose-500">{error}</div>}
    </div>
  )
}
