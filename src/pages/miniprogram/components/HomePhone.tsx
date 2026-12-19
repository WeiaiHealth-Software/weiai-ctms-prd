import React, { useState } from 'react';
import { Activity, LogIn, Lock, User, X } from 'lucide-react';
import { PhoneContainer } from './PhoneContainer';
import classNames from 'classnames';
import { MP_ACCOUNTS, MpRole, mpLogin } from '../store';

interface HomePhoneProps {
  onLogin: (role: MpRole) => void;
}

export const HomePhone: React.FC<HomePhoneProps> = ({ onLogin }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const openLogin = () => {
    setError('');
    setShowLogin(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const account = mpLogin(username.trim(), password);
    if (!account) {
      setError('账号或密码错误，请重试');
      return;
    }
    onLogin(account.role);
  };

  const fillDemo = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setError('');
  };

  return (
    <PhoneContainer>
      <div className="h-full bg-white flex flex-col p-6 relative overflow-hidden">
        <div className="flex-1" />

        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-200 mb-4">
            <Activity className="text-white w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">惟翎 · CTMS小程序</h1>
          <p className="text-gray-500 text-md mt-2">临床科研管理系统</p>
        </div>

        <div className="flex-1" />

        <div className="shrink-0 space-y-4">
          <button
            type="button"
            onClick={openLogin}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-[17px] py-4 rounded-2xl shadow-lg shadow-brand-600/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <LogIn size={20} />
            进入系统
          </button>
          <div className="text-center text-xs text-slate-400">
            使用分配给你的账号登录，系统将自动进入对应角色终端
          </div>
        </div>

        {showLogin && (
          <div className="absolute inset-0 z-50 flex flex-col justify-end">
            <div
              className="absolute inset-0 bg-slate-900/40 animate-fade-in"
              onClick={() => setShowLogin(false)}
            />
            <div className="relative bg-white rounded-t-[28px] px-6 pt-5 pb-8 shadow-2xl animate-slide-up">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[20px] font-black text-slate-900">登录系统</h2>
                <button
                  type="button"
                  aria-label="关闭"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-colors"
                  onClick={() => setShowLogin(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[13px] font-bold text-slate-700 mb-2 pl-1">账号</label>
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input
                      type="text"
                      className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition-all text-slate-800 font-medium"
                      placeholder="请输入账号"
                      value={username}
                      onChange={e => {
                        setUsername(e.target.value);
                        setError('');
                      }}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-bold text-slate-700 mb-2 pl-1">密码</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input
                      type="password"
                      className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition-all text-slate-800 font-medium tracking-[0.2em]"
                      placeholder="请输入密码"
                      value={password}
                      onChange={e => {
                        setPassword(e.target.value);
                        setError('');
                      }}
                      required
                    />
                  </div>
                </div>

                {error && <div className="text-[13px] text-rose-500 pl-1 -mt-1">{error}</div>}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-white font-bold text-[17px] bg-brand-600 hover:brightness-110 shadow-lg shadow-brand-600/30 transition-all active:scale-[0.98]"
                  >
                    确认登录
                  </button>
                </div>
              </form>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="text-[12px] text-slate-400 mb-2">演示账号（点击自动填入）</div>
                <div className="flex gap-2">
                  {MP_ACCOUNTS.map(a => (
                    <button
                      key={a.username}
                      type="button"
                      onClick={() => fillDemo(a.username, a.password)}
                      className={classNames(
                        'flex-1 text-[12px] font-bold rounded-lg py-2 transition-colors',
                        'text-slate-600 bg-slate-100 hover:bg-slate-200'
                      )}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PhoneContainer>
  );
};
