import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Database,
  Eye,
  EyeOff,
  LoaderCircle,
  Lock,
  ShieldCheck,
  Shuffle,
  Sparkles,
  User,
} from 'lucide-react';
import { classNames } from '@/lib/classNames';
import { useAuthStore, type AppRole } from '@/store/useAuthStore';

const REMEMBER_KEY = 'weiai.login.username';

const FEATURES = [
  { icon: <Shuffle size={17} />, tag: 'IWRS', title: '中央随机化', desc: '分层随机与药物分配管理' },
  { icon: <Database size={17} />, tag: 'EDC', title: '电子数据采集', desc: '结构化录入与实时逻辑核查' },
  { icon: <Eye size={17} />, tag: 'OPS', title: '视光档案管理', desc: '眼视光检查全周期数据沉淀' },
];

const DEMO_ACCOUNTS: { label: string; username: string; password: string; role: AppRole }[] = [
  { label: '系统管理员', username: 'admin', password: 'admin1234!@#$', role: 'admin' },
  { label: '研究者 / PI', username: 'pi.chen', password: 'pi123456', role: 'user' },
];

/** 演示账号区域开关 */
const SHOW_DEMO_ACCOUNTS = true;

const TRUST_ITEMS = ['等保三级', 'GCP 合规', '数据加密传输'];

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);

  const [username, setUsername] = useState(() => localStorage.getItem(REMEMBER_KEY) ?? '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(() => Boolean(localStorage.getItem(REMEMBER_KEY)));
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const performLogin = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setError('');
    setLoading(true);
    window.setTimeout(() => {
      login(account.username, account.role);
      if (remember) localStorage.setItem(REMEMBER_KEY, account.username);
      else localStorage.removeItem(REMEMBER_KEY);
      navigate('/index', { replace: true });
    }, 700);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!username.trim() || !password) {
      setError('请输入账号与密码后登录');
      return;
    }
    const account = DEMO_ACCOUNTS.find(item => item.username === username.trim() && item.password === password);
    if (!account) {
      setError('账号或密码不正确，请重新输入');
      return;
    }
    performLogin(account);
  };

  /** 点击演示账号：回填表单并直接登录 */
  const applyDemo = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setUsername(account.username);
    setPassword(account.password);
    setShowPassword(false);
    performLogin(account);
  };

  const inputShell = (invalid: boolean) =>
    classNames(
      'group flex items-center gap-3 rounded-xl border bg-slate-50 px-4 transition-all',
      invalid
        ? 'border-red-300 bg-red-50/50'
        : 'border-slate-200 focus-within:border-brand-500 focus-within:bg-white focus-within:ring-1 focus-within:ring-brand-500'
    );

  return (
    <div className="flex min-h-screen w-full bg-white">
      {/* ===== 左侧：品牌 / 数据氛围区 ===== */}
      <section className="relative hidden w-[57%] flex-col justify-between overflow-hidden bg-[#070f1d] px-16 py-14 lg:flex xl:w-[58%]">
        {/* 氛围背景层 */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 -top-32 h-[440px] w-[440px] rounded-full bg-brand-600/25 blur-[130px]" />
          <div className="absolute -bottom-40 -right-28 h-[480px] w-[480px] rounded-full bg-brand-500/20 blur-[140px]" />
          <div className="absolute left-1/4 top-1/3 h-[260px] w-[260px] rounded-full bg-sky-400/10 blur-[110px]" />

          <div className="login-grid absolute inset-0" />

          {/* 缓慢旋转的虹膜 / 雷达环 */}
          <svg
            viewBox="0 0 800 800"
            fill="none"
            className="login-spin-slow absolute -right-56 top-1/2 h-[780px] w-[780px] -translate-y-1/2 text-brand-400/20"
          >
            <circle cx="400" cy="400" r="360" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" />
            <circle cx="400" cy="400" r="284" stroke="currentColor" strokeWidth="1" />
            <circle cx="400" cy="400" r="204" stroke="currentColor" strokeWidth="1" strokeDasharray="1 8" />
            <circle cx="400" cy="400" r="124" stroke="currentColor" strokeWidth="1" />
            <circle cx="400" cy="400" r="62" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
          </svg>

          <div className="absolute inset-0 bg-gradient-to-t from-[#050b16] via-transparent to-[#050b16]/70" />

          {/* 生命体征脉冲（置于渐变之上，保证可见） */}
          <svg
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            fill="none"
            className="absolute bottom-24 left-0 h-[170px] w-full text-brand-400/70"
          >
            <path
              className="login-ecg"
              d="M0 130 H200 l14 -6 l8 12 l14 -98 l16 152 l14 -122 l10 56 l12 -6 H560 l14 -6 l8 12 l14 -98 l16 152 l14 -122 l10 56 l12 -6 H900 l14 -6 l8 12 l14 -98 l16 152 l14 -122 l10 56 l12 -6 H1200"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="login-noise absolute inset-0 opacity-[0.05]" />
        </div>

        {/* 顶部：品牌标识 */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
            <img src="weiai.svg" alt="惟翎" className="h-6 w-6" />
          </div>
          <div className="leading-tight">
            <p className="text-[15px] font-bold tracking-wide text-white mb-1">惟翎医疗</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-brand-300/80">WeiLing Healthcare</p>
          </div>
        </div>

        {/* 中部：主张 + 能力矩阵 */}
        <div className="relative z-10 max-w-[720px]">
          <div
            className="login-rise inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur"
            style={{ animationDelay: '0ms' }}
          >
            <Sparkles size={13} className="text-brand-300" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-100/90">
              Clinical Research Platform
            </span>
          </div>

          <h1
            className="login-rise mt-7 text-[44px] font-black leading-[1.08] tracking-tight text-white xl:text-[52px]"
            style={{ animationDelay: '80ms' }}
          >
            惟翎 · 医疗科研
            <br />
            <span className="bg-gradient-to-r from-brand-300 via-sky-200 to-white bg-clip-text text-transparent">
              数据管理系统
            </span>
          </h1>

          <p className="login-rise mt-5 text-[15px] leading-relaxed text-slate-300/90" style={{ animationDelay: '160ms' }}>
            贯通临床试验、电子数据采集与视光档案的数据管理平台，
            <br className="hidden xl:block" />
            让每一份临床数据都可信、可溯、可用。
          </p>

          <div className="mt-9 grid grid-cols-3 gap-x-4 gap-y-4">
            {FEATURES.map((feature, index) => (
              <div
                key={feature.tag}
                className="login-rise flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-3.5 backdrop-blur-sm transition-colors hover:border-brand-400/30 hover:bg-white/[0.06]"
                style={{ animationDelay: `${240 + index * 70}ms` }}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                  {feature.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold tracking-[0.15em] text-brand-300/90">{feature.tag}</span>
                    <span className="text-[13px] font-bold text-white">{feature.title}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 底部：合规背书 */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6">
          <div className="flex items-center gap-6">
            {TRUST_ITEMS.map(item => (
              <span key={item} className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck size={13} className="text-brand-300/80" />
                {item}
              </span>
            ))}
          </div>
          <p className="font-mono text-[10px] tracking-wider text-slate-600">© 2026 WEIAI</p>
        </div>
      </section>

      {/* ===== 右侧：登录表单区 ===== */}
      <section className="relative flex w-full flex-1 flex-col items-center justify-center px-6 py-12 sm:px-10 lg:w-[43%] xl:w-[42%]">
        <div className="relative w-full max-w-[380px]">
          {/* 移动端品牌标识 */}
          <div className="mb-9 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
              <img src="weiai.svg" alt="惟翎" className="h-5 w-5" />
            </div>
            <p className="text-[15px] font-bold text-slate-800">惟翎 · 医疗科研管理系统</p>
          </div>

          <div className="login-rise">
            <h2 className="text-[26px] font-black tracking-tight text-slate-900">欢迎回来</h2>
            <p className="mt-2 text-sm text-slate-500">登录以进入您的科研数据工作台</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="login-rise" style={{ animationDelay: '80ms' }}>
              <label className="mb-2 block pl-1 text-[13px] font-bold text-slate-700">账号</label>
              <div className={inputShell(Boolean(error))}>
                <User size={16} className="text-slate-400 transition-colors group-focus-within:text-brand-500" />
                <input
                  type="text"
                  autoComplete="username"
                  placeholder="请输入账号 / 工号"
                  value={username}
                  onChange={event => {
                    setUsername(event.target.value);
                    if (error) setError('');
                  }}
                  className="h-11 w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="login-rise" style={{ animationDelay: '140ms' }}>
              <label className="mb-2 block pl-1 text-[13px] font-bold text-slate-700">密码</label>
              <div className={inputShell(Boolean(error))}>
                <Lock size={16} className="text-slate-400 transition-colors group-focus-within:text-brand-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="请输入密码"
                  value={password}
                  onChange={event => {
                    setPassword(event.target.value);
                    if (error) setError('');
                  }}
                  className="h-11 w-full bg-transparent text-sm tracking-[0.2em] text-slate-800 outline-none placeholder:tracking-normal placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(value => !value)}
                  className="text-slate-400 transition-colors hover:text-slate-600"
                  aria-label={showPassword ? '隐藏密码' : '显示密码'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex cursor-pointer select-none items-center gap-2 text-[13px] text-slate-600">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={remember}
                  onChange={event => setRemember(event.target.checked)}
                />
                <span
                  className={classNames(
                    'flex h-4 w-4 items-center justify-center rounded-[5px] border transition-colors',
                    remember ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 bg-white'
                  )}
                >
                  {remember && <Check size={11} strokeWidth={3} />}
                </span>
                记住账号
              </label>
              <button type="button" className="text-[13px] font-medium text-brand-600 transition-colors hover:text-brand-700">
                忘记密码？
              </button>
            </div>

            {error && <p className="text-[12px] font-medium text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="login-rise group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 text-[15px] font-bold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-80"
              style={{ animationDelay: '200ms' }}
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  正在登录…
                </>
              ) : (
                <>
                  登录
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>

          {SHOW_DEMO_ACCOUNTS && (
            <div className="login-rise mt-7" style={{ animationDelay: '260ms' }}>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-100" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    演示账号
                  </span>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {DEMO_ACCOUNTS.map(account => (
                  <button
                    key={account.label}
                    type="button"
                    disabled={loading}
                    onClick={() => applyDemo(account)}
                    className="group rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left transition-all hover:border-brand-300 hover:bg-brand-50/60 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <p className="text-[13px] font-bold text-slate-700 group-hover:text-brand-700">{account.label}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                      {account.username} · {account.password}
                    </p>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-center text-[11px] text-slate-400">点击卡片自动填入账号密码并登录</p>
            </div>
          )}

          <p className="mt-9 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck size={12} className="text-slate-300" />
            登录即代表同意《服务协议》与《隐私政策》
          </p>
        </div>
      </section>
    </div>
  );
};

export default Login;
