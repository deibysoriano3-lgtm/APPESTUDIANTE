import { useState } from 'react';
import {
    GraduationCap, LogOut, ClipboardList, Award,
    Clock, CheckCircle2, AlertCircle, ChevronRight, CalendarDays,
    FileText, BarChart3, Zap, TrendingUp,
    Timer, Star, BookMarked, Calculator
} from 'lucide-react';
import type { SesionActiva } from '@/hooks/useAuth';
import type { Modulo, Actividad, Evaluacion, EntregaActividad } from '@/types';

interface Props {
    sesion: SesionActiva;
    modulo: Modulo;
    entregas: EntregaActividad[];
    calificaciones: { raId: string; raCodigo: string; raNombre: string; puntajeObtenido: number; porcentaje: number }[];
    onAbrirActividad: (actividad: Actividad) => void;
    onAbrirEvaluacion: (evaluacion: Evaluacion) => void;
    onLogout: () => void;
    actividadesExtra?: Actividad[];
    evaluacionesExtra?: Evaluacion[];
}

type Tab = 'inicio' | 'actividades' | 'evaluaciones' | 'calificaciones';

const TIPO_STYLES: Record<string, { bg: string; text: string; dot: string }> = {
    individual: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-400' },
    grupal: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-400' },
    practica: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' },
    investigacion: { bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-400' },
};

const EVAL_STYLES: Record<string, { accent: string; badge: string; badgeText: string }> = {
    parcial: { accent: '#F59E0B', badge: 'bg-amber-100', badgeText: 'text-amber-800' },
    final: { accent: '#3B82F6', badge: 'bg-blue-100', badgeText: 'text-blue-800' },
    recuperacion: { accent: '#10B981', badge: 'bg-emerald-100', badgeText: 'text-emerald-800' },
};

const diasRestantes = (fecha: string) => {
    const diff = Math.ceil((new Date(fecha).getTime() - Date.now()) / 86400000);
    return diff;
};

const urgencyClass = (dias: number) => {
    if (dias < 0) return { bar: 'bg-slate-300', label: 'text-slate-500', text: 'Vencida' };
    if (dias === 0) return { bar: 'bg-red-500', label: 'text-red-600', text: 'Hoy' };
    if (dias <= 2) return { bar: 'bg-orange-400', label: 'text-orange-600', text: `${dias}d` };
    if (dias <= 7) return { bar: 'bg-amber-400', label: 'text-amber-600', text: `${dias}d` };
    return { bar: 'bg-emerald-400', label: 'text-emerald-600', text: `${dias}d` };
};

export const PortalEstudiante = ({
    sesion, modulo, entregas, calificaciones,
    onAbrirActividad, onAbrirEvaluacion, onLogout,
    actividadesExtra = [], evaluacionesExtra = [],
}: Props) => {
    const [tab, setTab] = useState<Tab>('inicio');

    const todasActividades = [...modulo.actividades, ...actividadesExtra];
    const todasEvaluaciones = [...modulo.evaluaciones, ...evaluacionesExtra];

    const actividadesConEstado = todasActividades.map(act => {
        const entrega = entregas.find(e => e.actividadId === act.id);
        const dias = diasRestantes(act.fechaEntrega);
        return { ...act, entrega, dias, vencida: dias < 0 && !entrega };
    });

    const pendientes = actividadesConEstado.filter(a => !a.entrega && !a.vencida);
    const entregadas = actividadesConEstado.filter(a => !!a.entrega);
    const vencidas = actividadesConEstado.filter(a => a.vencida);
    const notaFinal = calificaciones.reduce((acc, c) => acc + (c.puntajeObtenido * c.porcentaje / 100), 0);
    const progresoActividades = todasActividades.length > 0
        ? Math.round((entregadas.length / todasActividades.length) * 100)
        : 0;

    const TABS = [
        { id: 'inicio' as Tab, label: 'Dashboard', Icon: BarChart3 },
        { id: 'actividades' as Tab, label: 'Tareas', Icon: ClipboardList, badge: pendientes.length },
        { id: 'evaluaciones' as Tab, label: 'Evaluaciones', Icon: FileText, badge: todasEvaluaciones.length },
        { id: 'calificaciones' as Tab, label: 'Calificaciones', Icon: Award },
    ];

    return (
        <div style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif" }} className="min-h-screen bg-[#F8FAFC]">

            {/* ── Navbar premium ── */}
            <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
                    {/* Logo */}
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-200">
                            <GraduationCap className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-slate-800 text-sm hidden sm:block tracking-tight">EduPortal</span>
                    </div>

                    {/* Nav tabs — hidden on very small */}
                    <nav className="hidden sm:flex items-center gap-1">
                        {TABS.map(({ id, label, Icon, badge }) => (
                            <button
                                key={id} onClick={() => setTab(id)}
                                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${tab === id
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                {label}
                                {badge ? (
                                    <span className={`text-xs leading-none px-1.5 py-0.5 rounded-full font-semibold ${tab === id ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                                        }`}>{badge}</span>
                                ) : null}
                            </button>
                        ))}
                    </nav>

                    {/* User pill */}
                    <div className="flex items-center gap-2">
                        <div className="hidden sm:flex flex-col items-end">
                            <span className="text-xs font-semibold text-slate-700 leading-tight">{sesion.nombre} {sesion.apellido}</span>
                            <span className="text-xs text-slate-400">{sesion.identificador}</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {sesion.nombre[0]}{sesion.apellido?.[0] || ''}
                        </div>
                        <button onClick={onLogout} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors" title="Cerrar sesión">
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Mobile tabs */}
                <div className="sm:hidden flex border-t border-slate-100 overflow-x-auto">
                    {TABS.map(({ id, label, Icon, badge }) => (
                        <button key={id} onClick={() => setTab(id)}
                            className={`flex-1 flex flex-col items-center gap-0.5 py-2 px-1 text-[10px] font-medium border-b-2 transition-colors min-w-[64px] ${tab === id ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-400'
                                }`}
                        >
                            <div className="relative">
                                <Icon className="w-4 h-4" />
                                {badge ? <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold">{badge}</span> : null}
                            </div>
                            {label}
                        </button>
                    ))}
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">

                {/* ══════════════════════════════════════════
            DASHBOARD
        ══════════════════════════════════════════ */}
                {tab === 'inicio' && (
                    <div className="space-y-6">

                        {/* Hero banner */}
                        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-violet-700 p-6 text-white shadow-lg shadow-blue-200">
                            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                                <div>
                                    <p className="text-blue-200 text-sm font-medium mb-1">¡Buenas, {sesion.nombre}! 👋</p>
                                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                                        {modulo.nombre}
                                    </h1>
                                    <p className="mt-1 text-blue-200 text-sm">{modulo.codigo} · {modulo.duracionHoras}h · {sesion.curso} Año</p>
                                </div>
                                <div className="flex-shrink-0 hidden sm:block">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center min-w-[100px]">
                                        <div className="text-4xl font-black">{notaFinal.toFixed(0)}</div>
                                        <div className="text-blue-200 text-xs mt-0.5">Nota actual</div>
                                    </div>
                                </div>
                            </div>
                            {/* Progress bar */}
                            <div className="relative z-10 mt-5">
                                <div className="flex justify-between text-xs text-blue-200 mb-1.5">
                                    <span>Progreso del módulo</span>
                                    <span className="font-semibold">{progresoActividades}%</span>
                                </div>
                                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${progresoActividades}%` }} />
                                </div>
                            </div>
                        </div>

                        {/* KPI cards */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {[
                                { label: 'Pendientes', val: pendientes.length, Icon: Timer, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
                                { label: 'Entregadas', val: entregadas.length, Icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
                                { label: 'Vencidas', val: vencidas.length, Icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100' },
                                { label: 'Nota', val: notaFinal.toFixed(1), Icon: Star, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
                            ].map(({ label, val, Icon, color, bg, border }) => (
                                <div key={label} className={`${bg} border ${border} rounded-xl p-4`}>
                                    <div className={`${color} mb-2`}><Icon className="w-5 h-5" /></div>
                                    <div className={`text-2xl font-black ${color}`}>{val}</div>
                                    <div className="text-xs text-slate-500 mt-0.5 font-medium">{label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Próximas tareas */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-amber-500" />
                                    Próximas entregas
                                </h2>
                                <button onClick={() => setTab('actividades')} className="text-sm text-blue-600 font-medium hover:text-blue-800 transition-colors">
                                    Ver todas →
                                </button>
                            </div>
                            {pendientes.length === 0 ? (
                                <div className="bg-white border border-slate-100 rounded-2xl p-10 text-center shadow-sm">
                                    <CheckCircle2 className="w-10 h-10 text-emerald-300 mx-auto mb-2" />
                                    <p className="text-slate-500 text-sm font-medium">¡Estás al día! No tienes tareas pendientes.</p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {pendientes.slice(0, 4).map(act => {
                                        const urg = urgencyClass(act.dias);
                                        const tipo = TIPO_STYLES[act.tipo] || TIPO_STYLES.individual;
                                        return (
                                            <button key={act.id} onClick={() => onAbrirActividad(act)}
                                                className="w-full text-left bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md rounded-xl p-4 transition-all group shadow-sm flex items-center gap-4"
                                            >
                                                <div className={`w-1 self-stretch rounded-full ${urg.bar} flex-shrink-0`} />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-0.5">
                                                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tipo.bg} ${tipo.text}`}>{act.tipo}</span>
                                                        <span className="text-xs text-slate-400">{act.puntajeMaximo} pts</span>
                                                    </div>
                                                    <p className="font-semibold text-slate-800 text-sm truncate">{act.nombre}</p>
                                                    <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                                                        <CalendarDays className="w-3 h-3" />Entrega: {act.fechaEntrega}
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0 flex flex-col items-end gap-1">
                                                    <span className={`text-sm font-bold ${urg.label}`}>{urg.text}</span>
                                                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* Módulo info */}
                        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                            <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-sm">
                                <BookMarked className="w-4 h-4 text-blue-500" />
                                Resultados de Aprendizaje
                            </h2>
                            <div className="space-y-3">
                                {modulo.resultadosAprendizaje.map(ra => {
                                    const cal = calificaciones.find(c => c.raId === ra.id);
                                    const nota = cal?.puntajeObtenido ?? 0;
                                    return (
                                        <div key={ra.id}>
                                            <div className="flex items-center justify-between mb-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">{ra.codigo}</span>
                                                    <span className="text-sm text-slate-700 font-medium truncate max-w-[220px] sm:max-w-none">{ra.nombre}</span>
                                                </div>
                                                <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                                                    <span className="text-xs text-slate-400">{ra.porcentaje}%</span>
                                                    <span className={`text-sm font-bold ${nota >= 70 ? 'text-emerald-600' : nota >= 60 ? 'text-amber-600' : 'text-red-500'}`}>{nota}</span>
                                                </div>
                                            </div>
                                            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full transition-all duration-700 ${nota >= 70 ? 'bg-emerald-400' : nota >= 60 ? 'bg-amber-400' : 'bg-red-400'}`}
                                                    style={{ width: `${nota}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* ══════════════════════════════════════════
            TAREAS
        ══════════════════════════════════════════ */}
                {tab === 'actividades' && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h1 className="text-xl font-extrabold text-slate-800">Mis Tareas</h1>
                            <div className="flex gap-2 text-xs">
                                <span className="bg-amber-100 text-amber-700 font-semibold px-2.5 py-1 rounded-full">{pendientes.length} pendientes</span>
                                <span className="bg-emerald-100 text-emerald-700 font-semibold px-2.5 py-1 rounded-full">{entregadas.length} entregadas</span>
                            </div>
                        </div>

                        {actividadesConEstado.length === 0 && (
                            <div className="bg-white border border-slate-100 rounded-2xl p-14 text-center shadow-sm">
                                <ClipboardList className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                                <p className="text-slate-500 font-medium">No hay tareas asignadas aún.</p>
                            </div>
                        )}

                        {/* Pendientes */}
                        {pendientes.length > 0 && (
                            <div>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Pendientes</p>
                                <div className="space-y-2">
                                    {pendientes.map(act => {
                                        const urg = urgencyClass(act.dias);
                                        const tipo = TIPO_STYLES[act.tipo] || TIPO_STYLES.individual;
                                        const ra = modulo.resultadosAprendizaje.find(r => r.id === act.raId);
                                        return (
                                            <button key={act.id} onClick={() => onAbrirActividad(act)}
                                                className="w-full text-left bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md rounded-2xl p-5 transition-all group shadow-sm"
                                            >
                                                <div className="flex items-start gap-4">
                                                    <div className={`mt-0.5 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tipo.bg}`}>
                                                        <ClipboardList className={`w-5 h-5 ${tipo.text}`} />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-start justify-between gap-2">
                                                            <div className="flex-1 min-w-0">
                                                                <p className="font-bold text-slate-800 text-sm leading-tight">{act.nombre}</p>
                                                                <p className="text-slate-500 text-xs mt-1 line-clamp-2 leading-relaxed">{act.descripcion}</p>
                                                            </div>
                                                            <span className={`flex-shrink-0 text-sm font-extrabold ${urg.label} ml-2`}>{urg.text}</span>
                                                        </div>
                                                        <div className="flex flex-wrap items-center gap-2 mt-3">
                                                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tipo.bg} ${tipo.text}`}>
                                                                <span className={`inline-block w-1.5 h-1.5 rounded-full ${tipo.dot} mr-1`} />
                                                                {act.tipo}
                                                            </span>
                                                            {ra && <span className="text-xs text-slate-400 bg-slate-50 border border-slate-100 rounded-full px-2 py-0.5">{ra.codigo}</span>}
                                                            <span className="text-xs text-slate-400 flex items-center gap-1 ml-auto">
                                                                <CalendarDays className="w-3 h-3" />{act.fechaEntrega}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* CTA button */}
                                                <div className="mt-4 flex justify-end">
                                                    <span className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors group-hover:bg-blue-700 shadow-sm shadow-blue-200">
                                                        Entregar Tarea <ChevronRight className="w-3.5 h-3.5" />
                                                    </span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Entregadas */}
                        {entregadas.length > 0 && (
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Entregadas</p>
                                <div className="space-y-2">
                                    {entregadas.map(act => (
                                        <button key={act.id} onClick={() => onAbrirActividad(act)}
                                            className="w-full text-left bg-emerald-50/60 border border-emerald-100 hover:border-emerald-300 rounded-2xl p-4 transition-all group shadow-sm flex items-center gap-4"
                                        >
                                            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold text-slate-700 text-sm truncate">{act.nombre}</p>
                                                <p className="text-xs text-slate-400 mt-0.5">Entregada · {act.puntajeMaximo} pts</p>
                                            </div>
                                            <span className="text-xs text-emerald-600 font-bold bg-emerald-100 px-2.5 py-1 rounded-full">✓ Lista</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Vencidas */}
                        {vencidas.length > 0 && (
                            <div>
                                <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2 ml-1">Vencidas</p>
                                <div className="space-y-2">
                                    {vencidas.map(act => (
                                        <button key={act.id} onClick={() => onAbrirActividad(act)}
                                            className="w-full text-left bg-red-50/50 border border-red-100 rounded-2xl p-4 transition-all group shadow-sm flex items-center gap-4"
                                        >
                                            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold text-slate-600 text-sm truncate">{act.nombre}</p>
                                                <p className="text-xs text-slate-400 mt-0.5">Venció: {act.fechaEntrega}</p>
                                            </div>
                                            <span className="text-xs text-red-500 font-bold">Vencida</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ══════════════════════════════════════════
            EVALUACIONES
        ══════════════════════════════════════════ */}
                {tab === 'evaluaciones' && (
                    <div className="space-y-4">
                        <h1 className="text-xl font-extrabold text-slate-800">Evaluaciones</h1>
                        {todasEvaluaciones.length === 0 ? (
                            <div className="bg-white border border-slate-100 rounded-2xl p-14 text-center shadow-sm">
                                <FileText className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                                <p className="text-slate-500 font-medium">No hay evaluaciones programadas.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {todasEvaluaciones.map(ev => {
                                    const est = EVAL_STYLES[ev.tipo] || EVAL_STYLES.parcial;
                                    const entrega = entregas.find(e => e.actividadId === ev.id);
                                    return (
                                        <button key={ev.id} onClick={() => onAbrirEvaluacion(ev)}
                                            className="w-full text-left bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md rounded-2xl overflow-hidden transition-all group shadow-sm"
                                        >
                                            {/* Top accent line */}
                                            <div className="h-1" style={{ backgroundColor: est.accent }} />
                                            <div className="p-5">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                                            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${est.badge} ${est.badgeText}`}>
                                                                {ev.tipo.charAt(0).toUpperCase() + ev.tipo.slice(1)}
                                                            </span>
                                                            <span className="text-xs text-slate-400 bg-slate-50 border border-slate-100 rounded-full px-2 py-0.5">{ev.puntajeMaximo} pts</span>
                                                            {ev.duracion && (
                                                                <span className="text-xs text-slate-400 flex items-center gap-1">
                                                                    <Clock className="w-3 h-3" />{ev.duracion} min
                                                                </span>
                                                            )}
                                                            {entrega && <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-2.5 py-0.5">✓ Respondida</span>}
                                                        </div>
                                                        <h3 className="font-bold text-slate-800">{ev.nombre}</h3>
                                                        <p className="text-sm text-slate-500 mt-1 line-clamp-2 leading-relaxed">{ev.descripcion}</p>
                                                        <div className="flex flex-wrap items-center gap-3 mt-3">
                                                            <span className="text-xs text-slate-400 flex items-center gap-1">
                                                                <CalendarDays className="w-3 h-3" />{ev.fecha}
                                                            </span>
                                                            <div className="flex gap-1">
                                                                {ev.raIds.map(id => {
                                                                    const ra = modulo.resultadosAprendizaje.find(r => r.id === id);
                                                                    return ra ? (
                                                                        <span key={id} className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-md px-2 py-0.5">{ra.codigo}</span>
                                                                    ) : null;
                                                                })}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1" />
                                                </div>
                                                {!entrega && (
                                                    <div className="mt-4 flex justify-end">
                                                        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg text-white shadow-sm transition-colors"
                                                            style={{ backgroundColor: est.accent }}>
                                                            Ver Evaluación <ChevronRight className="w-3.5 h-3.5" />
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}

                {/* ══════════════════════════════════════════
            CALIFICACIONES
        ══════════════════════════════════════════ */}
                {tab === 'calificaciones' && (
                    <div className="space-y-5">
                        <h1 className="text-xl font-extrabold text-slate-800">Mis Calificaciones</h1>

                        {/* Nota Final hero */}
                        <div className="bg-gradient-to-br from-blue-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-200 flex items-center gap-6">
                            <div className="flex-1">
                                <p className="text-blue-200 text-sm font-medium">Calificación Final Ponderada</p>
                                <div className="text-6xl font-black mt-1 tracking-tight">{notaFinal.toFixed(1)}</div>
                                <p className={`text-sm font-bold mt-1 ${notaFinal >= 70 ? 'text-emerald-300' : notaFinal >= 60 ? 'text-amber-300' : 'text-red-300'}`}>
                                    {notaFinal >= 70 ? '✓ Aprobado' : notaFinal >= 60 ? '⚠ En proceso' : '✗ En riesgo'}
                                </p>
                            </div>
                            <div className="hidden sm:block flex-shrink-0">
                                <div className="relative w-24 h-24">
                                    <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
                                        <circle cx="18" cy="18" r="15.9" fill="none" stroke="white" strokeOpacity="0.2" strokeWidth="3" />
                                        <circle cx="18" cy="18" r="15.9" fill="none" stroke="white" strokeWidth="3"
                                            strokeDasharray={`${notaFinal} ${100 - notaFinal}`} strokeLinecap="round" />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">
                                        {notaFinal.toFixed(0)}%
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Goal Calculator */}
                        {calificaciones.length > 0 && (
                            <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-200 overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
                                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                                    <div className="flex-shrink-0 w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-white/10">
                                        <Calculator className="w-8 h-8 text-blue-400" />
                                    </div>
                                    <div className="flex-1 text-center md:text-left">
                                        <h2 className="text-lg font-bold mb-1">Calculadora de Metas</h2>
                                        <p className="text-slate-400 text-sm">¿Cuánto necesito para pasar con 70?</p>
                                    </div>
                                    <div className="flex-shrink-0 text-center md:text-right">
                                        {(() => {
                                            const ponderadoActual = calificaciones.reduce((acc, c) => acc + (c.puntajeObtenido * c.porcentaje / 100), 0);
                                            const pendientes = calificaciones.filter(c => c.puntajeObtenido === 0);
                                            const pesoPendiente = pendientes.reduce((acc, c) => acc + c.porcentaje, 0);

                                            // Si ya pasó
                                            if (ponderadoActual >= 70) {
                                                return (
                                                    <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl text-emerald-400 font-bold text-sm">
                                                        ¡Ya has aprobado el módulo! 🎉
                                                    </div>
                                                );
                                            }

                                            // Si no hay pendientes pero no pasó
                                            if (pesoPendiente === 0) {
                                                return (
                                                    <div className="bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-xl text-red-400 font-bold text-sm">
                                                        Módulo finalizado (Calif. &lt; 70)
                                                    </div>
                                                );
                                            }

                                            // Cálculo: (70 - ponderadoActual) / (pesoPendiente / 100)
                                            const diff = 70 - ponderadoActual;
                                            const factor = pesoPendiente / 100;
                                            const notaNecesaria = Math.ceil(diff / factor);
                                            const esDificil = notaNecesaria > 90;
                                            const esImposible = notaNecesaria > 100;

                                            return (
                                                <div className="space-y-1">
                                                    <div className={`text-4xl font-black ${esImposible ? 'text-red-500' : esDificil ? 'text-amber-500' : 'text-blue-400'}`}>
                                                        {esImposible ? '☠️' : notaNecesaria}
                                                    </div>
                                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                                                        Promedio necesario en RAs restantes
                                                    </p>
                                                </div>
                                            );
                                        })()}
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4 text-[10px] text-slate-500 font-medium">
                                    <div className="flex items-center gap-1.5"><TrendingUp className="w-3 h-3 text-blue-500" /> Basado en promedio ponderado</div>
                                    <div className="flex items-center gap-1.5 justify-end"><Zap className="w-3 h-3 text-amber-500" /> Meta mínima: 70 pts</div>
                                </div>
                            </div>
                        )}

                        {/* Detalle por RA */}
                        {calificaciones.length === 0 ? (
                            <div className="bg-white border border-slate-100 rounded-2xl p-10 text-center shadow-sm">
                                <TrendingUp className="w-10 h-10 text-slate-200 mx-auto mb-2" />
                                <p className="text-slate-500 text-sm font-medium">Tu docente aún no ha registrado calificaciones.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {calificaciones.map((cal, i) => (
                                    <div key={cal.raId} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                                        <div className="flex items-start justify-between gap-3 mb-3">
                                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                                                    <span className="text-xs font-extrabold text-blue-600">{i + 1}</span>
                                                </div>
                                                <div className="min-w-0">
                                                    <span className="text-xs font-bold text-blue-600 block mb-0.5">{cal.raCodigo}</span>
                                                    <p className="text-sm font-semibold text-slate-700 truncate">{cal.raNombre}</p>
                                                </div>
                                            </div>
                                            <div className="flex-shrink-0 text-right">
                                                <div className={`text-3xl font-black ${cal.puntajeObtenido >= 70 ? 'text-emerald-600' : cal.puntajeObtenido >= 60 ? 'text-amber-500' : 'text-red-500'}`}>
                                                    {cal.puntajeObtenido}
                                                </div>
                                                <div className="text-xs text-slate-400 font-medium">/ 100 pts · peso {cal.porcentaje}%</div>
                                            </div>
                                        </div>
                                        {/* Progress */}
                                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-700 ${cal.puntajeObtenido >= 70 ? 'bg-emerald-400' : cal.puntajeObtenido >= 60 ? 'bg-amber-400' : 'bg-red-400'}`}
                                                style={{ width: `${cal.puntajeObtenido}%` }}
                                            />
                                        </div>
                                        <div className="flex justify-between mt-1.5">
                                            <span className="text-xs text-slate-400">0</span>
                                            <span className="text-xs font-bold text-slate-500">Nota ponderada: <span className="text-slate-700">{(cal.puntajeObtenido * cal.porcentaje / 100).toFixed(1)}</span></span>
                                            <span className="text-xs text-slate-400">100</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

            </main>

            {/* Footer */}
            <footer className="border-t border-slate-100 mt-12 py-5">
                <p className="text-center text-xs text-slate-400">
                    EduPortal · Ministerio de Educación Técnico Profesional · {new Date().getFullYear()}
                </p>
            </footer>
        </div>
    );
};
