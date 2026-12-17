import React, { useMemo } from 'react';
import { Bell, Hospital, ClipboardList, ChevronRight, Inbox } from 'lucide-react';
import classNames from 'classnames';
import { Appointment, IWRS_PROJECTS } from '../store';
import { projects } from '../../../data/edc/projects';
import { projectSubjects } from '../../../data/edc/subjects';

type ProjectKind = 'iwrs' | 'edc';

interface ActiveProject {
  kind: ProjectKind;
  id: string;
  code: string;
  name: string;
  meta: string;
}

interface WorkbenchCrcProps {
  onOpenNotifications?: () => void;
  unreadCount?: number;
  pendingAppointments?: Appointment[];
  onViewAppointment?: (appointmentId: string) => void;
  onOpenProject?: (kind: ProjectKind, projectId: string) => void;
}

const kindStyle: Record<ProjectKind, { bar: string; chip: string; accent: string; tag: string }> = {
  iwrs: { bar: 'bg-blue-500', chip: 'bg-blue-50 text-blue-600', accent: 'text-blue-600', tag: '中央随机化' },
  edc: { bar: 'bg-emerald-500', chip: 'bg-emerald-50 text-emerald-600', accent: 'text-emerald-600', tag: 'EDC 数据采集' },
};

const WorkbenchCrc: React.FC<WorkbenchCrcProps> = ({
  onOpenNotifications,
  unreadCount = 0,
  pendingAppointments = [],
  onViewAppointment,
  onOpenProject,
}) => {
  /** 进行中的项目：IWRS 与 EDC 两套系统各自独立汇总 */
  const activeProjects = useMemo<ActiveProject[]>(() => {
    const list: ActiveProject[] = [];
    IWRS_PROJECTS.filter(p => p.status === 'ongoing').forEach(p => {
      list.push({
        kind: 'iwrs',
        id: p.id,
        code: p.code,
        name: p.name,
        meta: `已入组 ${p.enrolled} / ${p.target}`,
      });
    });
    projects.filter(p => p.status === '进行中').forEach(p => {
      const subjects = projectSubjects[p.id] || [];
      list.push({
        kind: 'edc',
        id: p.id,
        code: p.code,
        name: p.name,
        meta: `受试者 ${subjects.length}`,
      });
    });
    return list;
  }, []);

  const pendingCount = pendingAppointments.length;

  const renderEmpty = (text: string) => (
    <div className="flex flex-col items-center justify-center py-12 text-slate-300">
      <Inbox className="w-10 h-10 mb-3" />
      <div className="text-[13px] text-slate-400">{text}</div>
    </div>
  );

  return (
    <>
      <div className="px-5 pt-6 pb-4 bg-white shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="https://ui-avatars.com/api/?name=%E6%9D%8E&background=059669&color=fff"
              alt="Avatar"
              className="w-12 h-12 rounded-full border-2 border-white shadow-md shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-xl font-bold text-gray-900 truncate">
                李敏
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 shrink-0">
                  CRC
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2 min-w-0">
                <p className="text-sm text-gray-500 truncate">
                  <Hospital className="w-5 h-5 mr-1 inline-block" />
                  上海眼病防治中心
                </p>
              </div>
            </div>
          </div>

          <div className="relative cursor-pointer" onClick={onOpenNotifications}>
            <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition">
              <Bell className="text-gray-600 w-5 h-5" />
            </div>
            {unreadCount > 0 && (
              <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 pb-10 space-y-6">
        {/* 进行中的项目 */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-gray-800">进行中的项目</h2>
            <span className="text-sm text-gray-400">共 {activeProjects.length} 个</span>
          </div>

          {activeProjects.length === 0 && renderEmpty('暂无进行中的项目')}

          <div className="space-y-3">
            {activeProjects.map(p => {
              const style = kindStyle[p.kind];
              return (
                <button
                  key={`${p.kind}-${p.id}`}
                  type="button"
                  onClick={() => onOpenProject?.(p.kind, p.id)}
                  className="w-full text-left bg-white p-4 rounded-xl border border-slate-100 shadow-sm relative overflow-hidden active:bg-slate-50 transition-colors"
                >
                  <div className={classNames('absolute top-0 left-0 w-1 h-full', style.bar)} />
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={classNames('px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0', style.chip)}>
                        {style.tag}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 truncate">{p.code}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 shrink-0">
                      进行中
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm leading-snug mb-2">{p.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-slate-500">{p.meta}</span>
                    <span className={classNames('text-[12px] font-bold flex items-center gap-0.5', style.accent)}>
                      进入项目 <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 待处理预约 */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-gray-800">待处理预约</h2>
            <span className="text-sm text-gray-400">共 {pendingCount} 条</span>
          </div>

          {pendingCount === 0 && renderEmpty('暂无待处理的预约')}

          <div className="space-y-3">
            {pendingAppointments.map(a => {
              const badge =
                a.status === 'pending_confirm'
                  ? { text: '待确认', cls: 'text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded' }
                  : { text: '待补全', cls: 'text-xs font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded' };
              return (
                <div key={a.id} className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-blue-50 text-blue-600 flex items-center justify-center">
                        <ClipboardList className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-blue-700">预约患者</span>
                    </div>
                    <span className={badge.cls}>{badge.text}</span>
                  </div>
                  <div className="text-[10px] text-gray-400 mb-1">{a.time}</div>
                  <h3 className="font-bold text-gray-800 text-sm mb-1">{a.name}</h3>
                  <p className="text-xs text-gray-500 mb-3">推荐医生：{a.doctor}</p>
                  <button
                    type="button"
                    className="w-full py-2.5 bg-blue-50 text-blue-700 border border-blue-200 text-sm font-bold rounded-lg hover:bg-blue-100 transition"
                    onClick={() => onViewAppointment?.(a.id)}
                  >
                    处理预约
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
};

export default WorkbenchCrc;
