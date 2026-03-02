import { useState } from 'react';
import { GraduationCap, BookOpen, ShieldCheck, Users, ArrowRight } from 'lucide-react';

interface Props {
    onSeleccionarDocente: () => void;
    onSeleccionarEstudiante: () => void;
}

export const SeleccionRol = ({ onSeleccionarDocente, onSeleccionarEstudiante }: Props) => {
    const [hoveredCard, setHoveredCard] = useState<'docente' | 'estudiante' | null>(null);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
            {/* Animated blobs */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-blue-700 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" />
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-700 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '1.5s' }} />

            <div className="relative text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-5 shadow-2xl shadow-blue-500/30">
                    <GraduationCap className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-2">Sistema de Gestión Educativa</h1>
                <p className="text-slate-400 text-lg">Selecciona cómo deseas ingresar</p>
                <p className="text-slate-600 text-sm mt-1">MINISTERIO DE EDUCACIÓN TÉCNICO PROFESIONAL</p>
            </div>

            <div className="relative flex flex-col sm:flex-row gap-6 w-full max-w-2xl px-4">
                {/* Docente card */}
                <button
                    onClick={onSeleccionarDocente}
                    onMouseEnter={() => setHoveredCard('docente')}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`flex-1 group cursor-pointer backdrop-blur-xl border rounded-3xl p-8 text-left transition-all duration-300 ${hoveredCard === 'docente'
                            ? 'bg-white/15 border-blue-400/50 scale-105 shadow-2xl shadow-blue-500/20'
                            : 'bg-white/8 border-white/15 hover:bg-white/12'
                        }`}
                >
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-all duration-300 ${hoveredCard === 'docente'
                            ? 'bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/40'
                            : 'bg-blue-900/50 border border-blue-700/40'
                        }`}>
                        <ShieldCheck className="w-7 h-7 text-blue-300" />
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">Portal Docente</h2>
                    <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                        Gestión de módulos, estudiantes, calificaciones y actividades académicas.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                        {['Calificaciones', 'Estudiantes', 'Módulos', 'Planes'].map(tag => (
                            <span key={tag} className="text-xs bg-blue-900/40 text-blue-300 border border-blue-700/30 rounded-full px-3 py-1">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <div className={`flex items-center gap-2 font-semibold text-sm transition-colors ${hoveredCard === 'docente' ? 'text-blue-400' : 'text-slate-500'
                        }`}>
                        Acceder como Docente
                        <ArrowRight className={`w-4 h-4 transition-transform ${hoveredCard === 'docente' ? 'translate-x-1' : ''}`} />
                    </div>
                </button>

                {/* Divisor "ó" en mobile */}
                <div className="flex sm:flex-col items-center justify-center">
                    <div className="flex-1 h-px sm:h-full sm:w-px bg-white/10" />
                    <span className="mx-3 sm:my-3 text-slate-600 text-sm font-medium">ó</span>
                    <div className="flex-1 h-px sm:h-full sm:w-px bg-white/10" />
                </div>

                {/* Estudiante card */}
                <button
                    onClick={onSeleccionarEstudiante}
                    onMouseEnter={() => setHoveredCard('estudiante')}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`flex-1 group cursor-pointer backdrop-blur-xl border rounded-3xl p-8 text-left transition-all duration-300 ${hoveredCard === 'estudiante'
                            ? 'bg-white/15 border-indigo-400/50 scale-105 shadow-2xl shadow-indigo-500/20'
                            : 'bg-white/8 border-white/15 hover:bg-white/12'
                        }`}
                >
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-all duration-300 ${hoveredCard === 'estudiante'
                            ? 'bg-gradient-to-br from-indigo-500 to-violet-700 shadow-lg shadow-indigo-500/40'
                            : 'bg-indigo-900/50 border border-indigo-700/40'
                        }`}>
                        <Users className="w-7 h-7 text-indigo-300" />
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">Portal Estudiantil</h2>
                    <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                        Accede a tus actividades, entrega trabajos y consulta tus calificaciones.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                        {['Actividades', 'Entregas', 'Calificaciones', 'Módulo'].map(tag => (
                            <span key={tag} className="text-xs bg-indigo-900/40 text-indigo-300 border border-indigo-700/30 rounded-full px-3 py-1">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <div className={`flex items-center gap-2 font-semibold text-sm transition-colors ${hoveredCard === 'estudiante' ? 'text-indigo-400' : 'text-slate-500'
                        }`}>
                        Acceder como Estudiante
                        <ArrowRight className={`w-4 h-4 transition-transform ${hoveredCard === 'estudiante' ? 'translate-x-1' : ''}`} />
                    </div>
                </button>
            </div>

            <p className="relative text-slate-700 text-xs mt-10">© 2025 Sistema de Gestión Educativa</p>
        </div>
    );
};
