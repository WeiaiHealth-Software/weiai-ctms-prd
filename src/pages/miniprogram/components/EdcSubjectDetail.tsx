import React, { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, Pencil, Save, X } from 'lucide-react';
import classNames from 'classnames';
import { projects } from '../../../data/edc/projects';
import { projectSubjects } from '../../../data/edc/subjects';
import { defaultTemplateFields } from '../../../data/edc/mockTemplateSchema';
import { getVisitFormData } from '../../../data/edc/visitFormData';
import { subjectVisits } from '../../../data/edc/visits';
import DynamicFormRenderer from '../../../modules/edc/form-engine/DynamicFormRenderer';
import { buildInitialFormData } from '../../../modules/edc/form-engine/utils/buildInitialFormData';
import type { DynamicFormValue } from '../../../modules/edc/form-engine/types';

const BASELINE_VISIT_ID = 'v0';

const subjectStatusClass: Record<string, string> = {
  筛选中: 'bg-amber-50 text-amber-600 border border-amber-200',
  已入组: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
  随访中: 'bg-blue-50 text-blue-600 border border-blue-100',
  已完成: 'bg-slate-100 text-slate-500 border border-slate-200',
  提前退出: 'bg-rose-50 text-rose-600 border border-rose-100',
};

/** 将已保存的访视数据合并进空表单，保证 CRF 结构完整 */
function buildVisitFormData(subjectId: string, visitId: string): DynamicFormValue {
  const empty = buildInitialFormData(defaultTemplateFields);
  const saved = getVisitFormData(subjectId, visitId);
  if (!saved) return empty;

  const merged: DynamicFormValue = { ...empty };
  Object.keys(saved).forEach(key => {
    const base = empty[key];
    const value = saved[key];
    const isPlainObject = (v: unknown) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
    merged[key] = isPlainObject(base) && isPlainObject(value)
      ? { ...(base as object), ...(value as object) }
      : value;
  });
  return merged;
}

interface EdcSubjectDetailProps {
  projectId: string;
  subjectId: string;
}

