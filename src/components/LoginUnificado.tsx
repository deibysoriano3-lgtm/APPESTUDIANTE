import { useState } from 'react';
import { GraduationCap, Lock, User, Eye, EyeOff, BookOpen, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Props {
    onLogin: (usuario: string, password: string) => boolean;
    errorAuth: string | null;
    onClearError: () => void;
}

export const LoginUnificado = ({ onLogin, errorAuth, onClearError }: Props) => {
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [cargando, setCargando] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onClearError();
        setCargando(true);
        setTimeout(() => {
            onLogin(usuario, password);
            setCargando(false);
        }, 500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
            {/* Blobs animados */}
            <div className="absolute top-[-5rem] left-[-5rem] w-[30rem] h-[30rem] bg-blue-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
            <div className="absolute bottom-[-5rem] right-[-5rem] w-[30rem] h-[30rem] bg-indigo-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }} />
            <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-violet-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '3s' }} />

            <div className="relative w-full max-w-sm mx-4">
                {/* Card de login */}
                <div className="backdrop-blur-2xl bg-white/8 border border-white/15 rounded-3xl p-8 shadow-2xl">

                    {/* Logo + título */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 shadow-xl shadow-blue-500/40">
                            <GraduationCap className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white leading-tight">
                            Sistema de Gestión Educativa
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">Ministerio de Educación Técnico Profesional</p>
                        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
                            <Shield className="w-3 h-3" />
                            Acceso seguro para docentes y estudiantes
                        </div>
                    </div>

                    {/* Error */}
                    {errorAuth && (
                        <Alert className="mb-4 bg-red-500/10 border-red-500/30">
                            <AlertDescription className="text-red-300 text-sm">{errorAuth}</AlertDescription>
                        </Alert>
                    )}

                    {/* Formulario */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="usuario" className="text-slate-300 text-sm mb-1.5 block font-medium">
                                Usuario / Matrícula
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                <input
                                    id="usuario"
                                    type="text"
                                    placeholder="docente  ó  tu matrícula"
                                    value={usuario}
                                    onChange={(e) => { setUsuario(e.target.value); onClearError(); }}
                                    autoFocus
                                    style={{
                                        background: 'rgba(255,255,255,0.07)',
                                        border: '1px solid rgba(255,255,255,0.15)',
                                        color: '#ffffff',
                                        outline: 'none',
                                    }}
                                    className="w-full pl-10 pr-4 h-11 rounded-xl text-sm transition-all focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400/60"
                                    onFocus={e => { e.target.style.borderColor = 'rgba(96,165,250,0.6)'; }}
                                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="text-slate-300 text-sm mb-1.5 block font-medium">
                                Contraseña
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                                <input
                                    id="password"
                                    type={mostrarPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); onClearError(); }}
                                    style={{
                                        background: 'rgba(255,255,255,0.07)',
                                        border: '1px solid rgba(255,255,255,0.15)',
                                        color: '#ffffff',
                                        outline: 'none',
                                    }}
                                    className="w-full pl-10 pr-11 h-11 rounded-xl text-sm transition-all focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400/60"
                                    onFocus={e => { e.target.style.borderColor = 'rgba(96,165,250,0.6)'; }}
                                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarPassword(v => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                                >
                                    {mostrarPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={cargando}
                            className="w-full mt-2 h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 disabled:opacity-60"
                        >
                            {cargando ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Verificando...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    <BookOpen className="w-4 h-4" />
                                    Ingresar al Sistema
                                </span>
                            )}
                        </Button>
                    </form>

                    {/* Pistas discretas */}
                    <div className="mt-6 pt-5 border-t border-white/8 space-y-1.5">
                        <p className="text-xs text-slate-600 text-center mb-2">Datos de acceso</p>
                        <div className="flex items-center justify-between text-xs bg-white/5 rounded-lg px-3 py-2">
                            <span className="text-slate-500">Docente</span>
                            <span className="text-slate-400 font-mono">usuario: <span className="text-slate-300">docente</span></span>
                        </div>
                        <div className="flex items-center justify-between text-xs bg-white/5 rounded-lg px-3 py-2">
                            <span className="text-slate-500">Estudiante</span>
                            <span className="text-slate-400">contraseña = matrícula</span>
                        </div>
                    </div>
                </div>

                <p className="text-center text-slate-700 text-xs mt-5">
                    © 2025 Sistema de Gestión Educativa
                </p>
            </div>
        </div>
    );
};
