import type { OpsProfile } from '../../types/ops'

export const OPS_SERVICE_POINTS = ['上海眼防-康定虹桥', '上海眼防-徐汇', '上海眼防-浦东']

export const OPS_CONTROL_MEASURES = [
  '0.01%阿托品',
  '1%阿托品',
  '控优点',
  '星趣控',
  '新乐学',
  '定制片',
  '单光镜',
  '角膜塑形镜',
]

export const OPS_SOURCES = ['自然就诊', '转诊', '义诊', '线上预约']

/** 检查人员候选（供表单下拉选择） */
export const OPS_EXAMINERS = ['张医生', '李医生', '王医生', '刘医生', '陈医生']

export const opsProfiles: OpsProfile[] = [
  { id: 'OPS001', name: '周芮柒', gender: '女', birthDate: '2022-08-08', phone: '13122661029', servicePoint: '上海眼防-康定虹桥', controlMeasures: ['0.01%阿托品'], source: '自然就诊', createdAt: '2026-11-02' },
  { id: 'OPS002', name: '徐璟裕', gender: '男', birthDate: '2022-04-13', phone: '15000765583', servicePoint: '上海眼防-康定虹桥', controlMeasures: [], source: '自然就诊', createdAt: '2026-11-05' },
  { id: 'OPS003', name: '周苡凝', gender: '女', birthDate: '2017-06-09', phone: '13761327274', servicePoint: '上海眼防-徐汇', controlMeasures: ['定制片'], source: '自然就诊', createdAt: '2026-10-21' },
  { id: 'OPS004', name: '赵梓茗', gender: '男', birthDate: '2015-06-10', phone: '13917191310', servicePoint: '上海眼防-康定虹桥', controlMeasures: ['星趣控', '控优点', '1%阿托品'], source: '自然就诊', createdAt: '2026-09-18' },
  { id: 'OPS005', name: '王翊瑄', gender: '女', birthDate: '2017-09-28', phone: '13816510921', servicePoint: '上海眼防-浦东', controlMeasures: [], source: '转诊', createdAt: '2026-10-30' },
  { id: 'OPS006', name: '王以肼', gender: '男', birthDate: '2013-07-05', phone: '13916557365', servicePoint: '上海眼防-康定虹桥', controlMeasures: ['新乐学', '1%阿托品'], source: '自然就诊', createdAt: '2026-08-12' },
  { id: 'OPS007', name: '徐静欢', gender: '女', birthDate: '2018-10-19', phone: '13817721611', servicePoint: '上海眼防-徐汇', controlMeasures: ['控优点'], source: '线上预约', createdAt: '2026-11-11' },
  { id: 'OPS008', name: '周沐岩', gender: '男', birthDate: '2019-02-12', phone: '13661563900', servicePoint: '上海眼防-康定虹桥', controlMeasures: ['0.01%阿托品'], source: '自然就诊', createdAt: '2026-09-03' },
  { id: 'OPS009', name: '梁心泽', gender: '男', birthDate: '2021-03-09', phone: '13918205328', servicePoint: '上海眼防-浦东', controlMeasures: ['单光镜'], source: '义诊', createdAt: '2026-10-08' },
  { id: 'OPS010', name: '陈思彤', gender: '女', birthDate: '2016-12-01', phone: '13501234567', servicePoint: '上海眼防-徐汇', controlMeasures: ['角膜塑形镜'], source: '转诊', createdAt: '2026-07-22' },
  { id: 'OPS011', name: '林子涵', gender: '男', birthDate: '2014-04-25', phone: '13700998877', servicePoint: '上海眼防-康定虹桥', controlMeasures: ['星趣控'], source: '自然就诊', createdAt: '2026-06-15' },
  { id: 'OPS012', name: '黄一诺', gender: '女', birthDate: '2020-05-16', phone: '13811223344', servicePoint: '上海眼防-浦东', controlMeasures: [], source: '线上预约', createdAt: '2026-11-15' },
  { id: 'OPS013', name: '吴泽宇', gender: '男', birthDate: '2018-08-30', phone: '15011225566', servicePoint: '上海眼防-徐汇', controlMeasures: ['控优点', '0.01%阿托品'], source: '自然就诊', createdAt: '2026-08-28' },
  { id: 'OPS014', name: '郑欣妍', gender: '女', birthDate: '2015-11-07', phone: '13666778899', servicePoint: '上海眼防-康定虹桥', controlMeasures: ['定制片'], source: '转诊', createdAt: '2026-09-27' },
]
