import { Fragment, useMemo, useState, type ReactNode } from 'react'
import { Columns3, Minus, Rows3, TrendingDown, TrendingUp } from 'lucide-react'
import type { BuilderField, DynamicFormValue } from '../../modules/edc/form-engine/types'
import { classNames } from '../../lib/classNames'

/** 透视视图的通用访视/就诊条目（由各业务模块自行映射） */
export type PivotVisit = {
  id: string
  name: string
  status: string
  /** 列/行头部展示的日期（如实际访视日期、就诊日期） */
  date?: string
}

type TrendKind = 'neutral' | 'higher-better' | 'lower-better' | null
type RowKind = 'metric' | 'text' | 'list'

type CellValue = {
  text: string | null
  num: number | null
  chips?: string[]
}

type PivotRow = {
  key: string
  label: string
  dim?: string
  kind: RowKind
  trend: TrendKind
  cells: CellValue[]
}

type PivotGroup = {
  key: string
  title: string
  rows: PivotRow[]
}

type Delta = {
  delta: number
  favorable: 'good' | 'bad' | 'neutral'
}

const visitStatusStyle: Record<string, string> = {
  已完成: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  已复核: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  已预约: 'bg-blue-50 text-blue-600 border-blue-200',
  未开始: 'bg-slate-100 text-slate-500 border-slate-200',
  待复核: 'bg-amber-50 text-amber-600 border-amber-200',
  逾期: 'bg-rose-50 text-rose-600 border-rose-200',
}

const toNum = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

const fmtAbs = (n: number) => {
  return Math.abs(n)
    .toFixed(2)
    .replace(/0+$/, '')
    .replace(/\.$/, '')
}

const computeDelta = (cells: CellValue[], index: number, trend: TrendKind): Delta | null => {
  if (!trend) return null
  const curr = cells[index]?.num
  if (curr === null || curr === undefined) return null
  for (let i = index - 1; i >= 0; i--) {
    const prev = cells[i]?.num
    if (prev === null || prev === undefined) continue
    const d = curr - prev
    if (Math.abs(d) < 1e-9) return { delta: 0, favorable: 'neutral' }
    let favorable: Delta['favorable'] = 'neutral'
    if (trend === 'higher-better') favorable = d > 0 ? 'good' : 'bad'
    else if (trend === 'lower-better') favorable = d < 0 ? 'good' : 'bad'
    return { delta: d, favorable }
  }
  return null
}

