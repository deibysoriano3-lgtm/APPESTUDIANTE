import { useState } from 'react';
import {
    ArrowLeft, CheckCircle2, Clock, AlertCircle, MessageSquare,
    Star, ChevronDown, ChevronUp, Send, Users, ClipboardList,
    Award, Filter, Search
} from 'lucide-react';
import type { Modulo, Actividad, Estudiante, EntregaActividad } from '@/types';

interface Props {
    modulo: Modulo;
    actividadesExtra: Actividad[];
    estudiantes: Estudiante[];
    entregas: EntregaActividad[];
    onCalificar: (entregaId: string, calificacion: number, feedback: string) => void;
    onVolver: () => void;
}

type Filtro = 'todas' | 'entregadas' | 'pendientes' | 'revisadas';

export const EntregasDocenteView = ({
    modulo, actividadesExtra, estudiantes, entregas, onCalificar, onVolver,
}: Props) => {
    const [actividadSeleccionada, setActividadSeleccionada] = useState<Actividad | null>(null);
    const [entregaExpandida, setEntregaExpandida] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<Record<string, string>>({});
    const [calificacion, setCalificacion] = useState<Record<string, string>>({});
    const [filtro, setFiltro] = useState<Filtro>('todas');
    const [busqueda, setBusqueda] = useState('');

    const todasActividades = [...modulo.actividades, ...actividadesExtra];

    // ── Vista: lista de actividades ────────────────────────
    if (!actividadSeleccionada) {
        return (
            <div className="space-y-6">
                <div>
                    <button onClick={onVolver} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 font-medium transition-colors mb-3 group">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                        Volver al módulo
                    </button>
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">Bandeja de Entregas</h1>
                            <p className="text-slate-500 mt-1 text-sm">{modulo.nombre} · {estudiantes.length} estudiantes</p>
                        </div>
                        <div className="flex gap-3 flex-wrap text-sm">
                            {[
                                { label: 'Actividades', val: todasActividades.length, color: 'text-blue-600 bg-blue-50', Icon: ClipboardList },
                                { label: 'Entregas totales', val: entregas.length, color: 'text-emerald-600 bg-emerald-50', Icon: CheckCircle2 },
                                { label: 'Sin revisar', val: entregas.filter(e => e.estado === 'enviada').length, color: 'text-amber-600 bg-amber-50', Icon: Clock },
                            ].map(({ label, val, color, Icon }) => (
                                <div key={label} className={`${color} rounded-xl px-4 py-2 flex items-center gap-2`}>
                                    <Icon className="w-4 h-4" />
                                    <span><strong>{val}</strong> {label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid gap-3">
                    {todasActividades.map(act => {
                        const entregasAct = entregas.filter(e => e.actividadId === act.id);
                        const revisadas = entregasAct.filter(e => e.estado === 'revisada').length;
                        const pendEst = estudiantes.length - entregasAct.length;
                        const pctEntrega = estudiantes.length > 0
                            ? Math.round((entregasAct.length / estudiantes.length) * 100)
                            : 0;

                        return (
                            <button
                                key={act.id}
                                onClick={() => setActividadSeleccionada(act)}
                                className="w-full text-left bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md rounded-2xl p-5 transition-all group shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-1">
                                            <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">{act.tipo}</span>
                                            <span className="text-xs text-slate-400">{act.puntajeMaximo} pts · Entrega: {act.fechaEntrega}</span>
                                            {entregasAct.filter(e => e.estado === 'enviada').length > 0 && (
                                                <span className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5 animate-pulse">
                                                    {entregasAct.filter(e => e.estado === 'enviada').length} sin revisar
                                                </span>
                                            )}
                                        </div>
                                        <p className="font-bold text-slate-800">{act.nombre}</p>
                                        <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-500">
                                            <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />{entregasAct.length} entregaron</span>
                                            <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-blue-400" />{revisadas} revisadas</span>
                                            <span className="flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5 text-red-400" />{pendEst} sin entregar</span>
                                        </div>
                                        <div className="mt-3">
                                            <div className="flex justify-between text-xs text-slate-400 mb-1">
                                                <span>Entregas recibidas</span>
                                                <span className="font-semibold">{pctEntrega}%</span>
                                            </div>
                                            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full transition-all duration-700"
                                                    style={{ width: `${pctEntrega}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronDown className="w-5 h-5 text-slate-300 group-hover:text-blue-500 mt-1 flex-shrink-0 transition-colors" />
                                </div>
                            </button>
                        );
                    })}
                    {todasActividades.length === 0 && (
                        <div className="text-center py-14 text-slate-400">
                            <ClipboardList className="w-12 h-12 mx-auto mb-3 opacity-30" />
                            <p className="font-medium">No hay actividades en este módulo.</p>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // ── Vista: entregas de una actividad ───────────────────
    const entregasActividad = entregas.filter(e => e.actividadId === actividadSeleccionada.id);
    const estudiantesConEntrega = estudiantes.map(est => ({
        ...est,
        entrega: entregasActividad.find(e => e.estudianteId === est.id),
    }));

    const filtrados = estudiantesConEntrega.filter(est => {
        const matchBusqueda = busqueda === '' ||
            `${est.nombre} ${est.apellido} ${est.matricula}`.toLowerCase().includes(busqueda.toLowerCase());
        const matchFiltro =
            filtro === 'todas' ? true :
                filtro === 'entregadas' ? !!est.entrega :
                    filtro === 'pendientes' ? !est.entrega :
                        filtro === 'revisadas' ? est.entrega?.estado === 'revisada' :
                            true;
        return matchBusqueda && matchFiltro;
    });

    const handleCalificar = (entregaId: string) => {
        const cal = Number(calificacion[entregaId]);
        if (isNaN(cal) || cal < 0 || cal > actividadSeleccionada.puntajeMaximo) return;
        onCalificar(entregaId, cal, feedback[entregaId] || '');
        setEntregaExpandida(null);
    };

    return (
        <div className="space-y-5">
            {/* Header de la actividad */}
            <div>
                <button onClick={() => setActividadSeleccionada(null)}
                    className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 font-medium mb-3 group transition-colors">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                    Todas las actividades
                </button>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">{actividadSeleccionada.tipo}</span>
                        <span className="text-xs text-slate-400">{actividadSeleccionada.puntajeMaximo} pts</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">{actividadSeleccionada.nombre}</h2>
                    <p className="text-slate-500 text-sm mt-1 line-clamp-2">{actividadSeleccionada.descripcion}</p>
                    <div className="flex flex-wrap gap-4 mt-4 text-sm">
                        <span className="text-slate-500"><strong className="text-emerald-600">{entregasActividad.length}</strong> / {estudiantes.length} entregaron</span>
                        <span className="text-slate-500"><strong className="text-blue-600">{entregasActividad.filter(e => e.estado === 'revisada').length}</strong> revisadas</span>
                        <span className="text-slate-500 ml-auto">Entrega: <strong>{actividadSeleccionada.fechaEntrega}</strong></span>
                    </div>
                </div>
            </div>

            {/* Filtros y búsqueda */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Buscar estudiante..."
                        value={busqueda}
                        onChange={e => setBusqueda(e.target.value)}
                        className="w-full pl-9 pr-4 h-10 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                </div>
                <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
                    {[
                        { val: 'todas', label: 'Todas' },
                        { val: 'pendientes', label: 'Sin entregar' },
                        { val: 'entregadas', label: 'Entregadas' },
                        { val: 'revisadas', label: 'Revisadas' },
                    ].map(({ val, label }) => (
                        <button key={val} onClick={() => setFiltro(val as Filtro)}
                            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${filtro === val ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Lista de estudiantes */}
            <div className="space-y-3">
                {filtrados.map(est => (
                    <div key={est.id} className={`bg-white border rounded-2xl overflow-hidden shadow-sm transition-all ${est.entrega ? 'border-slate-100' : 'border-red-100 bg-red-50/30'}`}>
                        {/* Fila resumen */}
                        <div className="flex items-center gap-4 p-4">
                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 ${est.entrega ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-400'}`}>
                                {est.nombre[0]}{est.apellido[0]}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-slate-800 text-sm">{est.apellido}, {est.nombre}</p>
                                <p className="text-xs text-slate-400">{est.matricula}</p>
                            </div>
                            {est.entrega ? (
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    {est.entrega.estado === 'revisada' && est.entrega.calificacion !== undefined && (
                                        <span className={`font-bold text-sm ${est.entrega.calificacion >= 70 ? 'text-emerald-600' : est.entrega.calificacion >= 60 ? 'text-amber-600' : 'text-red-500'}`}>
                                            {est.entrega.calificacion} pts
                                        </span>
                                    )}
                                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${est.entrega.estado === 'revisada' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                        {est.entrega.estado === 'revisada' ? '✓ Revisada' : '📬 Sin revisar'}
                                    </span>
                                    <button
                                        onClick={() => setEntregaExpandida(entregaExpandida === est.entrega!.id ? null : est.entrega!.id)}
                                        className="text-slate-400 hover:text-blue-500 transition-colors"
                                    >
                                        {entregaExpandida === est.entrega?.id
                                            ? <ChevronUp className="w-4 h-4" />
                                            : <ChevronDown className="w-4 h-4" />}
                                    </button>
                                </div>
                            ) : (
                                <span className="text-xs font-semibold text-red-500 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full flex-shrink-0">
                                    No entregó
                                </span>
                            )}
                        </div>

                        {/* Detalle expandido */}
                        {est.entrega && entregaExpandida === est.entrega.id && (
                            <div className="border-t border-slate-100 p-5 space-y-4">
                                {/* Respuesta del estudiante */}
                                <div>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Respuesta del estudiante</p>
                                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{est.entrega.contenido}</p>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        Enviada: {new Date(est.entrega.fechaEntrega).toLocaleString('es-DO', { dateStyle: 'medium', timeStyle: 'short' })}
                                    </p>
                                </div>

                                {/* Feedback previo si existe */}
                                {est.entrega.feedback && est.entrega.estado === 'revisada' && (
                                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                                        <p className="text-xs font-bold text-blue-600 mb-1 flex items-center gap-1">
                                            <MessageSquare className="w-3 h-3" />RETROALIMENTACIÓN ENVIADA
                                        </p>
                                        <p className="text-sm text-blue-800 leading-relaxed">{est.entrega.feedback}</p>
                                    </div>
                                )}

                                {/* Formulario de calificación */}
                                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest flex items-center gap-1.5">
                                        <Award className="w-3.5 h-3.5 text-blue-500" />
                                        {est.entrega.estado === 'revisada' ? 'Actualizar calificación' : 'Calificar entrega'}
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="number"
                                            min="0"
                                            max={actividadSeleccionada.puntajeMaximo}
                                            placeholder="Nota"
                                            defaultValue={est.entrega.calificacion ?? ''}
                                            onChange={e => setCalificacion(prev => ({ ...prev, [est.entrega!.id]: e.target.value }))}
                                            className="w-24 h-10 text-center font-bold text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
                                        />
                                        <span className="text-sm text-slate-400">/ {actividadSeleccionada.puntajeMaximo} pts</span>
                                    </div>
                                    <textarea
                                        placeholder="Retroalimentación para el estudiante (opcional)..."
                                        defaultValue={est.entrega.feedback || ''}
                                        onChange={e => setFeedback(prev => ({ ...prev, [est.entrega!.id]: e.target.value }))}
                                        className="w-full min-h-[80px] bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-none transition-all"
                                    />
                                    <button
                                        onClick={() => handleCalificar(est.entrega!.id)}
                                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors shadow-sm"
                                    >
                                        <Send className="w-4 h-4" />
                                        {est.entrega.estado === 'revisada' ? 'Actualizar' : 'Enviar calificación'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}

                {filtrados.length === 0 && (
                    <div className="text-center py-12 text-slate-400 bg-white border border-slate-100 rounded-2xl shadow-sm">
                        <Users className="w-10 h-10 mx-auto mb-2 opacity-30" />
                        <p className="font-medium text-sm">No hay resultados para este filtro.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
