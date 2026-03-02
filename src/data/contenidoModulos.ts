// Contenido educativo completo para todos los módulos
// Generado según los criterios de evaluación de cada RA

import type { PlanClase, Actividad, Evaluacion, Proyecto } from '@/types';

// ==================== MÓDULO: FUNDAMENTOS DE ELECTRÓNICA ====================

export const planClasesElectronica: PlanClase[] = [
  {
    id: 'pc-elec-01',
    semana: 1,
    fechaInicio: '2024-09-02',
    fechaFin: '2024-09-06',
    tema: 'Introducción a la Electrónica y Componentes Básicos',
    objetivos: [
      'Comprender los conceptos fundamentales de electricidad y electrónica',
      'Identificar y clasificar componentes electrónicos básicos',
      'Reconocer símbolos eléctricos en diagramas esquemáticos'
    ],
    contenidos: [
      'Conceptos de voltaje, corriente y resistencia',
      'Tipos de resistencias: fijas, variables, dependientes de la temperatura',
      'Capacitores: tipos, capacitancia, aplicaciones',
      'Inductores: inductancia, bobinas, aplicaciones',
      'Símbolos eléctricos normalizados'
    ],
    actividadesDocente: [
      'Presentación teórica con diapositivas multimedia',
      'Demostración de componentes reales vs símbolos',
      'Explicación del código de colores en resistencias',
      'Guía para lectura de datasheets'
    ],
    actividadesEstudiante: [
      'Identificación física de componentes en kits',
      'Lectura de valores nominales usando código de colores',
      'Búsqueda de información en catálogos y manuales',
      'Elaboración de tabla de componentes con características'
    ],
    recursos: [
      'Kit de componentes electrónicos básicos',
      'Multímetro digital',
      'Protoboard',
      'Presentación multimedia',
      'Catálogos de componentes (DigiKey, Mouser)',
      'Software de simulación (Tinkercad Circuits)'
    ],
    raIds: ['ra-elec-01'],
    evidencias: [
      'Tabla de componentes identificados con foto y características',
      'Ejercicios de lectura de código de colores resueltos',
      'Capturas de búsqueda en catálogos online'
    ],
    instrumentosEvaluacion: [
      'Lista de cotejo de identificación de componentes',
      'Rúbrica de precisión en lectura de valores'
    ]
  },
  {
    id: 'pc-elec-02',
    semana: 2,
    fechaInicio: '2024-09-09',
    fechaFin: '2024-09-13',
    tema: 'Semiconductores y Diodos',
    objetivos: [
      'Comprender el funcionamiento de materiales semiconductores',
      'Identificar diferentes tipos de diodos y sus aplicaciones',
      'Analizar circuitos rectificadores básicos'
    ],
    contenidos: [
      'Estructura cristalina de semiconductores (Silicio, Germanio)',
      'Unión P-N y barrera de potencial',
      'Diodo rectificador: características y curva I-V',
      'Diodos Zener, LED, fotodiodos',
      'Rectificación de onda completa y media onda'
    ],
    actividadesDocente: [
      'Explicación teórica con animaciones de la unión P-N',
      'Demostración práctica de rectificación',
      'Guía de selección de diodos según aplicación'
    ],
    actividadesEstudiante: [
      'Simulación de circuitos rectificadores en Tinkercad',
      'Mediciones con multímetro en circuitos con diodos',
      'Análisis de datasheets de diodos comunes (1N4007, 1N5408)',
      'Montaje de fuente de alimentación básica'
    ],
    recursos: [
      'Diodos varios (1N4007, 1N5408, LED, Zener)',
      'Transformador 12V',
      'Capacitores electrolíticos',
      'Resistencias varias',
      'Osciloscopio (opcional)',
      'Software de simulación'
    ],
    raIds: ['ra-elec-01', 'ra-elec-02'],
    evidencias: [
      'Circuito rectificador simulado y documentado',
      'Mediciones de voltaje en diferentes puntos del circuito',
      'Análisis de datasheet de diodo presentado'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de análisis de semiconductores',
      'Lista de cotejo de montaje de circuito'
    ]
  },
  {
    id: 'pc-elec-03',
    semana: 3,
    fechaInicio: '2024-09-16',
    fechaFin: '2024-09-20',
    tema: 'Transistores y Amplificación',
    objetivos: [
      'Comprender el funcionamiento de transistores BJT y MOSFET',
      'Analizar configuraciones de amplificadores',
      'Diseñar circuitos de conmutación con transistores'
    ],
    contenidos: [
      'Transistor BJT: estructura, modos de operación',
      'Transistor MOSFET: canal N y P',
      'Configuraciones: emisor común, colector común',
      'Punto de operación (Q) y recta de carga',
      'Transistor como interruptor electrónico'
    ],
    actividadesDocente: [
      'Explicación de curvas características de transistores',
      'Resolución de ejercicios de polarización',
      'Demostración de amplificación de señal',
      'Guía de diseño de etapas amplificadoras'
    ],
    actividadesEstudiante: [
      'Cálculo de resistencias de polarización',
      'Simulación de amplificador emisor común',
      'Montaje de circuito de conmutación con LED',
      'Mediciones de ganancia de voltaje'
    ],
    recursos: [
      'Transistores 2N2222, BC547, 2N3904',
      'Resistencias varias',
      'Capacitores de acoplamiento',
      'Fuente de alimentación variable',
      'Generador de señales',
      'Osciloscopio'
    ],
    raIds: ['ra-elec-02', 'ra-elec-03'],
    evidencias: [
      'Cálculos de polarización documentados',
      'Simulación de amplificador funcional',
      'Mediciones de ganancia en circuito real'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de diseño de circuitos con transistores',
      'Lista de cotejo de mediciones'
    ]
  },
  {
    id: 'pc-elec-04',
    semana: 4,
    fechaInicio: '2024-09-23',
    fechaFin: '2024-09-27',
    tema: 'Ley de Ohm y Circuitos en Serie',
    objetivos: [
      'Aplicar la Ley de Ohm en cálculos de circuitos',
      'Analizar circuitos en serie',
      'Diseñar circuitos divisor de voltaje'
    ],
    contenidos: [
      'Ley de Ohm: V = I × R',
      'Circuitos en serie: corriente, voltaje, resistencia equivalente',
      'Divisor de voltaje',
      'Potencia eléctrica y disipación de calor',
      'Análisis de mallas'
    ],
    actividadesDocente: [
      'Resolución de problemas guiados',
      'Demostración experimental de Ley de Ohm',
      'Explicación de divisores de voltaje',
      'Cálculo de potencia y selección de resistencias'
    ],
    actividadesEstudiante: [
      'Resolución de ejercicios de circuitos en serie',
      'Diseño de divisor de voltaje para sensor',
      'Montaje y verificación de circuito serie',
      'Cálculo de disipación de potencia'
    ],
    recursos: [
      'Resistencias varias (100Ω - 10kΩ)',
      'Multímetro',
      'Fuente de alimentación',
      'Protoboard',
      'Software de simulación'
    ],
    raIds: ['ra-elec-02'],
    evidencias: [
      'Ejercicios resueltos de Ley de Ohm',
      'Diseño de divisor de voltaje documentado',
      'Circuito montado y verificado'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de resolución de problemas',
      'Lista de cotejo de montaje'
    ]
  },
  {
    id: 'pc-elec-05',
    semana: 5,
    fechaInicio: '2024-09-30',
    fechaFin: '2024-10-04',
    tema: 'Circuitos en Paralelo y Mixtos',
    objetivos: [
      'Analizar circuitos en paralelo',
      'Resolver circuitos mixtos serie-paralelo',
      'Aplicar técnicas de análisis de circuitos'
    ],
    contenidos: [
      'Circuitos en paralelo: corriente, voltaje, resistencia equivalente',
      'Divisor de corriente',
      'Análisis de circuitos mixtos',
      'Teorema de Thevenin (introducción)',
      'Aplicaciones prácticas'
    ],
    actividadesDocente: [
      'Resolución de circuitos mixtos paso a paso',
      'Explicación de simplificación de circuitos',
      'Demostración de mediciones en paralelo',
      'Ejercicios de aplicación'
    ],
    actividadesEstudiante: [
      'Resolución de circuitos mixtos complejos',
      'Diseño de circuito con múltiples cargas',
      'Simulación y verificación de resultados',
      'Documentación de análisis'
    ],
    recursos: [
      'Kit de resistencias variadas',
      'Multímetros',
      'Protoboards',
      'Software de simulación',
      'Hojas de datos de componentes'
    ],
    raIds: ['ra-elec-02'],
    evidencias: [
      'Análisis de circuito mixto documentado',
      'Simulación con valores medidos vs calculados',
      'Diseño propio de circuito funcional'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de análisis de circuitos',
      'Lista de cotejo de precisión en cálculos'
    ]
  },
  {
    id: 'pc-elec-06',
    semana: 6,
    fechaInicio: '2024-10-07',
    fechaFin: '2024-10-11',
    tema: 'Fuentes de Alimentación',
    objetivos: [
      'Seleccionar fuentes de alimentación según requerimientos',
      'Diseñar fuentes de alimentación básicas',
      'Calcular regulación y ripple'
    ],
    contenidos: [
      'Tipos de fuentes de alimentación: lineales y conmutadas',
      'Transformadores: relación de vueltas, potencia',
      'Rectificación y filtrado',
      'Reguladores de voltaje: 78xx, LM317',
      'Protección contra sobrecorriente'
    ],
    actividadesDocente: [
      'Explicación de etapas de una fuente de alimentación',
      'Demostración de regulación de voltaje',
      'Cálculo de capacitores de filtrado',
      'Guía de selección de reguladores'
    ],
    actividadesEstudiante: [
      'Diseño de fuente de 5V/1A',
      'Cálculo de capacitor de filtrado',
      'Simulación completa de fuente regulada',
      'Análisis de ripple y regulación'
    ],
    recursos: [
      'Transformadores 120V/12V',
      'Puente de diodos',
      'Capacitores electrolíticos',
      'Reguladores 7805, LM317',
      'Resistencias y potenciómetros',
      'Osciloscopio'
    ],
    raIds: ['ra-elec-02', 'ra-elec-03'],
    evidencias: [
      'Diseño de fuente de alimentación documentado',
      'Cálculos de ripple y regulación',
      'Simulación funcional'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de diseño de fuentes',
      'Lista de cotejo de cálculos'
    ]
  },
  {
    id: 'pc-elec-07',
    semana: 7,
    fechaInicio: '2024-10-14',
    fechaFin: '2024-10-18',
    tema: 'Herramientas y Técnicas de Ensamblaje',
    objetivos: [
      'Utilizar herramientas manuales adecuadamente',
      'Realizar conexiones eléctricas limpias y seguras',
      'Verificar continuidad e integridad de conexiones'
    ],
    contenidos: [
      'Herramientas manuales: alicates, pinzas, destornilladores',
      'Estación de soldadura: temperatura, técnicas',
      'Soldadura SMD básica',
      'Uso de desoldador y malla desoldante',
      'Limpieza de circuitos y flux'
    ],
    actividadesDocente: [
      'Demostración de técnica de soldadura correcta',
      'Explicación de seguridad en el taller',
      'Práctica guiada de soldadura',
      'Verificación con multímetro'
    ],
    actividadesEstudiante: [
      'Práctica de soldadura en protoboard de práctica',
      'Montaje de circuito simple con soldadura',
      'Verificación de continuidad en todas las uniones',
      'Limpieza y acabado profesional'
    ],
    recursos: [
      'Estaciones de soldadura',
      'Estaño 60/40 con flux',
      'Protoboards de práctica',
      'Componentes para soldar',
      'Multímetros',
      'Limpiador de contactos',
      'Cepillos de limpieza'
    ],
    raIds: ['ra-elec-03'],
    evidencias: [
      'Circuito soldado con acabado profesional',
      'Verificación de continuidad documentada',
      'Autoevaluación de calidad de soldaduras'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de calidad de soldadura',
      'Lista de cotejo de seguridad'
    ]
  },
  {
    id: 'pc-elec-08',
    semana: 8,
    fechaInicio: '2024-10-21',
    fechaFin: '2024-10-25',
    tema: 'Introducción a Microcontroladores',
    objetivos: [
      'Conocer la arquitectura básica de microcontroladores',
      'Configurar entorno de desarrollo',
      'Programar estructuras básicas'
    ],
    contenidos: [
      'Arquitectura de microcontroladores (PIC, Arduino, ESP32)',
      'GPIO: entradas y salidas digitales',
      'Entorno Arduino IDE',
      'Estructura básica de un sketch',
      'Funciones setup() y loop()'
    ],
    actividadesDocente: [
      'Presentación de plataformas de desarrollo',
      'Instalación y configuración de Arduino IDE',
      'Explicación de pines y sus funciones',
      'Ejemplos de código paso a paso'
    ],
    actividadesEstudiante: [
      'Instalación de software en computadora',
      'Conexión de placa Arduino',
      'Programa "Hola Mundo" (blink LED)',
      'Modificación de tiempos y patrones'
    ],
    recursos: [
      'Placas Arduino Uno/Nano',
      'Cables USB',
      'LEDs y resistencias 220Ω',
      'Protoboard',
      'Computadoras con Arduino IDE',
      'Guías de referencia de Arduino'
    ],
    raIds: ['ra-elec-04'],
    evidencias: [
      'Programa blink modificado funcionando',
      'Captura de código con comentarios',
      'Video de funcionamiento'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de programación básica',
      'Lista de cotejo de instalación'
    ]
  },
  {
    id: 'pc-elec-09',
    semana: 9,
    fechaInicio: '2024-10-28',
    fechaFin: '2024-11-01',
    tema: 'Programación de Entradas/Salidas Digitales',
    objetivos: [
      'Programar entradas digitales (pulsadores)',
      'Controlar salidas digitales (LEDs, relés)',
      'Implementar lógica de control'
    ],
    contenidos: [
      'Configuración de pines como entrada/salida',
      'Lectura de pulsadores con pull-up/pull-down',
      'Control de múltiples LEDs',
      'Estructuras condicionales if-else',
      'Operadores lógicos'
    ],
    actividadesDocente: [
      'Explicación de configuración de pines',
      'Demostración de lectura de pulsadores',
      'Resolución de problemas de rebote',
      'Ejercicios de lógica secuencial'
    ],
    actividadesEstudiante: [
      'Montaje de circuito con 3 LEDs y 2 pulsadores',
      'Programa de semáforo simple',
      'Implementación de contador binario',
      'Solución de problema de rebote'
    ],
    recursos: [
      'Arduino Uno',
      'LEDs (rojo, amarillo, verde)',
      'Resistencias 220Ω, 10kΩ',
      'Pulsadores',
      'Protoboard',
      'Cables de conexión'
    ],
    raIds: ['ra-elec-04'],
    evidencias: [
      'Semáforo funcional con código documentado',
      'Contador binario de 3 bits',
      'Diagrama de conexiones'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de programación de E/S digitales',
      'Lista de cotejo de funcionamiento'
    ]
  },
  {
    id: 'pc-elec-10',
    semana: 10,
    fechaInicio: '2024-11-04',
    fechaFin: '2024-11-08',
    tema: 'Sensores Analógicos y PWM',
    objetivos: [
      'Configurar lectura de sensores analógicos',
      'Utilizar salidas PWM',
      'Acondicionar señales de sensores'
    ],
    contenidos: [
      'ADC (Conversor Analógico-Digital)',
      'Sensor LDR y divisor de voltaje',
      'Sensor de temperatura LM35',
      'PWM: modulación por ancho de pulso',
      'Control de brillo de LED y velocidad de motor'
    ],
    actividadesDocente: [
      'Explicación de funcionamiento del ADC',
      'Demostración de lectura de sensores',
      'Ejercicios de mapeo de valores',
      'Control PWM con analogWrite()'
    ],
    actividadesEstudiante: [
      'Montaje de sensor LDR con LED controlado',
      'Termómetro digital con LM35',
      'Control de velocidad de motor DC',
      'Calibración de sensor'
    ],
    recursos: [
      'Arduino Uno',
      'Sensores LDR, LM35',
      'LEDs',
      'Motor DC pequeño',
      'Transistor 2N2222',
      'Resistencias varias',
      'Protoboard'
    ],
    raIds: ['ra-elec-04'],
    evidencias: [
      'Sistema de control de iluminación automático',
      'Termómetro con display serial',
      'Control de velocidad de motor'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de programación analógica',
      'Lista de cotejo de calibración'
    ]
  },
  {
    id: 'pc-elec-11',
    semana: 11,
    fechaInicio: '2024-11-11',
    fechaFin: '2024-11-15',
    tema: 'Comunicación Serial y Depuración',
    objetivos: [
      'Utilizar comunicación serial para monitoreo',
      'Depurar programas con Serial.print()',
      'Interfaz básica con computadora'
    ],
    contenidos: [
      'Protocolo UART y comunicación serial',
      'Funciones Serial.begin(), Serial.print(), Serial.println()',
      'Monitor serial de Arduino IDE',
      'Envío y recepción de datos',
      'Protocolos simples de comunicación'
    ],
    actividadesDocente: [
      'Explicación de comunicación serial',
      'Demostración de monitoreo en tiempo real',
      'Técnicas de depuración',
      'Ejercicios de procesamiento de datos'
    ],
    actividadesEstudiante: [
      'Programa de monitoreo de sensores por serial',
      'Control de actuadores desde teclado',
      'Sistema de logging de datos',
      'Resolución de problemas con serial debug'
    ],
    recursos: [
      'Arduino Uno',
      'Cables USB',
      'Sensores varios',
      'Actuadores',
      'Computadora con Arduino IDE'
    ],
    raIds: ['ra-elec-04', 'ra-elec-05'],
    evidencias: [
      'Sistema de monitoreo con salida serial',
      'Documentación de protocolo de comunicación',
      'Capturas de monitor serial'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de comunicación serial',
      'Lista de cotejo de depuración'
    ]
  },
  {
    id: 'pc-elec-12',
    semana: 12,
    fechaInicio: '2024-11-18',
    fechaFin: '2024-11-22',
    tema: 'Pruebas de Funcionamiento y Documentación',
    objetivos: [
      'Realizar pruebas funcionales completas',
      'Documentar proyectos de forma técnica',
      'Identificar y corregir errores'
    ],
    contenidos: [
      'Protocolos de prueba sistemática',
      'Documentación técnica: diagramas, manuales',
      'Control de versiones de código',
      'Optimización de código',
      'Presentación de proyectos'
    ],
    actividadesDocente: [
      'Guía de elaboración de documentación técnica',
      'Revisión de proyectos de estudiantes',
      'Retroalimentación constructiva',
      'Preparación para presentación final'
    ],
    actividadesEstudiante: [
      'Pruebas exhaustivas del proyecto integrador',
      'Elaboración de documentación técnica',
      'Optimización del código',
      'Preparación de presentación'
    ],
    recursos: [
      'Plantillas de documentación',
      'Herramientas de diagramación',
      'GitHub para control de versiones',
      'Rúbricas de evaluación'
    ],
    raIds: ['ra-elec-05', 'ra-elec-06'],
    evidencias: [
      'Documentación técnica completa del proyecto',
      'Código optimizado y comentado',
      'Presentación del proyecto'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de documentación técnica',
      'Rúbrica de presentación'
    ]
  },
  {
    id: 'pc-elec-13',
    semana: 13,
    fechaInicio: '2024-11-25',
    fechaFin: '2024-11-29',
    tema: 'Ética Profesional y Normativas',
    objetivos: [
      'Conocer códigos de ética profesional',
      'Aplicar normativas de seguridad eléctrica',
      'Respetar propiedad intelectual'
    ],
    contenidos: [
      'Códigos de ética en ingeniería',
      'Normativas de seguridad eléctrica',
      'Propiedad intelectual y licencias',
      'Protección de datos personales',
      'Desarrollo profesional continuo'
    ],
    actividadesDocente: [
      'Presentación de casos éticos',
      'Análisis de normativas vigentes',
      'Discusión de escenarios profesionales',
      'Orientación sobre certificaciones'
    ],
    actividadesEstudiante: [
      'Análisis de caso ético',
      'Investigación de normativas aplicables',
      'Reflexión sobre responsabilidad profesional',
      'Plan de desarrollo profesional'
    ],
    recursos: [
      'Códigos de ética profesionales',
      'Normativas de seguridad',
      'Casos de estudio',
      'Recursos de certificación'
    ],
    raIds: ['ra-elec-06'],
    evidencias: [
      'Análisis de caso ético documentado',
      'Investigación de normativas',
      'Plan de desarrollo profesional'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de análisis ético',
      'Lista de cotejo de investigación'
    ]
  }
];