const buildRowsForField = (
  field: BuilderField,
  visits: PivotVisit[],
  dataMap: Record<string, DynamicFormValue | undefined>,
): PivotRow[] => {
  const rawAt = (visitId: string) => dataMap[visitId]?.[field.key]

  if (field.type === 'number') {
    return [
      {
        key: field.key,
        label: field.label,
        kind: 'metric',
        trend: 'neutral',
        cells: visits.map((v) => {
          const raw = rawAt(v.id)
          const num = toNum(raw)
          return { text: num === null ? null : String(raw), num }
        }),
      },
    ]
  }

  if (field.type === 'eyeGrid') {
    const rows: PivotRow[] = []
    ;(field.rows || []).forEach((rowName) => {
      const isSelecRow = !!field.rowOptions?.[rowName]
      ;(['OD', 'OS'] as const).forEach((eye) => {
        rows.push({
          key: `${field.key}-${rowName}-${eye}`,
          label: rowName,
          dim: eye,
          kind: isSelecRow ? 'text' : 'metric',
          trend: isSelecRow ? null : 'higher-better',
          cells: visits.map((v) => {
            const grid = rawAt(v.id) as Record<string, { od?: string; os?: string }> | undefined
            const raw = grid?.[rowName]?.[eye === 'OD' ? 'od' : 'os']
            if (raw === undefined || raw === null || raw === '') return { text: null, num: null }
            return { text: String(raw), num: toNum(raw) }
          }),
        })
      })
    })
    return rows
  }

  if (field.type === 'matrix') {
    const rows: PivotRow[] = []
    ;(field.cols || []).forEach((col) => {
      ;(field.rows || []).forEach((dim) => {
        rows.push({
          key: `${field.key}-${col}-${dim}`,
          label: col,
          dim,
          kind: 'metric',
          trend: 'higher-better',
          cells: visits.map((v) => {
            const matrix = rawAt(v.id) as Record<string, Record<string, string>> | undefined
            const raw = matrix?.[dim]?.[col]
            if (raw === undefined || raw === null || raw === '') return { text: null, num: null }
            return { text: String(raw), num: toNum(raw) }
          }),
        })
      })
    })
    return rows
  }

  if (field.type === 'labelTable') {
    const rows: PivotRow[] = []
    const columnHeader = field.columns?.[0] || field.label
    ;(field.rows || []).forEach((rowName) => {
      const isSelecRow = !!field.rowOptions?.[rowName]
      rows.push({
        key: `${field.key}-${rowName}`,
        label: columnHeader,
        dim: rowName,
        kind: isSelecRow ? 'text' : 'metric',
        trend: isSelecRow ? null : 'higher-better',
        cells: visits.map((v) => {
          const grid = rawAt(v.id) as Record<string, string> | undefined
          const raw = grid?.[rowName]
          if (raw === undefined || raw === null || raw === '') return { text: null, num: null }
          return { text: String(raw), num: toNum(raw) }
        }),
      })
    })
    return rows
  }

  if (field.type === 'multiSelect') {
    return [
      {
        key: field.key,
        label: field.label,
        kind: 'list',
        trend: null,
        cells: visits.map((v) => {
          const raw = rawAt(v.id)
          const chips = Array.isArray(raw) ? raw.map((item) => String(item)).filter(Boolean) : []
          return { text: null, num: null, chips }
        }),
      },
    ]
  }

  if (field.type === 'checkbox') {
    return [
      {
        key: field.key,
        label: field.label,
        kind: 'text',
        trend: null,
        cells: visits.map((v) => {
          const raw = rawAt(v.id)
          if (raw === undefined || raw === null) return { text: null, num: null }
          return { text: raw ? field.checkboxText || '是' : '否', num: null }
        }),
      },
    ]
  }

  if (field.type === 'dynamicList') {
    const nameKey = field.columns?.[0]
    return [
      {
        key: field.key,
        label: field.label,
        kind: 'list',
        trend: null,
        cells: visits.map((v) => {
          const list = rawAt(v.id)
          const chips = Array.isArray(list)
            ? list
                .map((item) => {
                  if (!item || typeof item !== 'object') return ''
                  return nameKey ? String(item[nameKey] ?? '') : String(Object.values(item)[0] ?? '')
                })
                .filter(Boolean)
            : []
          return { text: null, num: null, chips }
        }),
      },
    ]
  }

  return [
    {
      key: field.key,
      label: field.label,
      kind: 'text',
      trend: null,
      cells: visits.map((v) => {
        const raw = rawAt(v.id)
        return { text: raw ? String(raw) : null, num: null }
      }),
    },
  ]
}

const buildPivotGroups = (
  fields: BuilderField[],
  visits: PivotVisit[],
  dataMap: Record<string, DynamicFormValue | undefined>,
): PivotGroup[] => {
  const sections = fields.filter((f) => f.type === 'section')
  const rowsBySection = new Map<string, PivotRow[]>()
  sections.forEach((s) => rowsBySection.set(s.id, []))
  const orphanRows: PivotRow[] = []

  fields.forEach((field) => {
    if (field.type === 'section' || field.type === 'divider') return
    const rows = buildRowsForField(field, visits, dataMap)
    if (rows.length === 0) return
    if (field.sectionId && rowsBySection.has(field.sectionId)) {
      rowsBySection.get(field.sectionId)!.push(...rows)
    } else {
      orphanRows.push(...rows)
    }
  })

  const groups: PivotGroup[] = []
  sections.forEach((s) => {
    const rows = rowsBySection.get(s.id) || []
    if (rows.length > 0) {
      groups.push({ key: s.id, title: s.sectionTitle || s.label, rows })
    }
  })
  if (orphanRows.length > 0) {
    groups.push({ key: 'orphan', title: '其他信息', rows: orphanRows })
  }
  return groups
}

