import { create } from 'zustand'
import { opsProfiles as initialProfiles } from '../data/ops/profiles'
import { defaultOpsSchema } from '../data/ops/formSchema'
import { opsVisitsByProfile } from '../data/ops/visits'
import type { BuilderField, OpsProfile, OpsVisit } from '../types/ops'

/** 就诊记录中可直接编辑的元信息 */
type VisitMetaPatch = Partial<Pick<OpsVisit, 'examDate' | 'reviewed' | 'examiner'>>

interface OpsState {
  profiles: OpsProfile[]
  /** 可配置的表单 schema（顶层 section = 详情页 Tab） */
  schema: BuilderField[]
  /** 各患者的就诊记录，key = profileId */
  visits: Record<string, OpsVisit[]>

  addProfile: (profile: OpsProfile) => void
  updateProfile: (profile: OpsProfile) => void
  removeProfile: (profileId: string) => void
  getProfile: (profileId: string) => OpsProfile | undefined

  setSchema: (fields: BuilderField[]) => void
  resetSchema: () => void

  /** 读取某患者的全部就诊记录 */
  getVisits: (profileId: string) => OpsVisit[]
  /** 写入某次就诊的表单字段值 */
  setVisitFormValue: (profileId: string, visitId: string, key: string, value: unknown) => void
  /** 更新某次就诊的元信息（就诊日期 / 是否复核 / 状态） */
  setVisitMeta: (profileId: string, visitId: string, patch: VisitMetaPatch) => void
  /** 删除某次就诊记录 */
  removeVisit: (profileId: string, visitId: string) => void
}

export const useOpsStore = create<OpsState>((set, get) => ({
  profiles: initialProfiles,
  schema: defaultOpsSchema,
  visits: { ...opsVisitsByProfile },

  addProfile: (profile) => set((state) => ({ profiles: [profile, ...state.profiles] })),
  updateProfile: (profile) =>
    set((state) => ({
      profiles: state.profiles.map((p) => (p.id === profile.id ? profile : p)),
    })),
  removeProfile: (profileId) =>
    set((state) => {
      const visits = { ...state.visits }
      delete visits[profileId]
      return { profiles: state.profiles.filter((p) => p.id !== profileId), visits }
    }),
  getProfile: (profileId) => get().profiles.find((p) => p.id === profileId),

  setSchema: (fields) => set({ schema: fields }),
  resetSchema: () => set({ schema: defaultOpsSchema }),

  getVisits: (profileId) => get().visits[profileId] || [],

  setVisitFormValue: (profileId, visitId, key, value) =>
    set((state) => ({
      visits: {
        ...state.visits,
        [profileId]: (state.visits[profileId] || []).map((visit) =>
          visit.id === visitId
            ? { ...visit, formData: { ...visit.formData, [key]: value } }
            : visit,
        ),
      },
    })),

  setVisitMeta: (profileId, visitId, patch) =>
    set((state) => ({
      visits: {
        ...state.visits,
        [profileId]: (state.visits[profileId] || []).map((visit) =>
          visit.id === visitId ? { ...visit, ...patch } : visit,
        ),
      },
    })),

  removeVisit: (profileId, visitId) =>
    set((state) => ({
      visits: {
        ...state.visits,
        [profileId]: (state.visits[profileId] || []).filter((visit) => visit.id !== visitId),
      },
    })),
}))