const EdcSubjectDetail: React.FC<EdcSubjectDetailProps> = ({ projectId, subjectId }) => {
  const project = projects.find(p => p.id === projectId);
  const subject = useMemo(
    () => (projectSubjects[projectId] || []).find(s => s.id === subjectId),
    [projectId, subjectId]
  );
  const baselinePending = subject?.status === '筛选中';

  const [activeVisitId, setActiveVisitId] = useState(BASELINE_VISIT_ID);
  const activeVisit = subjectVisits.find(v => v.id === activeVisitId) || subjectVisits[0];
  const isBaseline = activeVisit.id === BASELINE_VISIT_ID;

  const resetForm = () =>
    baselinePending && isBaseline
      ? buildInitialFormData(defaultTemplateFields)
      : buildVisitFormData(subjectId, activeVisitId);

  const [editing, setEditing] = useState(baselinePending);
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState<DynamicFormValue>(() =>
    baselinePending ? buildInitialFormData(defaultTemplateFields) : buildVisitFormData(subjectId, BASELINE_VISIT_ID)
  );

  if (!subject) {
    return <div className="h-full flex items-center justify-center text-slate-400 text-sm">受试者不存在</div>;
  }

  const handleChange = (key: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    if (saved) setSaved(false);
  };

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    setFormData(resetForm());
    setEditing(false);
  };

  const handleSelectVisit = (visitId: string) => {
    const visit = subjectVisits.find(v => v.id === visitId);
    if (!visit) return;
    if (visit.status !== '已完成') {
      window.alert(`${visit.name} 暂未开始，暂时无法录入数据`);
      return;
    }
    setActiveVisitId(visit.id);
    setFormData(buildVisitFormData(subjectId, visit.id));
    setEditing(false);
    setSaved(false);
  };

  const stateLabel = saved ? '已保存' : editing ? '录入中' : '已完成';

  return (
    <div className="h-full bg-slate-50 flex flex-col min-h-0">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 pt-4 pb-6 space-y-4">
        {/* 受试者信息 */}
        <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-[14px] shrink-0">
              {subject.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-[15px] font-mono">{subject.screeningNo}</span>
                <span className={classNames('px-1.5 py-0.5 rounded text-[10px] font-bold', subjectStatusClass[subject.status])}>
                  {subject.status}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 mt-1 truncate">{project?.name}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-3 pt-3 border-t border-slate-50 text-[12px]">
            <div>
              <div className="text-[11px] text-slate-400 mb-0.5">随机号</div>
              <div className="font-mono text-slate-800">{subject.randomNo || '--'}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-0.5">入组中心</div>
              <div className="text-slate-800 truncate">{subject.center}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-0.5">当前访视</div>
              <div className="text-slate-800">{subject.currentVisit}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400 mb-0.5">入组日期</div>
              <div className="text-slate-800">{subject.enrollDate}</div>
            </div>
          </div>
        </div>

        {/* 访视时间轴（可切换，已完成访视可点击进入） */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-4">
          <div className="flex items-start">
            {subjectVisits.map((visit, idx) => {
              const isLast = idx === subjectVisits.length - 1;
              const done = visit.status === '已完成';
              const upcoming = visit.status === '已预约';
              const prevDone = idx > 0 && subjectVisits[idx - 1].status === '已完成';
              const active = visit.id === activeVisitId;
              return (
                <button
                  key={visit.id}
                  type="button"
                  onClick={() => handleSelectVisit(visit.id)}
                  className="flex-1 flex flex-col items-center min-w-0"
                >
                  <div className="w-full flex items-center">
                    <div className={classNames('flex-1 h-0.5', idx === 0 ? 'bg-transparent' : prevDone ? 'bg-emerald-400' : 'bg-slate-200')} />
                    <div
                      className={classNames(
                        'rounded-full border-2 shrink-0 transition-all',
                        done ? 'bg-emerald-500 border-emerald-500' : upcoming ? 'bg-white border-emerald-400' : 'bg-white border-slate-300',
                        active ? 'w-4 h-4 ring-4 ring-emerald-100' : 'w-3 h-3'
                      )}
                    />
                    <div className={classNames('flex-1 h-0.5', isLast ? 'bg-transparent' : done ? 'bg-emerald-400' : 'bg-slate-200')} />
                  </div>
                  <span
                    className={classNames(
                      'mt-1.5 text-[10px] font-bold whitespace-nowrap',
                      active ? 'text-emerald-600' : done ? 'text-emerald-600' : upcoming ? 'text-slate-700' : 'text-slate-400'
                    )}
                  >
                    {visit.name.replace(/期$/, '')}
                  </span>
                  <span className="text-[9px] text-slate-400 mt-0.5 whitespace-nowrap">{visit.status}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 访视标题 */}
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-[15px] font-bold text-slate-800">
              {isBaseline ? '基线访视 V0' : activeVisit.name}
            </span>
          </div>
          <span
            className={classNames(
              'px-2 py-0.5 rounded-full text-[10px] font-bold border',
              saved
                ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                : editing
                  ? 'bg-amber-50 text-amber-600 border-amber-100'
                  : 'bg-slate-100 text-slate-500 border-slate-200'
            )}
          >
            {stateLabel}
          </span>
        </div>

        {saved && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-[12px] text-emerald-700">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {isBaseline ? '基线访视数据已保存' : `${activeVisit.name} 数据已保存`}
          </div>
        )}

        {/* 访视 CRF 表单 */}
        <DynamicFormRenderer
          fields={defaultTemplateFields}
          formData={formData}
          readOnly={!editing}
          onChange={handleChange}
        />
      </div>

      {/* 底部操作 */}
      <div className="shrink-0 px-4 py-3 border-t border-slate-100 bg-white">
        {editing ? (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 py-3 rounded-2xl border border-slate-200 text-slate-600 font-bold text-[15px] flex items-center justify-center gap-1.5"
            >
              <X className="w-4 h-4" /> 取消
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 py-3 rounded-2xl bg-emerald-600 text-white font-black text-[15px] flex items-center justify-center gap-1.5 active:bg-emerald-700"
            >
              <Save className="w-4 h-4" /> 保存
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="w-full py-3 rounded-2xl bg-emerald-600 text-white font-black text-[15px] flex items-center justify-center gap-1.5 active:bg-emerald-700"
          >
            <Pencil className="w-4 h-4" /> {isBaseline ? '编辑基线数据' : '编辑访视数据'}
          </button>
        )}
      </div>
    </div>
  );
};

export default EdcSubjectDetail;
