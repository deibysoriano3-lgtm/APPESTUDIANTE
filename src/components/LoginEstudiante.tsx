import { useState } from 'react';
import { GraduationCap, Lock, User, Eye, EyeOff, BookOpen, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Props {
    onLogin: (matricula: string, password: string) => boolean;
    onVolverSeleccion: () => void;
    errorAuth: string | null;
    onClearError: () => void;
}

export const LoginEstudiante = ({ onLogin, onVolverSeleccion, errorAuth, onClearError }: Props) => {
    const [matricula, setMatricula] = useState('');
    const [password, setPassword] = useState('');
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [cargando, setCargando] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onClearError();
        setCargando(true);
        setTimeout(() => {
            onLogin(matricula, password);
            setCargando(false);
        }, 500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950">
            {/* Animated background blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="relative w-full max-w-md mx-4">
                {/* Back button */}
                <button
                    onClick={onVolverSeleccion}
                    className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors text-sm group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Cambiar tipo de acceso
                </button>

                {/* Glass card */}
                <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 shadow-lg shadow-blue-500/30">
                            <BookOpen className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white">Portal Estudiantil</h1>
                        <p className="text-slate-400 text-sm mt-1">Accede a tus actividades y calificaciones</p>
                    </div>

                    {/* Error alert */}
                    {errorAuth && (
                        <Alert variant="destructive" className="mb-4 bg-red-500/10 border-red-500/30 text-red-300">
                            <AlertDescription className="text-red-300">{errorAuth}</AlertDescription>
                        </Alert>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <Label htmlFor="matricula" className="text-slate-300 text-sm mb-1.5 block">
                                Matrícula
                            </Label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    id="matricula"
                                    type="text"
                                    placeholder="Ej: 2024-001"
                                    value={matricula}
                                    onChange={(e) => { setMatricula(e.target.value); onClearError(); }}
                                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl"
                                    autoComplete="username"
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="password" className="text-slate-300 text-sm mb-1.5 block">
                                Contraseña
                            </Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input
                                    id="password"
                                    type={mostrarPassword ? 'text' : 'password'}
                                    placeholder="Tu contraseña"
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); onClearError(); }}
                                    className="pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-blue-400 focus:ring-blue-400/20 rounded-xl"
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarPassword(v => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
                                >
                                    {mostrarPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            <p className="text-xs text-slate-500 mt-1.5">
                                💡 Por defecto, tu contraseña es tu número de matrícula.
                            </p>
                        </div>

                        <Button
                            type="submit"
                            disabled={cargando}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl py-2.5 mt-2 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 disabled:opacity-60"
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
                                    <GraduationCap className="w-4 h-4" />
                                    Ingresar al Portal
                                </span>
                            )}
                        </Button>
                    </form>
                </div>

                <p className="text-center text-slate-600 text-xs mt-4">
                    Sistema de Gestión Educativa · MINISTERIO DE EDUCACIÓN TÉCNICO PROFESIONAL
                </p>
            </div>
        </div>
    );
};
