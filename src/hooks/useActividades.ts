import { useState, useEffect, useCallback, useRef } from 'react';
import type { Actividad } from '@/types';

const STORAGE_KEY = 'gestion-educativa-actividades-custom';

export const useActividades = () => {
    const [actividadesCustom, setActividadesCustom] = useState<Actividad[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) {
                    setActividadesCustom(parsed);
                }
            } catch { /* noop */ }
        }
        setIsInitialized(true);
    }, []);

    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(actividadesCustom));
        }
    }, [actividadesCustom, isInitialized]);

    const agregarActividad = useCallback((
        moduloId: string,
        datos: Omit<Actividad, 'id'>
    ) => {
        const id = `act-custom-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
        const nueva: Actividad & { moduloId: string } = { id, moduloId, ...datos };
        setActividadesCustom(prev => [...prev, nueva as any]);
        return { id, ...datos };
    }, []);

    const eliminarActividad = useCallback((actividadId: string) => {
        setActividadesCustom(prev => prev.filter(a => a.id !== actividadId));
    }, []);

    const getActividadesDeModulo = useCallback((moduloId: string): Actividad[] => {
        return actividadesCustom.filter((a: any) => a.moduloId === moduloId);
    }, [actividadesCustom]);

    return { actividadesCustom, agregarActividad, eliminarActividad, getActividadesDeModulo };
};
