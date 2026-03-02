// Tipos principales para el Sistema de Gestión Educativa

// --- Autenticación de Estudiantes ---
export interface SesionEstudiante {
  estudianteId: string;
  nombre: string;
  apellido: string;
  matricula: string;
  curso: '4to' | '5to';
  moduloId: string;
  loginAt: string;
}

// --- Banco de Preguntas ---
export type TipoPregunta = 'opcion-multiple' | 'verdadero-falso' | 'abierta';

export interface OpcionPregunta {
  id: string;
  texto: string;
  esCorrecta: boolean;
}

export interface Pregunta {
  id: string;
  raId: string;
  tipo: TipoPregunta;
  enunciado: string;
  opciones?: OpcionPregunta[]; // Para opcion-multiple y V/F
  respuestaCorrecta?: string; // Para abiertas o referencia
  puntaje: number;
}

// --- Entrega de Actividades ---
export interface EntregaActividad {
  id: string;
  estudianteId: string;
  actividadId: string;
  moduloId: string;
  contenido: string;
  fechaEntrega: string;
  estado: 'enviada' | 'revisada';
  calificacion?: number;
  feedback?: string;
}

export interface Estudiante {
  id: string;
  nombre: string;
  apellido: string;
  matricula: string;
  email?: string;
  telefono?: string;
  fechaNacimiento?: string;
  curso: '4to' | '5to';
  moduloId: string;
  calificaciones: CalificacionRA[];
  fechaRegistro: string;
  password?: string; // Por defecto es la matrícula
}

export interface CalificacionRA {
  raId: string;
  raCodigo: string;
  raNombre: string;
  puntajeMaximo: number;
  puntajeObtenido: number;
  porcentaje: number; // Porcentaje del total del módulo
  actividades: CalificacionActividad[];
  evaluaciones: CalificacionEvaluacion[];
  proyecto?: CalificacionProyecto;
}

export interface CalificacionActividad {
  actividadId: string;
  nombre: string;
  puntajeMaximo: number;
  puntajeObtenido: number;
  fecha: string;
  observaciones?: string;
}

export interface CalificacionEvaluacion {
  evaluacionId: string;
  nombre: string;
  tipo: 'parcial' | 'final' | 'recuperacion';
  puntajeMaximo: number;
  puntajeObtenido: number;
  fecha: string;
}

export interface CalificacionProyecto {
  proyectoId: string;
  nombre: string;
  rubricaId: string;
  puntajeMaximo: number;
  puntajeObtenido: number;
  criterios: CriterioRubricaCalificacion[];
}

export interface CriterioRubricaCalificacion {
  criterioId: string;
  nombre: string;
  puntajeMaximo: number;
  puntajeObtenido: number;
  comentario?: string;
}

export interface ResultadoAprendizaje {
  id: string;
  codigo: string;
  nombre: string;
  descripcion: string;
  porcentaje: number; // Porcentaje del total del módulo (debe sumar 100)
  criteriosEvaluacion: CriterioEvaluacion[];
}

export interface CriterioEvaluacion {
  id: string;
  codigo: string;
  descripcion: string;
}

export interface Actividad {
  id: string;
  nombre: string;
  descripcion: string;
  raId: string;
  puntajeMaximo: number;
  fechaAsignacion: string;
  fechaEntrega: string;
  tipo: 'individual' | 'grupal' | 'practica' | 'investigacion';
}

export interface Evaluacion {
  id: string;
  nombre: string;
  descripcion: string;
  tipo: 'parcial' | 'final' | 'recuperacion';
  raIds: string[]; // Puede evaluar varios RAs
  puntajeMaximo: number;
  fecha: string;
  duracion?: number; // en minutos
  preguntas?: Pregunta[]; // Opcional para evaluaciones estructuradas
}

export interface Proyecto {
  id: string;
  nombre: string;
  descripcion: string;
  raIds: string[];
  rubrica: Rubrica;
  fechaAsignacion: string;
  fechaEntrega: string;
  fases: FaseProyecto[];
}

export interface FaseProyecto {
  id: string;
  nombre: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
  entregables: string[];
}

export interface Rubrica {
  id: string;
  nombre: string;
  descripcion: string;
  criterios: CriterioRubrica[];
  puntajeTotal: number;
}

export interface CriterioRubrica {
  id: string;
  nombre: string;
  descripcion: string;
  puntajeMaximo: number;
  niveles: NivelRubrica[];
}