function DeltaBadge({ delta }: { delta: Delta }) {
  const style =
    delta.favorable === 'good'
      ? 'text-emerald-600'
      : delta.favorable === 'bad'
        ? 'text-rose-500'
        : 'text-slate-400'
  const Icon = delta.delta > 0 ? TrendingUp : delta.delta < 0 ? TrendingDown : Minus
  const text = delta.delta === 0 ? '0' : `${delta.delta > 0 ? '+' : '−'}${fmtAbs(delta.delta)}`
  return (
    <span className={classNames('inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums', style)}>
      <Icon className="h-3 w-3" />
      {text}
    </span>
  )
}

function CellView({ row, index, muted }: { row: PivotRow; index: number; muted: boolean }) {
  const cell = row.cells[index]

  if (row.kind === 'list') {
    if (!cell.chips || cell.chips.length === 0) {
      return <span className="text-slate-300">—</span>
    }
    return (
      <div className="flex flex-wrap gap-1">
        {cell.chips.map((chip, idx) => (
          <span
            key={idx}
            className="inline-flex items-center rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600"
          >
            {chip}
          </span>
        ))}
      </div>
    )
  }

  if (!cell.text) {
    return <span className="text-slate-300">—</span>
  }

  if (row.kind === 'text') {
    const isLong = cell.text.length > 24
    return (
      <span className={classNames('text-slate-600', isLong ? 'text-[12px]' : 'text-[13px]')}>{cell.text}</span>
    )
  }

  const delta = computeDelta(row.cells, index, row.trend)
  return (
    <div className="flex flex-col gap-0.5">
      <span className={classNames('text-[15px] font-semibold tabular-nums', muted ? 'text-slate-400' : 'text-slate-800')}>
        {cell.text}
      </span>
      {delta && <DeltaBadge delta={delta} />}
    </div>
  )
}

type Orientation = 'metrics-as-rows' | 'visits-as-rows'

function LayoutToggle({
  value,
  onChange,
  visitNoun,
}: {
  value: Orientation
  onChange: (value: Orientation) => void
  visitNoun: string
}) {
  const options: { value: Orientation; label: string; hint: string; Icon: typeof Rows3 }[] = [
    {
      value: 'metrics-as-rows',
      label: `${visitNoun}为列`,
      hint: `每个${visitNoun}一列，检查指标逐行罗列，便于纵向对比同一指标的逐次变化`,
      Icon: Columns3,
    },
    {
      value: 'visits-as-rows',
      label: `${visitNoun}为行`,
      hint: `每个${visitNoun}一行，检查指标横向铺开（贴近表单里 OD / OS 的表头习惯）`,
      Icon: Rows3,
    },
  ]

  return (
    <div className="inline-flex shrink-0 items-center gap-0.5 rounded-[10px] border border-slate-200 bg-slate-100 p-0.5">
      {options.map(({ value: optionValue, label, hint, Icon }) => (
        <button
          key={optionValue}
          type="button"
          title={hint}
          onClick={() => onChange(optionValue)}
          className={classNames(
            'inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-[8px] px-3 text-xs transition-colors',
            value === optionValue
              ? 'bg-white font-medium text-blue-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-700',
          )}
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </button>
      ))}
    </div>
  )
}

export type FormPivotViewProps = {
  /** 表单 schema（顶层 section 分组，子字段逐行展开） */
  fields: BuilderField[]
  /** 各次访视 / 就诊记录 */
  visits: PivotVisit[]
  /** visitId -> 该次表单数据 */
  dataMap: Record<string, DynamicFormValue | undefined>
  title?: string
  /** 标题栏右侧操作（如视图切换） */
  headerAction?: ReactNode
  /** 顶部信息卡第二行：各业务自定义摘要信息 */
  summary?: ReactNode
  /** 文案名词：'访视' | '就诊'，默认 '访视' */
  visitNoun?: string
  /** 左侧表头列名，默认 `${visitNoun}阶段` */
  visitColumnLabel?: string
  /** 日期前缀，默认 '实际' */
  dateLabel?: string
  /** 是否渲染内置的顶部合并卡片（标题 / 摘要）。页面自带统一头部时可关闭，默认 true */
  showHeader?: boolean
}