// Actividades para Fundamentos de Electrónica
export const actividadesElectronica: Actividad[] = [
  {
    id: 'act-elec-01',
    nombre: 'Identificación de Componentes Electrónicos',
    descripcion: 'Identificar físicamente 20 componentes diferentes y documentar sus características principales.',
    raId: 'ra-elec-01',
    puntajeMaximo: 10,
    fechaAsignacion: '2024-09-02',
    fechaEntrega: '2024-09-09',
    tipo: 'individual'
  },
  {
    id: 'act-elec-02',
    nombre: 'Lectura de Código de Colores',
    descripcion: 'Resolver 50 ejercicios de lectura de resistencias usando el código de colores.',
    raId: 'ra-elec-01',
    puntajeMaximo: 10,
    fechaAsignacion: '2024-09-04',
    fechaEntrega: '2024-09-06',
    tipo: 'individual'
  },
  {
    id: 'act-elec-03',
    nombre: 'Simulación de Circuito Rectificador',
    descripcion: 'Diseñar y simular un circuito rectificador de onda completa con filtrado.',
    raId: 'ra-elec-02',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-16',
    fechaEntrega: '2024-09-23',
    tipo: 'individual'
  },
  {
    id: 'act-elec-04',
    nombre: 'Análisis de Datasheet',
    descripcion: 'Analizar y presentar la información técnica de un transistor 2N2222.',
    raId: 'ra-elec-01',
    puntajeMaximo: 10,
    fechaAsignacion: '2024-09-18',
    fechaEntrega: '2024-09-20',
    tipo: 'investigacion'
  },
  {
    id: 'act-elec-05',
    nombre: 'Diseño de Amplificador',
    descripcion: 'Diseñar un amplificador emisor común con ganancia específica.',
    raId: 'ra-elec-02',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-23',
    fechaEntrega: '2024-09-30',
    tipo: 'individual'
  },
  {
    id: 'act-elec-06',
    nombre: 'Resolución de Circuitos Mixtos',
    descripcion: 'Resolver 10 circuitos mixtos calculando todas las corrientes y voltajes.',
    raId: 'ra-elec-02',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-30',
    fechaEntrega: '2024-10-07',
    tipo: 'individual'
  },
  {
    id: 'act-elec-07',
    nombre: 'Diseño de Fuente de Alimentación',
    descripcion: 'Diseñar una fuente de 5V/500mA con cálculos completos.',
    raId: 'ra-elec-02',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-10-07',
    fechaEntrega: '2024-10-14',
    tipo: 'individual'
  },
  {
    id: 'act-elec-08',
    nombre: 'Práctica de Soldadura',
    descripcion: 'Soldar 30 uniones en protoboard de práctica con calidad profesional.',
    raId: 'ra-elec-03',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-10-14',
    fechaEntrega: '2024-10-18',
    tipo: 'practica'
  },
  {
    id: 'act-elec-09',
    nombre: 'Programa Blink Arduino',
    descripcion: 'Programar y documentar variaciones del programa blink.',
    raId: 'ra-elec-04',
    puntajeMaximo: 10,
    fechaAsignacion: '2024-10-21',
    fechaEntrega: '2024-10-25',
    tipo: 'practica'
  },
  {
    id: 'act-elec-10',
    nombre: 'Semáforo con Arduino',
    descripcion: 'Implementar un semáforo completo con 3 LEDs y temporizaciones.',
    raId: 'ra-elec-04',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-10-28',
    fechaEntrega: '2024-11-04',
    tipo: 'practica'
  },
  {
    id: 'act-elec-11',
    nombre: 'Control de Iluminación Automático',
    descripcion: 'Sistema que enciende LED automáticamente al oscurecer.',
    raId: 'ra-elec-04',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-11-04',
    fechaEntrega: '2024-11-11',
    tipo: 'practica'
  },
  {
    id: 'act-elec-12',
    nombre: 'Monitoreo Serial de Sensores',
    descripcion: 'Sistema de monitoreo de múltiples sensores con salida serial.',
    raId: 'ra-elec-04',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-11-11',
    fechaEntrega: '2024-11-18',
    tipo: 'practica'
  },
  {
    id: 'act-elec-13',
    nombre: 'Análisis de Caso Ético',
    descripcion: 'Analizar un caso ético relacionado con la ingeniería electrónica.',
    raId: 'ra-elec-06',
    puntajeMaximo: 10,
    fechaAsignacion: '2024-11-25',
    fechaEntrega: '2024-11-29',
    tipo: 'investigacion'
  }
];

