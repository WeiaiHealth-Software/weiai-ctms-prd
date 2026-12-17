import React, { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import classNames from 'classnames';
import { IWRS_PROJECTS, iwrsProjectLabel } from '../store';
import { projects } from '../../../data/edc/projects';
import { projectSubjects } from '../../../data/edc/subjects';

type SystemTab = 'iwrs' | 'edc';

interface ProjectListProps {
  onOpenProject?: (kind: SystemTab, projectId: string) => void;
}

const edcStatusClass: Record<string, string> = {
  进行中: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
  筹备中: 'bg-amber-50 text-amber-600 border border-amber-100',
  已结束: 'bg-slate-100 text-slate-500 border border-slate-200',
  未配置: 'bg-slate-100 text-slate-500 border border-slate-200',
};

export const ProjectList: React.FC<ProjectListProps> = ({ onOpenProject }) => {
  const [system, setSystem] = useState<SystemTab>('iwrs');

  const edcProjects = useMemo(
    () =>
      [...projects].sort((a, b) => {
        const weight = (s: string) => (s === '进行中' ? 0 : s === '筹备中' ? 1 : 2);
        return weight(a.status) - weight(b.status);
      }),
    []
  );

  const tabs: { key: SystemTab; label: string; active: string }[] = [
    { key: 'iwrs', label: '中央随机化', active: 'text-blue-600' },
    { key: 'edc', label: 'EDC 电子数据采集', active: 'text-emerald-600' },
  ];

  const renderIwrs = () => (
    <>
      {IWRS_PROJECTS.map(p => {
        const ongoing = p.status === 'ongoing';
        const percent = Math.min(100, Math.round((p.enrolled / p.target) * 100));
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpenProject?.('iwrs', p.id)}
            className="w-full text-left bg-white rounded-2xl border border-blue-100 shadow-sm p-4 relative overflow-hidden active:bg-blue-50/40 transition-colors"
          >
            <div className={classNames('absolute top-0 left-0 w-1 h-full', ongoing ? 'bg-blue-500' : 'bg-slate-300')} />
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[11px] font-bold">{p.code}</span>
                <span className="text-[11px] text-slate-400">{p.phase}</span>
              </div>
              <span
                className={classNames(
                  'px-2 py-0.5 rounded-full text-[10px] font-bold border',
                  ongoing ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-100 text-slate-500 border-slate-200'
                )}
              >
                {iwrsProjectLabel[p.status]}
              </span>
            </div>

            <h3 className="font-bold text-slate-800 text-[15px] leading-snug mb-3">{p.name}</h3>

            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden mb-3">
              <div
                className={classNames('h-full rounded-full', ongoing ? 'bg-blue-500' : 'bg-slate-400')}
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-50">
              <span className="text-[12px] text-slate-500">
                已入组 <span className="font-bold text-slate-800">{p.enrolled}</span> / {p.target}
              </span>
              <span className="text-[12px] text-blue-600 font-bold flex items-center gap-0.5">
                进入项目 <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        );
      })}
    </>
  );

  const renderEdc = () => (
    <>
      {edcProjects.map(p => {
        const subjects = projectSubjects[p.id] || [];
        const enrolling = subjects.filter(s => s.status === '筛选中').length;
        const finished = p.status === '已结束';
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpenProject?.('edc', p.id)}
            className="w-full text-left bg-white rounded-2xl border border-emerald-100 shadow-sm p-4 relative overflow-hidden active:bg-emerald-50/40 transition-colors"
          >
            <div className={classNames('absolute top-0 left-0 w-1 h-full', finished ? 'bg-slate-300' : 'bg-emerald-500')} />
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[11px] font-bold">{p.code}</span>
              </div>
              <span className={classNames('px-2 py-0.5 rounded-full text-[10px] font-bold', edcStatusClass[p.status])}>
                {p.status}
              </span>
            </div>

            <h3 className="font-bold text-slate-800 text-[15px] leading-snug mb-1">{p.name}</h3>
            <p className="text-[11px] text-slate-400 mb-3">主要研究者：{p.pi}</p>

            <div className="flex items-center gap-4 pt-3 border-t border-slate-50">
              <span className="text-[12px] text-slate-500">
                受试者 <span className="font-bold text-slate-800">{subjects.length}</span>
              </span>
              <span className="text-[12px] text-slate-500">
                筛选中 <span className="font-bold text-amber-600">{enrolling}</span>
              </span>
              <span className="ml-auto text-[12px] text-emerald-600 font-bold flex items-center gap-0.5">
                进入项目 <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        );
      })}
    </>
  );

  return (
    <div className="h-full min-h-0 flex flex-col overflow-hidden">
      <div className="px-5 pt-4 pb-3 shrink-0 bg-[#f8fafc]">
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {tabs.map(t => (
            <button
              key={t.key}
              type="button"
              onClick={() => setSystem(t.key)}
              className={classNames(
                'flex-1 text-center py-2 rounded-lg text-[13px] transition-all',
                system === t.key ? `bg-white font-bold shadow-sm ${t.active}` : 'text-slate-500 font-medium'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 pt-1 pb-6 space-y-4">
        {system === 'iwrs' ? renderIwrs() : renderEdc()}
      </div>
    </div>
  );
};

export default ProjectList;
