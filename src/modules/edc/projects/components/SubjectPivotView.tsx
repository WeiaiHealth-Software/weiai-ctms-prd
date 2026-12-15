import { Fragment, useMemo, useState, type ReactNode } from 'react'
import { Columns3, Minus, Rows3, TrendingDown, TrendingUp } from 'lucide-react'
import type { BuilderField, DynamicFormValue } from '../../form-engine/types'
import type { Subject } from '../../../../types/subject'
import type { VisitItem } from './VisitTimelines'
import { defaultTemplateFields } from '../../../../data/edc/mockTemplateSchema'
import { classNames } from '../../../../lib/classNames'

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
  '已完成': 'bg-emerald-50 text-emerald-600 border-emerald-200',
  '已预约': 'bg-blue-50 text-blue-600 border-blue-200',
  '未开始': 'bg-slate-100 text-slate-500 border-slate-200',
  '逾期': 'bg-rose-50 text-rose-600 border-rose-200',
}

const subjectStatusStyle: Record<string, string> = {
  '筛选中': 'bg-amber-50 text-amber-600 border-amber-200',
  '已入组': 'bg-blue-50 text-blue-600 border-blue-200',
  '随访中': 'bg-emerald-50 text-emerald-600 border-emerald-200',
  '提前退出': 'bg-slate-100 text-slate-500 border-slate-200',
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
  visits: VisitItem[],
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
  visits: VisitItem[],
  dataMap: Record<string, DynamicFormValue | undefined>,
): PivotGroup[] => {
  const sections = fields.filter((f) => f.type === 'section')
  const rowsBySection = new Map<string, PivotRow[]>()
  sections.forEach((s) => rowsBySection.set(s.id, []))
  const orphanRows: PivotRow[] = []

  fields.forEach((field) => {
    if (field.type === 'section') return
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

function InfoPair({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-baseline gap-1 text-[12px] leading-none">
      <span className="text-slate-400">{label}</span>
      <span className="font-medium text-slate-700">{value || '--'}</span>
    </span>
  )
}

type Orientation = 'metrics-as-rows' | 'visits-as-rows'

function LayoutToggle({ value, onChange }: { value: Orientation; onChange: (value: Orientation) => void }) {
  const options: { value: Orientation; label: string; hint: string; Icon: typeof Rows3 }[] = [
    {
      value: 'metrics-as-rows',
      label: '访视为列',
      hint: '每个访视一列，检查指标逐行罗列，便于纵向对比同一指标的逐次变化',
      Icon: Columns3,
    },
    {
      value: 'visits-as-rows',
      label: '访视为行',
      hint: '每个访视一行，检查指标横向铺开（贴近表单里 OD / OS 的表头习惯）',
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

type SubjectPivotViewProps = {
  subject: Subject
  visits: VisitItem[]
  dataMap: Record<string, DynamicFormValue | undefined>
  headerAction?: ReactNode
}

export default function SubjectPivotView({ subject, visits, dataMap, headerAction }: SubjectPivotViewProps) {
  const [orientation, setOrientation] = useState<Orientation>('metrics-as-rows')
  const groups = useMemo(() => buildPivotGroups(defaultTemplateFields, visits, dataMap), [visits, dataMap])
  const columnHasData = useMemo(
    () => visits.map((v) => {
      const data = dataMap[v.id]
      return !!data && Object.keys(data).length > 0
    }),
    [visits, dataMap],
  )

  const completedCount = visits.filter((v) => v.status === '已完成').length

  return (
    <div className="space-y-4">
      {/* 顶部合并卡片：标题 / 视图切换 + 受试者信息（紧凑） */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-2.5">
          <h2 className="text-base font-bold text-slate-900">跨访视数据透视</h2>
          {headerAction}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 px-5 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
              {subject.initials}
            </div>
            <span className="font-mono text-sm font-bold tracking-wide text-slate-800">{subject.screeningNo}</span>
            <span
              className={classNames(
                'rounded-full border px-2 py-0.5 text-[11px] font-medium',
                subjectStatusStyle[subject.status] || 'bg-slate-100 text-slate-500 border-slate-200',
              )}
            >
              {subject.status}
            </span>
          </div>

          <span className="hidden h-4 w-px bg-slate-200 sm:block" />

          <InfoPair label="随机号" value={subject.randomNo} />
          <InfoPair label="来源" value={subject.source} />
          <InfoPair label="中心" value={subject.center} />
          <InfoPair label="入组日期" value={subject.enrollDate} />
          <InfoPair label="下次访视" value={subject.nextVisitDate} />
          <InfoPair label="当前访视" value={subject.currentVisit} />

          <div className="ml-auto flex items-center gap-2">
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-500"
                style={{ width: `${(completedCount / Math.max(visits.length, 1)) * 100}%` }}
              />
            </div>
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              {completedCount}/{visits.length} 已完成
            </span>
          </div>
        </div>
      </div>

      {/* 整体透视表 */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-2.5">
          <span className="text-[13px] font-medium text-slate-500">
            {orientation === 'metrics-as-rows' ? '同一指标 · 逐访视纵向对比' : '每个访视一行 · 指标横向对比'}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <LayoutToggle value={orientation} onChange={setOrientation} />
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
                          实际 {visit.actualDate || '--'}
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
                    访视阶段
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
                          实际 {visit.actualDate || '--'}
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