// Evaluaciones para Fundamentos de Electrónica
export const evaluacionesElectronica: Evaluacion[] = [
  {
    id: 'eval-elec-01',
    nombre: 'Primer Parcial - Componentes y Ley de Ohm',
    descripcion: 'Evaluación teórico-práctica sobre identificación de componentes, lectura de códigos y aplicación de Ley de Ohm.',
    tipo: 'parcial',
    raIds: ['ra-elec-01', 'ra-elec-02'],
    puntajeMaximo: 25,
    fecha: '2024-09-27',
    duracion: 90
  },
  {
    id: 'eval-elec-02',
    nombre: 'Segundo Parcial - Circuitos y Transistores',
    descripcion: 'Evaluación de análisis de circuitos, transistores y diseño de fuentes de alimentación.',
    tipo: 'parcial',
    raIds: ['ra-elec-02', 'ra-elec-03'],
    puntajeMaximo: 25,
    fecha: '2024-10-25',
    duracion: 90
  },
  {
    id: 'eval-elec-03',
    nombre: 'Tercer Parcial - Programación de Microcontroladores',
    descripcion: 'Evaluación práctica de programación Arduino, sensores y comunicación serial.',
    tipo: 'parcial',
    raIds: ['ra-elec-04', 'ra-elec-05'],
    puntajeMaximo: 25,
    fecha: '2024-11-22',
    duracion: 120
  },
  {
    id: 'eval-elec-04',
    nombre: 'Examen Final - Proyecto Integrador',
    descripcion: 'Presentación y defensa del proyecto integrador con documentación completa.',
    tipo: 'final',
    raIds: ['ra-elec-01', 'ra-elec-02', 'ra-elec-03', 'ra-elec-04', 'ra-elec-05', 'ra-elec-06'],
    puntajeMaximo: 25,
    fecha: '2024-12-06',
    duracion: 180
  }
];

// Proyecto para Fundamentos de Electrónica
export const proyectoElectronica: Proyecto = {
  id: 'proy-elec-01',
  nombre: 'Sistema de Monitoreo Ambiental con Arduino',
  descripcion: 'Diseñar e implementar un sistema que monitoree temperatura, humedad y luminosidad, mostrando los datos en monitor serial y activando alarmas cuando los valores excedan umbrales configurables.',
  raIds: ['ra-elec-01', 'ra-elec-02', 'ra-elec-03', 'ra-elec-04', 'ra-elec-05'],
  rubrica: {
    id: 'rub-elec-01',
    nombre: 'Rúbrica Proyecto Sistema de Monitoreo',
    descripcion: 'Evaluación del proyecto integrador de Fundamentos de Electrónica',
    criterios: [
      {
        id: 'crit-01',
        nombre: 'Diseño del Circuito',
        descripcion: 'Calidad del diseño esquemático, selección adecuada de componentes',
        puntajeMaximo: 20,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Diseño óptimo, componentes perfectamente seleccionados', puntaje: 20 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Diseño correcto con mínimas observaciones', puntaje: 15 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Diseño funcional pero con áreas de mejora', puntaje: 10 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Diseño con errores significativos', puntaje: 5 }
        ]
      },
      {
        id: 'crit-02',
        nombre: 'Montaje Físico',
        descripcion: 'Calidad del montaje, soldaduras, organización del cableado',
        puntajeMaximo: 20,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Montaje profesional, excelente acabado', puntaje: 20 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buen montaje, pequeñas mejoras posibles', puntaje: 15 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Montaje funcional pero desorganizado', puntaje: 10 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Montaje con problemas de conexión', puntaje: 5 }
        ]
      },
      {
        id: 'crit-03',
        nombre: 'Programación',
        descripcion: 'Calidad del código, estructura, comentarios, funcionalidad',
        puntajeMaximo: 25,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Código óptimo, bien documentado, todas las funciones implementadas', puntaje: 25 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Código funcional con buena estructura', puntaje: 20 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Código funcional pero poco organizado', puntaje: 15 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Código con errores o funcionalidad incompleta', puntaje: 8 }
        ]
      },
      {
        id: 'crit-04',
        nombre: 'Pruebas y Funcionamiento',
        descripcion: 'Sistema funcionando correctamente, pruebas exhaustivas realizadas',
        puntajeMaximo: 20,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Sistema funciona perfectamente, pruebas completas', puntaje: 20 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Sistema funciona bien con mínimos detalles', puntaje: 15 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Sistema funciona con limitaciones', puntaje: 10 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Sistema con fallos frecuentes', puntaje: 5 }
        ]
      },
      {
        id: 'crit-05',
        nombre: 'Documentación',
        descripcion: 'Manual técnico, diagramas, manual de usuario',
        puntajeMaximo: 15,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Documentación completa y profesional', puntaje: 15 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buena documentación con pequeñas omisiones', puntaje: 12 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Documentación básica', puntaje: 8 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Documentación incompleta', puntaje: 4 }
        ]
      }
    ],
    puntajeTotal: 100
  },
  fechaAsignacion: '2024-10-21',
  fechaEntrega: '2024-12-06',
  fases: [
    {
      id: 'fase-01',
      nombre: 'Propuesta y Diseño',
      descripcion: 'Entrega de propuesta técnica y diseño esquemático',
      fechaInicio: '2024-10-21',
      fechaFin: '2024-11-01',
      entregables: ['Propuesta técnica', 'Diagrama esquemático', 'Lista de materiales']
    },
    {
      id: 'fase-02',
      nombre: 'Desarrollo',
      descripcion: 'Montaje físico y programación del sistema',
      fechaInicio: '2024-11-04',
      fechaFin: '2024-11-22',
      entregables: ['Circuito montado', 'Código fuente', 'Pruebas preliminares']
    },
    {
      id: 'fase-03',
      nombre: 'Pruebas y Documentación',
      descripcion: 'Pruebas finales y elaboración de documentación',
      fechaInicio: '2024-11-25',
      fechaFin: '2024-12-06',
      entregables: ['Sistema funcional', 'Documentación técnica', 'Presentación']
    }
  ]
};

// ==================== MÓDULO: ASISTENCIA A SERVICIOS TECNOLÓGICOS ====================

