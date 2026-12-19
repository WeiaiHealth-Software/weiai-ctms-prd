import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import { useHeaderStore } from '../../store/useHeaderStore';
import { HomePhone } from './components/HomePhone';
import { DoctorView } from './components/DoctorView';
import { CrcView } from './components/CrcView';
import { MpRole } from './store';

export const MiniProgram: React.FC = () => {
  const setTitle = useHeaderStore(state => state.setTitle);
  const [currentRole, setCurrentRole] = useState<MpRole | null>(null);

  useEffect(() => {
    setTitle('临床试验管理系统 - 小程序端', '使用账号登录后，系统将根据权限自动进入对应的角色终端', [
      { text: '开发者账户', color: 'indigo' },
      { text: '超级管理员', color: 'purple' }
    ]);
  }, [setTitle]);

  const roleLabel =
    currentRole === 'doc' ? '医生端' : currentRole === 'crc' ? 'CRC端' : '首页大厅';
  const roleColor =
    currentRole === 'doc'
      ? 'text-blue-600'
      : currentRole === 'crc'
        ? 'text-emerald-600'
        : 'text-slate-500';

  return (
    <div className="h-full flex flex-col bg-slate-50 p-6 overflow-hidden">
      <div className="flex-1 flex justify-center items-center overflow-hidden">
        <div className="flex flex-col items-center gap-3">
          <div className={classNames('font-bold', roleColor)}>{roleLabel}</div>

          {currentRole === null && <HomePhone onLogin={setCurrentRole} />}
          {currentRole === 'crc' && <CrcView autoLogin onExit={() => setCurrentRole(null)} />}
          {currentRole === 'doc' && <DoctorView autoLogin onExit={() => setCurrentRole(null)} />}
        </div>
      </div>
    </div>
  );
};
