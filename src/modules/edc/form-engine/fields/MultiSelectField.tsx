import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { classNames } from '../../../../lib/classNames'

type MultiSelectFieldProps = {
  label: string
  value: string[]
  options: string[]
  placeholder?: string
  readOnly?: boolean
  onChange: (value: string[]) => void
}

/** 多选字段：以标签（chip）展示已选项，点击展开下拉勾选 */
export default function MultiSelectField({
  label,
  value,
  options,
  placeholder = '请选择',
  readOnly,
  onChange,
}: MultiSelectFieldProps) {
  const selected = Array.isArray(value) ? value : []
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onDocDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocDown)
    return () => document.removeEventListener('mousedown', onDocDown)
  }, [open])

  const toggle = (opt: string) => {
    const next = selected.includes(opt) ? selected.filter((v) => v !== opt) : [...selected, opt]
    onChange(next)
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm text-slate-700">{label}</label>
      <div ref={wrapperRef} className="relative">
        <div
          role="button"
          tabIndex={0}
          onClick={() => !readOnly && setOpen((o) => !o)}
          className={classNames(
            'flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-sm outline-none',
            readOnly ? 'bg-slate-50' : 'cursor-pointer focus:border-brand-500',
          )}
        >
          {selected.length === 0 && <span className="text-slate-400">{placeholder}</span>}
          {selected.map((v) => (
            <span
              key={v}
              className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-700"
            >
              {v}
              {!readOnly && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggle(v)
                  }}
                  className="text-slate-400 transition-colors hover:text-slate-600"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </span>
          ))}
          <ChevronDown className="ml-auto h-4 w-4 shrink-0 text-slate-400" />
        </div>

        {open && (
          <div className="absolute z-50 mt-2 w-full rounded-xl border border-slate-200 bg-white shadow-lg">
            <div className="max-h-64 overflow-auto p-1">
              {options.map((opt) => {
                const on = selected.includes(opt)
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggle(opt)}
                    className={classNames(
                      'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                      on ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-50',
                    )}
                  >
                    <span className="truncate">{opt}</span>
                    {on && <Check className="h-4 w-4 text-brand-600" />}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
