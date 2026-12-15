import type { DynamicFormValue } from '../../modules/form-engine/types'
import { projectSubjects } from './subjects'
import { subjectVisits } from './visits'

export type VisitFormDataMap = Record<string, DynamicFormValue>

export const visitFormDataMap: Record<string, VisitFormDataMap> = {
  'P001-S001': {
    v0: {
      exam_date: '2026-03-01',
      investigator: '徐蔚',
      initials: 'WXY',
      gender: '女',
      height: 128,
      vision_grid: {
        '裸眼视力（远）': { od: '0.12', os: '0.15' },
        '最佳矫正视力（远）': { od: '1.0', os: '1.0' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-4.00', os: '-3.75' },
        '主觉柱镜度数': { od: '-0.25', os: '-0.25' },
        '客观球镜度数': { od: '-4.00', os: '-3.50' },
        '客观柱镜度数': { od: '-0.50', os: '-0.50' },
      },
      nra: '2.50',
      pra: '-1.75',
      bcc: '0.00',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '8.50', '右眼（OD）': '9.00', '左眼（OS）': '8.00', 备注: '' },
        '调节灵敏度 (Flipper)': { 双眼: '9.00', '右眼（OD）': '9.00', '左眼（OS）': '8.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '20.50', os: '20.50' },
      },
      biometry_grid: {
        '眼轴长度': { od: '27.05', os: '26.85' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.50', os: '42.80' },
        '陡峭K值': { od: '43.30', os: '43.55' },
        '角膜散光': { od: '0.80', os: '0.75' },
        '散光类型': { od: '顺规散光', os: '顺规散光' },
        '角膜直径': { od: '11.80', os: '11.75' },
        '瞳孔直径': { od: '3.50', os: '3.60' },
        '中央前房深度': { od: '3.15', os: '3.10' },
        '晶体厚度': { od: '3.60', os: '3.55' },
        '中央角膜厚度': { od: '520', os: '524' },
      },
      ms_topography_grid: {
        TRVD: { od: '0.86', os: '0.82' },
        'RVD-0': { od: '0.00', os: '-0.05' },
        'RVD-15': { od: '0.10', os: '0.08' },
        'RVD-45': { od: '0.15', os: '0.12' },
        'RVD-S': { od: '0.20', os: '0.18' },
        'RVD-I': { od: '0.12', os: '0.10' },
        'RVD-T': { od: '0.18', os: '0.16' },
        'RVD-N': { od: '0.14', os: '0.12' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.32', os: '0.30' },
        '球差 (Z40)': { od: '0.12', os: '0.11' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '30.50', os: '31.20' },
        OSI: { od: '0.15', os: '0.14' },
        '预测视力': { od: '0.9', os: '0.9' },
        'VA 100%': { od: '1.0', os: '1.0' },
        'VA 20%': { od: '0.8', os: '0.8' },
        'VA 9%': { od: '0.6', os: '0.6' },
      },
      slitlamp_grid: {
        '眼前节': { od: '未见异常', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-4.00', os: '-3.75' },
        '客观柱镜度数（扩瞳后）': { od: '-0.50', os: '-0.25' },
      },
      contrast_matrix: {
        OD: { AULCSF: '0.72', Acuity: '10.80', '1.0c/d': '1.55', '1.5c/d': '1.42', '3.0c/d': '1.08', '6.0c/d': '0.58', '12.0c/d': '0.00', '18.0c/d': '0.00' },
        OS: { AULCSF: '0.78', Acuity: '16.50', '1.0c/d': '1.28', '1.5c/d': '1.20', '3.0c/d': '1.02', '6.0c/d': '0.70', '12.0c/d': '0.30', '18.0c/d': '0.00' },
        OU: { AULCSF: '1.05', Acuity: '19.80', '1.0c/d': '1.45', '1.5c/d': '1.44', '3.0c/d': '1.30', '6.0c/d': '0.98', '12.0c/d': '0.48', '18.0c/d': '0.10' },
      },
      medication_list: [
        { '用药名称': '维生素AD滴剂', '开始时间': '2025-09-01', '是否持续': '是' },
      ],
      note: '受试者配合良好，基线检查指标稳定。',
    },
    v1: {
      exam_date: '2026-06-03',
      investigator: '徐蔚',
      initials: 'WXY',
      gender: '女',
      height: 131,
      vision_grid: {
        '裸眼视力（远）': { od: '0.15', os: '0.20' },
        '最佳矫正视力（远）': { od: '1.0', os: '1.0' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-4.25', os: '-4.00' },
        '主觉柱镜度数': { od: '-0.25', os: '-0.25' },
        '客观球镜度数': { od: '-4.25', os: '-3.75' },
        '客观柱镜度数': { od: '-0.50', os: '-0.50' },
      },
      nra: '2.50',
      pra: '-1.50',
      bcc: '0.00',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '8.00', '右眼（OD）': '9.00', '左眼（OS）': '7.00', 备注: '' },
        '调节灵敏度 (Flipper)': { 双眼: '9.00', '右眼（OD）': '9.00', '左眼（OS）': '8.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '21.00', os: '21.00' },
      },
      biometry_grid: {
        '眼轴长度': { od: '27.21', os: '26.99' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.60', os: '42.90' },
        '陡峭K值': { od: '43.40', os: '43.65' },
        '角膜散光': { od: '0.80', os: '0.75' },
        '散光类型': { od: '顺规散光', os: '顺规散光' },
        '角膜直径': { od: '11.82', os: '11.78' },
        '瞳孔直径': { od: '3.40', os: '3.50' },
        '中央前房深度': { od: '3.16', os: '3.12' },
        '晶体厚度': { od: '3.62', os: '3.58' },
        '中央角膜厚度': { od: '522', os: '526' },
      },
      ms_topography_grid: {
        TRVD: { od: '0.90', os: '0.86' },
        'RVD-0': { od: '0.00', os: '-0.06' },
        'RVD-15': { od: '0.12', os: '0.10' },
        'RVD-45': { od: '0.17', os: '0.14' },
        'RVD-S': { od: '0.22', os: '0.20' },
        'RVD-I': { od: '0.14', os: '0.12' },
        'RVD-T': { od: '0.20', os: '0.18' },
        'RVD-N': { od: '0.16', os: '0.14' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.34', os: '0.32' },
        '球差 (Z40)': { od: '0.13', os: '0.12' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '30.10', os: '30.80' },
        OSI: { od: '0.16', os: '0.15' },
        '预测视力': { od: '0.9', os: '0.9' },
        'VA 100%': { od: '1.0', os: '1.0' },
        'VA 20%': { od: '0.8', os: '0.8' },
        'VA 9%': { od: '0.6', os: '0.6' },
      },
      slitlamp_grid: {
        '眼前节': { od: '未见异常', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-4.25', os: '-4.00' },
        '客观柱镜度数（扩瞳后）': { od: '-0.50', os: '-0.25' },
      },
      contrast_matrix: {
        OD: { AULCSF: '0.75', Acuity: '11.40', '1.0c/d': '1.60', '1.5c/d': '1.47', '3.0c/d': '1.13', '6.0c/d': '0.61', '12.0c/d': '0.00', '18.0c/d': '0.00' },
        OS: { AULCSF: '0.81', Acuity: '17.70', '1.0c/d': '1.31', '1.5c/d': '1.25', '3.0c/d': '1.06', '6.0c/d': '0.74', '12.0c/d': '0.33', '18.0c/d': '0.00' },
        OU: { AULCSF: '1.10', Acuity: '20.50', '1.0c/d': '1.50', '1.5c/d': '1.49', '3.0c/d': '1.35', '6.0c/d': '1.03', '12.0c/d': '0.52', '18.0c/d': '0.13' },
      },
      medication_list: [
        { '用药名称': '维生素AD滴剂', '开始时间': '2025-09-01', '是否持续': '是' },
        { '用药名称': '0.01%阿托品滴眼液', '开始时间': '2026-03-05', '是否持续': '是' },
      ],
      note: '佩戴镜片3个月，依从性良好，未诉明显不适。',
    },
  },
  'P001-S002': {
    v0: {
      exam_date: '2026-03-02',
      investigator: '王医生（上海市眼病防治中心）',
      initials: 'PRX',
      gender: '男',
      height: 135,
      vision_grid: {
        '裸眼视力（远）': { od: '0.20', os: '0.25' },
        '最佳矫正视力（远）': { od: '1.0', os: '1.0' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-2.50', os: '-2.25' },
        '主觉柱镜度数': { od: '-0.50', os: '-0.50' },
        '客观球镜度数': { od: '-2.50', os: '-2.00' },
        '客观柱镜度数': { od: '-0.75', os: '-0.50' },
      },
      nra: '2.25',
      pra: '-1.50',
      bcc: '0.25',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '9.00', '右眼（OD）': '9.50', '左眼（OS）': '8.50', 备注: '' },
        '调节灵敏度 (Flipper)': { 双眼: '10.00', '右眼（OD）': '10.00', '左眼（OS）': '9.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '16.00', os: '16.00' },
      },
      biometry_grid: {
        '眼轴长度': { od: '25.30', os: '25.10' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.10', os: '42.20' },
        '陡峭K值': { od: '42.60', os: '42.70' },
        '角膜散光': { od: '0.50', os: '0.50' },
        '散光类型': { od: '顺规散光', os: '顺规散光' },
        '角膜直径': { od: '11.90', os: '11.88' },
        '瞳孔直径': { od: '3.60', os: '3.65' },
        '中央前房深度': { od: '3.20', os: '3.18' },
        '晶体厚度': { od: '3.50', os: '3.48' },
        '中央角膜厚度': { od: '535', os: '533' },
      },
      ms_topography_grid: {
        TRVD: { od: '0.55', os: '0.52' },
        'RVD-0': { od: '0.00', os: '0.00' },
        'RVD-15': { od: '0.06', os: '0.05' },
        'RVD-45': { od: '0.09', os: '0.08' },
        'RVD-S': { od: '0.12', os: '0.11' },
        'RVD-I': { od: '0.07', os: '0.06' },
        'RVD-T': { od: '0.10', os: '0.09' },
        'RVD-N': { od: '0.08', os: '0.07' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.22', os: '0.21' },
        '球差 (Z40)': { od: '0.08', os: '0.07' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '33.20', os: '33.80' },
        OSI: { od: '0.10', os: '0.09' },
        '预测视力': { od: '1.0', os: '1.0' },
        'VA 100%': { od: '1.0', os: '1.0' },
        'VA 20%': { od: '0.9', os: '0.9' },
        'VA 9%': { od: '0.7', os: '0.7' },
      },
      slitlamp_grid: {
        '眼前节': { od: '未见异常', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-2.50', os: '-2.25' },
        '客观柱镜度数（扩瞳后）': { od: '-0.75', os: '-0.50' },
      },
      contrast_matrix: {
        OD: { AULCSF: '0.95', Acuity: '14.20', '1.0c/d': '1.65', '1.5c/d': '1.55', '3.0c/d': '1.20' },
        OS: { AULCSF: '0.98', Acuity: '15.10', '1.0c/d': '1.62', '1.5c/d': '1.52', '3.0c/d': '1.18' },
        OU: { AULCSF: '1.20', Acuity: '21.00', '1.0c/d': '1.70', '1.5c/d': '1.62', '3.0c/d': '1.28' },
      },
      medication_list: [],
      note: '入组前未使用任何近视控制药物。',
    },
    v1: {
      exam_date: '2026-06-04',
      investigator: '王医生（上海市眼病防治中心）',
      initials: 'PRX',
      gender: '男',
      height: 137,
      vision_grid: {
        '裸眼视力（远）': { od: '0.25', os: '0.25' },
        '最佳矫正视力（远）': { od: '1.0', os: '1.0' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-2.75', os: '-2.50' },
        '主觉柱镜度数': { od: '-0.50', os: '-0.50' },
        '客观球镜度数': { od: '-2.75', os: '-2.25' },
        '客观柱镜度数': { od: '-0.75', os: '-0.50' },
      },
      nra: '2.25',
      pra: '-1.50',
      bcc: '0.25',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '9.00', '右眼（OD）': '9.50', '左眼（OS）': '8.50', 备注: '' },
        '调节灵敏度 (Flipper)': { 双眼: '10.00', '右眼（OD）': '10.00', '左眼（OS）': '9.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '16.50', os: '16.00' },
      },
      biometry_grid: {
        '眼轴长度': { od: '25.45', os: '25.28' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.15', os: '42.25' },
        '陡峭K值': { od: '42.68', os: '42.78' },
        '角膜散光': { od: '0.53', os: '0.53' },
        '散光类型': { od: '顺规散光', os: '顺规散光' },
        '角膜直径': { od: '11.90', os: '11.88' },
        '瞳孔直径': { od: '3.55', os: '3.60' },
        '中央前房深度': { od: '3.20', os: '3.18' },
        '晶体厚度': { od: '3.52', os: '3.50' },
        '中央角膜厚度': { od: '535', os: '533' },
      },
      ms_topography_grid: {
        TRVD: { od: '0.58', os: '0.55' },
        'RVD-0': { od: '0.00', os: '0.00' },
        'RVD-15': { od: '0.07', os: '0.06' },
        'RVD-45': { od: '0.10', os: '0.09' },
        'RVD-S': { od: '0.13', os: '0.12' },
        'RVD-I': { od: '0.08', os: '0.07' },
        'RVD-T': { od: '0.11', os: '0.10' },
        'RVD-N': { od: '0.09', os: '0.08' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.23', os: '0.22' },
        '球差 (Z40)': { od: '0.09', os: '0.08' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '32.80', os: '33.40' },
        OSI: { od: '0.11', os: '0.10' },
        '预测视力': { od: '1.0', os: '1.0' },
        'VA 100%': { od: '1.0', os: '1.0' },
        'VA 20%': { od: '0.9', os: '0.9' },
        'VA 9%': { od: '0.7', os: '0.7' },
      },
      slitlamp_grid: {
        '眼前节': { od: '未见异常', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-2.75', os: '-2.50' },
        '客观柱镜度数（扩瞳后）': { od: '-0.75', os: '-0.50' },
      },
      contrast_matrix: {
        OD: { AULCSF: '0.97', Acuity: '14.80', '1.0c/d': '1.66', '1.5c/d': '1.57', '3.0c/d': '1.22' },
        OS: { AULCSF: '1.01', Acuity: '15.60', '1.0c/d': '1.64', '1.5c/d': '1.54', '3.0c/d': '1.20' },
        OU: { AULCSF: '1.23', Acuity: '21.50', '1.0c/d': '1.72', '1.5c/d': '1.64', '3.0c/d': '1.30' },
      },
      medication_list: [],
      note: '3个月复查，度数稳定，暂无明显进展。',
    },
  },
  'P001-S003': {
    v0: {
      exam_date: '2026-03-05',
      investigator: '李医生（复旦大学附属眼耳鼻喉科医院）',
      initials: 'VXM',
      gender: '女',
      height: 142,
      vision_grid: {
        '裸眼视力（远）': { od: '0.10', os: '0.12' },
        '最佳矫正视力（远）': { od: '0.8', os: '0.8' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-5.50', os: '-5.25' },
        '主觉柱镜度数': { od: '-0.50', os: '-0.75' },
        '客观球镜度数': { od: '-5.50', os: '-5.00' },
        '客观柱镜度数': { od: '-0.50', os: '-0.75' },
      },
      nra: '2.00',
      pra: '-2.00',
      bcc: '0.25',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '7.50', '右眼（OD）': '8.00', '左眼（OS）': '7.50', 备注: '调节力不足' },
        '调节灵敏度 (Flipper)': { 双眼: '7.00', '右眼（OD）': '7.00', '左眼（OS）': '7.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '17.50', os: '17.00' },
      },
      biometry_grid: {
        '眼轴长度': { od: '26.80', os: '26.60' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.90', os: '43.00' },
        '陡峭K值': { od: '43.80', os: '43.90' },
        '角膜散光': { od: '0.90', os: '0.90' },
        '散光类型': { od: '顺规散光', os: '逆规散光' },
        '角膜直径': { od: '11.70', os: '11.65' },
        '瞳孔直径': { od: '3.30', os: '3.40' },
        '中央前房深度': { od: '3.05', os: '3.02' },
        '晶体厚度': { od: '3.65', os: '3.62' },
        '中央角膜厚度': { od: '515', os: '518' },
      },
      ms_topography_grid: {
        TRVD: { od: '1.05', os: '1.00' },
        'RVD-0': { od: '0.00', os: '-0.08' },
        'RVD-15': { od: '0.14', os: '0.12' },
        'RVD-45': { od: '0.20', os: '0.17' },
        'RVD-S': { od: '0.26', os: '0.23' },
        'RVD-I': { od: '0.16', os: '0.14' },
        'RVD-T': { od: '0.24', os: '0.21' },
        'RVD-N': { od: '0.18', os: '0.16' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.42', os: '0.40' },
        '球差 (Z40)': { od: '0.18', os: '0.17' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '27.50', os: '28.10' },
        OSI: { od: '0.22', os: '0.21' },
        '预测视力': { od: '0.8', os: '0.8' },
        'VA 100%': { od: '0.8', os: '0.8' },
        'VA 20%': { od: '0.6', os: '0.6' },
        'VA 9%': { od: '0.4', os: '0.4' },
      },
      slitlamp_grid: {
        '眼前节': { od: '结膜充血', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-5.50', os: '-5.25' },
        '客观柱镜度数（扩瞳后）': { od: '-0.50', os: '-0.75' },
      },
      contrast_matrix: {
        OD: { AULCSF: '0.62', Acuity: '8.50', '1.0c/d': '1.40', '1.5c/d': '1.30', '3.0c/d': '0.95' },
        OS: { AULCSF: '0.66', Acuity: '9.10', '1.0c/d': '1.38', '1.5c/d': '1.28', '3.0c/d': '0.92' },
        OU: { AULCSF: '0.92', Acuity: '14.20', '1.0c/d': '1.52', '1.5c/d': '1.44', '3.0c/d': '1.10' },
      },
      medication_list: [
        { '用药名称': '叶黄素片', '开始时间': '2025-11-15', '是否持续': '否' },
      ],
      note: '近视进展较快，近半年加深-1.00D。',
    },
    v1: {},
  },
  'P001-S004': {
    v0: {
      exam_date: '2026-03-07',
      investigator: '陈医生（苏州大学附属儿童医院）',
      initials: 'LWR',
      gender: '男',
      height: 130,
      vision_grid: {
        '裸眼视力（远）': { od: '0.50', os: '0.40' },
        '最佳矫正视力（远）': { od: '1.0', os: '1.0' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-1.25', os: '-1.00' },
        '主觉柱镜度数': { od: '-0.25', os: '-0.25' },
        '客观球镜度数': { od: '-1.25', os: '-1.00' },
        '客观柱镜度数': { od: '-0.25', os: '-0.50' },
      },
      nra: '2.50',
      pra: '-1.75',
      bcc: '0.00',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '10.00', '右眼（OD）': '10.50', '左眼（OS）': '10.00', 备注: '' },
        '调节灵敏度 (Flipper)': { 双眼: '11.00', '右眼（OD）': '11.00', '左眼（OS）': '10.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '15.00', os: '15.50' },
      },
      biometry_grid: {
        '眼轴长度': { od: '24.20', os: '24.05' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.20', os: '42.30' },
        '陡峭K值': { od: '42.80', os: '42.85' },
        '角膜散光': { od: '0.60', os: '0.55' },
        '散光类型': { od: '顺规散光', os: '顺规散光' },
        '角膜直径': { od: '11.85', os: '11.80' },
        '瞳孔直径': { od: '3.55', os: '3.60' },
        '中央前房深度': { od: '3.18', os: '3.15' },
        '晶体厚度': { od: '3.52', os: '3.50' },
        '中央角膜厚度': { od: '540', os: '538' },
      },
      ms_topography_grid: {
        TRVD: { od: '0.45', os: '0.42' },
        'RVD-0': { od: '0.00', os: '0.00' },
        'RVD-15': { od: '0.05', os: '0.04' },
        'RVD-45': { od: '0.08', os: '0.07' },
        'RVD-S': { od: '0.10', os: '0.09' },
        'RVD-I': { od: '0.06', os: '0.05' },
        'RVD-T': { od: '0.09', os: '0.08' },
        'RVD-N': { od: '0.07', os: '0.06' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.20', os: '0.19' },
        '球差 (Z40)': { od: '0.07', os: '0.06' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '34.50', os: '35.10' },
        OSI: { od: '0.08', os: '0.08' },
        '预测视力': { od: '1.0', os: '1.0' },
        'VA 100%': { od: '1.2', os: '1.0' },
        'VA 20%': { od: '1.0', os: '0.9' },
        'VA 9%': { od: '0.8', os: '0.7' },
      },
      slitlamp_grid: {
        '眼前节': { od: '未见异常', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-1.25', os: '-1.00' },
        '客观柱镜度数（扩瞳后）': { od: '-0.25', os: '-0.50' },
      },
      contrast_matrix: {
        OD: { AULCSF: '1.02', Acuity: '15.80', '1.0c/d': '1.68', '1.5c/d': '1.58', '3.0c/d': '1.24' },
        OS: { AULCSF: '1.06', Acuity: '16.50', '1.0c/d': '1.70', '1.5c/d': '1.60', '3.0c/d': '1.26' },
        OU: { AULCSF: '1.28', Acuity: '22.40', '1.0c/d': '1.75', '1.5c/d': '1.68', '3.0c/d': '1.34' },
      },
      medication_list: [],
      note: '初诊低度近视，双眼对称。',
    },
    v1: {
      exam_date: '2026-06-08',
      investigator: '陈医生（苏州大学附属儿童医院）',
      initials: 'LWR',
      gender: '男',
      height: 132,
      vision_grid: {
        '裸眼视力（远）': { od: '0.50', os: '0.50' },
        '最佳矫正视力（远）': { od: '1.2', os: '1.0' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-1.50', os: '-1.25' },
        '主觉柱镜度数': { od: '-0.25', os: '-0.25' },
        '客观球镜度数': { od: '-1.50', os: '-1.25' },
        '客观柱镜度数': { od: '-0.50', os: '-0.50' },
      },
      nra: '2.50',
      pra: '-1.75',
      bcc: '0.00',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '10.00', '右眼（OD）': '10.50', '左眼（OS）': '10.00', 备注: '' },
        '调节灵敏度 (Flipper)': { 双眼: '11.00', '右眼（OD）': '11.00', '左眼（OS）': '10.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '15.50', os: '15.50' },
      },
      biometry_grid: {
        '眼轴长度': { od: '24.40', os: '24.25' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.25', os: '42.35' },
        '陡峭K值': { od: '42.85', os: '42.90' },
        '角膜散光': { od: '0.60', os: '0.55' },
        '散光类型': { od: '顺规散光', os: '顺规散光' },
        '角膜直径': { od: '11.85', os: '11.80' },
        '瞳孔直径': { od: '3.50', os: '3.55' },
        '中央前房深度': { od: '3.18', os: '3.15' },
        '晶体厚度': { od: '3.54', os: '3.52' },
        '中央角膜厚度': { od: '540', os: '538' },
      },
      ms_topography_grid: {
        TRVD: { od: '0.48', os: '0.45' },
        'RVD-0': { od: '0.00', os: '0.00' },
        'RVD-15': { od: '0.06', os: '0.05' },
        'RVD-45': { od: '0.09', os: '0.08' },
        'RVD-S': { od: '0.11', os: '0.10' },
        'RVD-I': { od: '0.07', os: '0.06' },
        'RVD-T': { od: '0.10', os: '0.09' },
        'RVD-N': { od: '0.08', os: '0.07' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.21', os: '0.20' },
        '球差 (Z40)': { od: '0.08', os: '0.07' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '34.00', os: '34.60' },
        OSI: { od: '0.09', os: '0.09' },
        '预测视力': { od: '1.0', os: '1.0' },
        'VA 100%': { od: '1.2', os: '1.0' },
        'VA 20%': { od: '1.0', os: '0.9' },
        'VA 9%': { od: '0.8', os: '0.7' },
      },
      slitlamp_grid: {
        '眼前节': { od: '未见异常', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-1.50', os: '-1.25' },
        '客观柱镜度数（扩瞳后）': { od: '-0.50', os: '-0.50' },
      },
      contrast_matrix: {
        OD: { AULCSF: '1.05', Acuity: '16.20', '1.0c/d': '1.70', '1.5c/d': '1.60', '3.0c/d': '1.26' },
        OS: { AULCSF: '1.08', Acuity: '16.80', '1.0c/d': '1.72', '1.5c/d': '1.62', '3.0c/d': '1.28' },
        OU: { AULCSF: '1.30', Acuity: '22.80', '1.0c/d': '1.77', '1.5c/d': '1.70', '3.0c/d': '1.36' },
      },
      medication_list: [],
      note: '3个月随访结果理想，视力保持稳定。',
    },
  },
  'P001-S005': {
    v0: {
      exam_date: '2026-03-10',
      investigator: '徐蔚',
      initials: 'LYF',
      gender: '女',
      height: 125,
      vision_grid: {
        '裸眼视力（远）': { od: '0.60', os: '0.60' },
        '最佳矫正视力（远）': { od: '1.0', os: '1.0' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-0.75', os: '-0.75' },
        '主觉柱镜度数': { od: '-0.25', os: '-0.25' },
        '客观球镜度数': { od: '-0.75', os: '-0.75' },
        '客观柱镜度数': { od: '-0.25', os: '-0.25' },
      },
      nra: '2.50',
      pra: '-1.50',
      bcc: '0.00',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '10.50', '右眼（OD）': '11.00', '左眼（OS）': '10.50', 备注: '' },
        '调节灵敏度 (Flipper)': { 双眼: '12.00', '右眼（OD）': '12.00', '左眼（OS）': '11.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '14.50', os: '14.50' },
      },
      biometry_grid: {
        '眼轴长度': { od: '23.50', os: '23.45' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.00', os: '42.05' },
        '陡峭K值': { od: '42.40', os: '42.45' },
        '角膜散光': { od: '0.40', os: '0.40' },
        '散光类型': { od: '无明显散光', os: '无明显散光' },
        '角膜直径': { od: '11.95', os: '11.92' },
        '瞳孔直径': { od: '3.65', os: '3.68' },
        '中央前房深度': { od: '3.22', os: '3.20' },
        '晶体厚度': { od: '3.48', os: '3.46' },
        '中央角膜厚度': { od: '545', os: '543' },
      },
      ms_topography_grid: {
        TRVD: { od: '0.35', os: '0.33' },
        'RVD-0': { od: '0.00', os: '0.00' },
        'RVD-15': { od: '0.04', os: '0.03' },
        'RVD-45': { od: '0.06', os: '0.05' },
        'RVD-S': { od: '0.08', os: '0.07' },
        'RVD-I': { od: '0.05', os: '0.04' },
        'RVD-T': { od: '0.07', os: '0.06' },
        'RVD-N': { od: '0.06', os: '0.05' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.18', os: '0.17' },
        '球差 (Z40)': { od: '0.06', os: '0.05' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '36.20', os: '36.80' },
        OSI: { od: '0.06', os: '0.06' },
        '预测视力': { od: '1.0', os: '1.0' },
        'VA 100%': { od: '1.2', os: '1.2' },
        'VA 20%': { od: '1.0', os: '1.0' },
        'VA 9%': { od: '0.8', os: '0.8' },
      },
      slitlamp_grid: {
        '眼前节': { od: '未见异常', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-0.75', os: '-0.75' },
        '客观柱镜度数（扩瞳后）': { od: '-0.25', os: '-0.25' },
      },
      contrast_matrix: {
        OD: { AULCSF: '1.12', Acuity: '18.20', '1.0c/d': '1.74', '1.5c/d': '1.64', '3.0c/d': '1.30' },
        OS: { AULCSF: '1.15', Acuity: '18.60', '1.0c/d': '1.75', '1.5c/d': '1.65', '3.0c/d': '1.31' },
        OU: { AULCSF: '1.38', Acuity: '24.00', '1.0c/d': '1.80', '1.5c/d': '1.72', '3.0c/d': '1.40' },
      },
      medication_list: [
        { '用药名称': '复合维生素B', '开始时间': '2025-06-01', '是否持续': '是' },
      ],
      note: '双眼初诊轻度近视，家族史阴性。',
    },
    v1: {
      exam_date: '2026-06-12',
      investigator: '徐蔚',
      initials: 'LYF',
      gender: '女',
      height: 127,
      vision_grid: {
        '裸眼视力（远）': { od: '0.60', os: '0.60' },
        '最佳矫正视力（远）': { od: '1.0', os: '1.2' },
      },
      refraction_grid: {
        '主觉球镜度数': { od: '-1.00', os: '-0.75' },
        '主觉柱镜度数': { od: '-0.25', os: '-0.25' },
        '客观球镜度数': { od: '-1.00', os: '-0.75' },
        '客观柱镜度数': { od: '-0.50', os: '-0.25' },
      },
      nra: '2.50',
      pra: '-1.50',
      bcc: '0.00',
      accommodation_matrix: {
        '调节幅度 (AMP)': { 双眼: '10.50', '右眼（OD）': '11.00', '左眼（OS）': '10.50', 备注: '' },
        '调节灵敏度 (Flipper)': { 双眼: '12.00', '右眼（OD）': '12.00', '左眼（OS）': '11.00', 备注: '' },
      },
      iop_grid: {
        '非接触式眼压': { od: '14.50', os: '14.00' },
      },
      biometry_grid: {
        '眼轴长度': { od: '23.65', os: '23.58' },
      },
      cornea_grid: {
        '平坦K值': { od: '42.05', os: '42.10' },
        '陡峭K值': { od: '42.45', os: '42.50' },
        '角膜散光': { od: '0.40', os: '0.40' },
        '散光类型': { od: '无明显散光', os: '无明显散光' },
        '角膜直径': { od: '11.95', os: '11.92' },
        '瞳孔直径': { od: '3.60', os: '3.62' },
        '中央前房深度': { od: '3.22', os: '3.20' },
        '晶体厚度': { od: '3.50', os: '3.48' },
        '中央角膜厚度': { od: '545', os: '543' },
      },
      ms_topography_grid: {
        TRVD: { od: '0.38', os: '0.36' },
        'RVD-0': { od: '0.00', os: '0.00' },
        'RVD-15': { od: '0.05', os: '0.04' },
        'RVD-45': { od: '0.07', os: '0.06' },
        'RVD-S': { od: '0.09', os: '0.08' },
        'RVD-I': { od: '0.06', os: '0.05' },
        'RVD-T': { od: '0.08', os: '0.07' },
        'RVD-N': { od: '0.07', os: '0.06' },
      },
      wavefront_grid: {
        '总高阶像差 (thOA)': { od: '0.19', os: '0.18' },
        '球差 (Z40)': { od: '0.07', os: '0.06' },
      },
      visual_quality_grid: {
        'MTF-cutoff': { od: '35.80', os: '36.40' },
        OSI: { od: '0.07', os: '0.07' },
        '预测视力': { od: '1.0', os: '1.0' },
        'VA 100%': { od: '1.2', os: '1.2' },
        'VA 20%': { od: '1.0', os: '1.0' },
        'VA 9%': { od: '0.8', os: '0.8' },
      },
      slitlamp_grid: {
        '眼前节': { od: '未见异常', os: '未见异常' },
      },
      refraction_dilated_grid: {
        '客观球镜度数（扩瞳后）': { od: '-1.00', os: '-0.75' },
        '客观柱镜度数（扩瞳后）': { od: '-0.50', os: '-0.25' },
      },
      contrast_matrix: {
        OD: { AULCSF: '1.14', Acuity: '18.60', '1.0c/d': '1.76', '1.5c/d': '1.66', '3.0c/d': '1.32' },
        OS: { AULCSF: '1.18', Acuity: '19.10', '1.0c/d': '1.77', '1.5c/d': '1.67', '3.0c/d': '1.33' },
        OU: { AULCSF: '1.42', Acuity: '24.60', '1.0c/d': '1.82', '1.5c/d': '1.74', '3.0c/d': '1.42' },
      },
      medication_list: [
        { '用药名称': '复合维生素B', '开始时间': '2025-06-01', '是否持续': '是' },
      ],
      note: '对比敏感度较基线轻度提升，整体状态良好。',
    },
  },
}

// ============================================================================
// 通用 Mock 数据生成器
// 人工精录的受试者（P001-S001 ~ S005）优先使用上面的 visitFormDataMap；
// 其余受试者 / 访视按受试者 id 做确定性哈希，生成合理且连续的随访数据，
// 保证列表、单次表单、透视视图都有内容。
// ============================================================================

const VISIT_ORDER: Record<string, number> = { v0: 0, v1: 1, v2: 2, v3: 3, v4: 4 }
const PREV_VISIT: Record<string, string> = { v1: 'v0', v2: 'v1', v3: 'v2', v4: 'v3' }
const VISIT_DATES = ['2026-03-01', '2026-06-03', '2026-09-01', '2026-12-01', '2027-03-01']
const VISIT_NOTES = [
  '基线检查完成，受试者配合良好，各项检查数据完整。',
  '3 个月随访，屈光度基本稳定，依从性良好，继续观察。',
  '6 个月随访，近视度数较前略有加深，眼轴轻度增长，继续配镜矫正。',
  '9 个月随访，矫正视力稳定，眼轴增长趋缓，无明显不适主诉。',
  '12 个月随访，整体控制良好，建议继续保持户外活动与用眼习惯。',
]

const INVESTIGATORS = ['徐蔚', '王颖', '李明', '陈静', '张磊', '刘洋', '赵敏', '周涛']
const MED_NAMES = [
  '0.01%阿托品滴眼液',
  '维生素AD滴剂',
  '复合维生素B',
  '叶黄素咀嚼片',
  '七叶洋地黄双苷滴眼液',
  '玻璃酸钠滴眼液',
]
const ANTERIOR_SEGMENTS = ['未见异常', '结膜轻度充血', '角膜透明', '前房清晰']
const ASTIGMATISM_TYPES = ['顺规散光', '逆规散光', '斜轴散光', '无明显散光']

const subjectLookup: Record<string, { initials: string; center: string }> = {}
Object.values(projectSubjects).forEach((list) => {
  list.forEach((s) => {
    subjectLookup[s.id] = { initials: s.initials, center: s.center }
  })
})

const hashStr = (s: string) => {
  let h = 2166136261
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

const hash01 = (seed: number, salt: number) => {
  const x = Math.sin(seed * 0.0001 + salt * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const f2 = (n: number) => n.toFixed(2)
const pickIdx = (seed: number, salt: number, len: number) =>
  Math.min(len - 1, Math.floor(hash01(seed, salt) * len))

const bumpNum = (v: unknown, d: number): string => {
  if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) {
    return f2(Number(v) + d)
  }
  return typeof v === 'string' ? v : ''
}

type EyeGrid = Record<string, { od?: string; os?: string }>

const bumpEyeGrid = (grid: EyeGrid | undefined, deltas: Record<string, number>) => {
  const out: Record<string, { od: string; os: string }> = {}
  Object.entries(grid || {}).forEach(([row, cell]) => {
    const d = deltas[row]
    out[row] = {
      od: d === undefined ? cell?.od ?? '' : bumpNum(cell?.od, d),
      os: d === undefined ? cell?.os ?? '' : bumpNum(cell?.os, d),
    }
  })
  return out
}

const bumpRow = (row: Record<string, string> | undefined, d: number) => {
  const out: Record<string, string> = {}
  Object.entries(row || {}).forEach(([k, v]) => {
    out[k] = bumpNum(v, d)
  })
  return out
}

/** 生成某受试者基线（V0）的完整数据 */
function generateBase(subjectId: string): DynamicFormValue {
  const seed = hashStr(subjectId)
  const r = (salt: number) => hash01(seed, salt)
  const info = subjectLookup[subjectId]

  const gender = r(1) > 0.5 ? '男' : '女'
  const height = Math.round(118 + r(2) * 32)

  // 近视研究：基线球镜 -0.50 ~ -6.00 D，柱镜 -0.25 ~ -1.50 D
  const subjSphere = -(0.5 + r(3) * 5.5)
  const cyl = -(0.25 + r(4) * 1.25)
  const objSphere = subjSphere - 0.25 * r(6)
  const objCyl = cyl - 0.25 * r(7)

  const odUc = Math.max(0.05, Math.min(1.0, 1.0 - Math.abs(subjSphere) * 0.13))
  const osUc = Math.max(0.05, Math.min(1.0, odUc - 0.05 + r(8) * 0.12))
  const bcvaOs = r(9) > 0.85 ? 0.8 : 1.0

  const alOd = 23.0 + Math.abs(subjSphere) * 0.62 + r(10) * 0.3
  const alOs = alOd - 0.1 - r(11) * 0.2
  const iopOd = 14 + r(12) * 6
  const iopOs = 14 + r(13) * 6

  const c1 = 1.45 + r(20) * 0.35
  const contrast = (scale: number, salt: number) => ({
    AULCSF: f2((0.85 + r(salt) * 0.45) * scale),
    Acuity: f2((12 + r(salt + 1) * 10) * scale),
    '1.0c/d': f2(c1 * scale),
    '1.5c/d': f2(c1 * 0.93 * scale),
    '3.0c/d': f2(c1 * 0.72 * scale),
    '6.0c/d': f2(c1 * 0.45 * scale),
    '12.0c/d': f2(Math.max(0, c1 * 0.22 - 0.12) * scale),
    '18.0c/d': f2(Math.max(0, c1 * 0.06 - 0.06) * scale),
  })

  const medication =
    r(30) > 0.4
      ? [
          {
            用药名称: MED_NAMES[pickIdx(seed, 31, MED_NAMES.length)],
            开始时间: '2025-09-01',
            是否持续: r(32) > 0.5 ? '是' : '否',
          },
        ]
      : []

  return {
    exam_date: VISIT_DATES[0],
    investigator: INVESTIGATORS[pickIdx(seed, 40, INVESTIGATORS.length)],
    initials: info?.initials ?? subjectId.slice(-3).toUpperCase(),
    gender,
    height,
    vision_grid: {
      '裸眼视力（远）': { od: f2(odUc), os: f2(osUc) },
      '最佳矫正视力（远）': { od: '1.0', os: f2(bcvaOs) },
    },
    refraction_grid: {
      主觉球镜度数: { od: f2(subjSphere), os: f2(subjSphere + 0.25) },
      主觉柱镜度数: { od: f2(cyl), os: f2(cyl) },
      客观球镜度数: { od: f2(objSphere), os: f2(objSphere + 0.25) },
      客观柱镜度数: { od: f2(objCyl), os: f2(objCyl - 0.25 * r(14)) },
    },
    nra: f2(2 + r(15) * 0.75),
    pra: f2(-(1.25 + r(16) * 0.75)),
    bcc: r(17) > 0.7 ? f2(0.25) : '0.00',
    accommodation_matrix: {
      '调节幅度 (AMP)': {
        双眼: f2(7.5 + r(18) * 3),
        '右眼（OD）': f2(8 + r(19) * 3),
        '左眼（OS）': f2(7.5 + r(21) * 3),
        备注: '',
      },
      '调节灵敏度 (Flipper)': {
        双眼: f2(7 + r(22) * 5),
        '右眼（OD）': f2(7 + r(23) * 5),
        '左眼（OS）': f2(7 + r(24) * 5),
        备注: '',
      },
    },
    iop_grid: { 非接触式眼压: { od: f2(iopOd), os: f2(iopOs) } },
    biometry_grid: { 眼轴长度: { od: f2(alOd), os: f2(alOs) } },
    cornea_grid: {
      平坦K值: { od: f2(41.5 + r(25) * 1.5), os: f2(41.5 + r(26) * 1.5) },
      陡峭K值: { od: f2(42.5 + r(27) * 1.5), os: f2(42.5 + r(28) * 1.5) },
      角膜散光: { od: f2(0.4 + r(29) * 0.8), os: f2(0.4 + r(33) * 0.8) },
      散光类型: {
        od: ASTIGMATISM_TYPES[pickIdx(seed, 34, ASTIGMATISM_TYPES.length)],
        os: ASTIGMATISM_TYPES[pickIdx(seed, 35, ASTIGMATISM_TYPES.length)],
      },
      角膜直径: { od: f2(11.6 + r(36) * 0.4), os: f2(11.6 + r(37) * 0.4) },
      瞳孔直径: { od: f2(3.2 + r(38) * 0.6), os: f2(3.2 + r(39) * 0.6) },
      中央前房深度: { od: f2(2.9 + r(41) * 0.4), os: f2(2.9 + r(42) * 0.4) },
      晶体厚度: { od: f2(3.4 + r(43) * 0.4), os: f2(3.4 + r(44) * 0.4) },
      中央角膜厚度: {
        od: String(Math.round(505 + r(45) * 45)),
        os: String(Math.round(505 + r(46) * 45)),
      },
    },
    refraction_dilated_grid: {
      '客观球镜度数（扩瞳后）': { od: f2(objSphere - 0.25 * r(47)), os: f2(objSphere + 0.25) },
      '客观柱镜度数（扩瞳后）': { od: f2(objCyl), os: f2(objCyl) },
    },
    ms_topography_grid: {
      TRVD: { od: f2(0.3 + Math.abs(subjSphere) * 0.12), os: f2(0.3 + Math.abs(subjSphere) * 0.12 + 0.05) },
      'RVD-0': { od: '0.00', os: '0.00' },
      'RVD-15': { od: f2(0.03 + r(48) * 0.08), os: f2(0.03 + r(49) * 0.08) },
      'RVD-45': { od: f2(0.05 + r(50) * 0.12), os: f2(0.05 + r(51) * 0.12) },
      'RVD-S': { od: f2(0.06 + r(52) * 0.15), os: f2(0.06 + r(53) * 0.15) },
      'RVD-I': { od: f2(0.04 + r(54) * 0.12), os: f2(0.04 + r(55) * 0.12) },
      'RVD-T': { od: f2(0.05 + r(56) * 0.13), os: f2(0.05 + r(57) * 0.13) },
      'RVD-N': { od: f2(0.04 + r(58) * 0.12), os: f2(0.04 + r(59) * 0.12) },
    },
    wavefront_grid: {
      '总高阶像差 (thOA)': {
        od: f2(0.15 + Math.abs(subjSphere) * 0.05),
        os: f2(0.15 + Math.abs(subjSphere) * 0.05),
      },
      '球差 (Z40)': {
        od: f2(0.05 + Math.abs(subjSphere) * 0.02),
        os: f2(0.05 + Math.abs(subjSphere) * 0.02),
      },
    },
    visual_quality_grid: {
      'MTF-cutoff': { od: f2(36 - Math.abs(subjSphere)), os: f2(36 - Math.abs(subjSphere) - 0.6) },
      OSI: { od: f2(0.05 + r(60) * 0.2), os: f2(0.05 + r(61) * 0.2) },
      预测视力: { od: '1.0', os: '1.0' },
      'VA 100%': { od: '1.0', os: '1.0' },
      'VA 20%': { od: '0.9', os: '0.9' },
      'VA 9%': { od: '0.7', os: '0.7' },
    },
    contrast_matrix: {
      OD: contrast(0.82, 70),
      OS: contrast(0.84, 80),
      OU: contrast(1.18, 90),
    },
    slitlamp_grid: {
      眼前节: {
        od: ANTERIOR_SEGMENTS[pickIdx(seed, 62, ANTERIOR_SEGMENTS.length)],
        os: ANTERIOR_SEGMENTS[pickIdx(seed, 63, ANTERIOR_SEGMENTS.length)],
      },
    },
    medication_list: medication,
    note: VISIT_NOTES[0],
  }
}

/** 在上一访视数据基础上做合理的随访漂移，保证趋势连续 */
function driftVisit(prev: DynamicFormValue, subjectId: string, visitId: string): DynamicFormValue {
  const seed = hashStr(subjectId)
  const vi = VISIT_ORDER[visitId] ?? 1
  const r = (salt: number) => hash01(seed, salt + vi * 100)

  const sphereDrift = -(0.12 + r(1) * 0.22)
  const cylDrift = -(r(2) * 0.08)
  const alDrift = 0.08 + r(3) * 0.12

  const next: DynamicFormValue = {
    ...prev,
    exam_date: VISIT_DATES[vi],
    height: typeof prev.height === 'number' ? prev.height + 1 + Math.round(r(4)) : prev.height,
    vision_grid: bumpEyeGrid(prev.vision_grid, {
      '裸眼视力（远）': -(0.01 + r(5) * 0.02),
    }),
    refraction_grid: bumpEyeGrid(prev.refraction_grid, {
      主觉球镜度数: sphereDrift,
      客观球镜度数: sphereDrift,
      主觉柱镜度数: cylDrift,
      客观柱镜度数: cylDrift,
    }),
    nra: bumpNum(prev.nra, -r(6) * 0.25),
    pra: bumpNum(prev.pra, r(7) * 0.25),
    bcc: prev.bcc,
    accommodation_matrix: {
      '调节幅度 (AMP)': bumpRow(prev.accommodation_matrix?.['调节幅度 (AMP)'], -(r(8) * 0.3)),
      '调节灵敏度 (Flipper)': bumpRow(
        prev.accommodation_matrix?.['调节灵敏度 (Flipper)'],
        -(r(8) * 0.3),
      ),
    },
    iop_grid: bumpEyeGrid(prev.iop_grid, { 非接触式眼压: (r(9) - 0.5) * 0.8 }),
    biometry_grid: bumpEyeGrid(prev.biometry_grid, { 眼轴长度: alDrift }),
    cornea_grid: bumpEyeGrid(prev.cornea_grid, {
      角膜散光: r(10) * 0.1,
      瞳孔直径: (r(11) - 0.5) * 0.2,
    }),
    refraction_dilated_grid: bumpEyeGrid(prev.refraction_dilated_grid, {
      '客观球镜度数（扩瞳后）': sphereDrift,
      '客观柱镜度数（扩瞳后）': cylDrift,
    }),
    ms_topography_grid: bumpEyeGrid(prev.ms_topography_grid, { TRVD: 0.02 + r(12) * 0.03 }),
    wavefront_grid: bumpEyeGrid(prev.wavefront_grid, {
      '总高阶像差 (thOA)': 0.01 + r(13) * 0.02,
      '球差 (Z40)': 0.005 + r(14) * 0.01,
    }),
    visual_quality_grid: bumpEyeGrid(prev.visual_quality_grid, {
      'MTF-cutoff': -(0.2 + r(15) * 0.5),
    }),
    slitlamp_grid: prev.slitlamp_grid,
    medication_list: prev.medication_list,
    note: VISIT_NOTES[vi],
  }

  if (prev.contrast_matrix) {
    next.contrast_matrix = {
      OD: bumpRow(prev.contrast_matrix.OD, -(r(16) * 0.03)),
      OS: bumpRow(prev.contrast_matrix.OS, -(r(17) * 0.03)),
      OU: bumpRow(prev.contrast_matrix.OU, -(r(18) * 0.03)),
    }
  }

  return next
}

export function getVisitFormData(subjectId: string, visitId: string): DynamicFormValue | undefined {
  // 仅「已完成」的访视有数据；已预约 / 未开始的访视保持为空
  const visit = subjectVisits.find((v) => v.id === visitId)
  if (!visit || visit.status !== '已完成') return undefined

  const curated = visitFormDataMap[subjectId]?.[visitId]
  if (curated && Object.keys(curated).length > 0) return curated

  const order = VISIT_ORDER[visitId]
  if (order === undefined || order === 0) return generateBase(subjectId)

  const prev = getVisitFormData(subjectId, PREV_VISIT[visitId])
  return prev ? driftVisit(prev, subjectId, visitId) : generateBase(subjectId)
}