export const planClasesAsistencia: PlanClase[] = [
  {
    id: 'pc-asist-01',
    semana: 1,
    fechaInicio: '2024-09-02',
    fechaFin: '2024-09-06',
    tema: 'Introducción al Soporte Técnico y Mesa de Servicio',
    objetivos: [
      'Comprender el rol del técnico de soporte',
      'Conocer los procesos de mesa de servicio',
      'Aplicar protocolos de atención al usuario'
    ],
    contenidos: [
      'Conceptos de soporte técnico y mesa de ayuda',
      'Niveles de soporte: N1, N2, N3',
      'Herramientas de ticketing: GLPI, OSTicket',
      'Comunicación efectiva con usuarios',
      'Protocolos de atención telefónica y presencial'
    ],
    actividadesDocente: [
      'Presentación de casos reales de soporte',
      'Simulación de llamadas de soporte',
      'Demostración de sistema de ticketing',
      'Role-playing de atención al cliente'
    ],
    actividadesEstudiante: [
      'Configuración de cuenta en sistema de tickets',
      'Simulación de registro de incidente',
      'Práctica de comunicación telefónica',
      'Análisis de casos de estudio'
    ],
    recursos: [
      'Sistema GLPI u OSTicket instalado',
      'Guías de comunicación efectiva',
      'Videos de simulaciones de soporte',
      'Checklist de atención al usuario'
    ],
    raIds: ['ra-asist-01'],
    evidencias: [
      'Ticket de práctica registrado',
      'Rúbrica de comunicación telefónica',
      'Análisis de caso documentado'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de comunicación',
      'Lista de cotejo de protocolos'
    ]
  },
  {
    id: 'pc-asist-02',
    semana: 2,
    fechaInicio: '2024-09-09',
    fechaFin: '2024-09-13',
    tema: 'Clasificación y Priorización de Incidentes',
    objetivos: [
      'Clasificar incidentes según tipo y severidad',
      'Asignar prioridades correctamente',
      'Escalar incidentes cuando sea necesario'
    ],
    contenidos: [
      'Tipos de incidentes: hardware, software, red, usuario',
      'Matriz de prioridad: urgencia vs impacto',
      'SLA (Service Level Agreement)',
      'Procedimientos de escalamiento',
      'Documentación de incidentes'
    ],
    actividadesDocente: [
      'Presentación de matriz de priorización',
      'Ejercicios de clasificación de incidentes',
      'Simulación de escenarios de escalamiento',
      'Análisis de SLAs reales'
    ],
    actividadesEstudiante: [
      'Clasificar 20 incidentes de ejemplo',
      'Asignar prioridades con justificación',
      'Determinar cuándo escalar un incidente',
      'Crear plantilla de documentación'
    ],
    recursos: [
      'Base de datos de incidentes de ejemplo',
      'Plantillas de clasificación',
      'Matriz de prioridad',
      'Diagrama de flujo de escalamiento'
    ],
    raIds: ['ra-asist-01', 'ra-asist-02'],
    evidencias: [
      'Ejercicios de clasificación resueltos',
      'Documentación de incidente simulado',
      'Análisis de decisión de escalamiento'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de clasificación',
      'Lista de cotejo de documentación'
    ]
  },
  {
    id: 'pc-asist-03',
    semana: 3,
    fechaInicio: '2024-09-16',
    fechaFin: '2024-09-20',
    tema: 'Resolución de Problemas de Hardware',
    objetivos: [
      'Diagnosticar fallas de hardware comunes',
      'Aplicar técnicas de resolución de problemas',
      'Documentar soluciones aplicadas'
    ],
    contenidos: [
      'Metodología de resolución de problemas',
      'Diagnóstico de fallas de PC: POST, beeps, LEDs',
      'Problemas comunes: pantalla azul, no enciende, lentitud',
      'Herramientas de diagnóstico: HWiNFO, CrystalDiskInfo',
      'Reemplazo de componentes'
    ],
    actividadesDocente: [
      'Demostración de diagnóstico de PC',
      'Presentación de casos de fallas reales',
      'Guía de uso de herramientas de diagnóstico',
      'Simulación de reemplazo de componentes'
    ],
    actividadesEstudiante: [
      'Diagnóstico de PC con problema simulado',
      'Uso de herramientas de diagnóstico',
      'Documentación de proceso de resolución',
      'Práctica de reemplazo de RAM/disco'
    ],
    recursos: [
      'PCs con problemas simulados',
      'Herramientas de diagnóstico instaladas',
      'Componentes de repuesto',
      'Kit de herramientas',
      'Manual de códigos POST'
    ],
    raIds: ['ra-asist-03'],
    evidencias: [
      'Informe de diagnóstico completo',
      'Documentación de solución aplicada',
      'Evidencia fotográfica del proceso'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de diagnóstico',
      'Lista de cotejo de procedimientos'
    ]
  },
  {
    id: 'pc-asist-04',
    semana: 4,
    fechaInicio: '2024-09-23',
    fechaFin: '2024-09-27',
    tema: 'Resolución de Problemas de Software',
    objetivos: [
      'Resolver problemas de sistemas operativos',
      'Aplicar técnicas de recuperación del sistema',
      'Manejar infecciones de malware'
    ],
    contenidos: [
      'Problemas de inicio de Windows: reparación, modo seguro',
      'Restauración del sistema y puntos de recuperación',
      'Eliminación de malware: herramientas y procedimientos',
      'Reparación de archivos del sistema: SFC, DISM',
      'Gestión de actualizaciones problemáticas'
    ],
    actividadesDocente: [
      'Demostración de reparación de inicio',
      'Guía de eliminación de ransomware',
      'Uso de herramientas de recuperación',
      'Casos de estudio de infecciones'
    ],
    actividadesEstudiante: [
      'Reparar equipo con problema de inicio',
      'Eliminar malware de equipo infectado',
      'Crear punto de restauración y usarlo',
      'Documentar proceso de recuperación'
    ],
    recursos: [
      'Máquinas virtuales con problemas',
      'Herramientas antivirus (Malwarebytes, AdwCleaner)',
      'Medios de instalación de Windows',
      'USB de rescate (Hiren\'s BootCD)'
    ],
    raIds: ['ra-asist-03'],
    evidencias: [
      'Equipo reparado y funcionando',
      'Informe de eliminación de malware',
      'Documentación de procedimientos'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de resolución de problemas',
      'Lista de cotejo de recuperación'
    ]
  },
  {
    id: 'pc-asist-05',
    semana: 5,
    fechaInicio: '2024-09-30',
    fechaFin: '2024-10-04',
    tema: 'Soporte de Redes y Conectividad',
    objetivos: [
      'Diagnosticar problemas de conectividad',
      'Configurar TCP/IP y resolver conflictos',
      'Usar herramientas de diagnóstico de red'
    ],
    contenidos: [
      'Modelo OSI y troubleshooting por capas',
      'Comandos: ping, tracert, ipconfig, netstat',
      'Problemas DHCP: APIPA, conflictos IP',
      'DNS: resolución de nombres, caché',
      'Diagnóstico WiFi: señal, interferencias'
    ],
    actividadesDocente: [
      'Demostración de diagnóstico de red',
      'Simulación de problemas de conectividad',
      'Uso de Wireshark para análisis',
      'Ejercicios de resolución de conflictos IP'
    ],
    actividadesEstudiante: [
      'Diagnosticar y resolver problema de red',
      'Análisis de tráfico con Wireshark',
      'Configuración manual de TCP/IP',
      'Documentación de diagnóstico de red'
    ],
    recursos: [
      'Laboratorio de redes configurado',
      'Wireshark instalado',
      'Router/switch para prácticas',
      'Guía de comandos de red'
    ],
    raIds: ['ra-asist-03'],
    evidencias: [
      'Informe de diagnóstico de red',
      'Capturas de Wireshark analizadas',
      'Documentación de solución aplicada'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de diagnóstico de red',
      'Lista de cotejo de comandos'
    ]
  },
  {
    id: 'pc-asist-06',
    semana: 6,
    fechaInicio: '2024-10-07',
    fechaFin: '2024-10-11',
    tema: 'Soporte de Periféricos e Impresoras',
    objetivos: [
      'Instalar y configurar periféricos',
      'Resolver problemas de impresión',
      'Mantener impresoras y escáneres'
    ],
    contenidos: [
      'Instalación de drivers de periféricos',
      'Configuración de impresoras: local y red',
      'Cola de impresión: gestión y resolución de atascos',
      'Mantenimiento de impresoras: limpieza, tóner',
      'Escáneres y configuración de OCR'
    ],
    actividadesDocente: [
      'Demostración de instalación de drivers',
      'Configuración de impresora en red',
      'Resolución de problemas de cola de impresión',
      'Mantenimiento preventivo de impresora'
    ],
    actividadesEstudiante: [
      'Instalar y configurar impresora',
      'Resolver problema de cola de impresión',
      'Realizar mantenimiento de impresora',
      'Configurar escáner con OCR'
    ],
    recursos: [
      'Impresoras varias (láser, inyección)',
      'Escáneres',
      'Drivers en USB',
      'Kit de mantenimiento',
      'Software OCR'
    ],
    raIds: ['ra-asist-03'],
    evidencias: [
      'Impresora configurada y funcionando',
      'Documentación de mantenimiento realizado',
      'Configuración de escáner documentada'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de configuración',
      'Lista de cotejo de mantenimiento'
    ]
  },
  {
    id: 'pc-asist-07',
    semana: 7,
    fechaInicio: '2024-10-14',
    fechaFin: '2024-10-18',
    tema: 'Verificación y Cierre de Incidentes',
    objetivos: [
      'Verificar la solución aplicada',
      'Obtener confirmación del usuario',
      'Documentar el cierre del incidente'
    ],
    contenidos: [
      'Protocolo de verificación post-solución',
      'Confirmación con el usuario',
      'Documentación de lecciones aprendidas',
      'Actualización de base de conocimientos',
      'Métricas de satisfacción del usuario'
    ],
    actividadesDocente: [
      'Presentación de formato de cierre',
      'Simulación de confirmación con usuario',
      'Ejercicios de documentación',
      'Análisis de métricas de satisfacción'
    ],
    actividadesEstudiante: [
      'Realizar cierre completo de incidente simulado',
      'Obtener feedback del usuario',
      'Actualizar base de conocimientos',
      'Analizar satisfacción del usuario'
    ],
    recursos: [
      'Plantilla de cierre de incidente',
      'Formato de encuesta de satisfacción',
      'Base de conocimientos (wiki)',
      'Dashboard de métricas'
    ],
    raIds: ['ra-asist-04'],
    evidencias: [
      'Incidente cerrado con documentación completa',
      'Encuesta de satisfacción completada',
      'Entrada en base de conocimientos'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de cierre de incidente',
      'Lista de cotejo de documentación'
    ]
  },
  {
    id: 'pc-asist-08',
    semana: 8,
    fechaInicio: '2024-10-21',
    fechaFin: '2024-10-25',
    tema: 'Proyecto Integrador - Simulación de Mesa de Servicio',
    objetivos: [
      'Aplicar todos los conocimientos adquiridos',
      'Gestionar incidentes de principio a fin',
      'Trabajar bajo presión y cumplir SLAs'
    ],
    contenidos: [
      'Simulación de ambiente real de mesa de servicio',
      'Rotación de roles: operador, usuario, supervisor',
      'Gestión de múltiples incidentes simultáneos',
      'Cumplimiento de SLAs',
      'Evaluación de desempeño'
    ],
    actividadesDocente: [
      'Coordinación de simulación',
      'Generación de escenarios de incidentes',
      'Supervisión y retroalimentación',
      'Evaluación final'
    ],
    actividadesEstudiante: [
      'Atención de incidentes en tiempo real',
      'Documentación de todos los casos',
      'Trabajo en equipo bajo presión',
      'Autoevaluación del desempeño'
    ],
    recursos: [
      'Sistema de ticketing funcionando',
      'Laboratorio con equipos problemáticos',
      'Escenarios de incidentes preparados',
      'Rúbricas de evaluación'
    ],
    raIds: ['ra-asist-01', 'ra-asist-02', 'ra-asist-03', 'ra-asist-04'],
    evidencias: [
      'Portafolio de incidentes atendidos',
      'Evaluación de desempeño',
      'Retroalimentación del equipo'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de desempeño integral',
      'Evaluación 360 grados'
    ]
  }
];

