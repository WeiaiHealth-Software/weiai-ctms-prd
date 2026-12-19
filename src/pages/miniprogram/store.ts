export const DB = {
  events: new EventTarget(),
  project: {
    name: "青少年近视防控临床研究",
    code: "MYOPIA-2024-001",
    totalTarget: 150,
    enrolled: 42,
    dimensions: {
      sex: ["男", "女"],
      age: ["4~7岁", "8~10岁", "11~14岁"],
      diopter: ["-1.50~0.00D", "0.01D~1.50D"]
    }
  },
  groups: [
    {
      id: 'g1', name: '试验组 A', drug: '低浓度阿托品 0.01%',
      enrolled: 45, target: 100,
      dimensions: [
        { name: '性别:男 | 年龄:4～7岁 | 屈光:-1.50～0.00D', current: 8, target: 15 },
        { name: '性别:女 | 年龄:8～10岁 | 屈光:0.01～1.50D', current: 12, target: 20 },
        { name: '性别:男 | 年龄:11～14岁 | 屈光:-1.50～0.00D', current: 5, target: 15 },
        { name: '性别:女 | 年龄:4～7岁 | 屈光:0.01～1.50D', current: 20, target: 50 }
      ]
    },
    {
      id: 'g2', name: '对照组 B', drug: '安慰剂',
      enrolled: 42, target: 100,
      dimensions: [
        { name: '性别:男 | 年龄:4～7岁 | 屈光:-1.50～0.00D', current: 10, target: 15 },
        { name: '性别:女 | 年龄:8～10岁 | 屈光:0.01～1.50D', current: 10, target: 20 },
        { name: '性别:男 | 年龄:11～14岁 | 屈光:-1.50～0.00D', current: 8, target: 15 },
        { name: '性别:女 | 年龄:4～7岁 | 屈光:0.01～1.50D', current: 14, target: 50 }
      ]
    }
  ],
  appointments: [
    { id: '101', projectId: 'iwrs-xw09', name: '张伟', phone: '13800138000', sex: '', age: '', diopter: '', status: 'pending_info', doctor: '李医生', time: '10:30', group: '', s_no: 'S-001', id_no: '', r_no: '', drug_no: '' },
    { id: '102', projectId: 'iwrs-xw09', name: '王芳', phone: '13912345678', sex: '女', age: '8~10岁', diopter: '-1.50~0.00D', status: 'pending_confirm', doctor: '李医生', time: '09:15', group: '', s_no: 'S-002', id_no: '', r_no: '', drug_no: '' },
    { id: '103', projectId: 'iwrs-xw09', name: '李强', phone: '13766668888', sex: '男', age: '4~7岁', diopter: '-1.50~0.00D', status: 'enrolled', doctor: '李医生', time: '昨天', group: 'g1', s_no: 'S-003', id_no: 'ID-A01', r_no: 'R-X92', drug_no: 'D-K31' },
    { id: '104', projectId: 'iwrs-xw09', name: '赵敏', phone: '13999990000', sex: '女', age: '8~10岁', diopter: '0.01D~1.50D', status: 'enrolled', doctor: '李医生', time: '昨天', group: 'g2', s_no: 'S-004', id_no: 'ID-B05', r_no: 'R-Y88', drug_no: 'D-M55' },
    { id: '105', projectId: 'iwrs-xw09', name: '刘洋', phone: '13611112222', sex: '男', age: '11~14岁', diopter: '0.01D~1.50D', status: 'pending_confirm', doctor: '李医生', time: '前天', group: '', s_no: 'S-005', id_no: '', r_no: '', drug_no: '' },
    { id: '106', projectId: 'iwrs-xw09', name: '陈晨', phone: '13533334444', sex: '女', age: '4~7岁', diopter: '-1.50~0.00D', status: 'enrolled', doctor: '李医生', time: '前天', group: 'g1', s_no: 'S-006', id_no: 'ID-C09', r_no: 'R-Z11', drug_no: 'D-P77' },
    { id: '107', projectId: 'iwrs-xw05', name: '杨光', phone: '13888889999', sex: '男', age: '8~10岁', diopter: '0.01D~1.50D', status: 'closed', doctor: '李医生', time: '3天前', group: '', s_no: 'S-007', id_no: '', r_no: '', drug_no: '' },
    { id: '108', projectId: 'iwrs-xw05', name: '周杰', phone: '13900001111', sex: '男', age: '11~14岁', diopter: '-1.50~0.00D', status: 'enrolled', doctor: '李医生', time: '4天前', group: 'g2', s_no: 'S-008', id_no: 'ID-D12', r_no: 'R-Q33', drug_no: 'D-L99' },
    { id: '109', projectId: 'iwrs-xw09', name: '吴艳', phone: '13722223333', sex: '女', age: '4~7岁', diopter: '0.01D~1.50D', status: 'pending_info', doctor: '李医生', time: '5天前', group: '', s_no: 'S-009', id_no: '', r_no: '', drug_no: '' },
    { id: '110', projectId: 'iwrs-xw05', name: '郑华', phone: '13655556666', sex: '男', age: '8~10岁', diopter: '-1.50~0.00D', status: 'enrolled', doctor: '李医生', time: '一周前', group: 'g1', s_no: 'S-010', id_no: 'ID-E45', r_no: 'R-W66', drug_no: 'D-N22' }
  ],
  users: {
    doc: { name: '张三', role: 'doc' },
    crc: { name: '王CRC', role: 'crc' },
    mfr: { name: '张经理', role: 'mfr' }
  },
  doctor: {
    profileName: '李医生',
    profileRole: '临床医生',
    centers: [
      {
        id: 'c1',
        name: '北京协和医院眼科中心',
        address: '北京市东城区帅府园1号',
        status: 'verified',
        role: 'PI'
      },
      {
        id: 'c2',
        name: '上海同仁医院',
        address: '上海市长宁区仙霞路1111号',
        status: 'pending',
        role: 'PI'
      }
    ],
    projects: [
      {
        id: 'p1',
        name: '青少年近视防控临床研究',
        code: 'MYOPIA-2024-001',
        status: 'active',
        progress: 30,
        role: 'PI'
      },
      {
        id: 'p2',
        name: '干眼症药物三期临床试验',
        code: 'DRYEYE-2023-099',
        status: 'ended',
        progress: 100,
        role: 'PI'
      },
      {
        id: 'p3',
        name: '视网膜病变筛查研究',
        code: 'RETINA-2024-012',
        status: 'active',
        progress: 56,
        role: 'PI'
      }
    ]
  }
};

