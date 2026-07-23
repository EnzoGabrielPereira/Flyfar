import React from 'react';
import { Lock, Mail, ArrowRight, Zap } from 'lucide-react';
import Button from '../../components/common/Button';
import useLogin from '../../hooks/useLogin';

export function Login() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    rememberMe,
    setRememberMe,
    isLoading,
    error,
    handleSubmit,
  } = useLogin();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center mx-auto shadow-elevated">
          <Zap size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Entrar no Flyfar</h2>
          <p className="text-sm text-slate-500 mt-1">Gestão de Viagens Corporativas</p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="bg-white py-8 px-6 shadow-card border border-slate-200/60 rounded-xl sm:px-8">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg font-medium">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">E-mail</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:border-brand focus:ring-2 focus:ring-brand/10 outline-none transition-all"
                  placeholder="nome@empresa.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Senha</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:border-brand focus:ring-2 focus:ring-brand/10 outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-brand focus:ring-brand/20"
                />
                <span>Lembrar</span>
              </label>
              <a href="#forgot" className="text-brand hover:text-brand-hover font-semibold">Esqueceu a senha?</a>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              icon={!isLoading && <ArrowRight size={16} />}
              title={isLoading ? 'Entrando...' : 'Entrar'}
              className="w-full py-2.5"
            />
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          &copy; 2026 Flyfar. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}

export default Login;
