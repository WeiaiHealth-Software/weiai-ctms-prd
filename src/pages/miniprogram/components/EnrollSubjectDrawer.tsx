import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  LoaderCircle,
  X,
  Dices,
  UserRoundPlus,
} from 'lucide-react';
import classNames from 'classnames';
import { db } from '../store';

type BinaryChoice = 'no' | 'yes';
type FamilyMyopia = 'none' | 'father' | 'mother' | 'both';
type Gender = 'male' | 'female';
type EyeType = '' | 'frame' | 'ortho';

type EnrollProject = {
  id: string;
  code: string;
  name: string;
  centers?: string[];
};

type FormState = {
  name: string;
  gender: Gender;
  phone: string;
  birthDate: string;
  height: string;
  weight: string;
  source: string;
  sourceRemark: string;
  center: string;
  doctor: string;
  excludeRisk: boolean;
  history: BinaryChoice;
  allergy: BinaryChoice;
  medication: BinaryChoice;
  familyMyopia: FamilyMyopia;
  diopter: string;
  eyeType: EyeType;
  consented: boolean;
};

type Outcome =
  | {
      status: 'success';
      reasons: string[];
      notes: string[];
      group: 'g1' | 'g2';
      groupLabel: string;
      randomId: string;
      drugId: string;
      screenId: string;
      ageTag: string;
      sex: string;
      diopter: string;
      name: string;
      phone: string;
    }
  | {
      status: 'failure';
      reasons: string[];
      notes: string[];
    };

type Phase = 'form' | 'matching' | 'result';

interface EnrollSubjectDrawerProps {
  open: boolean;
  project: EnrollProject;
  onClose: () => void;
  onEnrolled?: (result: { name: string; groupLabel: string; randomId: string; drugId: string }) => void;
}

const CENTER_DOCTOR_MAP: Record<string, string[]> = {
  上海市眼病防治中心: ['李医生', '张主任', '王医生'],
  复旦大学附属眼耳鼻喉科医院: ['王医生', '陈医生'],
  温州医科大学附属眼视光医院: ['赵医生'],
  苏州大学附属儿童医院: ['陈医生', '刘医生'],
  南京医院: ['沈医生'],
  北京同仁医院: ['张医生', '李主任'],
  广东中山医院: ['陈医生', '周医生'],
  深圳市眼科医院: ['解医生'],
};

const INITIAL: FormState = {
  name: '',
  gender: 'male',
  phone: '',
  birthDate: '',
  height: '',
  weight: '',
  source: '',
  sourceRemark: '',
  center: '',
  doctor: '',
  excludeRisk: false,
  history: 'no',
  allergy: 'no',
  medication: 'no',
  familyMyopia: 'none',
  diopter: '',
  eyeType: '',
  consented: false,
};

const pad = (v: number) => String(v).padStart(2, '0');
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pickOne = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

const getAgeFromBirthDate = (birthDate: string) => {
  if (!birthDate) return null;
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age -= 1;
  return age >= 0 ? age : null;
};

const getAgeTag = (age: number) => (age <= 7 ? '4-7岁' : age <= 10 ? '8-10岁' : '11-14岁');

const randomForDemo = (project: EnrollProject, shouldFail: boolean): FormState => {
  const centers = project.centers?.length ? project.centers : Object.keys(CENTER_DOCTOR_MAP);
  const center = pickOne(centers);
  const doctors = CENTER_DOCTOR_MAP[center] || ['王医生'];
  const age = shouldFail ? randomInt(7, 10) : randomInt(6, 13);
  const year = new Date().getFullYear() - age;
  const names = ['赵沐阳', '李书言', '王知远', '周可心', '孙雨桐', '吴嘉宁'];
  return {
    name: pickOne(names),
    gender: Math.random() > 0.5 ? 'male' : 'female',
    phone: `1${randomInt(30, 99)}${randomInt(10000000, 99999999)}`,
    birthDate: `${year}-${pad(randomInt(1, 12))}-${pad(randomInt(1, 28))}`,
    height: String(randomInt(122, 156)),
    weight: String(randomInt(24, 48)),
    source: pickOne(['门诊', '招募', '其他']),
    sourceRemark: '',
    center,
    doctor: pickOne(doctors),
    excludeRisk: false,
    history: 'no',
    allergy: 'no',
    medication: 'no',
    familyMyopia: 'none',
    diopter: shouldFail ? '-0.20' : `-${randomInt(1, 3)}.${randomInt(0, 9)}0`,
    eyeType: pickOne<EyeType>(['frame', 'ortho']),
    consented: true,
  };
};