// Actividades para Asistencia a Servicios Tecnológicos
export const actividadesAsistencia: Actividad[] = [
  {
    id: 'act-asist-01',
    nombre: 'Registro de Incidente en Sistema de Tickets',
    descripcion: 'Registrar correctamente un incidente simulado en GLPI con toda la información requerida.',
    raId: 'ra-asist-02',
    puntajeMaximo: 10,
    fechaAsignacion: '2024-09-02',
    fechaEntrega: '2024-09-06',
    tipo: 'practica'
  },
  {
    id: 'act-asist-02',
    nombre: 'Simulación de Atención Telefónica',
    descripcion: 'Realizar simulación de llamada de soporte aplicando protocolos de comunicación.',
    raId: 'ra-asist-01',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-04',
    fechaEntrega: '2024-09-06',
    tipo: 'practica'
  },
  {
    id: 'act-asist-03',
    nombre: 'Clasificación de 20 Incidentes',
    descripcion: 'Clasificar y priorizar 20 incidentes de ejemplo con justificación.',
    raId: 'ra-asist-02',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-09',
    fechaEntrega: '2024-09-13',
    tipo: 'individual'
  },
  {
    id: 'act-asist-04',
    nombre: 'Diagnóstico de Falla de Hardware',
    descripcion: 'Diagnosticar y reparar PC que no enciende (problema simulado).',
    raId: 'ra-asist-03',
    puntajeMaximo: 20,
    fechaAsignacion: '2024-09-16',
    fechaEntrega: '2024-09-20',
    tipo: 'practica'
  },
  {
    id: 'act-asist-05',
    nombre: 'Reparación de Inicio de Windows',
    descripcion: 'Reparar equipo con pantalla azul al inicio.',
    raId: 'ra-asist-03',
    puntajeMaximo: 20,
    fechaAsignacion: '2024-09-23',
    fechaEntrega: '2024-09-27',
    tipo: 'practica'
  },
  {
    id: 'act-asist-06',
    nombre: 'Eliminación de Malware',
    descripcion: 'Limpiar equipo infectado con virus y adware.',
    raId: 'ra-asist-03',
    puntajeMaximo: 20,
    fechaAsignacion: '2024-09-25',
    fechaEntrega: '2024-09-27',
    tipo: 'practica'
  },
  {
    id: 'act-asist-07',
    nombre: 'Diagnóstico de Problema de Red',
    descripcion: 'Diagnosticar y resolver problema de conectividad usando comandos.',
    raId: 'ra-asist-03',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-30',
    fechaEntrega: '2024-10-04',
    tipo: 'practica'
  },
  {
    id: 'act-asist-08',
    nombre: 'Configuración de Impresora en Red',
    descripcion: 'Instalar y configurar impresora compartida en red.',
    raId: 'ra-asist-03',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-10-07',
    fechaEntrega: '2024-10-11',
    tipo: 'practica'
  },
  {
    id: 'act-asist-09',
    nombre: 'Cierre Completo de Incidente',
    descripcion: 'Realizar todo el proceso de cierre con documentación y confirmación.',
    raId: 'ra-asist-04',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-10-14',
    fechaEntrega: '2024-10-18',
    tipo: 'practica'
  }
];

// Evaluaciones para Asistencia a Servicios Tecnológicos
export const evaluacionesAsistencia: Evaluacion[] = [
  {
    id: 'eval-asist-01',
    nombre: 'Primer Parcial - Mesa de Servicio y Comunicación',
    descripcion: 'Evaluación teórico-práctica sobre procesos de mesa de servicio y comunicación con usuarios.',
    tipo: 'parcial',
    raIds: ['ra-asist-01', 'ra-asist-02'],
    puntajeMaximo: 25,
    fecha: '2024-09-13',
    duracion: 90
  },
  {
    id: 'eval-asist-02',
    nombre: 'Segundo Parcial - Resolución de Problemas Hardware/Software',
    descripcion: 'Evaluación práctica de diagnóstico y reparación de equipos.',
    tipo: 'parcial',
    raIds: ['ra-asist-03'],
    puntajeMaximo: 25,
    fecha: '2024-10-04',
    duracion: 120
  },
  {
    id: 'eval-asist-03',
    nombre: 'Tercer Parcial - Redes y Periféricos',
    descripcion: 'Evaluación de diagnóstico de red y soporte de periféricos.',
    tipo: 'parcial',
    raIds: ['ra-asist-03'],
    puntajeMaximo: 25,
    fecha: '2024-10-18',
    duracion: 90
  },
  {
    id: 'eval-asist-04',
    nombre: 'Proyecto Final - Simulación de Mesa de Servicio',
    descripcion: 'Simulación integral de 4 horas atendiendo incidentes reales.',
    tipo: 'final',
    raIds: ['ra-asist-01', 'ra-asist-02', 'ra-asist-03', 'ra-asist-04'],
    puntajeMaximo: 25,
    fecha: '2024-10-25',
    duracion: 240
  }
];

// Proyecto para Asistencia a Servicios Tecnológicos
export const proyectoAsistencia: Proyecto = {
  id: 'proy-asist-01',
  nombre: 'Implementación de Mesa de Servicio Simulada',
  descripcion: 'Implementar y operar una mesa de servicio completa durante una jornada, atendiendo incidentes reales de hardware, software y red, cumpliendo con SLAs y documentando todo el proceso.',
  raIds: ['ra-asist-01', 'ra-asist-02', 'ra-asist-03', 'ra-asist-04'],
  rubrica: {
    id: 'rub-asist-01',
    nombre: 'Rúbrica Mesa de Servicio Simulada',
    descripcion: 'Evaluación del desempeño en mesa de servicio',
    criterios: [
      {
        id: 'crit-01',
        nombre: 'Registro y Clasificación',
        descripcion: 'Calidad del registro inicial y clasificación del incidente',
        puntajeMaximo: 25,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Registro completo, clasificación precisa', puntaje: 25 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Registro completo con pequeñas omisiones', puntaje: 20 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Registro básico, clasificación correcta', puntaje: 15 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Registro incompleto o incorrecto', puntaje: 8 }
        ]
      },
      {
        id: 'crit-02',
        nombre: 'Comunicación con Usuario',
        descripcion: 'Calidad de la comunicación y manejo de la interacción',
        puntajeMaximo: 25,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Comunicación profesional, clara y empática', puntaje: 25 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buena comunicación con áreas menores de mejora', puntaje: 20 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Comunicación aceptable', puntaje: 15 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Problemas de comunicación significativos', puntaje: 8 }
        ]
      },
      {
        id: 'crit-03',
        nombre: 'Resolución Técnica',
        descripcion: 'Eficacia en la resolución del problema técnico',
        puntajeMaximo: 30,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Resolución óptima en tiempo récord', puntaje: 30 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Resolución correcta dentro del SLA', puntaje: 24 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Resolución con ayuda o fuera de tiempo', puntaje: 18 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'No resuelve o escalamiento incorrecto', puntaje: 10 }
        ]
      },
      {
        id: 'crit-04',
        nombre: 'Documentación y Cierre',
        descripcion: 'Calidad de la documentación y proceso de cierre',
        puntajeMaximo: 20,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Documentación completa y profesional', puntaje: 20 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buena documentación con mínimas omisiones', puntaje: 16 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Documentación básica', puntaje: 12 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Documentación incompleta', puntaje: 6 }
        ]
      }
    ],
    puntajeTotal: 100
  },
  fechaAsignacion: '2024-10-21',
  fechaEntrega: '2024-10-25',
  fases: [
    {
      id: 'fase-01',
      nombre: 'Preparación',
      descripcion: 'Configuración de sistema de tickets y preparación de escenarios',
      fechaInicio: '2024-10-21',
      fechaFin: '2024-10-22',
      entregables: ['Sistema configurado', 'Escenarios preparados', 'Roles asignados']
    },
    {
      id: 'fase-02',
      nombre: 'Operación',
      descripcion: 'Jornada de 4 horas atendiendo incidentes reales',
      fechaInicio: '2024-10-23',
      fechaFin: '2024-10-23',
      entregables: ['Incidentes atendidos', 'Documentación en tiempo real']
    },
    {
      id: 'fase-03',
      nombre: 'Evaluación',
      descripcion: 'Retroalimentación y evaluación del desempeño',
      fechaInicio: '2024-10-24',
      fechaFin: '2024-10-25',
      entregables: ['Portafolio de incidentes', 'Autoevaluación', 'Evaluación del equipo']
    }
  ]
};

// ==================== MÓDULO: REPARACIÓN Y MANTENIMIENTO ====================

