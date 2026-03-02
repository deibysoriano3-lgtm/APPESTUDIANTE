import { useState, useCallback, useEffect } from 'react';
import type { SesionEstudiante } from '@/types';

const SESSION_KEY = 'gestion-educativa-sesion-estudiante';
const STORAGE_KEY = 'gestion-educativa-estudiantes';

export const useAuthEstudiante = () => {
    const [sesion, setSesion] = useState<SesionEstudiante | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Restaurar sesión guardada al recargar
    useEffect(() => {
        const stored = sessionStorage.getItem(SESSION_KEY);
        if (stored) {
            try {
                setSesion(JSON.parse(stored));
            } catch {
                sessionStorage.removeItem(SESSION_KEY);
            }
        }
        setLoading(false);
    }, []);

    const login = useCallback((matricula: string, password: string): boolean => {
        setError(null);

        if (!matricula.trim() || !password.trim()) {
            setError('Por favor ingrese su matrícula y contraseña.');
            return false;
        }

        // Leer estudiantes desde localStorage
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            setError('No hay estudiantes registrados en el sistema.');
            return false;
        }

        let estudiantes: any[] = [];
        try {
            estudiantes = JSON.parse(stored);
        } catch {
            setError('Error al leer los datos del sistema.');
            return false;
        }

        const estudiante = estudiantes.find(
            (e: any) => e.matricula.trim().toLowerCase() === matricula.trim().toLowerCase()
        );

        if (!estudiante) {
            setError('Matrícula no encontrada. Consulte a su docente.');
            return false;
        }

        // Contraseña por defecto = matrícula. Si tiene password definida, usar esa.
        const passwordValida = estudiante.password || estudiante.matricula;
        if (password !== passwordValida) {
            setError('Contraseña incorrecta. Por defecto su contraseña es su matrícula.');
            return false;
        }

        const nuevaSesion: SesionEstudiante = {
            estudianteId: estudiante.id,
            nombre: estudiante.nombre,
            apellido: estudiante.apellido,
            matricula: estudiante.matricula,
            curso: estudiante.curso,
            moduloId: estudiante.moduloId,
            loginAt: new Date().toISOString(),
        };

        setSesion(nuevaSesion);
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(nuevaSesion));
        return true;
    }, []);

    const logout = useCallback(() => {
        setSesion(null);
        sessionStorage.removeItem(SESSION_KEY);
        setError(null);
    }, []);

    const clearError = useCallback(() => setError(null), []);

    return { sesion, error, loading, login, logout, clearError };
};
