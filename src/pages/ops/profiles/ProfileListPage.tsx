import { Plus, Search, FolderOpen, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SectionCard from '../../../components/common/SectionCard'
import Select from '../../../components/form/Select'
import { useHeaderStore } from '../../../store/useHeaderStore'
import { useOpsStore } from '../../../store/useOpsStore'
import { classNames } from '../../../lib/classNames'
import { calcAge } from '../../../lib/calcAge'
import ProfileDrawer from '../../../modules/ops/components/ProfileDrawer'
import { OPS_CONTROL_MEASURES, OPS_SERVICE_POINTS } from '../../../data/ops/profiles'
import type { OpsProfile } from '../../../types/ops'

const PAGE_SIZE = 8

const MEASURE_TAG_CLASS = [
  'bg-blue-50 text-blue-600 border-blue-100',
  'bg-violet-50 text-violet-600 border-violet-100',
  'bg-emerald-50 text-emerald-600 border-emerald-100',
  'bg-amber-50 text-amber-600 border-amber-100',
  'bg-rose-50 text-rose-600 border-rose-100',
]

const measureClass = (measure: string) => {
  const index = OPS_CONTROL_MEASURES.indexOf(measure)
  return MEASURE_TAG_CLASS[(index < 0 ? measure.length : index) % MEASURE_TAG_CLASS.length]
}

type Filters = {
  name: string
  phone: string
  servicePoint: string
  controlMeasure: string
}

const emptyFilters: Filters = { name: '', phone: '', servicePoint: '全部', controlMeasure: '全部' }

export default function ProfileListPage() {
  const setTitle = useHeaderStore((state) => state.setTitle)
  const profiles = useOpsStore((state) => state.profiles)
  const addProfile = useOpsStore((state) => state.addProfile)
  const updateProfile = useOpsStore((state) => state.updateProfile)
  const removeProfile = useOpsStore((state) => state.removeProfile)

  const [draft, setDraft] = useState<Filters>(emptyFilters)
  const [applied, setApplied] = useState<Filters>(emptyFilters)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editing, setEditing] = useState<OpsProfile | null>(null)

  useEffect(() => {
    setTitle('患者档案', '视光档案管理系统 · 患者基础信息与检查记录', [
      { text: '视光医生', color: 'emerald' },
      { text: '门诊护士', color: 'indigo' },
    ])
  }, [setTitle])

  const filtered = useMemo(() => {
    return profiles.filter((p) => {
      if (applied.name && !p.name.includes(applied.name)) return false
      if (applied.phone && !p.phone.includes(applied.phone)) return false
      if (applied.servicePoint !== '全部' && p.servicePoint !== applied.servicePoint) return false
      if (applied.controlMeasure !== '全部') {
        if (applied.controlMeasure === '无') {
          if (p.controlMeasures.length > 0) return false
        } else if (!p.controlMeasures.includes(applied.controlMeasure)) {
          return false
        }
      }
      return true
    })
  }, [profiles, applied])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const allChecked = paginated.length > 0 && paginated.every((p) => selectedIds.includes(p.id))

  const handleSearch = () => {
    setApplied(draft)
    setCurrentPage(1)
    setSelectedIds([])
  }

  const toggleAll = () => {
    if (allChecked) {
      setSelectedIds((prev) => prev.filter((id) => !paginated.some((p) => p.id === id)))
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...paginated.map((p) => p.id)])))
    }
  }

  const toggleOne = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleSubmit = (profile: OpsProfile) => {
    if (editing) {
      updateProfile(profile)
    } else {
      addProfile(profile)
    }
    setDrawerOpen(false)
    setEditing(null)
  }

  const openCreate = () => {
    setEditing(null)
    setDrawerOpen(true)
  }

  const openEdit = (profile: OpsProfile) => {
    setEditing(profile)
    setDrawerOpen(true)
  }

  return (
    <div className="space-y-6 p-6">
      <SectionCard
        title="患者列表"
        contentClassName="p-0"
        extra={
          <button
            type="button"
            onClick={openCreate}
            className="h-10 px-4 rounded-xl bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            添加患者
          </button>
        }
      >
        <div className="border-b border-slate-100 px-6 py-5">
          <div className="flex flex-wrap items-end gap-4">
            <div className="w-52 shrink-0">
              <label className="mb-1.5 block text-xs font-medium text-slate-500">服务点</label>
              <Select
                value={draft.servicePoint}
                onChange={(value) => setDraft((prev) => ({ ...prev, servicePoint: value }))}
                options={['全部', ...OPS_SERVICE_POINTS].map((s) => ({ value: s, label: s }))}
              />
            </div>
            <div className="w-44 shrink-0">
              <label className="mb-1.5 block text-xs font-medium text-slate-500">防控手段</label>
              <Select
                value={draft.controlMeasure}
                onChange={(value) => setDraft((prev) => ({ ...prev, controlMeasure: value }))}
                options={['全部', '无', ...OPS_CONTROL_MEASURES].map((s) => ({ value: s, label: s }))}
              />
            </div>
            <div className="w-48 shrink-0">
              <label className="mb-1.5 block text-xs font-medium text-slate-500">姓名</label>
              <input
                value={draft.name}
                onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="姓名"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand-500"
              />
            </div>
            <div className="w-52 shrink-0">
              <label className="mb-1.5 block text-xs font-medium text-slate-500">电话</label>
              <input
                value={draft.phone}
                onChange={(e) => setDraft((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="电话"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand-500"
              />
            </div>
            <button
              type="button"
              onClick={handleSearch}
              className="h-11 shrink-0 px-6 rounded-xl bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              搜索
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-[1080px] w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-medium">
              <tr>
                <th className="w-12 px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={allChecked}
                    onChange={toggleAll}
                    className="h-4 w-4 rounded border-slate-300 accent-brand-600"
                  />
                </th>
                <th className="w-32 px-6 py-4 text-left whitespace-nowrap">姓名</th>
                <th className="w-20 px-6 py-4 text-left whitespace-nowrap">性别</th>
                <th className="w-40 px-6 py-4 text-left whitespace-nowrap">出生日期</th>
                <th className="w-20 px-6 py-4 text-left whitespace-nowrap">年龄</th>
                <th className="w-40 px-6 py-4 text-left whitespace-nowrap">电话</th>
                <th className="px-6 py-4 text-left whitespace-nowrap">已用防控手段</th>
                <th className="w-28 px-6 py-4 text-left whitespace-nowrap">患者来源</th>
                <th className="w-44 px-6 py-4 text-right whitespace-nowrap">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {paginated.length > 0 ? (
                paginated.map((profile) => {
                  const age = calcAge(profile.birthDate)
                  return (
                    <tr key={profile.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(profile.id)}
                          onChange={() => toggleOne(profile.id)}
                          className="h-4 w-4 rounded border-slate-300 accent-brand-600"
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-800 whitespace-nowrap">{profile.name}</td>
                      <td className="px-6 py-4 text-slate-600">{profile.gender}</td>
                      <td className="px-6 py-4 text-slate-600 font-mono">{profile.birthDate || '--'}</td>
                      <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{age === null ? '--' : `${age}岁`}</td>
                      <td className="px-6 py-4 text-slate-600 font-mono">{profile.phone}</td>
                      <td className="px-6 py-4">
                        {profile.controlMeasures.length === 0 ? (
                          <span className="text-sm text-slate-400">无</span>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {profile.controlMeasures.map((m) => (
                              <span
                                key={m}
                                className={classNames(
                                  'inline-flex rounded-md border px-2 py-0.5 text-xs font-medium',
                                  measureClass(m)
                                )}
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-600 whitespace-nowrap">{profile.source}</td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3">
                          <Link
                            to={`/index/ops/profiles/${profile.id}`}
                            className="inline-flex items-center gap-1 text-brand-600 hover:text-brand-800"
                          >
                            <FolderOpen className="w-4 h-4" />
                            档案
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEdit(profile)}
                            className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-800"
                          >
                            <Pencil className="w-4 h-4" />
                            编辑
                          </button>
                          <button
                            type="button"
                            onClick={() => removeProfile(profile.id)}
                            className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700"
                          >
                            <Trash2 className="w-4 h-4" />
                            删除
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={9} className="px-6 py-16 text-center text-slate-500">
                    暂无匹配的患者档案
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {filtered.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 bg-white px-6 py-4">
            <div className="text-sm text-slate-500">
              显示第 {(safePage - 1) * PAGE_SIZE + 1}-{Math.min(safePage * PAGE_SIZE, filtered.length)} 条，共{' '}
              {filtered.length} 条
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setCurrentPage(pageNumber)}
                  className={classNames(
                    'h-9 min-w-9 rounded-lg border px-3 text-sm',
                    safePage === pageNumber
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  )}
                >
                  {pageNumber}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </SectionCard>

      <ProfileDrawer
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false)
          setEditing(null)
        }}
        onSubmit={handleSubmit}
        initial={editing}
      />
    </div>
  )
}
