type DividerFieldProps = {
  label: string
  variant?: 'center' | 'group'
}

/** 纯布局元素：居中带两侧细线的分隔标题，或加粗的分组小标题 */
export default function DividerField({ label, variant = 'center' }: DividerFieldProps) {
  if (variant === 'group') {
    return <div className="text-sm font-semibold text-slate-800">{label}</div>
  }

  return (
    <div className="flex items-center gap-4">
      <span className="h-px flex-1 bg-slate-200" />
      <span className="shrink-0 text-[15px] font-medium text-slate-800">{label}</span>
      <span className="h-px flex-1 bg-slate-200" />
    </div>
  )
}