const Label: React.FC<{ text: string; required?: boolean; hint?: string }> = ({ text, required, hint }) => (
  <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
    {text}
    {required && <span className="text-rose-500 ml-1">*</span>}
    {hint && <span className="ml-2 text-[11px] font-normal text-slate-400">{hint}</span>}
  </label>
);

const inputCls = (error?: string) =>
  classNames(
    'w-full h-11 rounded-xl border px-3 text-[14px] outline-none bg-white',
    error ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-blue-500'
  );

const Choice: React.FC<{
  value: string;
  options: { label: string; value: string }[];
  onChange: (v: string) => void;
}> = ({ value, options, onChange }) => (
  <div className={classNames('grid gap-2', options.length > 2 ? 'grid-cols-2' : 'grid-cols-2')}>
    {options.map(o => (
      <button
        key={o.value}
        type="button"
        onClick={() => onChange(o.value)}
        className={classNames(
          'h-10 rounded-xl border text-[13px] font-bold transition-colors',
          value === o.value
            ? 'border-blue-300 bg-blue-50 text-blue-700'
            : 'border-slate-200 bg-white text-slate-600'
        )}
      >
        {o.label}
      </button>
    ))}
  </div>
);

const Switch: React.FC<{
  checked: boolean;
  onChange: () => void;
  color: 'red' | 'green';
}> = ({ checked, onChange, color }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onChange}
    className={classNames(
      'relative w-11 h-6 rounded-full transition-colors shrink-0',
      checked ? (color === 'red' ? 'bg-red-500' : 'bg-emerald-500') : 'bg-slate-300'
    )}
  >
    <span
      className={classNames(
        'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200',
        checked ? 'translate-x-5' : 'translate-x-0'
      )}
    />
  </button>
);