export const planClasesReparacion: PlanClase[] = [
  {
    id: 'pc-rep-01',
    semana: 1,
    fechaInicio: '2024-09-02',
    fechaFin: '2024-09-06',
    tema: 'Fundamentos del Mantenimiento Preventivo',
    objetivos: [
      'Comprender la importancia del mantenimiento preventivo',
      'Elaborar cronogramas de mantenimiento',
      'Identificar componentes críticos a verificar'
    ],
    contenidos: [
      'Tipos de mantenimiento: preventivo, correctivo, predictivo',
      'Planificación de mantenimiento: frecuencias, checklists',
      'Herramientas de gestión de mantenimiento',
      'Documentación de mantenimiento',
      'Indicadores de gestión (KPIs)'
    ],
    actividadesDocente: [
      'Presentación de metodologías de mantenimiento',
      'Ejemplos de cronogramas reales',
      'Demostración de software de gestión',
      'Análisis de casos de éxito'
    ],
    actividadesEstudiante: [
      'Elaborar cronograma de mantenimiento mensual',
      'Crear checklist de verificación',
      'Investigar herramientas de gestión',
      'Definir KPIs para área de TI'
    ],
    recursos: [
      'Plantillas de cronogramas',
      'Software de gestión (GLPI)',
      'Checklists de mantenimiento',
      'Casos de estudio'
    ],
    raIds: ['ra-rep-01'],
    evidencias: [
      'Cronograma de mantenimiento elaborado',
      'Checklist completo',
      'Investigación de herramientas'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de planificación',
      'Lista de cotejo de cronograma'
    ]
  },
  {
    id: 'pc-rep-02',
    semana: 2,
    fechaInicio: '2024-09-09',
    fechaFin: '2024-09-13',
    tema: 'Mantenimiento de Hardware - Limpieza y Verificación',
    objetivos: [
      'Realizar limpieza interna y externa de equipos',
      'Verificar funcionamiento de componentes físicos',
      'Identificar signos de deterioro preventivamente'
    ],
    contenidos: [
      'Herramientas y materiales de limpieza',
      'Limpieza de componentes: placa, ventiladores, disipadores',
      'Verificación de conexiones y cables',
      'Revisión de estado de capacitores',
      'Control térmico: temperaturas normales'
    ],
    actividadesDocente: [
      'Demostración de técnica de limpieza segura',
      'Uso de aire comprimido y aspiradora',
      'Medición de temperaturas con infrarrojo',
      'Identificación de componentes en mal estado'
    ],
    actividadesEstudiante: [
      'Desarmar y limpiar PC completa',
      'Verificar todas las conexiones',
      'Medir temperaturas antes y después',
      'Documentar estado de cada componente'
    ],
    recursos: [
      'Equipos para mantenimiento',
      'Aire comprimido',
      'Aspiradora ESD',
      'Alcohol isopropílico',
      'Brochas antiestáticas',
      'Termómetro infrarrojo',
      'Kit de herramientas'
    ],
    raIds: ['ra-rep-02'],
    evidencias: [
      'PC limpia y funcionando',
      'Registro fotográfico antes/después',
      'Informe de estado de componentes'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de limpieza',
      'Lista de cotejo de verificación'
    ]
  },
  {
    id: 'pc-rep-03',
    semana: 3,
    fechaInicio: '2024-09-16',
    fechaFin: '2024-09-20',
    tema: 'Mantenimiento de Software - Optimización del Sistema',
    objetivos: [
      'Optimizar el rendimiento del sistema operativo',
      'Eliminar archivos innecesarios y malware',
      'Actualizar software y drivers'
    ],
    contenidos: [
      'Limpieza de disco y archivos temporales',
      'Desfragmentación y optimización',
      'Gestión de programas de inicio',
      'Eliminación de malware y PUPs',
      'Actualización de Windows y drivers',
      'Herramientas: CCleaner, Malwarebytes, Driver Booster'
    ],
    actividadesDocente: [
      'Demostración de herramientas de optimización',
      'Análisis de consumo de recursos',
      'Guía de eliminación de malware',
      'Procedimiento de actualización segura'
    ],
    actividadesEstudiante: [
      'Optimizar PC lenta (máquina virtual)',
      'Eliminar malware de equipo infectado',
      'Actualizar todos los drivers',
      'Documentar mejoras de rendimiento'
    ],
    recursos: [
      'Máquinas virtuales con problemas',
      'Herramientas de optimización',
      'Antivirus y antimalware',
      'Software de actualización de drivers'
    ],
    raIds: ['ra-rep-03'],
    evidencias: [
      'PC optimizada con métricas antes/después',
      'Informe de malware eliminado',
      'Lista de actualizaciones aplicadas'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de optimización',
      'Lista de cotejo de seguridad'
    ]
  },
  {
    id: 'pc-rep-04',
    semana: 4,
    fechaInicio: '2024-09-23',
    fechaFin: '2024-09-27',
    tema: 'Diagnóstico de Fallas - Parte Lógica',
    objetivos: [
      'Diagnosticar fallas mediante análisis lógico',
      'Interpretar códigos de error y logs',
      'Aplicar técnicas de resolución sistemática'
    ],
    contenidos: [
      'Metodología de diagnóstico sistemático',
      'Códigos POST y beeps de error',
      'Visor de eventos de Windows',
      'Logs de aplicaciones y sistema',
      'Herramientas de diagnóstico: WhoCrashed, BlueScreenView'
    ],
    actividadesDocente: [
      'Presentación de metodología de diagnóstico',
      'Interpretación de códigos de error',
      'Análisis de logs del sistema',
      'Resolución de casos de estudio'
    ],
    actividadesEstudiante: [
      'Diagnosticar PC con falla simulada',
      'Interpretar pantalla azul con herramientas',
      'Analizar visor de eventos',
      'Documentar proceso de diagnóstico'
    ],
    recursos: [
      'PCs con problemas simulados',
      'Tabla de códigos POST y beeps',
      'Herramientas de análisis de logs',
      'Casos de estudio documentados'
    ],
    raIds: ['ra-rep-04'],
    evidencias: [
      'Diagnóstico completo documentado',
      'Análisis de logs presentado',
      'Solución aplicada y verificada'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de diagnóstico',
      'Lista de cotejo de metodología'
    ]
  },
  {
    id: 'pc-rep-05',
    semana: 5,
    fechaInicio: '2024-09-30',
    fechaFin: '2024-10-04',
    tema: 'Diagnóstico de Fallas - Parte Física',
    objetivos: [
      'Diagnosticar fallas de componentes físicos',
      'Usar herramientas de diagnóstico especializadas',
      'Determinar reemplazo de componentes'
    ],
    contenidos: [
      'Diagnóstico de fuente de poder con multímetro',
      'Tester de fuentes ATX',
      'Memtest86+ para diagnóstico de RAM',
      'Herramientas de diagnóstico de disco',
      'Identificación de componentes quemados'
    ],
    actividadesDocente: [
      'Demostración de uso de tester de fuentes',
      'Ejecución de Memtest86+',
      'Análisis de SMART de disco duro',
      'Identificación visual de daños'
    ],
    actividadesEstudiante: [
      'Diagnosticar fuente de poder',
      'Probar módulos de RAM',
      'Verificar estado de disco duro',
      'Identificar componentes dañados'
    ],
    recursos: [
      'Tester de fuentes ATX',
      'Memtest86+ en USB',
      'CrystalDiskInfo, HD Tune',
      'Multímetros',
      'Componentes con fallas conocidas'
    ],
    raIds: ['ra-rep-04'],
    evidencias: [
      'Informe de diagnóstico físico completo',
      'Capturas de herramientas de diagnóstico',
      'Recomendación de reemplazo justificada'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de diagnóstico físico',
      'Lista de cotejo de herramientas'
    ]
  },
  {
    id: 'pc-rep-06',
    semana: 6,
    fechaInicio: '2024-10-07',
    fechaFin: '2024-10-11',
    tema: 'Reparación y Reemplazo de Componentes',
    objetivos: [
      'Reemplazar componentes dañados',
      'Realizar reparaciones de nivel componente básico',
      'Verificar funcionamiento post-reparación'
    ],
    contenidos: [
      'Procedimiento de reemplazo de disco duro',
      'Reemplazo de módulos de RAM',
      'Cambio de fuente de poder',
      'Reemplazo de ventiladores',
      'Recuperación de datos básica',
      'Copias de seguridad preventivas'
    ],
    actividadesDocente: [
      'Demostración de clonación de disco',
      'Procedimiento de reemplazo de componentes',
      'Uso de dock de disco para recuperación',
      'Verificación post-reparación'
    ],
    actividadesEstudiante: [
      'Reemplazar disco duro y clonar sistema',
      'Ampliar memoria RAM',
      'Cambiar fuente de poder',
      'Realizar backup completo'
    ],
    recursos: [
      'Discos duros de repuesto',
      'Módulos de RAM',
      'Fuentes de poder',
      'Dock de disco USB',
      'Software de clonación (Macrium Reflect)',
      'Herramientas de recuperación'
    ],
    raIds: ['ra-rep-05'],
    evidencias: [
      'Componente reemplazado exitosamente',
      'Sistema funcionando post-reparación',
      'Backup realizado y verificado'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de reparación',
      'Lista de cotejo de verificación'
    ]
  },
  {
    id: 'pc-rep-07',
    semana: 7,
    fechaInicio: '2024-10-14',
    fechaFin: '2024-10-18',
    tema: 'Gestión de Backups y Recuperación',
    objetivos: [
      'Implementar estrategias de backup',
      'Recuperar datos de backups',
      'Crear imágenes de sistema'
    ],
    contenidos: [
      'Tipos de backup: completo, incremental, diferencial',
      'Herramientas de backup: Windows Backup, Macrium Reflect',
      'Imágenes de sistema y recuperación',
      'Backup en la nube: OneDrive, Google Drive',
      'Recuperación de archivos eliminados'
    ],
    actividadesDocente: [
      'Configuración de backup automático',
      'Creación de imagen de sistema',
      'Proceso de recuperación completo',
      'Uso de software de recuperación de archivos'
    ],
    actividadesEstudiante: [
      'Configurar backup automático',
      'Crear imagen de sistema',
      'Simular recuperación completa',
      'Recuperar archivos eliminados'
    ],
    recursos: [
      'Discos externos para backup',
      'Software Macrium Reflect',
      'Recuva para recuperación',
      'Unidades USB de recuperación'
    ],
    raIds: ['ra-rep-05'],
    evidencias: [
      'Backup configurado y funcionando',
      'Imagen de sistema creada',
      'Recuperación exitosa documentada'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de gestión de backups',
      'Lista de cotejo de recuperación'
    ]
  },
  {
    id: 'pc-rep-08',
    semana: 8,
    fechaInicio: '2024-10-21',
    fechaFin: '2024-10-25',
    tema: 'Proyecto Integrador - Reparación Completa',
    objetivos: [
      'Aplicar todos los conocimientos en reparación real',
      'Diagnosticar y reparar equipo con múltiples fallas',
      'Documentar todo el proceso técnicamente'
    ],
    contenidos: [
      'Asignación de equipos con fallas reales',
      'Diagnóstico completo',
      'Reparación y verificación',
      'Documentación técnica',
      'Presentación de resultados'
    ],
    actividadesDocente: [
      'Asignación de equipos',
      'Supervisión del proceso',
      'Retroalimentación continua',
      'Evaluación final'
    ],
    actividadesEstudiante: [
      'Diagnóstico completo del equipo asignado',
      'Reparación de todas las fallas',
      'Optimización del sistema',
      'Documentación y presentación'
    ],
    recursos: [
      'Equipos con fallas reales',
      'Componentes de repuesto',
      'Herramientas de diagnóstico',
      'Plantillas de documentación'
    ],
    raIds: ['ra-rep-01', 'ra-rep-02', 'ra-rep-03', 'ra-rep-04', 'ra-rep-05'],
    evidencias: [
      'Equipo reparado y funcionando',
      'Documentación técnica completa',
      'Presentación oral del proceso'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de proyecto integrador',
      'Lista de cotejo de reparación'
    ]
  }
];

// Actividades para Reparación y Mantenimiento
export const actividadesReparacion: Actividad[] = [
  {
    id: 'act-rep-01',
    nombre: 'Cronograma de Mantenimiento',
    descripcion: 'Elaborar cronograma mensual de mantenimiento para laboratorio de 20 PCs.',
    raId: 'ra-rep-01',
    puntajeMaximo: 10,
    fechaAsignacion: '2024-09-02',
    fechaEntrega: '2024-09-06',
    tipo: 'individual'
  },
  {
    id: 'act-rep-02',
    nombre: 'Limpieza Completa de PC',
    descripcion: 'Realizar limpieza interna y externa completa de una PC de laboratorio.',
    raId: 'ra-rep-02',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-09',
    fechaEntrega: '2024-09-13',
    tipo: 'practica'
  },
  {
    id: 'act-rep-03',
    nombre: 'Optimización de Sistema',
    descripcion: 'Optimizar PC lenta eliminando malware y archivos innecesarios.',
    raId: 'ra-rep-03',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-16',
    fechaEntrega: '2024-09-20',
    tipo: 'practica'
  },
  {
    id: 'act-rep-04',
    nombre: 'Análisis de Pantalla Azul',
    descripcion: 'Diagnosticar causa de BSOD usando herramientas especializadas.',
    raId: 'ra-rep-04',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-23',
    fechaEntrega: '2024-09-27',
    tipo: 'practica'
  },
  {
    id: 'act-rep-05',
    nombre: 'Diagnóstico de Hardware',
    descripcion: 'Diagnosticar completo de PC con falla usando todas las herramientas.',
    raId: 'ra-rep-04',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-30',
    fechaEntrega: '2024-10-04',
    tipo: 'practica'
  },
  {
    id: 'act-rep-06',
    nombre: 'Reemplazo de Disco Duro',
    descripcion: 'Reemplazar disco duro y clonar sistema completo.',
    raId: 'ra-rep-05',
    puntajeMaximo: 20,
    fechaAsignacion: '2024-10-07',
    fechaEntrega: '2024-10-11',
    tipo: 'practica'
  },
  {
    id: 'act-rep-07',
    nombre: 'Configuración de Backup',
    descripcion: 'Configurar backup automático y probar recuperación.',
    raId: 'ra-rep-05',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-10-14',
    fechaEntrega: '2024-10-18',
    tipo: 'practica'
  }
];

// Evaluaciones para Reparación y Mantenimiento
export const evaluacionesReparacion: Evaluacion[] = [
  {
    id: 'eval-rep-01',
    nombre: 'Primer Parcial - Mantenimiento Preventivo',
    descripcion: 'Evaluación teórico-práctica sobre planificación y ejecución de mantenimiento.',
    tipo: 'parcial',
    raIds: ['ra-rep-01', 'ra-rep-02'],
    puntajeMaximo: 20,
    fecha: '2024-09-13',
    duracion: 90
  },
  {
    id: 'eval-rep-02',
    nombre: 'Segundo Parcial - Mantenimiento de Software',
    descripcion: 'Evaluación práctica de optimización y seguridad de sistemas.',
    tipo: 'parcial',
    raIds: ['ra-rep-03'],
    puntajeMaximo: 20,
    fecha: '2024-09-27',
    duracion: 90
  },
  {
    id: 'eval-rep-03',
    nombre: 'Tercer Parcial - Diagnóstico de Fallas',
    descripcion: 'Evaluación práctica de diagnóstico de hardware y software.',
    tipo: 'parcial',
    raIds: ['ra-rep-04'],
    puntajeMaximo: 20,
    fecha: '2024-10-11',
    duracion: 120
  },
  {
    id: 'eval-rep-04',
    nombre: 'Cuarto Parcial - Reparación y Backups',
    descripcion: 'Evaluación de reemplazo de componentes y gestión de backups.',
    tipo: 'parcial',
    raIds: ['ra-rep-05'],
    puntajeMaximo: 20,
    fecha: '2024-10-18',
    duracion: 90
  },
  {
    id: 'eval-rep-05',
    nombre: 'Proyecto Final - Reparación Completa',
    descripcion: 'Reparación completa de equipo con múltiples fallas.',
    tipo: 'final',
    raIds: ['ra-rep-01', 'ra-rep-02', 'ra-rep-03', 'ra-rep-04', 'ra-rep-05'],
    puntajeMaximo: 20,
    fecha: '2024-10-25',
    duracion: 180
  }
];

