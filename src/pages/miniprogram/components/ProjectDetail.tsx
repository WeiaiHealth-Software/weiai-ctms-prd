import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Plus, Search, X, FileText } from 'lucide-react';
import classNames from 'classnames';
import { Appointment, DB, db, iwrsProjectLabel } from '../store';
import { projects } from '../../../data/edc/projects';
import { projectSubjects } from '../../../data/edc/subjects';
import EnrollSubjectDrawer from './EnrollSubjectDrawer';

type ProjectKind = 'iwrs' | 'edc';

interface ProjectDetailProps {
  kind: ProjectKind;
  projectId: string;
  onOpenEdcSubject: (projectId: string, subjectId: string) => void;
}

const GROUP_LABEL: Record<string, string> = { g1: '试验组 A', g2: '对照组 B' };

const subjectStatusClass: Record<string, string> = {
  筛选中: 'bg-amber-50 text-amber-600 border border-amber-200',
  已入组: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
  随访中: 'bg-blue-50 text-blue-600 border border-blue-100',
  已完成: 'bg-slate-100 text-slate-500 border border-slate-200',
  提前退出: 'bg-rose-50 text-rose-600 border border-rose-100',
};

const groupStatusClass: Record<string, string> = {
  g1: 'bg-indigo-50 text-indigo-600 border border-indigo-100',
  g2: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
};

/** 中央随机化受试者信息抽屉 */
const IwrsSubjectDrawer: React.FC<{ subject: Appointment; onClose: () => void }> = ({ subject, onClose }) => (
  <div className="absolute inset-0 z-50 flex items-end">
    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]" onClick={onClose} />
    <div className="relative w-full max-h-[88%] bg-white rounded-t-3xl shadow-2xl flex flex-col overflow-hidden">
      <div className="flex justify-center pt-2 pb-1 shrink-0">
        <div className="w-10 h-1 rounded-full bg-slate-200" />
      </div>

      <div className="flex items-center justify-between px-5 pt-1 pb-3 shrink-0 border-b border-slate-50">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[18px] font-black text-slate-900">{subject.name}</span>
            <span
              className={classNames(
                'px-2 py-0.5 rounded text-[10px] font-bold',
                subject.group ? groupStatusClass[subject.group] : 'bg-slate-100 text-slate-500 border border-slate-200'
              )}
            >
              {subject.group ? GROUP_LABEL[subject.group] : '未入组'}
            </span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">受试者信息</div>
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

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6 space-y-4">
        <section className="rounded-2xl border border-slate-100 overflow-hidden">
          <header className="px-4 py-2.5 text-[12px] font-bold text-slate-700 bg-slate-50/60 border-b border-slate-100">
            基础信息
          </header>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 p-4 text-[13px]">
            <div>
              <div className="text-[11px] text-slate-400 mb-1">姓名</div>
              <div className="font-medium text-slate-800">{subject.name}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-1">性别</div>
              <div className="font-medium text-slate-800">{subject.sex || '--'}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-1">年龄分层</div>
              <div className="font-medium text-slate-800">{subject.age || '--'}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-1">屈光度</div>
              <div className="font-medium text-slate-800 font-mono">{subject.diopter || '--'}</div>
            </div>
            <div className="col-span-2">
              <div className="text-[11px] text-slate-400 mb-1">联系电话</div>
              <div className="font-medium text-slate-800 font-mono">{subject.phone || '--'}</div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 overflow-hidden">
          <header className="px-4 py-2.5 text-[12px] font-bold text-slate-700 bg-slate-50/60 border-b border-slate-100">
            分组与编号
          </header>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 p-4 text-[13px]">
            <div>
              <div className="text-[11px] text-slate-400 mb-1">研究组</div>
              {subject.group ? (
                <span
                  className={classNames(
                    'inline-block px-2 py-0.5 text-[11px] rounded font-medium',
                    groupStatusClass[subject.group]
                  )}
                >
                  {GROUP_LABEL[subject.group]}
                </span>
              ) : (
                <div className="text-slate-400">--</div>
              )}
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-1">筛选号</div>
              <div className="font-medium text-slate-800 font-mono">{subject.s_no || '--'}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-1">随机号</div>
              <div className="font-medium text-slate-800 font-mono">{subject.r_no || '--'}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-1">产品号</div>
              <div className="font-medium text-slate-800 font-mono">{subject.drug_no || '--'}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
);

