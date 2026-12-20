import type { DynamicFormValue, OpsVisit } from '../../types/ops'
import { opsProfiles } from './profiles'

type VisitTemplate = {
  key: string
  name: string
  examDate: string
  reviewed: boolean
  /** 复核时间（仅已复核的就诊） */
  reviewedAt?: string
}

/** 每位患者的默认就诊序列（三次就诊） */
const VISIT_TEMPLATES: VisitTemplate[] = [
  { key: 'v1', name: '第一次就诊', examDate: '2026-08-16', reviewed: true, reviewedAt: '2026-08-17 09:15' },
  { key: 'v2', name: '第二次就诊', examDate: '2026-09-16', reviewed: true, reviewedAt: '2026-09-17 14:32' },
  { key: 'v3', name: '第三次就诊', examDate: '2026-12-16', reviewed: false },
]

const EXAMINERS = ['张医生', '李医生', '王医生', '刘医生', '陈医生']

const fmt = (n: number, digits = 2) => n.toFixed(digits)

/**
 * 依据患者序号与就诊序号生成示例数据，
 * 视力随时间逐步提升、眼压轻微下降，便于透视视图体现趋势。
 */
const buildFormData = (profileIndex: number, visitIndex: number): DynamicFormValue => {
  const naked = 0.4 + profileIndex * 0.01 + visitIndex * 0.12
  const corrected = 0.9 + visitIndex * 0.03
  const iopOd = 16.2 - visitIndex * 0.6 + profileIndex * 0.05
  const iopOs = 16.8 - visitIndex * 0.5 + profileIndex * 0.05

  // 眼轴随时间缓慢增长，带动轴率比上升，便于透视视图体现趋势
  const alOd = 24.3 + profileIndex * 0.005 + visitIndex * 0.1
  const alOs = 24.63 + profileIndex * 0.005 + visitIndex * 0.1
  const sphOd = -(1.75 + profileIndex * 0.02 + visitIndex * 0.5)
  const sphOs = -(0.75 + profileIndex * 0.02 + visitIndex * 0.5)

  return {
    ops_basic_vision: {
      裸眼视力: { od: fmt(naked), os: fmt(naked + 0.05) },
      戴镜视力: { od: fmt(corrected), os: fmt(corrected + 0.02) },
    },
    ops_basic_iop: {
      非接触眼压: { od: fmt(iopOd, 1), os: fmt(iopOs, 1) },
    },
    ops_refraction_axial: {
      '眼轴长度（AL）': { od: fmt(alOd), os: fmt(alOs) },
    },
    ops_refraction_dilation: '已扩瞳',
    ops_refraction_auto: {
      客观球镜: { od: fmt(sphOd), os: fmt(sphOs) },
      客观柱镜: { od: fmt(-(3.25 + visitIndex * 0.5)), os: fmt(-(5 + visitIndex * 0.5)) },
      客观轴位: { od: '3', os: '1' },
      '平K值 (R1)': { od: '41.50', os: '41.50' },
      '陡K值 (R2)': { od: '44.75', os: '45.50' },
    },
    ops_refraction_subjective: {
      主觉球镜: { od: '1.00', os: '0.00' },
      主觉柱镜: { od: '0.00', os: '-1.00' },
      主觉轴位: { od: '0', os: '180' },
      最佳矫正视力: { od: fmt(1.0 - (2 - visitIndex) * 0.1), os: fmt(0.9 - (2 - visitIndex) * 0.1) },
    },
    ops_refraction_fusion: '正常',
    ops_refraction_dominant_eye: '右眼',
    ops_refraction_position: '正位',
    ops_refraction_position_note: '',
    ops_refraction_primary_vision: '正常',
    ops_visual_nra: fmt(2.0 + visitIndex * 0.75),
    ops_visual_pra: fmt(-(2.5 - visitIndex * 0.75)),
    ops_visual_bcc: fmt(-0.5 + visitIndex * 0.25),
    ops_visual_ac_a: '',
    ops_visual_amp_binocular: fmt(10 + visitIndex),
    ops_visual_amp_od: '',
    ops_visual_amp_os: '',
    ops_visual_amp_note: '',
    ops_visual_flipper_binocular: '',
    ops_visual_flipper_od: String(19 + visitIndex),
    ops_visual_flipper_os: String(8 + visitIndex),
    ops_visual_flipper_note: '',
    ops_visual_contrast: '正常',
    ops_visual_worth_count: '2',
    ops_visual_worth_dominant: '右眼',
    ops_visual_perceptual_h: '',
    ops_visual_perceptual_v: '',
    ops_visual_fusion_split: '',
    ops_visual_fusion_convergence: '',
    ops_visual_stereopsis: '',
    ops_special_topography: {
      散光类型: { od: '顺规', os: '顺规' },
    },
    ops_diagnosis_atropine_used: true,
    ops_diagnosis_atropine: {
      阿托品浓度: { od: '0.01', os: '0.01' },
      使用频次: { od: '一天一次', os: '一天两次' },
      使用时间: { od: '早', os: '早,中' },
    },
    ops_diagnosis_glasses: '无',
    ops_diagnosis_contact_lens: '无',
    ops_diagnosis_training: true,
    ops_diagnosis_training_inhospital: '',
    ops_diagnosis_training_home: ['翻转拍'],
    ops_diagnosis_training_plan: {
      '强度（翻转拍）': '±1.50',
    },
    ops_diagnosis_covering: {
      双眼: '',
      右眼: '',
      左眼: '',
    },
    ops_diagnosis_note:
      '1.屈光矫正（OK镜）；\n2.注意行为习惯，每日2小时以上户外活动，合理用眼习惯和姿势；读写时保证光线明亮充足；控制近距离持续用眼时间；',
  }
}

/** 各患者的就诊记录，key = profileId */
export const opsVisitsByProfile: Record<string, OpsVisit[]> = Object.fromEntries(
  opsProfiles.map((profile, profileIndex): [string, OpsVisit[]] => [
    profile.id,
    VISIT_TEMPLATES.map((template, visitIndex) => ({
      id: `${profile.id}-${template.key}`,
      name: template.name,
      examDate: template.examDate,
      examiner: EXAMINERS[(profileIndex + visitIndex) % EXAMINERS.length],
      reviewed: template.reviewed,
      reviewer: template.reviewed ? EXAMINERS[(profileIndex + visitIndex + 2) % EXAMINERS.length] : undefined,
      reviewedAt: template.reviewedAt,
      formData: buildFormData(profileIndex, visitIndex),
    })),
  ])
)
