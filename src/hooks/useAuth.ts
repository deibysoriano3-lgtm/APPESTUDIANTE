import { useState, useCallback, useEffect } from 'react';

const SESSION_KEY = 'gestion-educativa-sesion';
const STORAGE_KEY = 'gestion-educativa-estudiantes';

// Credencial del docente por defecto (puede guardarse en localStorage para cambiarla)
const DOCENTE_KEY = 'gestion-educativa-docente-cred';
const DEFAULT_DOCENTE = { usuario: 'docente', password: 'docente' };

export type RolSesion = 'docente' | 'estudiante';

export interface SesionActiva {
    rol: RolSesion;
    // Campos del estudiante (solo si rol === 'estudiante')
    estudianteId?: string;
    nombre: string;
    apellido: string;
    identificador: string; // matrícula para estudiante, usuario para docente
    curso?: '4to' | '5to';
    moduloId?: string;
    loginAt: string;
}

export const useAuth = () => {
    const [sesion, setSesion] = useState<SesionActiva | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Asegurar credenciales del docente en localStorage
    useEffect(() => {
        if (!localStorage.getItem(DOCENTE_KEY)) {
            localStorage.setItem(DOCENTE_KEY, JSON.stringify(DEFAULT_DOCENTE));
        }
    }, []);

    // Restaurar sesión
    useEffect(() => {
        const stored = sessionStorage.getItem(SESSION_KEY);
        if (stored) {
            try { setSesion(JSON.parse(stored)); } catch { sessionStorage.removeItem(SESSION_KEY); }
        }
        setLoading(false);
    }, []);

    const login = useCallback((usuario: string, password: string): boolean => {
        setError(null);
        if (!usuario.trim() || !password.trim()) {
            setError('Ingresa tu usuario/matrícula y contraseña.');
            return false;
        }

        // --- Verificar si es docente ---
        const docenteCred = JSON.parse(localStorage.getItem(DOCENTE_KEY) || JSON.stringify(DEFAULT_DOCENTE));
        if (
            usuario.trim().toLowerCase() === docenteCred.usuario.toLowerCase() &&
            password === docenteCred.password
        ) {
            const nueva: SesionActiva = {
                rol: 'docente',
                nombre: 'Docente',
                apellido: '',
                identificador: docenteCred.usuario,
                loginAt: new Date().toISOString(),
            };
            setSesion(nueva);
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(nueva));
            return true;
        }

        // --- Verificar si es estudiante ---
        const estudiantesRaw = localStorage.getItem(STORAGE_KEY);
        if (!estudiantesRaw) {
            setError('Usuario o contraseña incorrectos.');
            return false;
        }
        let estudiantes: any[] = [];
        try { estudiantes = JSON.parse(estudiantesRaw); } catch { /* noop */ }

        const est = estudiantes.find(
            (e: any) => e.matricula.trim().toLowerCase() === usuario.trim().toLowerCase()
        );
        if (!est) {
            setError('Usuario o contraseña incorrectos.');
            return false;
        }
        const pwValida = est.password || est.matricula;
        if (password !== pwValida) {
            setError('Usuario o contraseña incorrectos.');
            return false;
        }

        const nueva: SesionActiva = {
            rol: 'estudiante',
            estudianteId: est.id,
            nombre: est.nombre,
            apellido: est.apellido,
            identificador: est.matricula,
            curso: est.curso,
            moduloId: est.moduloId,
            loginAt: new Date().toISOString(),
        };
        setSesion(nueva);
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(nueva));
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