export type IwrsProjectStatus = 'ongoing' | 'not_started' | 'finished';

/** 中央随机化（IWRS）项目：与 EDC 数据完全独立，即使项目同名也各自维护 */
export type IwrsProject = {
  id: string;
  code: string;
  name: string;
  phase: string;
  enrolled: number;
  target: number;
  status: IwrsProjectStatus;
};

export const IWRS_PROJECTS: IwrsProject[] = [
  {
    id: 'iwrs-xw09',
    code: 'XW09',
    name: '光刻微结构近视管理镜片在儿童青少年近视防控中的随机对照临床研究',
    phase: 'III 期',
    enrolled: 12,
    target: 100,
    status: 'ongoing'
  },
  {
    id: 'iwrs-xw06',
    code: 'XW06',
    name: '低浓度阿托品滴眼液联合光学干预的真实世界研究',
    phase: 'III 期',
    enrolled: 0,
    target: 120,
    status: 'not_started'
  },
  {
    id: 'iwrs-nt12',
    code: 'NT12',
    name: '基于 AI 风险分层的儿童近视进展预测模型验证研究',
    phase: 'II 期',
    enrolled: 0,
    target: 180,
    status: 'not_started'
  },
  {
    id: 'iwrs-xw05',
    code: 'XW05',
    name: '儿童青少年离焦软镜近视控制有效性与安全性前瞻性研究',
    phase: 'III 期',
    enrolled: 96,
    target: 120,
    status: 'finished'
  }
];

export const iwrsProjectLabel: Record<IwrsProjectStatus, string> = {
  ongoing: '进行中',
  not_started: '未开始',
  finished: '已结束'
};

type AppointmentStatus = 'pending_info' | 'pending_confirm' | 'confirmed' | 'closed' | 'enrolled';

export type Appointment = {
  id: string;
  projectId: string;
  name: string;
  phone: string;
  sex: string;
  age: string;
  diopter: string;
  status: AppointmentStatus;
  doctor: string;
  time: string;
  group: string;
  s_no: string;
  id_no: string;
  r_no: string;
  drug_no: string;
  closeReason?: string;
};

const formatTimeHHmm = (d: Date) =>
  d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

const isPendingStatus = (s: string) => s === 'pending_info' || s === 'pending_confirm';