export interface NivelRubrica {
  id: string;
  nombre: string;
  descripcion: string;
  puntaje: number;
}

export interface PlanClase {
  id: string;
  semana: number;
  fechaInicio: string;
  fechaFin: string;
  tema: string;
  objetivos: string[];
  contenidos: string[];
  actividadesDocente: string[];
  actividadesEstudiante: string[];
  recursos: string[];
  raIds: string[];
  evidencias: string[];
  instrumentosEvaluacion: string[];
}

export interface Modulo {
  id: string;
  codigo: string;
  nombre: string;
  descripcion: string;
  curso: '4to' | '5to';
  duracionHoras: number;
  horasSemana: number;
  resultadosAprendizaje: ResultadoAprendizaje[];
  planClases: PlanClase[];
  actividades: Actividad[];
  evaluaciones: Evaluacion[];
  proyectos: Proyecto[];
}

export interface Curso {
  id: string;
  nombre: string;
  nivel: '4to' | '5to';
  descripcion: string;
  modulos: Modulo[];
}

// Importar contenido generado
import { CONTENIDO_MODULOS } from '@/data/contenidoModulos';

// Datos predefinidos de los módulos según los PDFs

export const MODULOS_4TO: Modulo[] = [
  {
    id: 'mod-elec-001',
    codigo: 'INCO-MF053_3',
    nombre: 'Fundamentos de Electrónica',
    descripcion: 'Aplicar conocimientos y habilidades básicas en electrónica, incluyendo la comprensión de componentes electrónicos, circuitos y principios fundamentales.',
    curso: '4to',
    duracionHoras: 156,
    horasSemana: 4,
    resultadosAprendizaje: [
      {
        id: 'ra-elec-01',
        codigo: 'RA01',
        nombre: 'Identificar componentes electrónicos básicos',
        descripcion: 'Identificar componentes electrónicos básicos y comprender sus características, símbolos, funciones y aplicación en circuitos electrónicos.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce1-1', codigo: 'CE1.1', descripcion: 'Describir características, funciones y aplicaciones de resistencias, capacitores, inductores y semiconductores' },
          { id: 'ce1-2', codigo: 'CE1.2', descripcion: 'Reconocer símbolos eléctricos y valores nominales en diagramas esquemáticos' },
          { id: 'ce1-3', codigo: 'CE1.3', descripcion: 'Identificar visualmente componentes electrónicos comunes' },
        ]
      },
      {
        id: 'ra-elec-02',
        codigo: 'RA02',
        nombre: 'Analizar y diseñar circuitos básicos',
        descripcion: 'Analizar y diseñar circuitos eléctricos básicos aplicando principios de electricidad, leyes eléctricas fundamentales, interpretación de diagramas y normas de seguridad.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce2-1', codigo: 'CE2.1', descripcion: 'Realizar cálculos de resistencia, voltaje y corriente mediante Ley de Ohm' },
          { id: 'ce2-2', codigo: 'CE2.2', descripcion: 'Diseñar circuitos en configuraciones serie, paralelo y mixtas' },
          { id: 'ce2-3', codigo: 'CE2.3', descripcion: 'Interpretar y utilizar diagramas eléctricos' },
        ]
      },
      {
        id: 'ra-elec-03',
        codigo: 'RA03',
        nombre: 'Montar y conectar dispositivos electrónicos',
        descripcion: 'Montar y conectar dispositivos electrónicos aplicando técnicas adecuadas de ensamblaje, uso correcto de herramientas, verificación de conexiones, normas de seguridad.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce3-1', codigo: 'CE3.1', descripcion: 'Ensamblar circuitos electrónicos conforme a diseños establecidos' },
          { id: 'ce3-2', codigo: 'CE3.2', descripcion: 'Realizar conexiones eléctricas de forma limpia, ordenada y segura' },
          { id: 'ce3-3', codigo: 'CE3.3', descripcion: 'Utilizar herramientas manuales y equipos técnicos apropiadamente' },
        ]
      },
      {
        id: 'ra-elec-04',
        codigo: 'RA04',
        nombre: 'Configurar y programar dispositivos electrónicos',
        descripcion: 'Configurar y programar dispositivos electrónicos empleando software especializado, técnicas de programación, integración de sensores y actuadores.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce4-1', codigo: 'CE4.1', descripcion: 'Utilizar software de programación específico para dispositivos electrónicos' },
          { id: 'ce4-2', codigo: 'CE4.2', descripcion: 'Programar microcontroladores para ejecutar tareas automatizadas' },
          { id: 'ce4-3', codigo: 'CE4.3', descripcion: 'Configurar sensores y actuadores para interacción efectiva' },
        ]
      },
      {
        id: 'ra-elec-05',
        codigo: 'RA05',
        nombre: 'Evaluar eficiencia y seguridad de sistemas',
        descripcion: 'Evaluar la eficiencia y seguridad de sistemas electrónicos mediante ejecución de pruebas funcionales, análisis de desempeño energético, detección de fallos.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce5-1', codigo: 'CE5.1', descripcion: 'Realizar pruebas de funcionamiento en sistemas electrónicos completos' },
          { id: 'ce5-2', codigo: 'CE5.2', descripcion: 'Identificar problemas operativos y fallos en componentes' },
          { id: 'ce5-3', codigo: 'CE5.3', descripcion: 'Evaluar eficiencia energética de sistemas electrónicos' },
        ]
      },
    ],
    planClases: CONTENIDO_MODULOS['mod-elec-001'].planClases,
    actividades: CONTENIDO_MODULOS['mod-elec-001'].actividades,
    evaluaciones: CONTENIDO_MODULOS['mod-elec-001'].evaluaciones,
    proyectos: CONTENIDO_MODULOS['mod-elec-001'].proyectos
  },
  {
    id: 'mod-asist-001',
    codigo: 'INCO-MF055_3',
    nombre: 'Asistencia a Servicios Tecnológicos',
    descripcion: 'Resolver incidentes y suplir requerimientos de equipos y servicios informáticos.',
    curso: '4to',
    duracionHoras: 117,
    horasSemana: 3,
    resultadosAprendizaje: [
      {
        id: 'ra-asist-01',
        codigo: 'RA01',
        nombre: 'Asistir usuarios en uso de hardware y software',
        descripcion: 'Asistir los usuarios en el uso de hardware y de software, según los requerimientos de la empresa.',
        porcentaje: 25,
        criteriosEvaluacion: [
          { id: 'ce1-1', codigo: 'CE1.1', descripcion: 'Verificar datos del usuario con base de datos del sistema' },
          { id: 'ce1-2', codigo: 'CE1.2', descripcion: 'Entrevistar al usuario del equipo ofimático según normas' },
          { id: 'ce1-3', codigo: 'CE1.3', descripcion: 'Clasificar tipo de incidente y ubicarlo en manual de soluciones' },
        ]
      },
      {
        id: 'ra-asist-02',
        codigo: 'RA02',
        nombre: 'Registrar incidentes y requerimientos',
        descripcion: 'Registrar los incidentes o requerimientos para asignarlos a técnicos, tomando en cuenta los parámetros de la empresa.',
        porcentaje: 25,
        criteriosEvaluacion: [
          { id: 'ce2-1', codigo: 'CE2.1', descripcion: 'Recibir incidente mediante canal de comunicación establecido' },
          { id: 'ce2-2', codigo: 'CE2.2', descripcion: 'Confirmar con el cliente lo solicitado en el incidente' },
          { id: 'ce2-3', codigo: 'CE2.3', descripcion: 'Registrar incidente tomando en cuenta normas establecidas' },
        ]
      },
      {
        id: 'ra-asist-03',
        codigo: 'RA03',
        nombre: 'Solucionar incidentes y suplir requerimientos',
        descripcion: 'Solucionar el incidente y suplir el requerimiento para restaurar o proveer las necesidades del cliente.',
        porcentaje: 25,
        criteriosEvaluacion: [
          { id: 'ce3-1', codigo: 'CE3.1', descripcion: 'Identificar herramientas para aplicar solución al incidente' },
          { id: 'ce3-2', codigo: 'CE3.2', descripcion: 'Aplicar solución del incidente según normas establecidas' },
          { id: 'ce3-3', codigo: 'CE3.3', descripcion: 'Consultar a superior en caso de no poder solucionar' },
        ]
      },
      {
        id: 'ra-asist-04',
        codigo: 'RA04',
        nombre: 'Verificar solución del incidente',
        descripcion: 'Verificar solución del incidente para asegurar la entrega de la solución de acuerdo con políticas de calidad.',
        porcentaje: 25,
        criteriosEvaluacion: [
          { id: 'ce4-1', codigo: 'CE4.1', descripcion: 'Validar solución aplicada con el usuario' },
          { id: 'ce4-2', codigo: 'CE4.2', descripcion: 'Documentar resultados de los requerimientos según normas' },
          { id: 'ce4-3', codigo: 'CE4.3', descripcion: 'Cerrar el caso según normas establecidas' },
        ]
      },
    ],
    planClases: CONTENIDO_MODULOS['mod-asist-001'].planClases,
    actividades: CONTENIDO_MODULOS['mod-asist-001'].actividades,
    evaluaciones: CONTENIDO_MODULOS['mod-asist-001'].evaluaciones,
    proyectos: CONTENIDO_MODULOS['mod-asist-001'].proyectos
  },
  {
    id: 'mod-rep-001',
    codigo: 'INCO-MF056_3',
    nombre: 'Reparación y Mantenimiento de Equipos Informáticos',
    descripcion: 'Reparar y ampliar equipos del sistema informático, utilizando procedimientos, técnicas y herramientas especificadas.',
    curso: '4to',
    duracionHoras: 117,
    horasSemana: 3,
    resultadosAprendizaje: [
      {
        id: 'ra-rep-01',
        codigo: 'RA01',
        nombre: 'Calendarizar mantenimientos preventivos',
        descripcion: 'Calendarizar los mantenimientos preventivos a equipos informáticos para asegurar su funcionamiento.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce1-1', codigo: 'CE1.1', descripcion: 'Identificar fechas y horas disponibles para mantenimientos' },
          { id: 'ce1-2', codigo: 'CE1.2', descripcion: 'Elaborar cronograma de trabajo según normas' },
          { id: 'ce1-3', codigo: 'CE1.3', descripcion: 'Entregar cronograma a partes afectadas' },
        ]
      },
      {
        id: 'ra-rep-02',
        codigo: 'RA02',
        nombre: 'Verificar componentes físicos y software',
        descripcion: 'Verificar los componentes de hardware y software instalado para su funcionamiento.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce2-1', codigo: 'CE2.1', descripcion: 'Identificar componentes físicos y software a verificar' },
          { id: 'ce2-2', codigo: 'CE2.2', descripcion: 'Comprobar funcionamiento de componentes físicos' },
          { id: 'ce2-3', codigo: 'CE2.3', descripcion: 'Verificar correcto funcionamiento de software instalado' },
        ]
      },
      {
        id: 'ra-rep-03',
        codigo: 'RA03',
        nombre: 'Realizar mantenimiento preventivo',
        descripcion: 'Realizar el mantenimiento preventivo utilizando herramientas de software adecuadas para su correcto funcionamiento.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce3-1', codigo: 'CE3.1', descripcion: 'Identificar herramientas de software a utilizar' },
          { id: 'ce3-2', codigo: 'CE3.2', descripcion: 'Ejecutar mantenimiento previsto para equipos seleccionados' },
          { id: 'ce3-3', codigo: 'CE3.3', descripcion: 'Corregir errores de disco, virus, malware y spyware' },
        ]
      },
      {
        id: 'ra-rep-04',
        codigo: 'RA04',
        nombre: 'Revisar parte física y lógica del equipo',
        descripcion: 'Revisar la parte física y lógica del equipo informático para diagnosticar fallas de funcionamiento.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce4-1', codigo: 'CE4.1', descripcion: 'Obtener información del usuario para garantizar resolución' },
          { id: 'ce4-2', codigo: 'CE4.2', descripcion: 'Realizar asistencia aplicando técnicas de comunicación' },
          { id: 'ce4-3', codigo: 'CE4.3', descripcion: 'Interpretar documentación de partes físicas y lógicas' },
        ]
      },
      {
        id: 'ra-rep-05',
        codigo: 'RA05',
        nombre: 'Ejecutar medidas correctivas',
        descripcion: 'Ejecutar medidas correctivas para solucionar las fallas del equipo informático según requerimiento establecido.',
        porcentaje: 20,
        criteriosEvaluacion: [
          { id: 'ce5-1', codigo: 'CE5.1', descripcion: 'Identificar tipo de problema utilizando herramientas adecuadas' },
          { id: 'ce5-2', codigo: 'CE5.2', descripcion: 'Solucionar incidencias consultando manuales técnicos' },
          { id: 'ce5-3', codigo: 'CE5.3', descripcion: 'Sustituir componentes de hardware averiados' },
        ]
      },
    ],
    planClases: CONTENIDO_MODULOS['mod-rep-001'].planClases,
    actividades: CONTENIDO_MODULOS['mod-rep-001'].actividades,
    evaluaciones: CONTENIDO_MODULOS['mod-rep-001'].evaluaciones,
    proyectos: CONTENIDO_MODULOS['mod-rep-001'].proyectos
  },
];

