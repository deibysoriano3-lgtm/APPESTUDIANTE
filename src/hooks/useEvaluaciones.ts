import { useState, useEffect, useCallback, useRef } from 'react';
import type { Evaluacion } from '@/types';

const STORAGE_KEY = 'gestion-educativa-evaluaciones-custom';

export const useEvaluaciones = () => {
    const [evaluacionesCustom, setEvaluacionesCustom] = useState<Evaluacion[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const firstRender = useRef(true);

    // Cargar inicial
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) {
                    setEvaluacionesCustom(parsed);
                }
            } catch (e) {
                console.error("Error parsing evaluations:", e);
            }
        }
        setIsInitialized(true);
    }, []);

    // Guardar solo cuando cambia después de la inicialización
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(evaluacionesCustom));
        }
    }, [evaluacionesCustom, isInitialized]);

    const agregarEvaluacion = useCallback((
        moduloId: string,
        datos: Omit<Evaluacion, 'id'>
    ) => {
        const id = `ev-custom-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
        const nueva: Evaluacion & { moduloId: string } = { ...datos, id, moduloId } as any;
        setEvaluacionesCustom(prev => [...prev, nueva as any]);
        return nueva;
    }, []);

    const eliminarEvaluacion = useCallback((evaluacionId: string) => {
        setEvaluacionesCustom(prev => prev.filter(e => e.id !== evaluacionId));
    }, []);

    const getEvaluacionesDeModulo = useCallback((moduloId: string): Evaluacion[] => {
        return evaluacionesCustom.filter((e: any) => e.moduloId === moduloId);
    }, [evaluacionesCustom]);

    return { evaluacionesCustom, agregarEvaluacion, eliminarEvaluacion, getEvaluacionesDeModulo, isInitialized };
};