const SquareStat: React.FC<{ label: string; value: React.ReactNode; tone?: 'blue' | 'amber' }> = ({
  label,
  value,
  tone = 'blue',
}) => (
  <div
    className={classNames(
      'flex-1 rounded-xl border py-2.5 text-center',
      tone === 'blue' ? 'bg-blue-50 border-blue-100' : 'bg-amber-50 border-amber-100'
    )}
  >
    <div className={classNames('text-[11px] mb-1', tone === 'blue' ? 'text-blue-600' : 'text-amber-600')}>{label}</div>
    <div className="text-[20px] font-black text-slate-900">{value}</div>
  </div>
);

const IwrsDetail: React.FC<{ projectId: string; onOpenEdcSubject: (p: string, s: string) => void }> = ({
  projectId,
}) => {
  const [version, setVersion] = useState(0);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [activeSubject, setActiveSubject] = useState<Appointment | null>(null);

  useEffect(() => {
    // 监听小程序数据变更，刷新受试者列表
    const onUpdated = () => setVersion(v => v + 1);
    DB.events.addEventListener('db_updated', onUpdated);
    return () => DB.events.removeEventListener('db_updated', onUpdated);
  }, []);

  const project = db.getIwrsProject(projectId);
  const enrolledSubjects = useMemo(() => db.getEnrolledSubjects(projectId), [projectId, version]);
  const pendingCount = useMemo(() => db.getPendingAppointmentsByProject(projectId).length, [projectId, version]);

  if (!project) {
    return <div className="h-full flex items-center justify-center text-slate-400 text-sm">项目不存在</div>;
  }

  const ongoing = project.status === 'ongoing';
  const percent = Math.min(100, Math.round((project.enrolled / project.target) * 100));

  return (
    <div className="h-full bg-slate-50 flex flex-col min-h-0">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 pt-4 pb-6 space-y-4">
        <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-4 relative overflow-hidden">
          <div className={classNames('absolute top-0 left-0 w-1 h-full', ongoing ? 'bg-blue-500' : 'bg-slate-300')} />
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[11px] font-bold">{project.code}</span>
            <span className="text-[11px] text-slate-400">{project.phase}</span>
            <span
              className={classNames(
                'ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold border',
                ongoing ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-100 text-slate-500 border-slate-200'
              )}
            >
              {iwrsProjectLabel[project.status]}
            </span>
          </div>
          <h2 className="font-bold text-slate-900 text-[16px] leading-snug mb-4">{project.name}</h2>

          <div className="flex justify-between text-[12px] mb-1.5">
            <span className="text-slate-500">全研究入组进度</span>
            <span className="font-bold text-blue-600">
              {project.enrolled} / {project.target}
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className={classNames('h-full rounded-full', ongoing ? 'bg-blue-500' : 'bg-slate-400')}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="flex gap-3">
          <SquareStat label="本中心已入组" value={enrolledSubjects.length} />
          <SquareStat label="待处理预约" value={pendingCount} tone="amber" />
        </div>

        <button
          type="button"
          onClick={() => setEnrollOpen(true)}
          className="w-full py-3 rounded-2xl bg-blue-600 text-white font-black text-[15px] flex items-center justify-center gap-1.5 active:bg-blue-700"
        >
          <Plus className="w-5 h-5" />
          录入受试者
        </button>

        <div>
          <div className="flex justify-between items-center mb-2 px-0.5">
            <h3 className="text-[15px] font-bold text-slate-800">本中心已入组受试者</h3>
            <span className="text-[12px] text-slate-400">共 {enrolledSubjects.length} 人</span>
          </div>

          <div className="space-y-2.5">
            {enrolledSubjects.length === 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 py-10 text-center text-[13px] text-slate-400">
                暂无已入组受试者
              </div>
            )}

            {enrolledSubjects.map(s => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSubject(s)}
                className="w-full text-left bg-white rounded-2xl border border-slate-100 shadow-sm p-3.5 flex items-center gap-3 active:bg-slate-50"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-black text-[15px] shrink-0">
                  {s.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 text-[15px]">{s.name}</span>
                    <span
                      className={classNames(
                        'px-1.5 py-0.5 rounded text-[10px] font-bold',
                        s.group ? groupStatusClass[s.group] : 'bg-slate-100 text-slate-500'
                      )}
                    >
                      {s.group ? GROUP_LABEL[s.group] : '未分组'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 truncate">
                    {[s.sex, s.age, s.diopter].filter(Boolean).join(' · ')}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <EnrollSubjectDrawer
        open={enrollOpen}
        project={{ id: project.id, code: project.code, name: project.name }}
        onClose={() => setEnrollOpen(false)}
        onEnrolled={result => {
          setEnrollOpen(false);
          window.alert(`已入组：${result.name}（${result.groupLabel}）\n随机号 ${result.randomId} · 产品号 ${result.drugId}`);
        }}
      />

      {activeSubject && <IwrsSubjectDrawer subject={activeSubject} onClose={() => setActiveSubject(null)} />}
    </div>
  );
};

const EdcDetail: React.FC<{
  projectId: string;
  onOpenEdcSubject: (projectId: string, subjectId: string) => void;
}> = ({ projectId, onOpenEdcSubject }) => {
  const [keyword, setKeyword] = useState('');
  const project = projects.find(p => p.id === projectId);
  const subjects = projectSubjects[projectId] || [];

  const filtered = useMemo(() => {
    const k = keyword.trim().toLowerCase();
    if (!k) return subjects;
    return subjects.filter(
      s => s.initials.toLowerCase().includes(k) || s.screeningNo.toLowerCase().includes(k)
    );
  }, [subjects, keyword]);

  if (!project) {
    return <div className="h-full flex items-center justify-center text-slate-400 text-sm">项目不存在</div>;
  }

  const enrolled = subjects.filter(s => s.status !== '筛选中').length;
  const screening = subjects.filter(s => s.status === '筛选中').length;

  return (
    <div className="h-full bg-slate-50 flex flex-col min-h-0">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 pt-4 pb-6 space-y-4">
        <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[11px] font-bold">
              {project.code}
            </span>
            <span
              className={classNames(
                'ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold border',
                project.status === '进行中'
                  ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                  : 'bg-slate-100 text-slate-500 border-slate-200'
              )}
            >
              {project.status}
            </span>
          </div>
          <h2 className="font-bold text-slate-900 text-[16px] leading-snug mb-3">{project.name}</h2>
          <div className="grid grid-cols-2 gap-y-2 text-[12px]">
            <div>
              <span className="text-slate-400">主要研究者</span>
              <div className="font-medium text-slate-800">{project.pi}</div>
            </div>
            <div>
              <span className="text-slate-400">申办方</span>
              <div className="font-medium text-slate-800 truncate">{project.sponsor}</div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <SquareStat label="受试者总数" value={subjects.length} />
          <SquareStat label="已入组" value={enrolled} />
          <SquareStat label="筛选中" value={screening} tone="amber" />
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
            placeholder="搜索受试者缩写或筛选号"
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-9 pr-4 text-[13px] outline-none focus:border-emerald-500"
          />
        </div>

        <div className="space-y-2.5">
          {filtered.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-100 py-10 text-center text-[13px] text-slate-400">
              暂无符合条件的受试者
            </div>
          )}

          {filtered.map(s => {
            const needBaseline = s.status === '筛选中';
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onOpenEdcSubject(projectId, s.id)}
                className="w-full text-left bg-white rounded-2xl border border-slate-100 shadow-sm p-3.5 flex items-center gap-3 active:bg-slate-50"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-[13px] shrink-0">
                  {s.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 text-[14px] font-mono">{s.screeningNo}</span>
                    <span
                      className={classNames('px-1.5 py-0.5 rounded text-[10px] font-bold', subjectStatusClass[s.status])}
                    >
                      {s.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 truncate">
                    {s.center} · 当前 {s.currentVisit}
                  </div>
                </div>
                {needBaseline ? (
                  <span className="shrink-0 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 text-[11px] font-bold flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    录入基线
                  </span>
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ProjectDetail: React.FC<ProjectDetailProps> = ({ kind, projectId, onOpenEdcSubject }) => {
  if (kind === 'iwrs') {
    return <IwrsDetail projectId={projectId} onOpenEdcSubject={onOpenEdcSubject} />;
  }
  return <EdcDetail projectId={projectId} onOpenEdcSubject={onOpenEdcSubject} />;
};

export default ProjectDetail;
