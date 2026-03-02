import { useState, useEffect, useCallback } from 'react';
import type { EntregaActividad } from '@/types';

const STORAGE_KEY = 'gestion-educativa-entregas';
const BORRADORES_KEY = 'gestion-educativa-borradores';

export const useEntregas = () => {
    const [entregas, setEntregas] = useState<EntregaActividad[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try { setEntregas(JSON.parse(stored)); } catch { /* noop */ }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entregas));
    }, [entregas]);

    // ── CRUD Entregas ───────────────────────────────────────
    const agregarEntrega = useCallback((
        estudianteId: string,
        actividadId: string,
        moduloId: string,
        contenido: string
    ) => {
        const id = `entrega-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
        const nueva: EntregaActividad = {
            id,
            estudianteId,
            actividadId,
            moduloId,
            contenido,
            fechaEntrega: new Date().toISOString(),
            estado: 'enviada',
        };
        setEntregas(prev => {
            const sinDuplicado = prev.filter(
                e => !(e.estudianteId === estudianteId && e.actividadId === actividadId)
            );
            return [...sinDuplicado, nueva];
        });
        // Limpiar borrador al entregar
        eliminarBorrador(estudianteId, actividadId);
        return nueva;
    }, []);

    const getEntregaPorActividad = useCallback((
        estudianteId: string,
        actividadId: string
    ): EntregaActividad | undefined => {
        return entregas.find(
            e => e.estudianteId === estudianteId && e.actividadId === actividadId
        );
    }, [entregas]);

    const getEntregasPorEstudiante = useCallback((estudianteId: string) => {
        return entregas.filter(e => e.estudianteId === estudianteId);
    }, [entregas]);

    const getEntregasPorActividad = useCallback((actividadId: string, moduloId: string) => {
        return entregas.filter(e => e.actividadId === actividadId && e.moduloId === moduloId);
    }, [entregas]);

    const getEntregasPorModulo = useCallback((moduloId: string) => {
        return entregas.filter(e => e.moduloId === moduloId);
    }, [entregas]);

    // ── Feedback y calificación (docente) ──────────────────
    const calificarEntrega = useCallback((
        entregaId: string,
        calificacion: number,
        feedback: string
    ) => {
        setEntregas(prev => prev.map(e =>
            e.id === entregaId
                ? { ...e, calificacion, feedback, estado: 'revisada' as const }
                : e
        ));
    }, []);

    // ── Borradores (autoguardado estudiante) ───────────────
    const guardarBorrador = useCallback((
        estudianteId: string,
        actividadId: string,
        contenido: string
    ) => {
        const key = `${BORRADORES_KEY}-${estudianteId}-${actividadId}`;
        if (contenido.trim()) {
            localStorage.setItem(key, JSON.stringify({ contenido, savedAt: new Date().toISOString() }));
        } else {
            localStorage.removeItem(key);
        }
    }, []);

    const getBorrador = useCallback((
        estudianteId: string,
        actividadId: string
    ): { contenido: string; savedAt: string } | null => {
        const key = `${BORRADORES_KEY}-${estudianteId}-${actividadId}`;
        const stored = localStorage.getItem(key);
        if (!stored) return null;
        try { return JSON.parse(stored); } catch { return null; }
    }, []);

    const eliminarBorrador = (estudianteId: string, actividadId: string) => {
        localStorage.removeItem(`${BORRADORES_KEY}-${estudianteId}-${actividadId}`);
    };

    return {
        entregas,
        agregarEntrega,
        getEntregaPorActividad,
        getEntregasPorEstudiante,
        getEntregasPorActividad,
        getEntregasPorModulo,
        calificarEntrega,
        guardarBorrador,
        getBorrador,
    };
};