// Proyecto para Reparación y Mantenimiento
export const proyectoReparacion: Proyecto = {
  id: 'proy-rep-01',
  nombre: 'Reparación de Equipo con Fallas Múltiples',
  descripcion: 'Diagnosticar y reparar un equipo de computo que presenta múltiples fallas (hardware y software), incluyendo limpieza, optimización, reemplazo de componentes si es necesario, y documentación completa del proceso.',
  raIds: ['ra-rep-01', 'ra-rep-02', 'ra-rep-03', 'ra-rep-04', 'ra-rep-05'],
  rubrica: {
    id: 'rub-rep-01',
    nombre: 'Rúbrica Reparación Completa',
    descripcion: 'Evaluación de reparación de equipo',
    criterios: [
      {
        id: 'crit-01',
        nombre: 'Diagnóstico',
        descripcion: 'Calidad y completitud del diagnóstico',
        puntajeMaximo: 25,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Diagnóstico completo y preciso de todas las fallas', puntaje: 25 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Diagnóstico correcto con mínimas omisiones', puntaje: 20 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Diagnóstico parcial pero funcional', puntaje: 15 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Diagnóstico incompleto o incorrecto', puntaje: 8 }
        ]
      },
      {
        id: 'crit-02',
        nombre: 'Reparación',
        descripcion: 'Eficacia de las reparaciones realizadas',
        puntajeMaximo: 30,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Todas las fallas reparadas, equipo como nuevo', puntaje: 30 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Reparaciones correctas, equipo funcional', puntaje: 24 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Reparaciones básicas, equipo funcional con limitaciones', puntaje: 18 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Fallas sin reparar o nuevos problemas', puntaje: 10 }
        ]
      },
      {
        id: 'crit-03',
        nombre: 'Optimización',
        descripcion: 'Mejoras de rendimiento aplicadas',
        puntajeMaximo: 20,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Optimización completa, rendimiento máximo', puntaje: 20 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buena optimización, mejoras notables', puntaje: 16 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Optimización básica', puntaje: 12 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Sin optimización', puntaje: 6 }
        ]
      },
      {
        id: 'crit-04',
        nombre: 'Documentación',
        descripcion: 'Calidad de la documentación técnica',
        puntajeMaximo: 15,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Documentación profesional y completa', puntaje: 15 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buena documentación con pequeñas omisiones', puntaje: 12 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Documentación básica', puntaje: 9 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Documentación incompleta', puntaje: 4 }
        ]
      },
      {
        id: 'crit-05',
        nombre: 'Presentación',
        descripcion: 'Calidad de la presentación oral',
        puntajeMaximo: 10,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Presentación clara, profesional y completa', puntaje: 10 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buena presentación', puntaje: 8 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Presentación aceptable', puntaje: 6 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Presentación deficiente', puntaje: 3 }
        ]
      }
    ],
    puntajeTotal: 100
  },
  fechaAsignacion: '2024-10-21',
  fechaEntrega: '2024-10-25',
  fases: [
    {
      id: 'fase-01',
      nombre: 'Diagnóstico',
      descripcion: 'Diagnóstico completo del equipo asignado',
      fechaInicio: '2024-10-21',
      fechaFin: '2024-10-22',
      entregables: ['Informe de diagnóstico', 'Lista de fallas encontradas', 'Plan de reparación']
    },
    {
      id: 'fase-02',
      nombre: 'Reparación',
      descripcion: 'Ejecución de reparaciones y optimización',
      fechaInicio: '2024-10-23',
      fechaFin: '2024-10-24',
      entregables: ['Equipo reparado', 'Registro de acciones', 'Evidencias']
    },
    {
      id: 'fase-03',
      nombre: 'Documentación',
      descripcion: 'Elaboración de documentación y presentación',
      fechaInicio: '2024-10-24',
      fechaFin: '2024-10-25',
      entregables: ['Manual técnico', 'Presentación', 'Entrega final']
    }
  ]
};

// ==================== MÓDULO: APLICACIÓN DE MANTENIMIENTO (5TO) ====================

export const planClasesMantenimiento5to: PlanClase[] = [
  {
    id: 'pc-mant5-01',
    semana: 1,
    fechaInicio: '2024-09-02',
    fechaFin: '2024-09-06',
    tema: 'Planificación Avanzada de Mantenimiento',
    objetivos: [
      'Diseñar planes de mantenimiento a nivel empresarial',
      'Implementar indicadores de gestión (KPIs)',
      'Gestionar inventario de equipos y repuestos'
    ],
    contenidos: [
      'Metodologías de gestión de mantenimiento: ITIL',
      'CMDB (Configuration Management Database)',
      'KPIs de mantenimiento: MTBF, MTTR, disponibilidad',
      'Gestión de inventario y repuestos críticos',
      'Software de gestión de mantenimiento empresarial'
    ],
    actividadesDocente: [
      'Presentación de marcos de gestión (ITIL)',
      'Diseño de dashboard de KPIs',
      'Configuración de CMDB en GLPI',
      'Casos de gestión empresarial'
    ],
    actividadesEstudiante: [
      'Diseñar plan de mantenimiento empresarial',
      'Configurar CMDB para 50 equipos',
      'Definir KPIs y crear dashboard',
      'Gestionar inventario de repuestos'
    ],
    recursos: [
      'Software GLPI con CMDB',
      'Plantillas de planes de mantenimiento',
      'Herramientas de dashboard',
      'Casos de empresas reales'
    ],
    raIds: ['ra-mant-01'],
    evidencias: [
      'Plan de mantenimiento empresarial',
      'CMDB configurado',
      'Dashboard de KPIs'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de planificación empresarial',
      'Lista de cotejo de CMDB'
    ]
  },
  {
    id: 'pc-mant5-02',
    semana: 2,
    fechaInicio: '2024-09-09',
    fechaFin: '2024-09-13',
    tema: 'Mantenimiento Preventivo Avanzado',
    objetivos: [
      'Implementar mantenimiento preventivo automatizado',
      'Usar herramientas de monitoreo remoto',
      'Generar reportes de mantenimiento'
    ],
    contenidos: [
      'Scripts de mantenimiento automatizado (PowerShell)',
      'Herramientas RMM (Remote Monitoring and Management)',
      'Monitoreo de temperaturas, discos, rendimiento',
      'Alertas automáticas por umbral',
      'Generación de reportes automáticos'
    ],
    actividadesDocente: [
      'Creación de scripts de mantenimiento',
      'Configuración de monitoreo remoto',
      'Demostración de sistema de alertas',
      'Automatización de reportes'
    ],
    actividadesEstudiante: [
      'Crear script de mantenimiento automatizado',
      'Configurar monitoreo de 10 equipos',
      'Establecer alertas por umbral',
      'Generar reporte mensual automático'
    ],
    recursos: [
      'PowerShell ISE',
      'Herramientas RMM (AnyDesk, TeamViewer)',
      'HWiNFO para monitoreo',
      'Task Scheduler'
    ],
    raIds: ['ra-mant-01', 'ra-mant-03'],
    evidencias: [
      'Script funcional de mantenimiento',
      'Sistema de monitoreo configurado',
      'Reporte automático generado'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de automatización',
      'Lista de cotejo de monitoreo'
    ]
  },
  {
    id: 'pc-mant5-03',
    semana: 3,
    fechaInicio: '2024-09-16',
    fechaFin: '2024-09-20',
    tema: 'Verificación de Componentes y Rendimiento',
    objetivos: [
      'Realizar benchmarking de sistemas',
      'Comparar rendimiento antes/después',
      'Identificar cuellos de botella'
    ],
    contenidos: [
      'Herramientas de benchmarking: UserBenchmark, 3DMark',
      'Análisis de rendimiento de disco, CPU, RAM',
      'Monitoreo de temperaturas bajo carga',
      'Pruebas de estrés: Prime95, FurMark',
      'Interpretación de resultados'
    ],
    actividadesDocente: [
      'Demostración de herramientas de benchmark',
      'Análisis de resultados de pruebas',
      'Identificación de cuellos de botella',
      'Recomendaciones de mejora'
    ],
    actividadesEstudiante: [
      'Realizar benchmark completo de PC',
      'Comparar resultados con referencias',
      'Identificar componente limitante',
      'Proponer mejoras justificadas'
    ],
    recursos: [
      'Software de benchmarking',
      'Equipos variados para pruebas',
      'Base de datos de referencias',
      'Herramientas de estrés'
    ],
    raIds: ['ra-mant-02'],
    evidencias: [
      'Reporte de benchmark completo',
      'Análisis de cuellos de botella',
      'Propuesta de mejoras'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de análisis de rendimiento',
      'Lista de cotejo de benchmarking'
    ]
  },
  {
    id: 'pc-mant5-04',
    semana: 4,
    fechaInicio: '2024-09-23',
    fechaFin: '2024-09-27',
    tema: 'Mantenimiento Correctivo Avanzado',
    objetivos: [
      'Reparar fallas complejas de hardware',
      'Recuperar datos de discos dañados',
      'Reparar daños a nivel componente'
    ],
    contenidos: [
      'Reparación de sectores defectuosos (HDD Regenerator)',
      'Recuperación de datos con herramientas avanzadas',
      'Reballing de chips (conceptual)',
      'Reemplazo de conectores y puertos',
      'Reparación de pistas en placa base'
    ],
    actividadesDocente: [
      'Demostración de recuperación de datos',
      'Técnicas de reparación avanzada',
      'Uso de estación de soldadura SMD',
      'Casos de reparación exitosa'
    ],
    actividadesEstudiante: [
      'Recuperar datos de disco con sectores dañados',
      'Reparar conector USB roto',
      'Práctica de soldadura SMD',
      'Documentar proceso de reparación'
    ],
    recursos: [
      'Discos con sectores dañados',
      'Software de recuperación (R-Studio)',
      'Estación de soldadura SMD',
      'Microscopio para soldadura',
      'Conectores de repuesto'
    ],
    raIds: ['ra-mant-04'],
    evidencias: [
      'Datos recuperados exitosamente',
      'Reparación física completada',
      'Documentación técnica'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de reparación avanzada',
      'Lista de cotejo de técnicas'
    ]
  },
  {
    id: 'pc-mant5-05',
    semana: 5,
    fechaInicio: '2024-09-30',
    fechaFin: '2024-10-04',
    tema: 'Gestión de Parches y Actualizaciones',
    objetivos: [
      'Implementar gestión centralizada de actualizaciones',
      'Probar actualizaciones antes de despliegue',
      'Gestionar rollback de actualizaciones problemáticas'
    ],
    contenidos: [
      'WSUS (Windows Server Update Services)',
      'Políticas de actualización por grupos',
      'Anillo de validación de actualizaciones',
      'Rollback de actualizaciones',
      'Inventario de software y versiones'
    ],
    actividadesDocente: [
      'Configuración de WSUS',
      'Creación de grupos de actualización',
      'Procedimiento de rollback',
      'Gestión de inventario de software'
    ],
    actividadesEstudiante: [
      'Configurar servidor WSUS',
      'Crear políticas de actualización',
      'Probar actualización en grupo piloto',
      'Documentar procedimiento de rollback'
    ],
    recursos: [
      'Windows Server con WSUS',
      'Grupo de PCs de prueba',
      'Documentación de Microsoft',
      'Herramientas de inventario'
    ],
    raIds: ['ra-mant-03'],
    evidencias: [
      'WSUS configurado y funcionando',
      'Políticas de actualización implementadas',
      'Documentación de rollback'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de gestión de parches',
      'Lista de cotejo de WSUS'
    ]
  },
  {
    id: 'pc-mant5-06',
    semana: 6,
    fechaInicio: '2024-10-07',
    fechaFin: '2024-10-11',
    tema: 'Proyecto Integrador - Mantenimiento Empresarial',
    objetivos: [
      'Implementar sistema completo de mantenimiento',
      'Gestionar flota de equipos de manera profesional',
      'Generar valor mediante mantenimiento preventivo'
    ],
    contenidos: [
      'Definición de alcance del proyecto',
      'Implementación de CMDB',
      'Configuración de monitoreo y alertas',
      'Automatización de tareas',
      'Generación de reportes de valor'
    ],
    actividadesDocente: [
      'Orientación del proyecto',
      'Supervisión de implementación',
      'Revisión de avances',
      'Evaluación final'
    ],
    actividadesEstudiante: [
      'Implementar sistema completo para 20 equipos',
      'Configurar todas las herramientas',
      'Operar sistema durante una semana',
      'Presentar resultados y valor generado'
    ],
    recursos: [
      'Laboratorio con 20 PCs',
      'Servidor para WSUS y GLPI',
      'Herramientas de monitoreo',
      'Plantillas de documentación'
    ],
    raIds: ['ra-mant-01', 'ra-mant-02', 'ra-mant-03', 'ra-mant-04'],
    evidencias: [
      'Sistema implementado y operando',
      'Reportes de valor generado',
      'Presentación ejecutiva'
    ],
    instrumentosEvaluacion: [
      'Rúbrica de proyecto integrador',
      'Evaluación de resultados'
    ]
  }
];

