import { Check } from 'lucide-react'
import { classNames } from '../../../../lib/classNames'

type CheckboxFieldProps = {
  label: string
  value: boolean
  /** 勾选框右侧文字，默认「是」 */
  text?: string
  readOnly?: boolean
  onChange: (value: boolean) => void
}

/** 单复选字段：加粗标题 + 绿色勾选框（勾选后右侧展示文字） */
export default function CheckboxField({ label, value, text = '是', readOnly, onChange }: CheckboxFieldProps) {
  const checked = !!value

  return (
    <div>
      <div className="mb-2 text-sm font-semibold text-slate-800">{label}</div>
      <label
        className={classNames(
          'inline-flex items-center gap-2 text-sm text-slate-700',
          readOnly ? 'cursor-default' : 'cursor-pointer select-none',
        )}
      >
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          disabled={readOnly}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span
          className={classNames(
            'flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors',
            checked ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 bg-white',
            readOnly && 'opacity-60',
          )}
        >
          {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
        </span>
        <span className={classNames(checked ? 'text-slate-800' : 'text-slate-500')}>{text}</span>
      </label>
    </div>
  )
}
