import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ClipboardList,
  Edit,
  MoreHorizontal,
  Save,
  Settings2,
  Table2,
  Trash2,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SectionCard from '../../../components/common/SectionCard'
import Select from '../../../components/form/Select'
import FormPivotView, { type PivotVisit } from '../../../components/common/FormPivotView'
import { useHeaderStore } from '../../../store/useHeaderStore'
import { useOpsStore } from '../../../store/useOpsStore'
import DynamicFieldRenderer from '../../../modules/edc/form-engine/DynamicFieldRenderer'
import { buildInitialFormData } from '../../../modules/edc/form-engine/utils/buildInitialFormData'
import type { BuilderField, DynamicFormValue } from '../../../modules/edc/form-engine/types'
import OpsVisitTimeline from '../../../modules/ops/components/VisitTimeline'
import { getSchemaTabs } from '../../../data/ops/formSchema'
import { OPS_EXAMINERS } from '../../../data/ops/profiles'
import { classNames } from '../../../lib/classNames'
import { calcAge } from '../../../lib/calcAge'

/** 单行输入类字段限制最大宽度，避免被拉长 */
const COMPACT_FIELD_TYPES = ['text', 'number', 'date', 'select']

export default function ProfileDetailPage() {
  const { profileId } = useParams()
  const setTitle = useHeaderStore((state) => state.setTitle)

  const profiles = useOpsStore((state) => state.profiles)
  const schema = useOpsStore((state) => state.schema)
  const visitsByProfile = useOpsStore((state) => state.visits)
  const setVisitFormValue = useOpsStore((state) => state.setVisitFormValue)
  const setVisitMeta = useOpsStore((state) => state.setVisitMeta)
  const removeVisit = useOpsStore((state) => state.removeVisit)

  const profile = useMemo(() => profiles.find((p) => p.id === profileId) || null, [profiles, profileId])
  const visits = useMemo(
    () => (profileId ? visitsByProfile[profileId] || [] : []),
    [visitsByProfile, profileId]
  )
  const tabs = useMemo(() => getSchemaTabs(schema), [schema])

  const [selectedVisitId, setSelectedVisitId] = useState('')
  const [activeTabId, setActiveTabId] = useState('')
  const [viewMode, setViewMode] = useState<'form' | 'pivot'>('form')
  const [readOnly, setReadOnly] = useState(true)
  const [saved, setSaved] = useState(false)
  const [moreMenuOpen, setMoreMenuOpen] = useState(false)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const moreMenuRef = useRef<HTMLDivElement | null>(null)

  // 关闭「更多」菜单：点击外部或按 Esc
  useEffect(() => {
    if (!moreMenuOpen) return
    const onPointerDown = (e: MouseEvent) => {
      if (moreMenuRef.current && moreMenuRef.current.contains(e.target as Node)) return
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

  // 删除确认弹窗支持 Esc 关闭
  useEffect(() => {
    if (!confirmDeleteOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmDeleteOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [confirmDeleteOpen])

  // 默认选中最近一次就诊
  useEffect(() => {
    if (visits.length === 0) {
      if (selectedVisitId) setSelectedVisitId('')
      return
    }
    if (!visits.some((v) => v.id === selectedVisitId)) {
      setSelectedVisitId(visits[visits.length - 1].id)
    }
  }, [visits, selectedVisitId])

  useEffect(() => {
    if (tabs.length === 0) {
      if (activeTabId) setActiveTabId('')
      return
    }
    if (!tabs.some((t) => t.id === activeTabId)) {
      setActiveTabId(tabs[0].id)
    }
  }, [tabs, activeTabId])

  useEffect(() => {
    if (profile) {
      setTitle('档案详情', `${profile.name} · ${profile.id}`, [
        { text: '视光医生', color: 'emerald' },
        { text: '门诊护士', color: 'indigo' },
      ])
    }
  }, [setTitle, profile])

  const currentVisit = useMemo(
    () => visits.find((v) => v.id === selectedVisitId) || visits[0] || null,
    [visits, selectedVisitId]
  )

  // 当前就诊的表单数据（默认值 + 已存值合并）
  const formData: DynamicFormValue = useMemo(() => {
    const base = buildInitialFormData(schema)
    const raw = currentVisit?.formData || {}
    Object.keys(raw).forEach((key) => {
      const value = raw[key]
      const field = schema.find((f) => f.key === key)
      if (field && (field.type === 'eyeGrid' || field.type === 'matrix')) {
        base[key] = { ...(base[key] || {}), ...(value || {}) }
      } else {
        base[key] = value
      }
    })
    return base
  }, [schema, currentVisit])

  const activeTab = tabs.find((t) => t.id === activeTabId)
  const activeFields = useMemo(
    () => schema.filter((f) => f.type !== 'section' && f.sectionId === activeTabId),
    [schema, activeTabId]
  )

  // 按 card 分组：相邻且同 card 的字段归入同一张子卡片（无 card 时整体作为一张卡片）
  const activeCards = useMemo(() => {
    const cards: { title?: string; fields: BuilderField[] }[] = []
    activeFields.forEach((field) => {
      const last = cards[cards.length - 1]
      if (last && last.title === field.card) {
        last.fields.push(field)
        return
      }
      cards.push({ title: field.card, fields: [field] })
    })
    return cards
  }, [activeFields])

  /** 渲染单个字段（含数据绑定） */
  const renderDynamicField = (field: BuilderField) => (
    <DynamicFieldRenderer
      field={field}
      value={formData[field.key]}
      context={formData}
      readOnly={readOnly}
      onChange={(value) =>
        profileId &&
        currentVisit &&
        setVisitFormValue(profileId, currentVisit.id, field.key, value)
      }
    />
  )

  /** 内联模式：两列网格，分隔元素独占整行 */
  const renderInlineFields = (fields: BuilderField[]) => (
    <div className="grid grid-cols-2 gap-x-6 gap-y-5">
      {fields.map((field) => (
        <div
          key={field.id}
          id={`field-${field.id}`}
          className={classNames('min-w-0', field.type === 'divider' && 'col-span-2')}
        >
          {renderDynamicField(field)}
        </div>
      ))}
    </div>
  )

  /** 默认模式：垂直单列，相邻且同 group 的字段并排 */
  const renderStackedFields = (fields: BuilderField[]) => {
    const groups: BuilderField[][] = []
    fields.forEach((field) => {
      const last = groups[groups.length - 1]
      if (field.group && last && last[last.length - 1].group === field.group) {
        last.push(field)
      } else {
        groups.push([field])
      }
    })

    return (
      <div className="space-y-6">
        {groups.map((group) =>
          group.length > 1 ? (
            <div
              key={group[0].id}
              className="grid items-start gap-4"
              style={{ gridTemplateColumns: `repeat(${group.length}, minmax(0, 1fr))` }}
            >
              {group.map((field) => (
                <div key={field.id} id={`field-${field.id}`} className="min-w-0">
                  {renderDynamicField(field)}
                </div>
              ))}
            </div>
          ) : (
            <div
              key={group[0].id}
              id={`field-${group[0].id}`}
              className={classNames(COMPACT_FIELD_TYPES.includes(group[0].type) && 'max-w-[256px]')}
            >
              {renderDynamicField(group[0])}
            </div>
          )
        )}
      </div>
    )
  }

  const pivotVisits: PivotVisit[] = useMemo(
    () =>
      visits.map((v) => ({
        id: v.id,
        name: v.name,
        status: v.reviewed ? '已复核' : '待复核',
        date: v.examDate,
      })),
    [visits]
  )

  const pivotDataMap = useMemo(() => {
    const map: Record<string, DynamicFormValue | undefined> = {}
    visits.forEach((v) => {
      map[v.id] = v.formData
    })
    return map
  }, [visits])

  if (!profile) {
    return (
      <div className="p-6">
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <div className="text-base font-semibold text-slate-800">未找到患者档案</div>
          <div className="mt-2 text-sm text-slate-400">请检查路由参数或档案数据是否存在</div>
          <Link
            to="/index/ops/profiles"
            className="mt-4 inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-800"
          >
            <ArrowLeft className="w-4 h-4" />
            返回档案列表
          </Link>
        </div>
      </div>
    )
  }

  const age = calcAge(profile.birthDate)

  const handleSave = () => {
    setReadOnly(true)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  const handleConfirmDelete = () => {
    if (profileId && currentVisit) {
      removeVisit(profileId, currentVisit.id)
    }
    setConfirmDeleteOpen(false)
  }

  const viewToggle = (
    <div className="inline-flex shrink-0 items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
      <button
        type="button"
        onClick={() => setViewMode('form')}
        className={classNames(
          'inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-[10px] px-3 text-sm transition-colors',
          viewMode === 'form'
            ? 'bg-white font-medium text-brand-600 shadow-sm'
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
            ? 'bg-white font-medium text-brand-600 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        )}
      >
        <Table2 className="w-4 h-4" />
        透视视图
      </button>
    </div>
  )

  const topBar = (
    <div className="flex items-center justify-between gap-4">
      <Link
        to="/index/ops/profiles"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-700"
      >
        <ArrowLeft className="w-4 h-4" />
        返回患者列表
      </Link>
      <Link
        to="/index/ops/config"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand-700"
      >
        <Settings2 className="w-4 h-4" />
        表单配置
      </Link>
    </div>
  )

  const reviewed = currentVisit?.reviewed ?? false

  return (
    <div className="space-y-4 px-5 pb-8 pt-2">
      {topBar}

      <div className="flex items-start gap-5">
        {/* 左侧：患者卡片 + 就诊时间轴 */}
        <div className="w-[292px] shrink-0 self-stretch space-y-3">
          <div className="overflow-hidden rounded-2xl bg-brand-600 text-white shadow-sm">
            <div className="px-4 pb-4 pt-4">
              <div className="text-xs text-brand-100">当前患者</div>
              <div className="mt-1.5 text-[1.75rem] font-bold leading-none">{profile.name}</div>
            </div>

            <div className="flex items-center justify-between gap-3 bg-gray-50 px-4 py-3">
              <span className="shrink-0 text-xs font-medium text-slate-500">档案编号</span>
              <span className="min-w-0 truncate font-mono text-base font-semibold tracking-wide text-brand-700">
                {profile.id}
              </span>
            </div>

            <div className="space-y-3 border-t border-brand-500/50 px-4 pb-4 pt-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-brand-200">性别</span>
                <span className="font-medium">{profile.gender}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-brand-200">年龄</span>
                <span className="font-medium">{age === null ? '--' : `${age}岁`}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-brand-200">服务点</span>
                <span className="font-medium">{profile.servicePoint}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-brand-200">来源</span>
                <span className="font-medium">{profile.source}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-brand-200">建档日期</span>
                <span className="font-medium">{profile.createdAt}</span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="shrink-0 text-brand-200">防控手段</span>
                <div className="flex flex-wrap justify-end gap-1">
                  {profile.controlMeasures.length === 0 ? (
                    <span className="font-medium">无</span>
                  ) : (
                    profile.controlMeasures.map((m) => (
                      <span
                        key={m}
                        className="rounded-md bg-white/15 px-1.5 py-0.5 text-[11px] font-medium text-white"
                      >
                        {m}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="sticky top-4">
            <SectionCard title="就诊记录" contentClassName="px-4 py-3">
              <OpsVisitTimeline
                visits={visits}
                selectedVisitId={selectedVisitId}
                onSelect={setSelectedVisitId}
              />
            </SectionCard>
          </div>
        </div>

        {/* 右侧：就诊记录头部 + 表单 / 透视视图 */}
        <div className="min-w-0 flex-1 space-y-4 pb-12">
          {/* 头部卡片：第一行标题 + 状态 + 视图切换；第二行（仅表单视图）检查人员 / 检查日期 / 是否复核 / 编辑保存 / 更多 */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <div className="flex items-center gap-3">
                <h2 className="whitespace-nowrap text-xl font-bold text-slate-900">
                  {viewMode === 'pivot'
                    ? '就诊记录数据透视'
                    : `${currentVisit?.name || '就诊'} 检查记录`}
                </h2>
                {viewMode === 'form' && (
                  <span
                    className={classNames(
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                      reviewed
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-600'
                        : 'border-amber-200 bg-amber-50 text-amber-600'
                    )}
                  >
                    {reviewed ? '已复核' : '待复核'}
                  </span>
                )}
              </div>
              {viewToggle}
            </div>

            {viewMode === 'form' && (
              <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap text-sm text-slate-500">检查人员</span>
                <Select
                  value={currentVisit?.examiner || ''}
                  onChange={(value) =>
                    profileId && currentVisit && setVisitMeta(profileId, currentVisit.id, { examiner: value })
                  }
                  options={OPS_EXAMINERS.map((name) => ({ value: name, label: name }))}
                  disabled={readOnly || !currentVisit}
                  placeholder="请选择"
                  className="w-[136px]"
                  triggerClassName="h-9"
                />
              </div>

              <div className="mx-1 h-6 w-px bg-slate-200" />

              <div className="flex items-center gap-2">
                <span className="whitespace-nowrap text-sm text-slate-500">检查日期</span>
                <input
                  type="date"
                  value={currentVisit?.examDate || ''}
                  onChange={(e) =>
                    profileId &&
                    currentVisit &&
                    setVisitMeta(profileId, currentVisit.id, { examDate: e.target.value })
                  }
                  disabled={readOnly || !currentVisit}
                  className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand-500 disabled:bg-slate-100 disabled:text-slate-400"
                />
              </div>

              <div className="mx-1 h-6 w-px bg-slate-200" />

              <div className="flex items-center gap-2">
                <span className="whitespace-nowrap text-sm text-slate-500">是否复核</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={reviewed}
                  disabled={readOnly || !currentVisit}
                  onClick={() =>
                    profileId && currentVisit && setVisitMeta(profileId, currentVisit.id, { reviewed: !reviewed })
                  }
                  className={classNames(
                    'relative inline-flex h-[26px] w-[76px] shrink-0 items-center rounded-full transition-colors',
                    reviewed ? 'bg-emerald-500' : 'bg-slate-300',
                    (readOnly || !currentVisit) && 'cursor-not-allowed opacity-60'
                  )}
                >
                  {/* 滑块：轨道 76×26，内边距 3，滑块 20×20 → 位移动画 50px */}
                  <span
                    className={classNames(
                      'absolute left-[3px] top-[3px] h-[20px] w-[20px] rounded-full bg-white shadow-sm transition-transform duration-200',
                      reviewed ? 'translate-x-[50px]' : 'translate-x-0'
                    )}
                  />
                  {/* 文案：占据滑块对侧的剩余空间并居中 */}
                  <span
                    className={classNames(
                      'absolute inset-y-0 flex items-center justify-center text-[11px] font-medium leading-none text-white transition-all duration-200',
                      reviewed ? 'left-[8px] right-[24px]' : 'left-[24px] right-[8px]'
                    )}
                  >
                    {reviewed ? '已复核' : '未复核'}
                  </span>
                </button>
              </div>

              <div className="flex-1" />

              {readOnly ? (
                <button
                  type="button"
                  onClick={() => setReadOnly(false)}
                  disabled={!currentVisit}
                  className="inline-flex h-9 items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Edit className="w-4 h-4" />
                  编辑
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex h-9 items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700"
                >
                  {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                  {saved ? '已保存' : '保存'}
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
                    'inline-flex h-9 w-9 items-center justify-center rounded-xl border text-slate-500 transition-colors',
                    moreMenuOpen ? 'border-slate-300 bg-slate-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                  )}
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                {moreMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1 shadow-xl shadow-slate-300/40"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      disabled={!currentVisit}
                      onClick={() => {
                        setMoreMenuOpen(false)
                        setConfirmDeleteOpen(true)
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4 shrink-0" />
                      删除本次就诊
                    </button>
                  </div>
                )}
              </div>
            </div>
            )}
          </div>

          {/* Tab 栏（独立于表单卡片之外） */}
          {viewMode === 'form' && tabs.length > 0 && (
            <div className="flex flex-wrap items-center gap-1 border-b border-slate-200" role="tablist">
              {tabs.map((tab) => {
                const active = tab.id === activeTabId
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTabId(tab.id)}
                    className={classNames(
                      '-mb-px inline-flex items-center border-b-2 px-4 py-2.5 text-sm transition-colors',
                      active
                        ? 'border-brand-600 font-medium text-brand-600'
                        : 'border-transparent text-slate-500 hover:text-brand-600'
                    )}
                  >
                    {tab.sectionTitle || tab.label || '未命名 Tab'}
                  </button>
                )
              })}
            </div>
          )}

          {/* 表单视图：当前 Tab 的表单卡片固定 800px 宽；透视视图：跨就诊汇总占满整宽 */}
          {viewMode === 'form' ? (
            <div className={classNames('max-w-full w-[800px] space-y-4')}>
            {activeFields.length > 0 ? (
              activeCards.map((card, index) => (
                <div
                  key={card.title ?? index}
                  className="rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  {card.title && (
                    <div className="border-b border-slate-200 px-6 py-4">
                      <h3 className="text-base font-bold text-slate-800">{card.title}</h3>
                    </div>
                  )}
                  <div className={card.title ? 'px-6 py-5' : 'p-6'}>
                    {card.fields.some((field) => field.inline)
                      ? renderInlineFields(card.fields)
                      : renderStackedFields(card.fields)}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 py-16 text-center">
                  <div className="text-sm font-medium text-slate-600">
                    「{activeTab?.sectionTitle || activeTab?.label || '当前 Tab'}」暂无可填写字段
                  </div>
                  <Link
                    to="/index/ops/config"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-800"
                  >
                    <Settings2 className="w-4 h-4" />
                    前往表单配置添加字段
                  </Link>
                </div>
              </div>
              )}
            </div>
          ) : (
            <FormPivotView
              fields={schema}
              visits={pivotVisits}
              dataMap={pivotDataMap}
              showHeader={false}
              visitNoun="就诊"
              dateLabel="就诊"
            />
          )}
        </div>
      </div>

      {confirmDeleteOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/40 px-4"
          role="dialog"
          aria-modal="true"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setConfirmDeleteOpen(false)
          }}
        >
          <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/20">
            <div className="flex items-start gap-3 px-5 pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-50">
                <AlertTriangle className="h-5 w-5 text-rose-600" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900">删除本次就诊</h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  将删除「{currentVisit?.name || '本次就诊'}」的全部检查数据，该操作不可撤销。
                </p>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 px-5 py-3.5">
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(false)}
                className="inline-flex h-9 items-center rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="inline-flex h-9 items-center rounded-xl bg-rose-600 px-4 text-sm font-medium text-white hover:bg-rose-700"
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
