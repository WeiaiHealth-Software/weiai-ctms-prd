import type { BuilderField, DynamicFormValue } from './form-field'

export type { BuilderField, DynamicFormValue }

export type OpsGender = '男' | '女'

/** 视光档案（患者） */
export type OpsProfile = {
  id: string
  name: string
  gender: OpsGender
  birthDate: string
  phone: string
  /** 服务点（门店/中心） */
  servicePoint: string
  /** 已用防控手段 */
  controlMeasures: string[]
  /** 患者来源 */
  source: string
  createdAt: string
}

/** 一次就诊记录（患者可有多条） */
export type OpsVisit = {
  id: string
  /** 就诊名称，如「初诊」「1 个月复查」 */
  name: string
  /** 就诊日期 */
  examDate: string
  /** 检查人员 */
  examiner: string
  /** 是否复核 */
  reviewed: boolean
  /** 复核人（已复核时存在） */
  reviewer?: string
  /** 复核时间（已复核时存在） */
  reviewedAt?: string
  /** 该次就诊的表单数据（按 schema 的字段 key 存储） */
  formData: DynamicFormValue
}

/** 可配置的表单 schema，顶层 section 即档案详情页的一个 Tab */
export type OpsFormSchema = BuilderField[]