// Actividades para Mantenimiento 5to
export const actividadesMantenimiento5to: Actividad[] = [
  {
    id: 'act-mant5-01',
    nombre: 'Diseño de Plan Empresarial',
    descripcion: 'Diseñar plan de mantenimiento para empresa de 100 equipos.',
    raId: 'ra-mant-01',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-02',
    fechaEntrega: '2024-09-06',
    tipo: 'individual'
  },
  {
    id: 'act-mant5-02',
    nombre: 'Configuración de CMDB',
    descripcion: 'Configurar CMDB en GLPI para inventario completo.',
    raId: 'ra-mant-01',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-04',
    fechaEntrega: '2024-09-09',
    tipo: 'practica'
  },
  {
    id: 'act-mant5-03',
    nombre: 'Script de Mantenimiento Automatizado',
    descripcion: 'Crear script PowerShell para mantenimiento automático.',
    raId: 'ra-mant-03',
    puntajeMaximo: 20,
    fechaAsignacion: '2024-09-09',
    fechaEntrega: '2024-09-13',
    tipo: 'practica'
  },
  {
    id: 'act-mant5-04',
    nombre: 'Benchmark y Análisis',
    descripcion: 'Realizar benchmark completo y proponer mejoras.',
    raId: 'ra-mant-02',
    puntajeMaximo: 15,
    fechaAsignacion: '2024-09-16',
    fechaEntrega: '2024-09-20',
    tipo: 'practica'
  },
  {
    id: 'act-mant5-05',
    nombre: 'Recuperación de Datos Avanzada',
    descripcion: 'Recuperar datos de disco con daño físico leve.',
    raId: 'ra-mant-04',
    puntajeMaximo: 20,
    fechaAsignacion: '2024-09-23',
    fechaEntrega: '2024-09-27',
    tipo: 'practica'
  },
  {
    id: 'act-mant5-06',
    nombre: 'Configuración de WSUS',
    descripcion: 'Configurar servidor WSUS con políticas de actualización.',
    raId: 'ra-mant-03',
    puntajeMaximo: 20,
    fechaAsignacion: '2024-09-30',
    fechaEntrega: '2024-10-04',
    tipo: 'practica'
  }
];

// Evaluaciones para Mantenimiento 5to
export const evaluacionesMantenimiento5to: Evaluacion[] = [
  {
    id: 'eval-mant5-01',
    nombre: 'Primer Parcial - Planificación y CMDB',
    descripcion: 'Evaluación de planificación empresarial y gestión de configuración.',
    tipo: 'parcial',
    raIds: ['ra-mant-01'],
    puntajeMaximo: 25,
    fecha: '2024-09-13',
    duracion: 90
  },
  {
    id: 'eval-mant5-02',
    nombre: 'Segundo Parcial - Automatización y Monitoreo',
    descripcion: 'Evaluación práctica de scripts y monitoreo remoto.',
    tipo: 'parcial',
    raIds: ['ra-mant-02', 'ra-mant-03'],
    puntajeMaximo: 25,
    fecha: '2024-09-27',
    duracion: 120
  },
  {
    id: 'eval-mant5-03',
    nombre: 'Tercer Parcial - Reparación Avanzada',
    descripcion: 'Evaluación de técnicas de reparación y recuperación.',
    tipo: 'parcial',
    raIds: ['ra-mant-04'],
    puntajeMaximo: 25,
    fecha: '2024-10-11',
    duracion: 120
  },
  {
    id: 'eval-mant5-04',
    nombre: 'Proyecto Final - Sistema de Mantenimiento',
    descripcion: 'Implementación completa de sistema de mantenimiento empresarial.',
    tipo: 'final',
    raIds: ['ra-mant-01', 'ra-mant-02', 'ra-mant-03', 'ra-mant-04'],
    puntajeMaximo: 25,
    fecha: '2024-10-18',
    duracion: 180
  }
];

// Proyecto para Mantenimiento 5to
export const proyectoMantenimiento5to: Proyecto = {
  id: 'proy-mant5-01',
  nombre: 'Implementación de Sistema de Mantenimiento Empresarial',
  descripcion: 'Diseñar e implementar un sistema completo de mantenimiento preventivo y correctivo para una flota de 20 equipos, incluyendo CMDB, monitoreo automatizado, gestión de actualizaciones y generación de reportes de valor.',
  raIds: ['ra-mant-01', 'ra-mant-02', 'ra-mant-03', 'ra-mant-04'],
  rubrica: {
    id: 'rub-mant5-01',
    nombre: 'Rúbrica Sistema de Mantenimiento Empresarial',
    descripcion: 'Evaluación del sistema implementado',
    criterios: [
      {
        id: 'crit-01',
        nombre: 'Planificación y CMDB',
        descripcion: 'Calidad del plan y configuración del CMDB',
        puntajeMaximo: 25,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Plan completo, CMDB perfectamente configurado', puntaje: 25 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Plan y CMDB bien configurados', puntaje: 20 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Plan básico, CMDB funcional', puntaje: 15 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Plan incompleto o CMDB con errores', puntaje: 8 }
        ]
      },
      {
        id: 'crit-02',
        nombre: 'Automatización y Monitoreo',
        descripcion: 'Eficacia de scripts y sistema de monitoreo',
        puntajeMaximo: 25,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Automatización completa, monitoreo en tiempo real', puntaje: 25 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buena automatización y monitoreo funcional', puntaje: 20 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Automatización básica', puntaje: 15 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Sin automatización efectiva', puntaje: 8 }
        ]
      },
      {
        id: 'crit-03',
        nombre: 'Gestión de Actualizaciones',
        descripcion: 'Configuración y funcionamiento de WSUS',
        puntajeMaximo: 25,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'WSUS perfectamente configurado con políticas apropiadas', puntaje: 25 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'WSUS configurado correctamente', puntaje: 20 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Configuración básica funcional', puntaje: 15 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Problemas de configuración', puntaje: 8 }
        ]
      },
      {
        id: 'crit-04',
        nombre: 'Reportes y Valor Generado',
        descripcion: 'Calidad de reportes y demostración de valor',
        puntajeMaximo: 25,
        niveles: [
          { id: 'n1', nombre: 'Excelente', descripcion: 'Reportes ejecutivos profesionales, valor claramente demostrado', puntaje: 25 },
          { id: 'n2', nombre: 'Bueno', descripcion: 'Buenos reportes con valor identificado', puntaje: 20 },
          { id: 'n3', nombre: 'Regular', descripcion: 'Reportes básicos', puntaje: 15 },
          { id: 'n4', nombre: 'Deficiente', descripcion: 'Reportes incompletos', puntaje: 8 }
        ]
      }
    ],
    puntajeTotal: 100
  },
  fechaAsignacion: '2024-09-30',
  fechaEntrega: '2024-10-18',
  fases: [
    {
      id: 'fase-01',
      nombre: 'Diseño y Planificación',
      descripcion: 'Diseño del sistema y configuración inicial',
      fechaInicio: '2024-09-30',
      fechaFin: '2024-10-04',
      entregables: ['Plan de mantenimiento', 'CMDB configurado', 'Presupuesto de recursos']
    },
    {
      id: 'fase-02',
      nombre: 'Implementación',
      descripcion: 'Configuración de herramientas y automatización',
      fechaInicio: '2024-10-07',
      fechaFin: '2024-10-11',
      entregables: ['Scripts funcionando', 'Monitoreo activo', 'WSUS configurado']
    },
    {
      id: 'fase-03',
      nombre: 'Operación y Reportes',
      descripcion: 'Operación del sistema y generación de valor',
      fechaInicio: '2024-10-14',
      fechaFin: '2024-10-18',
      entregables: ['Sistema operando', 'Reportes ejecutivos', 'Presentación final']
    }
  ]
};

// Exportar todo el contenido por módulo
export const CONTENIDO_MODULOS = {
  'mod-elec-001': {
    planClases: planClasesElectronica,
    actividades: actividadesElectronica,
    evaluaciones: evaluacionesElectronica,
    proyectos: [proyectoElectronica]
  },
  'mod-asist-001': {
    planClases: planClasesAsistencia,
    actividades: actividadesAsistencia,
    evaluaciones: evaluacionesAsistencia,
    proyectos: [proyectoAsistencia]
  },
  'mod-rep-001': {
    planClases: planClasesReparacion,
    actividades: actividadesReparacion,
    evaluaciones: evaluacionesReparacion,
    proyectos: [proyectoReparacion]
  },
  'mod-mant-001': {
    planClases: planClasesMantenimiento5to,
    actividades: actividadesMantenimiento5to,
    evaluaciones: evaluacionesMantenimiento5to,
    proyectos: [proyectoMantenimiento5to]
  }
};
