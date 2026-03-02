import { useState } from 'react';
import {
    ArrowLeft, Send, Clock, CalendarDays, FileText,
    CheckCircle2, BookOpen, Target, AlertCircle,
    Edit3, RotateCcw, Info
} from 'lucide-react';
import type { Evaluacion, EntregaActividad } from '@/types';

interface Props {
    evaluacion: Evaluacion;
    raInfo: { codigo: string; nombre: string }[];
    entregaExistente?: EntregaActividad;
    onEntregar: (contenido: string) => void;
    onVolver: () => void;
}

const TIPO_META = {
    parcial: { label: 'Parcial', accent: '#F59E0B', badge: 'bg-amber-100 text-amber-800 border-amber-200' },
    final: { label: 'Final', accent: '#3B82F6', badge: 'bg-blue-100 text-blue-800 border-blue-200' },
    recuperacion: { label: 'Recuperación', accent: '#10B981', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
};

export const EvaluacionEstudianteView = ({
    evaluacion, raInfo, entregaExistente, onEntregar, onVolver,
}: Props) => {
    const [respuesta, setRespuesta] = useState(entregaExistente?.contenido || '');
    const [enviando, setEnviando] = useState(false);
    const [confirmado, setConfirmado] = useState(false);
    const [modoEditar, setModoEditar] = useState(!entregaExistente);

    const tipo = TIPO_META[evaluacion.tipo] || TIPO_META.parcial;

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
        <div style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif" }} className="min-h-screen bg-[#F8FAFC]">

            {/* Top bar */}
            <div className="bg-white border-b border-slate-100 sticky top-0 z-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
                    <button onClick={onVolver} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 font-medium transition-colors group">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                        <span className="hidden sm:inline">Evaluaciones</span>
                    </button>
                    <span className="text-slate-200">/</span>
                    <span className="text-sm font-semibold text-slate-700 truncate">{evaluacion.nombre}</span>
                </div>
                {/* Accent line */}
                <div className="h-0.5" style={{ backgroundColor: tipo.accent }} />
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-5">

                {/* Header card */}
                <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                    <div className="h-1.5" style={{ backgroundColor: tipo.accent }} />
                    <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${tipo.badge}`}>
                                {tipo.label}
                            </span>
                            {entregaExistente && (
                                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                                    ✓ Respondida
                                </span>
                            )}
                        </div>
                        <h1 className="text-2xl font-extrabold text-slate-900 leading-tight tracking-tight">
                            {evaluacion.nombre}
                        </h1>

                        {/* Meta row */}
                        <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-slate-50">
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                                    <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400">Fecha</div>
                                    <div className="text-sm font-semibold text-slate-700">{evaluacion.fecha}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${tipo.accent}15`, border: `1px solid ${tipo.accent}30` }}>
                                    <Target className="w-3.5 h-3.5" style={{ color: tipo.accent }} />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400">Puntuación</div>
                                    <div className="text-sm font-bold" style={{ color: tipo.accent }}>{evaluacion.puntajeMaximo} pts</div>
                                </div>
                            </div>
                            {evaluacion.duracion && (
                                <div className="flex items-center gap-2">
                                    <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-400">Duración</div>
                                        <div className="text-sm font-semibold text-slate-700">{evaluacion.duracion} min</div>
                                    </div>
                                </div>
                            )}
                            {raInfo.length > 0 && (
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-xs text-slate-400">Evalúa:</span>
                                    {raInfo.map(ra => (
                                        <span key={ra.codigo} className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-100 rounded-md px-2 py-0.5">{ra.codigo}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Descripción */}
                <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                    <h2 className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">
                        <Info className="w-3.5 h-3.5" />Enunciado / Instrucciones
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">{evaluacion.descripcion}</p>
                </div>

                {/* Confirmación */}
                {confirmado && (
                    <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center shadow-sm">
                        <div className="w-16 h-16 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                        </div>
                        <h3 className="text-lg font-extrabold text-emerald-800 mb-1">¡Evaluación Enviada!</h3>
                        <p className="text-emerald-600 text-sm mb-5">Tu respuesta fue registrada exitosamente.</p>
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                            <button onClick={() => { setModoEditar(true); setConfirmado(false); }}
                                className="flex items-center justify-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors">
                                <RotateCcw className="w-4 h-4" />Actualizar respuesta
                            </button>
                            <button onClick={onVolver}
                                className="flex items-center justify-center gap-2 text-sm font-bold px-4 py-2.5 rounded-xl text-white transition-colors shadow-sm"
                                style={{ backgroundColor: tipo.accent }}>
                                Volver a evaluaciones
                            </button>
                        </div>
                    </div>
                )}

                {/* Ver entrega existente */}
                {!confirmado && entregaExistente && !modoEditar && (
                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />Tu respuesta enviada
                            </h2>
                            {!entregaExistente.calificacion && (
                                <button onClick={() => setModoEditar(true)}
                                    className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                                    <Edit3 className="w-3.5 h-3.5" />Editar
                                </button>
                            )}
                        </div>
                        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                            {evaluacion.preguntas ? (
                                <div className="space-y-4">
                                    <p className="text-sm font-medium text-slate-600 italic">Cuestionario completado</p>
                                    {/* Aquí se podría renderizar un resumen de las respuestas si se desea */}
                                    <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-500">
                                        Las respuestas del cuestionario han sido almacenadas y están pendientes de revisión por el docente.
                                    </div>
                                </div>
                            ) : (
                                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{entregaExistente.contenido}</p>
                            )}
                        </div>
                        <p className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Enviada el {new Date(entregaExistente.fechaEntrega).toLocaleString('es-DO', { dateStyle: 'medium', timeStyle: 'short' })}
                        </p>
                    </div>
                )}

                {/* Formulario */}
                {!confirmado && (modoEditar || !entregaExistente) && (
                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                                {evaluacion.preguntas ? 'Cuestionario Estructurado' : (entregaExistente ? 'Actualizar Respuesta' : 'Tu Respuesta')}
                            </h2>
                            {entregaExistente && (
                                <button onClick={() => setModoEditar(false)}
                                    className="text-xs text-slate-400 hover:text-slate-600 transition-colors">Cancelar</button>
                            )}
                        </div>

                        {evaluacion.preguntas ? (
                            <div className="space-y-8">
                                {evaluacion.preguntas.map((p, idx) => (
                                    <div key={p.id} className="space-y-4 animate-in slide-in-from-bottom-2 duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                                        <div className="flex items-start gap-3">
                                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                                                {idx + 1}
                                            </span>
                                            <p className="text-slate-800 font-semibold leading-relaxed pt-0.5">
                                                {p.enunciado}
                                            </p>
                                        </div>

                                        {p.opciones && (
                                            <div className="grid grid-cols-1 gap-2 ml-9">
                                                {p.opciones.map(opt => {
                                                    // Buscamos si esta opción está seleccionada en el estado actual de 'respuesta'
                                                    // Guardaremos las respuestas como un objeto stringified { pre_id: opt_id }
                                                    let selected = false;
                                                    try {
                                                        const currentRes = JSON.parse(respuesta || '{}');
                                                        selected = currentRes[p.id] === opt.id;
                                                    } catch (e) { /* ignore */ }

                                                    return (
                                                        <button
                                                            key={opt.id}
                                                            onClick={() => {
                                                                try {
                                                                    const currentRes = JSON.parse(respuesta || '{}');
                                                                    currentRes[p.id] = opt.id;
                                                                    setRespuesta(JSON.stringify(currentRes));
                                                                } catch (e) {
                                                                    setRespuesta(JSON.stringify({ [p.id]: opt.id }));
                                                                }
                                                            }}
                                                            className={`flex items-center justify-between p-3.5 rounded-xl border text-sm text-left transition-all group ${selected
                                                                    ? 'bg-blue-50 border-blue-200 text-blue-800 ring-2 ring-blue-100'
                                                                    : 'bg-white border-slate-100 text-slate-600 hover:border-slate-200 hover:bg-slate-50'
                                                                }`}
                                                        >
                                                            <span>{opt.texto}</span>
                                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${selected
                                                                    ? 'border-blue-500 bg-blue-500'
                                                                    : 'border-slate-200 group-hover:border-slate-300'
                                                                }`}>
                                                                {selected && <div className="w-2 h-2 rounded-full bg-white" />}
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <>
                                <textarea
                                    value={respuesta}
                                    onChange={e => setRespuesta(e.target.value)}
                                    placeholder={`Desarrolla tu respuesta aquí...\n\nRecuerda:\n• Argumenta con claridad\n• Usa terminología técnica cuando corresponda\n• Organiza tu respuesta por puntos si aplica`}
                                    className="w-full min-h-[240px] bg-slate-50 border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 rounded-xl px-4 py-3.5 text-slate-700 placeholder:text-slate-400 text-sm leading-relaxed resize-none transition-all outline-none"
                                />

                                <div className="flex items-center justify-between mt-2 mb-5">
                                    <span className="text-xs text-slate-400">{respuesta.length} caracteres</span>
                                    {!respuesta.trim() && (
                                        <span className="flex items-center gap-1 text-xs text-amber-600">
                                            <AlertCircle className="w-3 h-3" />Escribe tu respuesta para enviar
                                        </span>
                                    )}
                                </div>
                            </>
                        )}

                        <div className="flex flex-col sm:flex-row gap-2 pt-8 mt-4 border-t border-slate-50">
                            <button onClick={onVolver}
                                className="flex items-center justify-center gap-2 text-sm font-medium text-slate-500 border border-slate-200 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                                <ArrowLeft className="w-4 h-4" />Cancelar
                            </button>
                            <button
                                onClick={handleEntregar}
                                disabled={!respuesta || respuesta === '{}' || enviando}
                                className="flex-1 flex items-center justify-center gap-2 text-sm font-bold text-white px-6 py-2.5 rounded-xl transition-all shadow-sm disabled:opacity-40 disabled:cursor-not-allowed sm:ml-auto sm:flex-initial"
                                style={{ backgroundColor: (respuesta && respuesta !== '{}') ? tipo.accent : undefined }}
                            >
                                {enviando ? (
                                    <>
                                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Enviando...
                                    </>
                                ) : (
                                    <><Send className="w-4 h-4" />{entregaExistente ? 'Actualizar' : 'Enviar Evaluación'}</>
                                )}
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};
