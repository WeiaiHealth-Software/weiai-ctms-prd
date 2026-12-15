/* eslint-disable react-hooks/set-state-in-effect */
import { ArrowLeft, AlertCircle, Check, ClipboardList, Copy, Edit, MoreHorizontal, Paperclip, Save, Table2, Upload, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SectionCard from '../../../components/common/SectionCard'
import { getVisitAttachments } from '../../../data/edc/visitAttachments'
import { projectSubjects } from '../../../data/edc/subjects'
import { subjectVisits } from '../../../data/edc/visits'
import { defaultTemplateFields } from '../../../data/edc/mockTemplateSchema'
import { getVisitFormData } from '../../../data/edc/visitFormData'
import VisitAttachmentDrawer from '../../../modules/edc/projects/components/VisitAttachmentDrawer'
import SubjectPivotView from '../../../modules/edc/projects/components/SubjectPivotView'
import VisitTimeline from '../../../modules/edc/projects/components/VisitTimelines'
import DynamicFormRenderer from '../../../modules/edc/form-engine/DynamicFormRenderer'
import { buildInitialFormData } from '../../../modules/edc/form-engine/utils/buildInitialFormData'
import type { DynamicFormValue } from '../../../modules/edc/form-engine/types'
import { classNames } from '../../../lib/classNames'
import { copyTextToClipboard } from '../../../lib/copyTextToClipboard'
import { useHeaderStore } from '../../../store/useHeaderStore'

export default function SubjectDetailPage() {
  const { projectId, subjectId } = useParams()
  const setTitle = useHeaderStore(state => state.setTitle)
  const [selectedVisitId, setSelectedVisitId] = useState('v1')
  const [readOnly, setReadOnly] = useState(true)
  const [viewMode, setViewMode] = useState<'form' | 'pivot'>('form')
  const [attachmentDrawerOpen, setAttachmentDrawerOpen] = useState(false)
  const [attachmentCount, setAttachmentCount] = useState(0)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const [moreMenuOpen, setMoreMenuOpen] = useState(false)
  const moreMenuRef = useRef<HTMLDivElement | null>(null)

  const subjects = projectId ? projectSubjects[projectId] || [] : []
  const subject = useMemo(() => subjects.find((s) => s.id === subjectId) || null, [subjects, subjectId])

  const [formData, setFormData] = useState<DynamicFormValue>(() => buildInitialFormData(defaultTemplateFields))

  const currentVisit = subjectVisits.find((item) => item.id === selectedVisitId)

  const pivotDataMap = useMemo(() => {
    const map: Record<string, DynamicFormValue | undefined> = {}
    subjectVisits.forEach((visit) => {
      map[visit.id] = subjectId ? getVisitFormData(subjectId, visit.id) : undefined
    })
    return map
  }, [subjectId])

  useEffect(() => {
    if (copyState === 'idle') return
    const timeout = window.setTimeout(() => setCopyState('idle'), 1800)
    return () => window.clearTimeout(timeout)
  }, [copyState])

  useEffect(() => {
    if (!moreMenuOpen) return
    const onPointerDown = (e: MouseEvent) => {
      const el = moreMenuRef.current
      if (el && el.contains(e.target as Node)) return
      setMoreMenuOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreMenuOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [moreMenuOpen])

  const sections = useMemo(() => {
    return defaultTemplateFields.filter(f => f.type === 'section')
  }, [])

  const handleCopySubjectNo = async () => {
    const copied = await copyTextToClipboard(subject?.screeningNo || '')
    setCopyState(copied ? 'copied' : 'failed')
  }

  useEffect(() => {
    if (subject) {
      setTitle('受试者详情', `${subject.initials} · ${subject.screeningNo}`, [
        { text: '开发者账户', color: 'indigo' },
        { text: '超级管理员', color: 'purple' }
      ])
    }
  }, [setTitle, subject])

  useEffect(() => {
    if (!subjectId) return
    const mock = getVisitFormData(subjectId, selectedVisitId)
    const empty = buildInitialFormData(defaultTemplateFields)
    if (mock && Object.keys(mock).length > 0) {
      const merged: DynamicFormValue = { ...empty }
      Object.keys(mock).forEach((key) => {
        const value = (mock as DynamicFormValue)[key]
        const field = defaultTemplateFields.find((f) => f.key === key)
        if (!field) {
          merged[key] = value
          return
        }
        if (field.type === 'eyeGrid') {
          merged[key] = { ...empty[key], ...(value || {}) }
        } else if (field.type === 'matrix') {
          merged[key] = { ...empty[key], ...(value || {}) }
        } else if (field.type === 'dynamicList') {
          merged[key] = Array.isArray(value) && value.length > 0 ? value : empty[key]
        } else {
          merged[key] = value ?? empty[key]
        }
      })
      setFormData(merged)
    } else {
      setFormData(empty)
    }
  }, [subjectId, selectedVisitId])

  useEffect(() => {
    if (!subjectId) {
      setAttachmentCount(0)
      return
    }
    setAttachmentCount(getVisitAttachments(subjectId, selectedVisitId).length)
  }, [subjectId, selectedVisitId])

  if (!subject) {
    return <div className="p-6 text-sm text-slate-500">未找到受试者，请检查路由参数或受试者数据是否存在</div>
  }

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(`field-${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const viewToggle = (
    <div className="inline-flex shrink-0 items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
      <button
        type="button"
        onClick={() => setViewMode('form')}
        className={classNames(
          'inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-[10px] px-3 text-sm transition-colors',
          viewMode === 'form'
            ? 'bg-white font-medium text-blue-600 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        )}
      >
        <ClipboardList className="w-4 h-4" />
        表单视图
      </button>
      <button
        type="button"
        onClick={() => setViewMode('pivot')}
        className={classNames(
          'inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-[10px] px-3 text-sm transition-colors',
          viewMode === 'pivot'
            ? 'bg-white font-medium text-blue-600 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        )}
      >
        <Table2 className="w-4 h-4" />
        透视视图
      </button>
    </div>
  )

  if (viewMode === 'pivot') {
    return (
      <div className="space-y-4 px-5 pb-8 pt-2">
        <Link
          to={`/index/edc/projects/${projectId}`}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          返回受试者列表
        </Link>

        <SubjectPivotView
          subject={subject}
          visits={subjectVisits}
          dataMap={pivotDataMap}
          headerAction={viewToggle}
        />
      </div>
    )
  }

  return (
    <div className="space-y-4 px-5 pb-8 pt-2">
      <Link
        to={`/index/edc/projects/${projectId}`}
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-700"
      >
        <ArrowLeft className="w-4 h-4" />
        返回受试者列表
      </Link>

      <div className="flex items-start gap-5">
        <div className="w-[292px] shrink-0 self-stretch space-y-3">
          <div className="overflow-hidden rounded-2xl bg-blue-600 text-white shadow-sm">
            <div className="px-4 pb-4 pt-4">
              <div className="text-xs text-blue-100">当前受试者</div>
              <div className="mt-1.5 text-[2rem] font-bold leading-none">{subject.initials}</div>
            </div>

            <div className="flex items-center justify-between gap-3 bg-gray-50 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 text-xs font-medium text-slate-500">受试者编号</span>
                <span className="min-w-0 truncate font-mono text-base font-semibold tracking-wide text-blue-700">
                  {subject.screeningNo}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopySubjectNo}
                aria-label={copyState === 'copied' ? '已复制受试者编号' : copyState === 'failed' ? '复制失败，请重试' : '复制受试者编号'}
                title={copyState === 'copied' ? '已复制' : copyState === 'failed' ? '复制失败，请重试' : '复制受试者编号'}
                className={classNames(
                  'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
                  copyState === 'copied'
                    ? 'text-emerald-600'
                    : copyState === 'failed'
                      ? 'text-rose-600'
                      : 'text-blue-700 hover:bg-blue-50'
                )}
              >
                {copyState === 'copied'
                  ? <Check className="h-4 w-4" />
                  : copyState === 'failed'
                    ? <AlertCircle className="h-4 w-4" />
                    : <Copy className="h-4 w-4" />}
              </button>
              <span aria-live="polite" className="sr-only">
                {copyState === 'copied' ? '受试者编号已复制' : copyState === 'failed' ? '复制失败，请重试' : ''}
              </span>
            </div>
            
            <div className="space-y-3 border-t border-blue-500/50 px-4 pb-4 pt-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-blue-200">随机号</span>
                <span className="font-medium">{subject.randomNo}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-blue-200">来源</span>
                <span className="font-medium">{subject.source}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-blue-200">中心</span>
                <span className="font-medium">{subject.center}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-blue-200">入组日期</span>
                <span className="font-medium">{subject.enrollDate}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-blue-200">下次访视</span>
                <span className="font-medium">{subject.nextVisitDate}</span>
              </div>
            </div>
          </div>

          <div className="sticky top-4">
            <SectionCard title="访视阶段" contentClassName="px-4 py-3">
              <VisitTimeline
                visits={subjectVisits}
                selectedVisitId={selectedVisitId}
                onSelect={setSelectedVisitId}
              />
            </SectionCard>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-4 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
            <div>
              <h2 className="whitespace-nowrap text-xl font-bold text-slate-900">
                {currentVisit?.name || '访视'} 数据采集表
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              {readOnly ? (
                <button
                  onClick={() => setReadOnly(false)}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <Edit className="w-4 h-4" />
                  编辑表单
                </button>
              ) : (
                <button
                  onClick={() => setReadOnly(true)}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <Save className="w-4 h-4" />
                  保存表单
                </button>
              )}

              <div ref={moreMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMoreMenuOpen((v) => !v)}
                  aria-label="更多操作"
                  aria-haspopup="menu"
                  aria-expanded={moreMenuOpen}
                  className={classNames(
                    'inline-flex h-10 w-10 items-center justify-center rounded-xl border text-slate-500 transition-colors',
                    moreMenuOpen ? 'border-slate-300 bg-slate-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                  )}
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                {moreMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-300/40"
                  >
                    <div className="border-b border-slate-100 bg-slate-50/50 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
                      {readOnly ? '只读模式' : '编辑模式'}
                    </div>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMoreMenuOpen(false)
                        setAttachmentDrawerOpen(true)
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      {attachmentCount > 0 ? <Paperclip className="w-4 h-4 shrink-0 text-blue-600" /> : <Upload className="w-4 h-4 shrink-0 text-blue-600" />}
                      <span className="font-medium">{attachmentCount > 0 ? '检查单' : '上传检查单'}</span>
                      {attachmentCount > 0 && (
                        <span className="ml-auto rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-600">
                          {attachmentCount} 份
                        </span>
                      )}
                    </button>

                    {readOnly ? (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => setMoreMenuOpen(false)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 text-orange-500" />
                        <span className="font-medium">提出质疑</span>
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => setMoreMenuOpen(false)}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                        >
                          <Save className="w-4 h-4 shrink-0 text-blue-600" />
                          <span className="font-medium">暂存</span>
                        </button>
                        <div className="mx-3 h-px bg-slate-100" />
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setMoreMenuOpen(false)
                            setReadOnly(true)
                          }}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                        >
                          <X className="w-4 h-4 shrink-0 text-slate-400" />
                          <span className="font-medium">取消编辑</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="mx-1 h-6 w-px bg-slate-200" />
              {viewToggle}
            </div>
          </div>

          <DynamicFormRenderer
            fields={defaultTemplateFields}
            formData={formData}
            readOnly={readOnly}
            onChange={(key: string, value: unknown) =>
              setFormData((prev: DynamicFormValue) => ({ ...prev, [key]: value }))
            }
          />
        </div>

        <div className="sticky top-4 w-[224px] shrink-0 self-start">
          <SectionCard title="目录" contentClassName="px-4 py-4">
            <div className="space-y-1 mt-2">
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => handleScrollTo(sec.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                >
                  {sec.label || sec.sectionTitle}
                </button>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <VisitAttachmentDrawer
        open={attachmentDrawerOpen}
        subjectId={subjectId || ''}
        subjectInitials={subject.initials}
        visitId={selectedVisitId}
        visitName={currentVisit?.name || '访视'}
        onClose={() => setAttachmentDrawerOpen(false)}
        onCountChange={setAttachmentCount}
      />
    </div>
  )
}
