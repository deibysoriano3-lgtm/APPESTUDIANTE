import { useState } from 'react';
import {
    Database, Plus, Trash2, Search, Filter,
    CheckCircle2, AlertCircle, HelpCircle,
    ArrowLeft, ChevronRight, FileCode, Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import type { Pregunta, ResultadoAprendizaje, TipoPregunta } from '@/types';

interface Props {
    preguntas: Pregunta[];
    resultadosAprendizaje: ResultadoAprendizaje[];
    onGuardar: (p: Pregunta) => void;
    onEliminar: (id: string) => void;
    onVolver: () => void;
}

export const BancoPreguntasView = ({
    preguntas, resultadosAprendizaje, onGuardar, onEliminar, onVolver
}: Props) => {
    const [filtroRA, setFiltroRA] = useState<string>('todos');
    const [busqueda, setBusqueda] = useState('');
    const [mostrandoForm, setMostrandoForm] = useState(false);

    // Estado para nueva pregunta
    const [nuevaPregunta, setNuevaPregunta] = useState<Partial<Pregunta>>({
        tipo: 'opcion-multiple',
        enunciado: '',
        raId: resultadosAprendizaje[0]?.id || '',
        opciones: [
            { id: '1', texto: '', esCorrecta: false },
            { id: '2', texto: '', esCorrecta: false },
        ],
        puntaje: 5
    });

    const preguntasFiltradas = preguntas.filter(p => {
        const matchRA = filtroRA === 'todos' || p.raId === filtroRA;
        const matchBusqueda = p.enunciado.toLowerCase().includes(busqueda.toLowerCase());
        return matchRA && matchBusqueda;
    });

    const handleAddOpcion = () => {
        setNuevaPregunta(prev => ({
            ...prev,
            opciones: [...(prev.opciones || []), { id: Date.now().toString(), texto: '', esCorrecta: false }]
        }));
    };

    const handleActualizarOpcion = (id: string, texto: string, esCorrecta: boolean) => {
        setNuevaPregunta(prev => ({
            ...prev,
            opciones: prev.opciones?.map(opt =>
                opt.id === id ? { ...opt, texto, esCorrecta: prev.tipo === 'opcion-multiple' ? esCorrecta : opt.id === id } :
                    (prev.tipo === 'opcion-multiple' ? opt : { ...opt, esCorrecta: false })
            )
        }));
    };

    const handleGuardar = () => {
        if (!nuevaPregunta.enunciado || !nuevaPregunta.raId) return;

        onGuardar({
            ...nuevaPregunta,
            id: Date.now().toString(),
        } as Pregunta);

        setMostrandoForm(false);
        setNuevaPregunta({
            tipo: 'opcion-multiple',
            enunciado: '',
            raId: filtroRA !== 'todos' ? filtroRA : resultadosAprendizaje[0]?.id,
            opciones: [
                { id: '1', texto: '', esCorrecta: false },
                { id: '2', texto: '', esCorrecta: false },
            ],
            puntaje: 5
        });
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" onClick={onVolver} className="rounded-xl">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                            <Database className="w-8 h-8 text-blue-600" />
                            Banco de Preguntas
                        </h2>
                        <p className="text-slate-500">Gestiona reactivos técnicos para tus resultados de aprendizaje</p>
                    </div>
                </div>
                <Button
                    onClick={() => setMostrandoForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 shadow-lg shadow-blue-200"
                >
                    <Plus className="w-4 h-4 mr-2" />Nueva Pregunta
                </Button>
            </div>

            {/* Filtros */}
            <Card className="border-slate-100 shadow-sm bg-white/50 backdrop-blur-sm">
                <CardContent className="p-4 flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            placeholder="Buscar en el banco..."
                            className="pl-10 rounded-xl bg-white"
                            value={busqueda}
                            onChange={e => setBusqueda(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-slate-400" />
                        <select
                            className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
                            value={filtroRA}
                            onChange={e => setFiltroRA(e.target.value)}
                        >
                            <option value="todos">Todos los RAs</option>
                            {resultadosAprendizaje.map(ra => (
                                <option key={ra.id} value={ra.id}>{ra.codigo} - {ra.nombre}</option>
                            ))}
                        </select>
                    </div>
                </CardContent>
            </Card>

            {/* Listado */}
            <div className="grid grid-cols-1 gap-4">
                {preguntasFiltradas.length > 0 ? (
                    preguntasFiltradas.map(p => (
                        <Card key={p.id} className="border-slate-100 hover:border-blue-200 transition-all group overflow-hidden">
                            <CardContent className="p-5">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100 rounded-lg">
                                                {resultadosAprendizaje.find(ra => ra.id === p.raId)?.codigo}
                                            </Badge>
                                            <Badge className="bg-slate-100 text-slate-600 border-none capitalize rounded-lg">
                                                {p.tipo.replace('-', ' ')}
                                            </Badge>
                                            <span className="text-xs font-bold text-slate-400">{p.puntaje} pts</span>
                                        </div>
                                        <h4 className="text-slate-800 font-semibold leading-relaxed">
                                            {p.enunciado}
                                        </h4>

                                        {p.opciones && (
                                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                                {p.opciones.map(opt => (
                                                    <div
                                                        key={opt.id}
                                                        className={`text-sm py-2 px-3 rounded-xl border flex items-center justify-between ${opt.esCorrecta
                                                                ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                                                                : 'bg-slate-50 border-slate-100 text-slate-500'
                                                            }`}
                                                    >
                                                        <span>{opt.texto}</span>
                                                        {opt.esCorrecta && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => onEliminar(p.id)}
                                        className="text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100 rounded-xl"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                        <HelpCircle className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <h3 className="text-slate-400 font-medium">No se encontraron preguntas en este RA</h3>
                        <p className="text-slate-300 text-sm">Prueba ajustando los filtros o crea una nueva pregunta</p>
                    </div>
                )}
            </div>

            {/* Modal de Creación (Formulario Flotante) */}
            {mostrandoForm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in zoom-in duration-300">
                    <Card className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border-none">
                        <CardHeader className="bg-slate-50 border-b border-slate-100">
                            <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle>Nueva Pregunta Técnica</CardTitle>
                                    <CardDescription>Añade un reactivo al banco de preguntas</CardDescription>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => setMostrandoForm(false)} className="rounded-full">
                                    <ArrowLeft className="w-4 h-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">RA / Competencia</label>
                                    <select
                                        className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
                                        value={nuevaPregunta.raId}
                                        onChange={e => setNuevaPregunta(prev => ({ ...prev, raId: e.target.value }))}
                                    >
                                        {resultadosAprendizaje.map(ra => (
                                            <option key={ra.id} value={ra.id}>{ra.codigo} - {ra.nombre}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Tipo de Pregunta</label>
                                    <div className="flex gap-2">
                                        {(['opcion-multiple', 'verdadero-falso'] as TipoPregunta[]).map(tipo => (
                                            <button
                                                key={tipo}
                                                onClick={() => setNuevaPregunta(prev => ({ ...prev, tipo }))}
                                                className={`flex-1 h-11 rounded-xl text-xs font-bold border transition-all ${nuevaPregunta.tipo === tipo
                                                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200'
                                                        : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
                                                    }`}
                                            >
                                                {tipo === 'opcion-multiple' ? 'Múltiple' : 'V/F'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Enunciado / Pregunta</label>
                                <textarea
                                    className="w-full min-h-[80px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none resize-none"
                                    placeholder="Ej: ¿Cuál es la función principal de un multímetro?"
                                    value={nuevaPregunta.enunciado}
                                    onChange={e => setNuevaPregunta(prev => ({ ...prev, enunciado: e.target.value }))}
                                />
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Opciones y Respuesta</label>
                                    {nuevaPregunta.tipo === 'opcion-multiple' && (
                                        <Button variant="ghost" size="sm" onClick={handleAddOpcion} className="text-blue-600 h-7 text-xs hover:bg-blue-50 rounded-lg">
                                            <Plus className="w-3 h-3 mr-1" />Añadir Opción
                                        </Button>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    {nuevaPregunta.opciones?.map((opt, idx) => (
                                        <div key={opt.id} className="flex gap-2 items-center">
                                            <div className="flex-1 relative">
                                                <input
                                                    className="w-full h-10 rounded-xl border border-slate-200 bg-white pl-4 pr-10 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
                                                    value={opt.texto}
                                                    onChange={e => handleActualizarOpcion(opt.id, e.target.value, opt.esCorrecta)}
                                                    placeholder={`Opción ${idx + 1}...`}
                                                />
                                                {opt.esCorrecta && <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 animate-in zoom-in" />}
                                            </div>
                                            <Button
                                                variant={opt.esCorrecta ? 'default' : 'outline'}
                                                onClick={() => handleActualizarOpcion(opt.id, opt.texto, !opt.esCorrecta)}
                                                className={`h-10 w-10 p-0 rounded-xl transition-all ${opt.esCorrecta ? 'bg-emerald-500 hover:bg-emerald-600' : 'hover:border-emerald-200 hover:bg-emerald-50'
                                                    }`}
                                            >
                                                {opt.esCorrecta ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-4 h-4 rounded-full border-2 border-slate-300" />}
                                            </Button>
                                            {nuevaPregunta.tipo === 'opcion-multiple' && nuevaPregunta.opciones && nuevaPregunta.opciones.length > 2 && (
                                                <Button
                                                    variant="ghost" size="icon"
                                                    onClick={() => setNuevaPregunta(prev => ({ ...prev, opciones: prev.opciones?.filter(o => o.id !== opt.id) }))}
                                                    className="h-10 w-10 p-0 text-slate-300 hover:text-red-500 rounded-xl"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                        <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-2">
                            <Button variant="ghost" onClick={() => setMostrandoForm(false)} className="flex-1 rounded-xl">Cancelar</Button>
                            <Button
                                onClick={handleGuardar}
                                disabled={!nuevaPregunta.enunciado || !nuevaPregunta.opciones?.some(o => o.esCorrecta)}
                                className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-200"
                            >
                                Guardar en Banco
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};
