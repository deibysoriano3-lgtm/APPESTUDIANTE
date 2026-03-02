import { useState, useEffect } from 'react';
import type { Pregunta } from '@/types';

const STORAGE_KEY = 'edu-portal-banco-preguntas';

export const useBancoPreguntas = () => {
    const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setPreguntas(parsed);
                } else {
                    cargarSemilla();
                }
            } catch (e) {
                console.error('Error parsing question bank:', e);
                cargarSemilla();
            }
        } else {
            cargarSemilla();
        }
        setLoading(false);
    }, []);

    const cargarSemilla = () => {
        const iniciales: Pregunta[] = [
            // --- Fundamentos de Electrónica (mod-elec-001) ---
            {
                id: 'q-elec-01', raId: 'ra-elec-01', tipo: 'opcion-multiple',
                enunciado: '¿Cuál de los siguientes componentes se utiliza principalmente para almacenar carga eléctrica temporalmente?',
                opciones: [
                    { id: 'opt1', texto: 'Resistencia', esCorrecta: false },
                    { id: 'opt2', texto: 'Capacitor', esCorrecta: true },
                    { id: 'opt3', texto: 'Inductor', esCorrecta: false },
                    { id: 'opt4', texto: 'Diodo', esCorrecta: false }
                ],
                puntaje: 5
            },
            {
                id: 'q-elec-02', raId: 'ra-elec-02', tipo: 'verdadero-falso',
                enunciado: 'La Ley de Ohm establece que el Voltaje es igual a la Resistencia dividida entre la Intensidad (V = R / I).',
                opciones: [
                    { id: 'v', texto: 'Verdadero', esCorrecta: false },
                    { id: 'f', texto: 'Falso', esCorrecta: true }
                ],
                puntaje: 5
            },
            {
                id: 'q-elec-03', raId: 'ra-elec-02', tipo: 'opcion-multiple',
                enunciado: 'En un circuito en serie, ¿cómo se comporta la Intensidad de corriente total?',
                opciones: [
                    { id: 'a', texto: 'Se divide entre los componentes', esCorrecta: false },
                    { id: 'b', texto: 'Es la misma en todos los puntos del circuito', esCorrecta: true },
                    { id: 'c', texto: 'Aumenta con cada resistencia añadida', esCorrecta: false },
                    { id: 'd', texto: 'Se anula al llegar al final', esCorrecta: false }
                ],
                puntaje: 10
            },
            {
                id: 'q-elec-04', raId: 'ra-elec-04', tipo: 'opcion-multiple',
                enunciado: '¿Qué lenguaje es el más común para programar microcontroladores como Arduino?',
                opciones: [
                    { id: 'a', texto: 'Python', esCorrecta: false },
                    { id: 'b', texto: 'C/C++', esCorrecta: true },
                    { id: 'c', texto: 'JavaScript', esCorrecta: false },
                    { id: 'd', texto: 'HTML', esCorrecta: false }
                ],
                puntaje: 5
            },
            {
                id: 'q-asist-01', raId: 'ra-asist-01', tipo: 'opcion-multiple',
                enunciado: 'Al recibir un reporte de falla, ¿cuál es el primer paso recomendado según el protocolo de atención?',
                opciones: [
                    { id: 'a', texto: 'Desarmar el equipo inmediatamente', esCorrecta: false },
                    { id: 'b', texto: 'Entrevistar al usuario y verificar los datos del reporte', esCorrecta: true },
                    { id: 'c', texto: 'Formatear el sistema operativo', esCorrecta: false },
                    { id: 'd', texto: 'Cambiar la fuente de poder', esCorrecta: false }
                ],
                puntaje: 5
            },
            {
                id: 'q-asist-02', raId: 'ra-asist-03', tipo: 'verdadero-falso',
                enunciado: 'Un "Ticket de Soporte" debe cerrarse solamente cuando el usuario confirma que la solución es satisfactoria.',
                opciones: [
                    { id: 'v', texto: 'Verdadero', esCorrecta: true },
                    { id: 'f', texto: 'Falso', esCorrecta: false }
                ],
                puntaje: 5
            },
            {
                id: 'q-rep-01', raId: 'ra-rep-02', tipo: 'opcion-multiple',
                enunciado: '¿Qué herramienta de software se utiliza comúnmente para verificar la integridad del sistema de archivos en Windows?',
                opciones: [
                    { id: 'a', texto: 'Paint', esCorrecta: false },
                    { id: 'b', texto: 'CHKDSK', esCorrecta: true },
                    { id: 'c', texto: 'Notepad', esCorrecta: false },
                    { id: 'd', texto: 'Calculator', esCorrecta: false }
                ],
                puntaje: 5
            }
        ];
        setPreguntas(iniciales);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(iniciales));
    };

    const guardarPregunta = (nueva: Pregunta) => {
        setPreguntas(prev => {
            const actualizadas = [...prev, nueva];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(actualizadas));
            return actualizadas;
        });
    };

    const eliminarPregunta = (id: string) => {
        setPreguntas(prev => {
            const filtradas = prev.filter(p => p.id !== id);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(filtradas));
            return filtradas;
        });
    };

    const getPreguntasPorRA = (raId: string) => {
        return preguntas.filter(p => p.raId === raId);
    };

    return {
        preguntas,
        loading,
        guardarPregunta,
        eliminarPregunta,
        getPreguntasPorRA,
        resetBanco: cargarSemilla
    };
};
