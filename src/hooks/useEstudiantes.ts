import { useState, useEffect, useCallback, useRef } from 'react';
import type { Estudiante, CalificacionRA, Modulo } from '@/types';
import { TODOS_LOS_MODULOS } from '@/types';

const STORAGE_KEY = 'gestion-educativa-estudiantes';

export const useEstudiantes = () => {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const isInitializing = useRef(false);

  // Cargar estudiantes desde localStorage al iniciar
  useEffect(() => {
    if (isInitialized || isInitializing.current) return;
    isInitializing.current = true;

    const stored = localStorage.getItem(STORAGE_KEY);
    let currentEstudiantes: Estudiante[] = [];

    if (stored) {
      try {
        currentEstudiantes = JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing stored students:', e);
      }
    }

    // Asegurar que estudiantes de prueba existan (Upsert)
    const modulo4to = TODOS_LOS_MODULOS.find(m => m.curso === '4to');
    const modulo5to = TODOS_LOS_MODULOS.find(m => m.curso === '5to');

    let changed = false;

    // Función auxiliar para asegurar estudiante
    const asegurarEstudiante = (matricula: string, data: Partial<Estudiante>) => {
      const index = currentEstudiantes.findIndex(e => e.matricula === matricula);
      if (index === -1) {
        if (data.moduloId) {
          const mod = TODOS_LOS_MODULOS.find(m => m.id === data.moduloId);
          if (mod) {
            currentEstudiantes.push({
              id: `est-sample-${matricula}`,
              nombre: data.nombre || 'Estudiante',
              apellido: data.apellido || 'Prueba',
              matricula: matricula,
              password: data.password || matricula,
              curso: data.curso || '4to' as any,
              moduloId: data.moduloId,
              calificaciones: inicializarCalificaciones(mod),
              fechaRegistro: new Date().toISOString(),
              ...data
            } as Estudiante);
            changed = true;
          }
        }
      } else {
        // Asegurar que el password sea el esperado para las pruebas
        if (data.password && currentEstudiantes[index].password !== data.password) {
          currentEstudiantes[index].password = data.password;
          changed = true;
        }
      }
    };

    if (modulo4to) {
      asegurarEstudiante('EST-4TO-001', { nombre: 'Juan', apellido: 'Pérez', curso: '4to', moduloId: modulo4to.id, password: 'EST-4TO-001' });
      asegurarEstudiante('EST-001', { nombre: 'Daniel', apellido: 'Almonte', curso: '4to', moduloId: modulo4to.id, password: 'EST-001' });
    }

    if (modulo5to) {
      asegurarEstudiante('EST-5TO-001', { nombre: 'María', apellido: 'García', curso: '5to', moduloId: modulo5to.id, password: 'EST-5TO-001' });
    }

    setEstudiantes(currentEstudiantes);
    if (changed) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentEstudiantes));
    }

    setIsInitialized(true);
    isInitializing.current = false;
  }, [isInitialized]);

  // Guardar en localStorage cuando cambien los estudiantes
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estudiantes));
    }
  }, [estudiantes, isInitialized]);

  // Generar ID único
  const generarId = () => {
    return `est-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // Inicializar calificaciones vacías para un módulo
  const inicializarCalificaciones = (modulo: Modulo): CalificacionRA[] => {
    return modulo.resultadosAprendizaje.map(ra => ({
      raId: ra.id,
      raCodigo: ra.codigo,
      raNombre: ra.nombre,
      puntajeMaximo: 100,
      puntajeObtenido: 0,
      porcentaje: ra.porcentaje,
      actividades: [],
      evaluaciones: [],
    }));
  };

  // Agregar estudiante manualmente
  const agregarEstudiante = useCallback((datos: Omit<Estudiante, 'id' | 'calificaciones' | 'fechaRegistro'>) => {
    const modulo = TODOS_LOS_MODULOS.find(m => m.id === datos.moduloId);
    if (!modulo) {
      throw new Error('Módulo no encontrado');
    }

    const nuevoEstudiante: Estudiante = {
      ...datos,
      id: generarId(),
      calificaciones: inicializarCalificaciones(modulo),
      fechaRegistro: new Date().toISOString(),
    };

    setEstudiantes(prev => [...prev, nuevoEstudiante]);
    return nuevoEstudiante;
  }, []);

  // Agregar múltiples estudiantes (desde Excel)
  const agregarEstudiantesBatch = useCallback((listaEstudiantes: Omit<Estudiante, 'id' | 'calificaciones' | 'fechaRegistro'>[]) => {
    const nuevosEstudiantes: Estudiante[] = [];

    for (const datos of listaEstudiantes) {
      const modulo = TODOS_LOS_MODULOS.find(m => m.id === datos.moduloId);
      if (modulo) {
        const nuevoEstudiante: Estudiante = {
          ...datos,
          id: generarId(),
          calificaciones: inicializarCalificaciones(modulo),
          fechaRegistro: new Date().toISOString(),
        };
        nuevosEstudiantes.push(nuevoEstudiante);
      }
    }

    setEstudiantes(prev => [...prev, ...nuevosEstudiantes]);
    return nuevosEstudiantes;
  }, []);

  // Actualizar estudiante
  const actualizarEstudiante = useCallback((id: string, datos: Partial<Estudiante>) => {
    setEstudiantes(prev =>
      prev.map(est =>
        est.id === id ? { ...est, ...datos } : est
      )
    );
  }, []);

  // Eliminar estudiante
  const eliminarEstudiante = useCallback((id: string) => {
    setEstudiantes(prev => prev.filter(est => est.id !== id));
  }, []);

  // Obtener estudiantes por curso y módulo
  const getEstudiantesPorModulo = useCallback((curso: '4to' | '5to', moduloId: string) => {
    return estudiantes.filter(est => est.curso === curso && est.moduloId === moduloId);
  }, [estudiantes]);

  // Obtener estudiante por ID
  const getEstudiantePorId = useCallback((id: string) => {
    return estudiantes.find(est => est.id === id);
  }, [estudiantes]);

  // Actualizar calificación de un RA
  const actualizarCalificacionRA = useCallback((
    estudianteId: string,
    raId: string,
    calificacion: Partial<CalificacionRA>
  ) => {
    setEstudiantes(prev =>
      prev.map(est => {
        if (est.id !== estudianteId) return est;

        return {
          ...est,
          calificaciones: est.calificaciones.map(cal =>
            cal.raId === raId ? { ...cal, ...calificacion } : cal
          )
        };
      })
    );
  }, []);

  // Exportar datos para Excel
  const exportarDatosExcel = useCallback(() => {
    return estudiantes.map(est => ({
      ID: est.id,
      Nombre: est.nombre,
      Apellido: est.apellido,
      Matricula: est.matricula,
      Email: est.email || '',
      Telefono: est.telefono || '',
      FechaNacimiento: est.fechaNacimiento || '',
      Curso: est.curso,
      ModuloID: est.moduloId,
      FechaRegistro: est.fechaRegistro,
    }));
  }, [estudiantes]);

  // Limpiar todos los datos
  const limpiarTodosLosDatos = useCallback(() => {
    if (confirm('¿Está seguro de eliminar TODOS los estudiantes? Esta acción no se puede deshacer.')) {
      setEstudiantes([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  return {
    estudiantes,
    loading: !isInitialized,
    isInitialized,
    agregarEstudiante,
    agregarEstudiantesBatch,
    actualizarEstudiante,
    eliminarEstudiante,
    getEstudiantesPorModulo,
    getEstudiantePorId,
    actualizarCalificacionRA,
    exportarDatosExcel,
    limpiarTodosLosDatos,
  };
};
