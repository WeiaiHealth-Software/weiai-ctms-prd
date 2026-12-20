import type { ReactNode } from 'react'
import type { DynamicFormValue } from '../../form-engine/types'
import type { Subject } from '../../../../types/subject'
import type { VisitItem } from './VisitTimelines'
import { defaultTemplateFields } from '../../../../data/edc/mockTemplateSchema'
import FormPivotView, { type PivotVisit } from '../../../../components/common/FormPivotView'
import { classNames } from '../../../../lib/classNames'

const subjectStatusStyle: Record<string, string> = {
  筛选中: 'bg-amber-50 text-amber-600 border-amber-200',
  已入组: 'bg-blue-50 text-blue-600 border-blue-200',
  随访中: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  提前退出: 'bg-slate-100 text-slate-500 border-slate-200',
}

function InfoPair({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-baseline gap-1 text-[12px] leading-none">
      <span className="text-slate-400">{label}</span>
      <span className="font-medium text-slate-700">{value || '--'}</span>
    </span>
  )
}

type SubjectPivotViewProps = {
  subject: Subject
  visits: VisitItem[]
  dataMap: Record<string, DynamicFormValue | undefined>
  headerAction?: ReactNode
}

export default function SubjectPivotView({ subject, visits, dataMap, headerAction }: SubjectPivotViewProps) {
  const pivotVisits: PivotVisit[] = visits.map((v) => ({
    id: v.id,
    name: v.name,
    status: v.status,
    date: v.actualDate,
  }))

  const completedCount = visits.filter((v) => v.status === '已完成').length

  const summary = (
    <>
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
    </>
  )

  return (
    <FormPivotView
      fields={defaultTemplateFields}
      visits={pivotVisits}
      dataMap={dataMap}
      title="跨访视数据透视"
      headerAction={headerAction}
      summary={summary}
      visitNoun="访视"
      visitColumnLabel="访视阶段"
      dateLabel="实际"
    />
  )
}
