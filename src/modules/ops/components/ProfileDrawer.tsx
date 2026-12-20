import { useEffect, useState } from 'react'
import Drawer from '../../../components/overlay/Drawer'
import Select from '../../../components/form/Select'
import MultiSelect from '../../../components/form/MultiSelect'
import InputBlock from '../../../components/form/InputBlock'
import { classNames } from '../../../lib/classNames'
import { OPS_CONTROL_MEASURES, OPS_SERVICE_POINTS, OPS_SOURCES } from '../../../data/ops/profiles'
import type { OpsGender, OpsProfile } from '../../../types/ops'

type ProfileDrawerProps = {
  open: boolean
  onClose: () => void
  onSubmit: (profile: OpsProfile) => void
  initial?: OpsProfile | null
}

type ProfileFormState = {
  name: string
  gender: OpsGender
  birthDate: string
  phone: string
  servicePoint: string
  source: string
  controlMeasures: string[]
}

const emptyForm: ProfileFormState = {
  name: '',
  gender: '男',
  birthDate: '',
  phone: '',
  servicePoint: OPS_SERVICE_POINTS[0],
  source: OPS_SOURCES[0],
  controlMeasures: [],
}

export default function ProfileDrawer({ open, onClose, onSubmit, initial }: ProfileDrawerProps) {
  const [form, setForm] = useState<ProfileFormState>(emptyForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setError('')
    if (initial) {
      setForm({
        name: initial.name,
        gender: initial.gender,
        birthDate: initial.birthDate,
        phone: initial.phone,
        servicePoint: initial.servicePoint,
        source: initial.source,
        controlMeasures: initial.controlMeasures,
      })
    } else {
      setForm(emptyForm)
    }
  }, [open, initial])

  const patch = (value: Partial<ProfileFormState>) => setForm((prev) => ({ ...prev, ...value }))

  const handleSubmit = () => {
    if (!form.name.trim()) {
      setError('请输入患者姓名')
      return
    }
    if (!/^\d{6,}$/.test(form.phone.trim())) {
      setError('请输入有效的联系电话')
      return
    }

    const profile: OpsProfile = {
      id: initial?.id || `OPS${Date.now().toString().slice(-6)}`,
      name: form.name.trim(),
      gender: form.gender,
      birthDate: form.birthDate,
      phone: form.phone.trim(),
      servicePoint: form.servicePoint,
      source: form.source,
      controlMeasures: form.controlMeasures,
      createdAt: initial?.createdAt || new Date().toISOString().slice(0, 10),
    }

    onSubmit(profile)
  }

  const footer = (
    <div className="flex items-center justify-end gap-2">
      <button
        type="button"
        onClick={onClose}
        className="h-10 px-5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50"
      >
        取消
      </button>
      <button
        type="button"
        onClick={handleSubmit}
        className="h-10 px-6 rounded-xl bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 shadow-sm shadow-brand-200"
      >
        {initial ? '保存修改' : '添加档案'}
      </button>
    </div>
  )

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={initial ? '编辑患者档案' : '添加患者'}
      subtitle={initial ? `正在编辑 ${initial.name} 的档案` : '登记一位新的视光档案患者'}
      width={560}
      bodyClassName="p-5 bg-slate-50/40"
      footer={footer}
    >
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-2 gap-4">
          <InputBlock
            label="姓名"
            required
            value={form.name}
            placeholder="请输入患者姓名"
            onChange={(value) => patch({ name: value })}
          />
          <div>
            <label className="block text-sm text-slate-700 mb-1.5">
              性别<span className="text-rose-500 ml-1">*</span>
            </label>
            <div className="flex h-11 items-center gap-2">
              {(['男', '女'] as OpsGender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => patch({ gender: g })}
                  className={classNames(
                    'h-11 flex-1 rounded-xl border text-sm transition-colors',
                    form.gender === g
                      ? 'border-brand-500 bg-brand-50 font-medium text-brand-600'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputBlock
            label="出生日期"
            type="date"
            value={form.birthDate}
            onChange={(value) => patch({ birthDate: value })}
          />
          <InputBlock
            label="联系电话"
            required
            value={form.phone}
            placeholder="请输入联系电话"
            onChange={(value) => patch({ phone: value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-700 mb-1.5">服务点</label>
            <Select
              value={form.servicePoint}
              onChange={(value) => patch({ servicePoint: value })}
              options={OPS_SERVICE_POINTS.map((s) => ({ value: s, label: s }))}
            />
          </div>
          <div>
            <label className="block text-sm text-slate-700 mb-1.5">患者来源</label>
            <Select
              value={form.source}
              onChange={(value) => patch({ source: value })}
              options={OPS_SOURCES.map((s) => ({ value: s, label: s }))}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-slate-700 mb-1.5">已用防控手段</label>
          <MultiSelect
            value={form.controlMeasures}
            onChange={(value) => patch({ controlMeasures: value })}
            options={OPS_CONTROL_MEASURES.map((m) => ({ value: m, label: m }))}
            placeholder="请选择已用防控手段（可多选）"
          />
        </div>

        {error && <div className="text-sm text-rose-500">{error}</div>}
      </div>
    </Drawer>
  )
}