export const db = {
  getPendingAppointments: () => (DB.appointments as Appointment[]).filter(a => isPendingStatus(a.status)),
  getPendingCount: () => db.getPendingAppointments().length,
  getPendingAppointmentsByProject: (projectId: string) =>
    (DB.appointments as Appointment[]).filter(a => a.projectId === projectId && isPendingStatus(a.status)),
  getEnrolledSubjects: (projectId: string) =>
    (DB.appointments as Appointment[]).filter(a => a.projectId === projectId && a.status === 'enrolled'),
  getIwrsProject: (projectId: string) => IWRS_PROJECTS.find(p => p.id === projectId),
  /**
   * 录入受试者：入组成功后将受试者写回 IWRS 受试者列表（状态置为已入组）
   */
  enrollSubject: (payload: {
    projectId: string;
    name: string;
    phone: string;
    sex: string;
    age: string;
    diopter: string;
    group: string;
    sNo?: string;
    idNo?: string;
    rNo?: string;
    drugNo?: string;
  }) => {
    const suffix = String(Date.now()).slice(-4);
    const enrolledCount = db.getEnrolledSubjects(payload.projectId).length;
    const seq = String(enrolledCount + 1).padStart(3, '0');
    const appt: Appointment = {
      id: String(Date.now()),
      projectId: payload.projectId,
      name: payload.name,
      phone: payload.phone,
      sex: payload.sex,
      age: payload.age,
      diopter: payload.diopter,
      status: 'enrolled',
      doctor: DB.doctor.profileName,
      time: '刚刚',
      group: payload.group,
      s_no: payload.sNo || `S-${seq}`,
      id_no: payload.idNo || `ID-${suffix}`,
      r_no: payload.rNo || `R-${suffix}`,
      drug_no: payload.drugNo || `D-${suffix}`
    };
    (DB.appointments as Appointment[]).unshift(appt);
    DB.events.dispatchEvent(new CustomEvent('db_updated', { detail: { entity: 'appointments', id: appt.id } }));
    return appt;
  },
  addAppointmentFromDoctor: (payload: Pick<Appointment, 'name' | 'phone' | 'sex' | 'age' | 'diopter'>) => {
    const now = new Date();
    const id = String(Date.now());
    const hasAllDims = Boolean(payload.sex && payload.age && payload.diopter);

    const appt: Appointment = {
      id,
      projectId: 'iwrs-xw09',
      name: payload.name,
      phone: payload.phone,
      sex: payload.sex,
      age: payload.age,
      diopter: payload.diopter,
      status: hasAllDims ? 'pending_confirm' : 'pending_info',
      doctor: DB.doctor.profileName,
      time: formatTimeHHmm(now),
      group: '',
      s_no: '',
      id_no: '',
      r_no: '',
      drug_no: ''
    };

    (DB.appointments as Appointment[]).unshift(appt);

    DB.events.dispatchEvent(
      new CustomEvent('doc_action', {
        detail: {
          type: 'new_appointment',
          doctor: appt.doctor,
          patient: { name: appt.name, phone: appt.phone },
          appointment: appt
        }
      })
    );
    DB.events.dispatchEvent(new CustomEvent('db_updated', { detail: { entity: 'appointments', id: appt.id } }));

    return appt;
  },
  updateAppointment: (id: string, patch: Partial<Appointment>) => {
    const appts = DB.appointments as Appointment[];
    const idx = appts.findIndex(a => a.id === id);
    if (idx < 0) return null;
    appts[idx] = { ...appts[idx], ...patch };
    DB.events.dispatchEvent(new CustomEvent('db_updated', { detail: { entity: 'appointments', id } }));
    return appts[idx];
  }
};

/** 小程序登录角色：目前仅需 CRC 与医生两种面板 */
export type MpRole = 'doc' | 'crc';

/** 小程序演示账号：登录后由账号权限决定进入哪一端 */
export const MP_ACCOUNTS: { username: string; password: string; role: MpRole; label: string }[] = [
  { username: 'CRC.Wang', password: '123456', role: 'crc', label: 'CRC 协调员' },
  { username: 'Dr.Li', password: '123456', role: 'doc', label: '医生 / PI' }
];

/** 校验账号密码，返回命中的账号（含角色），失败返回 null */
export const mpLogin = (username: string, password: string) =>
  MP_ACCOUNTS.find(
    a => a.username.toLowerCase() === username.toLowerCase() && a.password === password
  ) || null;

export const utils = {
  getStatusBadge: (status: string) => {
    const map: Record<string, { class: string, text: string }> = {
      'pending_info': { class: 'bg-yellow-100 text-yellow-700 border border-yellow-200', text: '待补充资料' },
      'pending_confirm': { class: 'bg-blue-100 text-blue-700 border border-blue-200', text: '待CRC确认' },
      'confirmed': { class: 'bg-green-100 text-green-700 border border-green-200', text: '预约成功' },
      'closed': { class: 'bg-slate-100 text-slate-500 border border-slate-200', text: '已关闭' },
      'enrolled': { class: 'bg-purple-100 text-purple-700 border border-purple-200', text: '已入组' }
    };
    const s = map[status] || map['closed'];
    return `<span class="px-2 py-0.5 rounded text-[10px] font-bold ${s.class}">${s.text}</span>`;
  }
};