export const EnrollSubjectDrawer: React.FC<EnrollSubjectDrawerProps> = ({
  open,
  project,
  onClose,
  onEnrolled,
}) => {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<Phase>('form');
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const age = useMemo(() => getAgeFromBirthDate(form.birthDate), [form.birthDate]);
  const doctorOptions = useMemo(() => CENTER_DOCTOR_MAP[form.center] || [], [form.center]);

  if (!open) return null;

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = '请输入受试者姓名';
    if (!/^\d{11}$/.test(form.phone.trim())) next.phone = '请输入 11 位手机号';
    if (!form.birthDate) next.birthDate = '请选择出生日期';
    if (!form.height) next.height = '请输入身高';
    if (!form.weight) next.weight = '请输入体重';
    if (!form.source) next.source = '请选择入组来源';
    if (form.source === '其他' && !form.sourceRemark.trim()) next.sourceRemark = '请补充来源说明';
    if (!form.center) next.center = '请选择录入中心';
    if (!form.doctor) next.doctor = '请选择所属医生';
    if (!form.diopter.trim()) next.diopter = '请输入屈光度';
    if (!form.eyeType) next.eyeType = '请选择眼睛类型';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildOutcome = (): Outcome => {
    const ageValue = age;
    const diopterNum = Number(form.diopter);
    const reasons: string[] = [];
    if (!form.consented) reasons.push('未完成知情同意签署，不能进入随机分组。');
    if (ageValue === null) reasons.push('出生日期无效，无法计算年龄。');
    if (ageValue !== null && (ageValue < 6 || ageValue > 14))
      reasons.push(`当前年龄为 ${ageValue} 岁，不满足项目 6-14 岁的纳入范围。`);
    if (Number.isNaN(diopterNum)) reasons.push('屈光度未填写完整，无法进行维度匹配。');
    if (!Number.isNaN(diopterNum) && (diopterNum > -0.5 || diopterNum < -4))
      reasons.push(`当前屈光度为 ${form.diopter}D，不在项目要求的 -4.00D 到 -0.50D 区间内。`);
    if (form.excludeRisk) reasons.push('标记了排除标准风险，需先人工复核，暂不允许入组。');

    const ageLabel = ageValue === null ? '--' : `${ageValue}岁`;
    const ageTag = ageValue === null ? '--' : getAgeTag(ageValue);

    if (reasons.length > 0 || ageValue === null) {
      return {
        status: 'failure',
        reasons,
        notes: ['基础信息已保存为筛查记录', `当前维度标签：${form.gender === 'male' ? '男' : '女'} / ${ageTag}`],
      };
    }

    const enrolled = db.getEnrolledSubjects(project.id);
    const g1 = enrolled.filter(s => s.group === 'g1').length;
    const g2 = enrolled.filter(s => s.group === 'g2').length;
    const group: 'g1' | 'g2' = g1 <= g2 ? 'g1' : 'g2';

    const sequence = enrolled.length + 1;
    const screenId = String(sequence).padStart(4, '0');
    const randomId = `R-${1000 + sequence}`;
    const drugId = `D-${group === 'g1' ? 'A' : 'B'}${String(sequence).padStart(3, '0')}`;

    return {
      status: 'success',
      reasons: [`命中纳入年龄范围：${ageLabel}`, `屈光度校验通过：${form.diopter}D`, `眼睛类型：${form.eyeType === 'frame' ? '框架镜' : '角膜塑形镜'}`, '知情同意状态：已完成'],
      notes: [`分组结果：${group === 'g1' ? '试验组 A' : '对照组 B'}`, `随机号：${randomId}`, `产品号：${drugId}`],
      group,
      groupLabel: group === 'g1' ? '试验组 A' : '对照组 B',
      randomId,
      drugId,
      screenId,
      ageTag,
      sex: form.gender === 'male' ? '男' : '女',
      diopter: `${form.diopter}D`,
      name: form.name.trim(),
      phone: form.phone.trim(),
    };
  };

  const startMatch = () => {
    if (!validate()) return;
    setPhase('matching');
    setOutcome(null);
    window.setTimeout(() => {
      setOutcome(buildOutcome());
      setPhase('result');
    }, 2200);
  };

  const confirmEnroll = () => {
    if (!outcome || outcome.status !== 'success') {
      onClose();
      return;
    }
    db.enrollSubject({
      projectId: project.id,
      name: outcome.name,
      phone: outcome.phone,
      sex: outcome.sex,
      age: outcome.ageTag,
      diopter: outcome.diopter,
      group: outcome.group,
      sNo: `S-${outcome.screenId}`,
      rNo: outcome.randomId,
      drugNo: outcome.drugId,
    });
    onEnrolled?.({
      name: outcome.name,
      groupLabel: outcome.groupLabel,
      randomId: outcome.randomId,
      drugId: outcome.drugId,
    });
  };

  return (
    <div className="absolute inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]" onClick={onClose} />

      <div className="relative w-full max-h-[92%] bg-white rounded-t-3xl shadow-2xl flex flex-col overflow-hidden">
        <div className="flex justify-center pt-2 pb-1 shrink-0">
          <div className="w-10 h-1 rounded-full bg-slate-200" />
        </div>

        <div className="flex items-center justify-between px-5 pb-3 shrink-0 border-b border-slate-50">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <UserRoundPlus className="w-4 h-4 text-blue-600" />
              <span className="text-[16px] font-black text-slate-900">录入受试者</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5 truncate">
              {project.code} · {project.name}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0"
            aria-label="关闭"
          >
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4">
          {phase === 'form' && (
            <div className="space-y-5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setForm(randomForDemo(project, false));
                    setErrors({});
                    setPhase('form');
                    setOutcome(null);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 py-2 text-[12px] font-bold text-emerald-700"
                >
                  <Dices className="w-3.5 h-3.5" /> 模拟入组
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setForm(randomForDemo(project, true));
                    setErrors({});
                    setPhase('form');
                    setOutcome(null);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 py-2 text-[12px] font-bold text-rose-700"
                >
                  <Dices className="w-3.5 h-3.5" /> 模拟失败
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <Label text="真实姓名" required />
                  <input
                    className={inputCls(errors.name)}
                    value={form.name}
                    placeholder="请输入姓名"
                    onChange={e => set('name', e.target.value)}
                  />
                  {errors.name && <div className="mt-1 text-[11px] text-rose-500">{errors.name}</div>}
                </div>

                <div>
                  <Label text="性别" required />
                  <Choice
                    value={form.gender}
                    onChange={v => set('gender', v as Gender)}
                    options={[
                      { label: '男', value: 'male' },
                      { label: '女', value: 'female' },
                    ]}
                  />
                </div>

                <div>
                  <Label text="手机号" required />
                  <input
                    className={inputCls(errors.phone)}
                    value={form.phone}
                    inputMode="numeric"
                    placeholder="请输入 11 位手机号"
                    onChange={e => set('phone', e.target.value)}
                  />
                  {errors.phone && <div className="mt-1 text-[11px] text-rose-500">{errors.phone}</div>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label text="出生日期" required />
                    <input
                      type="date"
                      className={inputCls(errors.birthDate)}
                      value={form.birthDate}
                      onChange={e => set('birthDate', e.target.value)}
                    />
                    {errors.birthDate && <div className="mt-1 text-[11px] text-rose-500">{errors.birthDate}</div>}
                  </div>
                  <div>
                    <Label text="年龄" hint="自动" />
                    <div className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 flex items-center text-[14px] font-bold text-slate-600">
                      {age === null ? '待计算' : `${age} 岁`}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label text="身高 (cm)" required />
                    <input
                      className={inputCls(errors.height)}
                      value={form.height}
                      inputMode="numeric"
                      placeholder="如 132"
                      onChange={e => set('height', e.target.value)}
                    />
                    {errors.height && <div className="mt-1 text-[11px] text-rose-500">{errors.height}</div>}
                  </div>
                  <div>
                    <Label text="体重 (kg)" required />
                    <input
                      className={inputCls(errors.weight)}
                      value={form.weight}
                      inputMode="numeric"
                      placeholder="如 31"
                      onChange={e => set('weight', e.target.value)}
                    />
                    {errors.weight && <div className="mt-1 text-[11px] text-rose-500">{errors.weight}</div>}
                  </div>
                </div>

                <div>
                  <Label text="入组来源" required />
                  <Choice
                    value={form.source}
                    onChange={v => set('source', v)}
                    options={[
                      { label: '门诊', value: '门诊' },
                      { label: '招募', value: '招募' },
                      { label: '其他', value: '其他' },
                    ]}
                  />
                  {errors.source && <div className="mt-1 text-[11px] text-rose-500">{errors.source}</div>}
                </div>

                {form.source === '其他' && (
                  <div>
                    <Label text="来源说明" required />
                    <input
                      className={inputCls(errors.sourceRemark)}
                      value={form.sourceRemark}
                      placeholder="请补充来源说明"
                      onChange={e => set('sourceRemark', e.target.value)}
                    />
                    {errors.sourceRemark && (
                      <div className="mt-1 text-[11px] text-rose-500">{errors.sourceRemark}</div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label text="录入中心" required />
                    <select
                      className={inputCls(errors.center)}
                      value={form.center}
                      onChange={e => {
                        setForm(prev => ({ ...prev, center: e.target.value, doctor: '' }));
                      }}
                    >
                      <option value="">请选择</option>
                      {(project.centers || []).map(c => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {errors.center && <div className="mt-1 text-[11px] text-rose-500">{errors.center}</div>}
                  </div>
                  <div>
                    <Label text="所属医生" required />
                    <select
                      className={inputCls(errors.doctor)}
                      value={form.doctor}
                      disabled={!form.center}
                      onChange={e => set('doctor', e.target.value)}
                    >
                      <option value="">{form.center ? '请选择' : '请先选中心'}</option>
                      {doctorOptions.map(d => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    {errors.doctor && <div className="mt-1 text-[11px] text-rose-500">{errors.doctor}</div>}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <Label text="病史与健康信息" />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-[12px] text-slate-500 mb-1">既往病史</div>
                    <Choice
                      value={form.history}
                      onChange={v => set('history', v as BinaryChoice)}
                      options={[
                        { label: '无', value: 'no' },
                        { label: '有', value: 'yes' },
                      ]}
                    />
                  </div>
                  <div>
                    <div className="text-[12px] text-slate-500 mb-1">过敏史</div>
                    <Choice
                      value={form.allergy}
                      onChange={v => set('allergy', v as BinaryChoice)}
                      options={[
                        { label: '无', value: 'no' },
                        { label: '有', value: 'yes' },
                      ]}
                    />
                  </div>
                  <div>
                    <div className="text-[12px] text-slate-500 mb-1">既往用药史</div>
                    <Choice
                      value={form.medication}
                      onChange={v => set('medication', v as BinaryChoice)}
                      options={[
                        { label: '无', value: 'no' },
                        { label: '有', value: 'yes' },
                      ]}
                    />
                  </div>
                  <div>
                    <div className="text-[12px] text-slate-500 mb-1">家族史近视</div>
                    <select
                      className="w-full h-10 rounded-xl border border-slate-200 px-3 text-[13px] outline-none bg-white"
                      value={form.familyMyopia}
                      onChange={e => set('familyMyopia', e.target.value as FamilyMyopia)}
                    >
                      <option value="none">无</option>
                      <option value="father">父亲近视</option>
                      <option value="mother">母亲近视</option>
                      <option value="both">双亲均近视</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                {/* 维度指标标题：横线中间贯穿，文字居中 */}
                <div className="relative flex items-center justify-center py-1">
                  <div className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
                  <div className="relative bg-white px-3 flex items-baseline gap-2">
                    <span className="text-[13px] font-black text-slate-800">维度指标</span>
                    <span className="text-[11px] text-slate-400">匹配前最后校验</span>
                  </div>
                </div>

                <div>
                  <Label text="屈光度 (D)" required />
                  <input
                    className={inputCls(errors.diopter)}
                    value={form.diopter}
                    inputMode="decimal"
                    placeholder="如 -1.50"
                    onChange={e => set('diopter', e.target.value)}
                  />
                  {errors.diopter && <div className="mt-1 text-[11px] text-rose-500">{errors.diopter}</div>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label text="年龄" hint="自动计算" />
                    <div className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 flex items-center text-[14px] font-bold text-slate-600">
                      {age === null ? '待计算' : `${age} 岁`}
                    </div>
                  </div>
                  <div>
                    <Label text="眼睛类型" required />
                    <select
                      className={inputCls(errors.eyeType)}
                      value={form.eyeType}
                      onChange={e => set('eyeType', e.target.value as EyeType)}
                    >
                      <option value="">请选择</option>
                      <option value="frame">框架镜</option>
                      <option value="ortho">角膜塑形镜</option>
                    </select>
                    {errors.eyeType && <div className="mt-1 text-[11px] text-rose-500">{errors.eyeType}</div>}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="text-[13px] font-bold text-slate-800">触发排除标准风险</div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={classNames(
                        'text-[12px] font-bold',
                        form.excludeRisk ? 'text-red-600' : 'text-slate-400'
                      )}
                    >
                      {form.excludeRisk ? '存在风险' : '无风险'}
                    </span>
                    <Switch
                      checked={form.excludeRisk}
                      color="red"
                      onChange={() => set('excludeRisk', !form.excludeRisk)}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="text-[13px] font-bold text-slate-800">已完成签署知情同意书</div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={classNames(
                        'text-[12px] font-bold',
                        form.consented ? 'text-emerald-600' : 'text-slate-400'
                      )}
                    >
                      {form.consented ? '已签署' : '未签署'}
                    </span>
                    <Switch
                      checked={form.consented}
                      color="green"
                      onChange={() => set('consented', !form.consented)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {phase === 'matching' && (
            <div className="py-14 flex flex-col items-center text-center">
              <LoaderCircle className="w-12 h-12 animate-spin text-blue-500" />
              <div className="mt-4 text-[16px] font-black text-slate-900">正在执行筛选匹配</div>
              <div className="mt-2 text-[12px] text-slate-500 leading-relaxed">
                依次校验纳入条件、维度指标与分组平衡
              </div>
            </div>
          )}

          {phase === 'result' && outcome && (
            <div className="space-y-4">
              <div
                className={classNames(
                  'rounded-2xl border px-4 py-4',
                  outcome.status === 'success' ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={classNames(
                      'w-10 h-10 rounded-2xl bg-white flex items-center justify-center',
                      outcome.status === 'success' ? 'text-emerald-600' : 'text-rose-600'
                    )}
                  >
                    {outcome.status === 'success' ? (
                      <BadgeCheck className="w-5 h-5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5" />
                    )}
                  </div>
                  <div className="text-[16px] font-black text-slate-900">
                    {outcome.status === 'success' ? '匹配成功' : '匹配失败'}
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="text-[11px] font-bold text-slate-500">系统判断</div>
                  <ul className="space-y-1.5">
                    {outcome.reasons.map(r => (
                      <li key={r} className="flex gap-2 text-[13px] text-slate-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="text-[11px] font-bold text-slate-500">生成结果</div>
                  <ul className="space-y-1.5">
                    {outcome.notes.map(n => (
                      <li key={n} className="flex gap-2 text-[13px] text-slate-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="shrink-0 px-5 py-3 border-t border-slate-100 bg-white">
          {phase === 'form' && (
            <button
              type="button"
              onClick={startMatch}
              className="w-full py-3.5 rounded-2xl bg-blue-600 text-white font-black text-[15px] active:bg-blue-700"
            >
              匹配筛选
            </button>
          )}

          {phase === 'matching' && (
            <div className="w-full py-3.5 rounded-2xl bg-slate-100 text-slate-500 font-bold text-[15px] text-center">
              匹配中…
            </div>
          )}

          {phase === 'result' && outcome && (
            <div className="flex gap-3">
              {outcome.status === 'failure' && (
                <button
                  type="button"
                  onClick={() => {
                    setOutcome(null);
                    setPhase('form');
                  }}
                  className="flex-1 py-3.5 rounded-2xl border border-slate-200 text-slate-600 font-bold text-[15px]"
                >
                  返回修改
                </button>
              )}
              <button
                type="button"
                onClick={confirmEnroll}
                className={classNames(
                  'flex-1 py-3.5 rounded-2xl text-white font-black text-[15px]',
                  outcome.status === 'success' ? 'bg-emerald-600 active:bg-emerald-700' : 'bg-rose-600 active:bg-rose-700'
                )}
              >
                {outcome.status === 'success' ? '确认入组' : '记录失败结果'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnrollSubjectDrawer;
