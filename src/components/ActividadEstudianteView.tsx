import { useState, useEffect, useRef } from 'react';
import {
    ArrowLeft, Send, Clock, CalendarDays,
    CheckCircle2, BookOpen, Target, Paperclip, Info,
    AlertCircle, Edit3, RotateCcw, MessageSquare, Star, Save
} from 'lucide-react';
import type { Actividad, EntregaActividad } from '@/types';

interface Props {
    actividad: Actividad;
    raInfo?: { codigo: string; nombre: string };
    entregaExistente?: EntregaActividad;
    borrador?: { contenido: string; savedAt: string } | null;
    onEntregar: (contenido: string) => void;
    onGuardarBorrador?: (contenido: string) => void;
    onVolver: () => void;
}

const TIPO_META: Record<string, { label: string; color: string; bg: string }> = {
    individual: { label: 'Individual', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-100' },
    grupal: { label: 'Grupal', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-100' },
    practica: { label: 'Práctica', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-100' },
    investigacion: { label: 'Investigación', color: 'text-purple-700', bg: 'bg-purple-50 border-purple-100' },
};

export const ActividadEstudianteView = ({
    actividad, raInfo, entregaExistente, borrador, onEntregar, onGuardarBorrador, onVolver,
}: Props) => {
    const [respuesta, setRespuesta] = useState(
        entregaExistente?.contenido || borrador?.contenido || ''
    );
    const [enviando, setEnviando] = useState(false);
    const [confirmado, setConfirmado] = useState(false);
    const [modoEditar, setModoEditar] = useState(!entregaExistente);
    const [savedAt, setSavedAt] = useState<string | null>(borrador?.savedAt || null);
    const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const tipo = TIPO_META[actividad.tipo] || TIPO_META.individual;
    const diasR = Math.ceil((new Date(actividad.fechaEntrega).getTime() - Date.now()) / 86400000);
    const vencida = diasR < 0;
    const esHoy = diasR === 0;
    const urgText = vencida ? 'Vencida' : esHoy ? '⚡ Hoy' : `${diasR}d`;
    const urgColor = vencida
        ? 'text-red-600 bg-red-50 border-red-200'
        : esHoy ? 'text-orange-600 bg-orange-50 border-orange-200'
            : diasR <= 3 ? 'text-amber-600 bg-amber-50 border-amber-200'
                : 'text-emerald-600 bg-emerald-50 border-emerald-200';

    // Autoguardado cada 2 segundos tras parar de escribir
    const handleChange = (val: string) => {
        setRespuesta(val);
        if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
        autoSaveTimer.current = setTimeout(() => {
            onGuardarBorrador?.(val);
            setSavedAt(new Date().toISOString());
        }, 2000);
    };

    const handleEntregar = () => {
        if (!respuesta.trim()) return;
        setEnviando(true);
        setTimeout(() => {
            onEntregar(respuesta);
            setEnviando(false);
            setConfirmado(true);
            setModoEditar(false);
        }, 700);
    };

    return (
        <div style={{ fontFamily: "'Inter','Plus Jakarta Sans',system-ui,sans-serif" }}
            className="min-h-screen bg-[#F8FAFC]">

            {/* Topbar */}
            <div className="bg-white border-b border-slate-100 sticky top-0 z-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
                    <button onClick={onVolver} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 font-medium transition-colors group">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                        <span className="hidden sm:inline">Mis Tareas</span>
                    </button>
                    <span className="text-slate-200">/</span>
                    <span className="text-sm font-semibold text-slate-700 truncate">{actividad.nombre}</span>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-4">

                {/* Meta card */}
                <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${tipo.bg} ${tipo.color}`}>{tipo.label}</span>
                        {raInfo && <span className="text-xs text-blue-700 font-semibold bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">{raInfo.codigo}</span>}
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ml-auto ${urgColor}`}>{urgText}</span>
                    </div>
                    <h1 className="text-2xl font-extrabold text-slate-900 leading-tight">{actividad.nombre}</h1>
                    {raInfo && <p className="text-sm text-slate-500 mt-0.5">{raInfo.nombre}</p>}
                    <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-slate-50">
                        {[
                            { Icon: CalendarDays, label: 'Asignada', val: actividad.fechaAsignacion, red: false },
                            { Icon: Clock, label: 'Entrega', val: actividad.fechaEntrega, red: vencida },
                            { Icon: Target, label: 'Puntos', val: `${actividad.puntajeMaximo} pts`, red: false },
                        ].map(({ Icon, label, val, red }) => (
                            <div key={label} className="flex items-center gap-2">
                                <div className={`w-7 h-7 rounded-lg flex items-center justify-center border ${red ? 'bg-red-50 border-red-100' : 'bg-slate-50 border-slate-100'}`}>
                                    <Icon className={`w-3.5 h-3.5 ${red ? 'text-red-400' : 'text-slate-400'}`} />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400">{label}</div>
                                    <div className={`text-sm font-semibold ${red ? 'text-red-600' : 'text-slate-700'}`}>{val}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Instrucciones */}
                <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                    <h2 className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                        <Info className="w-3.5 h-3.5" />Instrucciones
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">{actividad.descripcion}</p>
                </div>

                {/* Feedback del docente (si ya fue calificada) */}
                {entregaExistente?.estado === 'revisada' && (
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest">
                                <MessageSquare className="w-3.5 h-3.5" />Retroalimentación del Docente
                            </h2>
                            {entregaExistente.calificacion !== undefined && (
                                <div className="flex items-center gap-1.5 bg-white border border-blue-200 rounded-xl px-3 py-1">
                                    <Star className="w-3.5 h-3.5 text-amber-500" />
                                    <span className={`font-extrabold text-lg ${entregaExistente.calificacion >= 70 ? 'text-emerald-600' : entregaExistente.calificacion >= 60 ? 'text-amber-600' : 'text-red-500'}`}>
                                        {entregaExistente.calificacion}
                                    </span>
                                    <span className="text-xs text-slate-400">/ {actividad.puntajeMaximo} pts</span>
                                </div>
                            )}
                        </div>
                        {entregaExistente.feedback ? (
                            <p className="text-blue-800 text-sm leading-relaxed">{entregaExistente.feedback}</p>
                        ) : (
                            <p className="text-blue-500 text-sm italic">Sin comentario adicional.</p>
                        )}
                    </div>
                )}

                {/* Confirmación de envío */}
                {confirmado && (
                    <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center shadow-sm">
                        <div className="w-16 h-16 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                        </div>
                        <h3 className="text-lg font-extrabold text-emerald-800 mb-1">¡Tarea Entregada!</h3>
                        <p className="text-emerald-600 text-sm mb-5">Tu respuesta fue registrada exitosamente.</p>
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                            <button onClick={() => { setModoEditar(true); setConfirmado(false); }}
                                className="flex items-center justify-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors">
                                <RotateCcw className="w-4 h-4" />Actualizar respuesta
                            </button>
                            <button onClick={onVolver}
                                className="flex items-center justify-center gap-2 text-sm font-bold px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm">
                                Volver a mis tareas
                            </button>
                        </div>
                    </div>
                )}

                {/* Ver entrega enviada */}
                {!confirmado && entregaExistente && !modoEditar && (
                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />Tu entrega
                            </h2>
                            <button onClick={() => setModoEditar(true)}
                                className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                                <Edit3 className="w-3.5 h-3.5" />Editar
                            </button>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{entregaExistente.contenido}</p>
                        </div>
                        <p className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Enviada: {new Date(entregaExistente.fechaEntrega).toLocaleString('es-DO', { dateStyle: 'medium', timeStyle: 'short' })}
                        </p>
                    </div>
                )}

                {/* Formulario */}
                {!confirmado && (modoEditar || !entregaExistente) && (
                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                                {entregaExistente ? 'Actualizar Respuesta' : 'Tu Respuesta'}
                            </h2>
                            {entregaExistente && (
                                <button onClick={() => setModoEditar(false)} className="text-xs text-slate-400 hover:text-slate-600 transition-colors">Cancelar</button>
                            )}
                        </div>

                        {/* Banner borrador */}
                        {borrador && !entregaExistente && (
                            <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-xl p-3 mb-3 text-xs text-amber-700 font-medium">
                                <Save className="w-3.5 h-3.5 flex-shrink-0" />
                                Tienes un borrador guardado del {new Date(borrador.savedAt).toLocaleString('es-DO', { dateStyle: 'short', timeStyle: 'short' })}
                            </div>
                        )}

                        {vencida && (
                            <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-xl p-3 mb-3 text-xs text-red-700 font-medium">
                                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                                Esta tarea está vencida. Aún puedes entregar, pero quedará marcada como tardía.
                            </div>
                        )}

                        <div className="relative">
                            <textarea
                                value={respuesta}
                                onChange={e => handleChange(e.target.value)}
                                placeholder={`Escribe tu respuesta para "${actividad.nombre}"...\n\nPuedes incluir:\n• Explicaciones y desarrollo\n• Pasos realizados\n• Conclusiones`}
                                className="w-full min-h-[220px] bg-slate-50 border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded-xl px-4 py-3.5 text-slate-700 placeholder:text-slate-400 text-sm leading-relaxed resize-none transition-all outline-none"
                            />
                        </div>

                        <div className="flex items-center justify-between mt-2 mb-4 text-xs">
                            <span className="text-slate-400">{respuesta.length} caracteres</span>
                            {savedAt && (
                                <span className="flex items-center gap-1 text-emerald-600 font-medium">
                                    <Save className="w-3 h-3" />
                                    Borrador guardado {new Date(savedAt).toLocaleTimeString('es-DO', { timeStyle: 'short' })}
                                </span>
                            )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-slate-50">
                            <button className="flex items-center justify-center gap-2 text-sm font-medium text-slate-500 border border-slate-200 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                                <Paperclip className="w-4 h-4" />Adjuntar archivo
                            </button>
                            <button
                                onClick={handleEntregar}
                                disabled={!respuesta.trim() || enviando}
                                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 text-sm font-bold bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white px-6 py-2.5 rounded-xl transition-all shadow-sm shadow-blue-200 sm:ml-auto"
                            >
                                {enviando ? (
                                    <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Enviando...</>
                                ) : (
                                    <><Send className="w-4 h-4" />{entregaExistente ? 'Actualizar Entrega' : 'Entregar Tarea'}</>
                                )}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
