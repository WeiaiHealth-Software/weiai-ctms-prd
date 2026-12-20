import { classNames } from '../../../lib/classNames'
import type { OpsVisit } from '../../../types/ops'

type OpsVisitTimelineProps = {
  visits: OpsVisit[]
  selectedVisitId: string
  onSelect: (visitId: string) => void
}

export default function OpsVisitTimeline({
  visits,
  selectedVisitId,
  onSelect,
}: OpsVisitTimelineProps) {
  return (
    <div className="relative pb-2">
      {/* 垂直参考线 */}
      <div className="absolute top-4 bottom-4 left-[1.375rem] w-[2px] bg-slate-200" />

      <div className="relative space-y-2">
        {visits.map((visit) => {
          const active = selectedVisitId === visit.id
          return (
            <button
              key={visit.id}
              type="button"
              onClick={() => onSelect(visit.id)}
              className={classNames(
                'group flex w-full items-start gap-4 rounded-xl p-3 text-left transition-all',
                active ? 'bg-brand-50/60' : 'hover:bg-slate-50'
              )}
            >
              <div className="relative z-10 mt-1 flex h-4 w-4 shrink-0 items-center justify-center bg-white">
                {active ? (
                  <div className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand-600 bg-white">
                    <div className="h-2 w-2 rounded-full bg-brand-600" />
                  </div>
                ) : (
                  <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-300 bg-white group-hover:border-brand-400" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={classNames(
                      'text-[15px] font-medium transition',
                      active ? 'text-brand-700' : 'text-slate-800 group-hover:text-brand-600'
                    )}
                  >
                    {visit.name}
                  </div>

                  {visit.reviewed && (
                    <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">
                      已复核
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-center text-xs">
                  <span className="w-[60px] text-slate-400">检查日期:</span>
                  <span className="font-medium text-slate-600">{visit.examDate || '--'}</span>
                </div>

                {visit.reviewed && (visit.reviewer || visit.reviewedAt) && (
                  <div className="mt-1.5 space-y-0.5 text-xs text-slate-400">
                    {visit.reviewer && <div>复核人：{visit.reviewer}</div>}
                    {visit.reviewedAt && <div>复核时间：{visit.reviewedAt}</div>}
                  </div>
                )}
              </div>
            </button>
          )
        })}

        {visits.length === 0 && (
          <div className="py-6 text-center text-xs text-slate-400">暂无就诊记录</div>
        )}
      </div>
    </div>
  )
}
