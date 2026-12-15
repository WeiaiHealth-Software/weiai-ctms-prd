import type { BuilderField } from '../modules/form-engine/types'

export const defaultTemplateFields: BuilderField[] = [
  // 1. 记录信息
  {
    id: 'f1',
    type: 'section',
    label: '1. 记录信息',
    key: 'section_record',
    sectionTitle: '1. 记录信息',
  },
  {
    id: 'f2',
    type: 'date',
    label: '检查日期',
    key: 'exam_date',
    required: true,
    placeholder: '请选择检查日期',
    sectionId: 'f1',
  },
  {
    id: 'f3',
    type: 'text',
    label: '研究者',
    key: 'investigator',
    required: true,
    placeholder: '请输入研究者姓名',
    sectionId: 'f1',
  },

  // 2. 受试者基本信息
  {
    id: 'f4',
    type: 'section',
    label: '2. 受试者基本信息',
    key: 'section_basic',
    sectionTitle: '2. 受试者基本信息',
  },
  {
    id: 'f5',
    type: 'text',
    label: '姓名缩写',
    key: 'initials',
    required: true,
    placeholder: '如：ZSM',
    sectionId: 'f4',
  },
  {
    id: 'f6',
    type: 'radio',
    label: '性别',
    key: 'gender',
    required: true,
    options: ['男', '女'],
    sectionId: 'f4',
  },
  {
    id: 'f7',
    type: 'number',
    label: '身高 (cm)',
    key: 'height',
    placeholder: '请输入身高',
    sectionId: 'f4',
  },

  // 3. 视力检查
  {
    id: 'f8',
    type: 'section',
    label: '3. 视力检查',
    key: 'section_vision',
    sectionTitle: '3. 视力检查',
  },
  {
    id: 'f9',
    type: 'eyeGrid',
    label: '视力检查',
    key: 'vision_grid',
    rows: ['裸眼视力（远）', '最佳矫正视力（远）'],
    sectionId: 'f8',
  },

  // 4. 屈光度检查
  {
    id: 'f10',
    type: 'section',
    label: '4. 屈光度检查',
    key: 'section_refraction',
    sectionTitle: '4. 屈光度检查',
  },
  {
    id: 'f11',
    type: 'eyeGrid',
    label: '屈光度检查',
    key: 'refraction_grid',
    rows: ['主觉球镜度数', '主觉柱镜度数', '客观球镜度数', '客观柱镜度数'],
    rowUnits: { 主觉球镜度数: 'D', 主觉柱镜度数: 'D', 客观球镜度数: 'D', 客观柱镜度数: 'D' },
    sectionId: 'f10',
  },

  // 5. 调节指标
  {
    id: 'f12',
    type: 'section',
    label: '5. 调节指标',
    key: 'section_accommodation',
    sectionTitle: '5. 调节指标',
  },
  {
    id: 'f13',
    type: 'number',
    label: '负相对调节 (NRA)',
    key: 'nra',
    unit: 'D',
    placeholder: '请输入',
    sectionId: 'f12',
  },
  {
    id: 'f14',
    type: 'number',
    label: '正相对调节 (PRA)',
    key: 'pra',
    unit: 'D',
    placeholder: '请输入',
    sectionId: 'f12',
  },
  {
    id: 'f15',
    type: 'number',
    label: '调节反应 (BCC)',
    key: 'bcc',
    unit: 'D',
    placeholder: '请输入',
    sectionId: 'f12',
  },
  {
    id: 'f16',
    type: 'matrix',
    label: '调节幅度与灵敏度',
    key: 'accommodation_matrix',
    rows: ['调节幅度 (AMP)', '调节灵敏度 (Flipper)'],
    cols: ['双眼', '右眼（OD）', '左眼（OS）', '备注'],
    rowUnits: { '调节幅度 (AMP)': 'D', '调节灵敏度 (Flipper)': 'cpm' },
    sectionId: 'f12',
  },

  // 6. 眼压检查
  {
    id: 'f17',
    type: 'section',
    label: '6. 眼压检查',
    key: 'section_iop',
    sectionTitle: '6. 眼压检查',
  },
  {
    id: 'f18',
    type: 'eyeGrid',
    label: '眼压检查',
    key: 'iop_grid',
    rows: ['非接触式眼压'],
    rowUnits: { 非接触式眼压: 'mmHg' },
    sectionId: 'f17',
  },

  // 7. 眼球光学生物测量
  {
    id: 'f19',
    type: 'section',
    label: '7. 眼球光学生物测量',
    key: 'section_biometry',
    sectionTitle: '7. 眼球光学生物测量',
  },
  {
    id: 'f20',
    type: 'eyeGrid',
    label: '眼球光学生物测量',
    key: 'biometry_grid',
    rows: ['眼轴长度'],
    rowUnits: { 眼轴长度: 'mm' },
    sectionId: 'f19',
  },

  // 8. 角膜地形图检查
  {
    id: 'f21',
    type: 'section',
    label: '8. 角膜地形图检查',
    key: 'section_cornea',
    sectionTitle: '8. 角膜地形图检查',
  },
  {
    id: 'f22',
    type: 'eyeGrid',
    label: '角膜地形图检查',
    key: 'cornea_grid',
    rows: ['平坦K值', '陡峭K值', '角膜散光', '散光类型', '角膜直径', '瞳孔直径', '中央前房深度', '晶体厚度', '中央角膜厚度'],
    rowUnits: {
      平坦K值: 'D',
      陡峭K值: 'D',
      角膜散光: 'D',
      角膜直径: 'mm',
      瞳孔直径: 'mm',
      中央前房深度: 'mm',
      晶体厚度: 'mm',
      中央角膜厚度: 'μm',
    },
    rowOptions: { 散光类型: ['顺规散光', '逆规散光', '斜轴散光', '无明显散光'] },
    sectionId: 'f21',
  },

  // 9. 屈光度检查（扩瞳后）
  {
    id: 'f23',
    type: 'section',
    label: '9. 屈光度检查（扩瞳后）',
    key: 'section_refraction_dilated',
    sectionTitle: '9. 屈光度检查（扩瞳后）',
  },
  {
    id: 'f24',
    type: 'eyeGrid',
    label: '屈光度检查（扩瞳后）',
    key: 'refraction_dilated_grid',
    rows: ['客观球镜度数（扩瞳后）', '客观柱镜度数（扩瞳后）'],
    rowUnits: { '客观球镜度数（扩瞳后）': 'D', '客观柱镜度数（扩瞳后）': 'D' },
    sectionId: 'f23',
  },

  // 10. 多光谱屈光地形图（扩瞳后）
  {
    id: 'f25',
    type: 'section',
    label: '10. 多光谱屈光地形图（扩瞳后）',
    key: 'section_ms_topography',
    sectionTitle: '10. 多光谱屈光地形图（扩瞳后）',
  },
  {
    id: 'f26',
    type: 'eyeGrid',
    label: '多光谱屈光地形图（扩瞳后）',
    key: 'ms_topography_grid',
    rows: ['TRVD', 'RVD-0', 'RVD-15', 'RVD-45', 'RVD-S', 'RVD-I', 'RVD-T', 'RVD-N'],
    sectionId: 'f25',
  },

  // 11. 波前像差（5mm）
  {
    id: 'f27',
    type: 'section',
    label: '11. 波前像差（5mm）',
    key: 'section_wavefront',
    sectionTitle: '11. 波前像差（5mm）',
  },
  {
    id: 'f28',
    type: 'eyeGrid',
    label: '波前像差（5mm）',
    key: 'wavefront_grid',
    rows: ['总高阶像差 (thOA)', '球差 (Z40)'],
    rowUnits: { '总高阶像差 (thOA)': 'D', '球差 (Z40)': 'D' },
    sectionId: 'f27',
  },

  // 12. 视觉质量
  {
    id: 'f29',
    type: 'section',
    label: '12. 视觉质量',
    key: 'section_visual_quality',
    sectionTitle: '12. 视觉质量',
  },
  {
    id: 'f30',
    type: 'eyeGrid',
    label: '视觉质量',
    key: 'visual_quality_grid',
    rows: ['MTF-cutoff', 'OSI', '预测视力', 'VA 100%', 'VA 20%', 'VA 9%'],
    rowUnits: { 'MTF-cutoff': 'c/deg' },
    sectionId: 'f29',
  },

  // 13. 对比度敏感度（试镜架）
  {
    id: 'f31',
    type: 'section',
    label: '13. 对比度敏感度（试镜架）',
    key: 'section_contrast',
    sectionTitle: '13. 对比度敏感度（试镜架）',
  },
  {
    id: 'f32',
    type: 'matrix',
    label: '对比度敏感度（试镜架）',
    key: 'contrast_matrix',
    rows: ['OD', 'OS', 'OU'],
    cols: ['AULCSF', 'Acuity', '1.0c/d', '1.5c/d', '3.0c/d', '6.0c/d', '12.0c/d', '18.0c/d'],
    sectionId: 'f31',
  },

  // 14. 裂隙灯检查
  {
    id: 'f33',
    type: 'section',
    label: '14. 裂隙灯检查',
    key: 'section_slitlamp',
    sectionTitle: '14. 裂隙灯检查',
  },
  {
    id: 'f34',
    type: 'eyeGrid',
    label: '裂隙灯检查',
    key: 'slitlamp_grid',
    rows: ['眼前节'],
    rowOptions: { 眼前节: ['未见异常', '结膜充血', '角膜混浊', '前房闪辉', '虹膜异常'] },
    sectionId: 'f33',
  },

  // 15. 用药情况
  {
    id: 'f35',
    type: 'section',
    label: '15. 用药情况',
    key: 'section_med',
    sectionTitle: '15. 用药情况',
  },
  {
    id: 'f36',
    type: 'dynamicList',
    label: '既往/正在使用的药物',
    key: 'medication_list',
    columns: ['用药名称', '开始时间', '是否持续'],
    sectionId: 'f35',
  },

  // 16. 备注说明
  {
    id: 'f37',
    type: 'textarea',
    label: '备注说明',
    key: 'note',
    placeholder: '请输入补充说明',
  },
]