export const MODULOS_5TO: Modulo[] = [
  {
    id: 'mod-mant-001',
    codigo: 'MF_065_3',
    nombre: 'Aplicación de Mantenimiento a Equipos Informáticos',
    descripcion: 'Aplicar mantenimiento a equipos informáticos, de acuerdo con las especificaciones técnicas del equipo.',
    curso: '5to',
    duracionHoras: 195,
    horasSemana: 5,
    resultadosAprendizaje: [
      {
        id: 'ra-mant-01',
        codigo: 'RA01',
        nombre: 'Planificar mantenimientos preventivos',
        descripcion: 'Planificar los mantenimientos preventivos a equipos informáticos para asegurar el funcionamiento de los mismos.',
        porcentaje: 25,
        criteriosEvaluacion: [
          { id: 'ce1-1', codigo: 'CE1.1', descripcion: 'Identificar fechas y horas disponibles para ejecutar mantenimientos' },
          { id: 'ce1-2', codigo: 'CE1.2', descripcion: 'Elaborar cronograma de trabajo según normas establecidas' },
          { id: 'ce1-3', codigo: 'CE1.3', descripcion: 'Entregar cronograma a partes afectadas según políticas' },
        ]
      },
      {
        id: 'ra-mant-02',
        codigo: 'RA02',
        nombre: 'Verificar componentes físicos y software',
        descripcion: 'Verificar los componentes físicos y software instalado para su funcionamiento.',
        porcentaje: 25,
        criteriosEvaluacion: [
          { id: 'ce2-1', codigo: 'CE2.1', descripcion: 'Identificar componentes físicos y software a verificar' },
          { id: 'ce2-2', codigo: 'CE2.2', descripcion: 'Comprobar funcionamiento de todos los componentes físicos' },
          { id: 'ce2-3', codigo: 'CE2.3', descripcion: 'Verificar correcto funcionamiento de softwares instalados' },
        ]
      },
      {
        id: 'ra-mant-03',
        codigo: 'RA03',
        nombre: 'Realizar mantenimiento preventivo',
        descripcion: 'Realizar el mantenimiento preventivo utilizando herramientas de software adecuadas.',
        porcentaje: 25,
        criteriosEvaluacion: [
          { id: 'ce3-1', codigo: 'CE3.1', descripcion: 'Identificar herramientas de software a utilizar' },
          { id: 'ce3-2', codigo: 'CE3.2', descripcion: 'Ejecutar mantenimiento previsto para equipos seleccionados' },
          { id: 'ce3-3', codigo: 'CE3.3', descripcion: 'Corregir errores de disco, virus, malware y spyware' },
        ]
      },
      {
        id: 'ra-mant-04',
        codigo: 'RA04',
        nombre: 'Ejecutar medidas correctivas',
        descripcion: 'Ejecutar medidas correctivas para solucionar las fallas del equipo informático.',
        porcentaje: 25,
        criteriosEvaluacion: [
          { id: 'ce4-1', codigo: 'CE4.1', descripcion: 'Identificar tipo de problema utilizando herramientas adecuadas' },
          { id: 'ce4-2', codigo: 'CE4.2', descripcion: 'Solucionar incidencias consultando manuales técnicos' },
          { id: 'ce4-3', codigo: 'CE4.3', descripcion: 'Sustituir componentes de hardware averiados' },
        ]
      },
    ],
    planClases: CONTENIDO_MODULOS['mod-mant-001'].planClases,
    actividades: CONTENIDO_MODULOS['mod-mant-001'].actividades,
    evaluaciones: CONTENIDO_MODULOS['mod-mant-001'].evaluaciones,
    proyectos: CONTENIDO_MODULOS['mod-mant-001'].proyectos
  },
];

export const TODOS_LOS_MODULOS = [...MODULOS_4TO, ...MODULOS_5TO];

// Función para validar que los porcentajes de RA sumen 100
export const validarPorcentajesRA = (modulo: Modulo): boolean => {
  const suma = modulo.resultadosAprendizaje.reduce((acc, ra) => acc + ra.porcentaje, 0);
  return suma === 100;
};

// Función para calcular calificación final de un estudiante en un módulo
export const calcularCalificacionFinal = (calificacionesRA: CalificacionRA[]): number => {
  return calificacionesRA.reduce((acc, cal) => {
    return acc + (cal.puntajeObtenido * cal.porcentaje / 100);
  }, 0);
};