export default function FormPivotView({
  fields,
  visits,
  dataMap,
  title = '跨访视数据透视',
  headerAction,
  summary,
  visitNoun = '访视',
  visitColumnLabel,
  dateLabel = '实际',
  showHeader = true,
}: FormPivotViewProps) {
  const [orientation, setOrientation] = useState<Orientation>('metrics-as-rows')
  const groups = useMemo(() => buildPivotGroups(fields, visits, dataMap), [fields, visits, dataMap])
  const columnHasData = useMemo(
    () =>
      visits.map((v) => {
        const data = dataMap[v.id]
        return !!data && Object.keys(data).length > 0
      }),
    [visits, dataMap],
  )

  const resolvedColumnLabel = visitColumnLabel || `${visitNoun}阶段`

  return (
    <div className="space-y-4">
      {/* 顶部合并卡片：标题 / 视图切换 + 自定义摘要信息 */}
      {showHeader && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-2.5">
            <h2 className="text-base font-bold text-slate-900">{title}</h2>
            {headerAction}
          </div>

          {summary && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 px-5 py-2.5">
              {summary}
            </div>
          )}
        </div>
      )}

      {/* 整体透视表 */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-2.5">
          <span className="text-[13px] font-medium text-slate-500">
            {orientation === 'metrics-as-rows'
              ? `同一指标 · 逐${visitNoun}纵向对比`
              : `每个${visitNoun}一行 · 指标横向对比`}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <LayoutToggle value={orientation} onChange={setOrientation} visitNoun={visitNoun} />
            <span className="hidden h-4 w-px bg-slate-200 sm:block" />
            <div className="flex items-center gap-4 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                相较上次向好
              </span>
              <span className="inline-flex items-center gap-1">
                <TrendingDown className="h-3.5 w-3.5 text-rose-500" />
                相较上次转差
              </span>
              <span className="inline-flex items-center gap-1">
                <Minus className="h-3.5 w-3.5 text-slate-400" />
                持平 / 中性
              </span>
            </div>
          </div>
        </div>

        <div className="max-h-[calc(100vh-270px)] overflow-auto">
          {orientation === 'metrics-as-rows' ? (
            <table className="w-full border-separate border-spacing-0 text-sm">
              <thead>
                <tr>
                  <th className="sticky left-0 top-0 z-30 w-[220px] min-w-[220px] border-b border-r border-slate-200 bg-slate-50 px-4 py-3 text-left align-bottom text-xs font-semibold text-slate-500">
                    检查指标
                  </th>
                  {visits.map((visit, i) => {
                    const statusStyle = visitStatusStyle[visit.status] || 'bg-slate-100 text-slate-500 border-slate-200'
                    return (
                      <th
                        key={visit.id}
                        className={classNames(
                          'sticky top-0 z-20 min-w-[150px] border-b border-r border-slate-200 px-4 py-3 text-left align-top last:border-r-0',
                          columnHasData[i] ? 'bg-slate-50' : 'bg-slate-100/80',
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span className={classNames('font-bold', columnHasData[i] ? 'text-slate-800' : 'text-slate-400')}>
                            {visit.name}
                          </span>
                          <span className={classNames('rounded-full border px-1.5 py-0.5 text-[10px] font-medium', statusStyle)}>
                            {visit.status}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] font-normal text-slate-400">
                          {dateLabel} {visit.date || '--'}
                        </div>
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody>
                {groups.map((group) => (
                  <Fragment key={group.key}>
                    <tr>
                      <td
                        colSpan={visits.length + 1}
                        className="sticky left-0 z-10 border-b border-slate-100 bg-indigo-50/70 px-4 py-2 text-[12px] font-bold text-indigo-700"
                      >
                        {group.title}
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.key} className="group/row">
                        <td className="sticky left-0 z-10 border-b border-r border-slate-100 bg-white px-4 py-2.5 text-slate-700 group-hover/row:bg-slate-50">
                          <div className="flex items-center gap-2">
                            <span className="truncate">{row.label}</span>
                            {row.dim && (
                              <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                                {row.dim}
                              </span>
                            )}
                          </div>
                        </td>
                        {row.cells.map((_, i) => (
                          <td
                            key={`${row.key}-${visits[i].id}`}
                            className={classNames(
                              'border-b border-r border-slate-100 px-4 py-2.5 align-middle last:border-r-0 group-hover/row:bg-slate-50/70',
                              !columnHasData[i] && 'bg-slate-50/50',
                            )}
                          >
                            <CellView row={row} index={i} muted={!columnHasData[i]} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full border-separate border-spacing-0 text-sm">
              <thead>
                <tr>
                  <th className="sticky left-0 top-0 z-40 w-[170px] min-w-[170px] border-b border-r border-slate-200 bg-slate-50 px-4 py-2 text-left align-bottom text-xs font-semibold text-slate-500">
                    {resolvedColumnLabel}
                  </th>
                  {groups.map((group) => (
                    <th
                      key={group.key}
                      colSpan={group.rows.length}
                      className="sticky top-0 z-30 border-b border-r border-slate-200 bg-indigo-50/70 px-3 py-2 text-left text-[12px] font-bold text-indigo-700"
                    >
                      {group.title}
                    </th>
                  ))}
                </tr>
                <tr>
                  <th className="sticky left-0 top-[33px] z-40 w-[170px] min-w-[170px] border-b border-r border-slate-200 bg-slate-50 px-4 py-2 text-left align-bottom text-xs font-semibold text-slate-500">
                    检查指标
                  </th>
                  {groups.map((group) =>
                    group.rows.map((row) => (
                      <th
                        key={row.key}
                        className="sticky top-[33px] z-20 min-w-[112px] border-b border-r border-slate-200 bg-slate-50 px-3 py-2 text-left align-bottom"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[12px] font-semibold text-slate-700">{row.label}</span>
                          {row.dim && (
                            <span className="shrink-0 rounded bg-slate-200/70 px-1 py-0.5 text-[10px] font-medium text-slate-500">
                              {row.dim}
                            </span>
                          )}
                        </div>
                      </th>
                    )),
                  )}
                </tr>
              </thead>
              <tbody>
                {visits.map((visit, vi) => {
                  const statusStyle = visitStatusStyle[visit.status] || 'bg-slate-100 text-slate-500 border-slate-200'
                  return (
                    <tr key={visit.id} className="group/row">
                      <td className="sticky left-0 z-10 border-b border-r border-slate-100 bg-white px-4 py-2.5 align-top group-hover/row:bg-slate-50">
                        <div className="flex items-center gap-2">
                          <span className={classNames('font-bold', columnHasData[vi] ? 'text-slate-800' : 'text-slate-400')}>
                            {visit.name}
                          </span>
                          <span className={classNames('rounded-full border px-1.5 py-0.5 text-[10px] font-medium', statusStyle)}>
                            {visit.status}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] font-normal text-slate-400">
                          {dateLabel} {visit.date || '--'}
                        </div>
                      </td>
                      {groups.map((group) =>
                        group.rows.map((row) => (
                          <td
                            key={`${visit.id}-${row.key}`}
                            className={classNames(
                              'border-b border-r border-slate-100 px-3 py-2.5 align-top group-hover/row:bg-slate-50/70',
                              !columnHasData[vi] && 'bg-slate-50/50',
                            )}
                          >
                            <CellView row={row} index={vi} muted={!columnHasData[vi]} />
                          </td>
                        )),
                      )}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
