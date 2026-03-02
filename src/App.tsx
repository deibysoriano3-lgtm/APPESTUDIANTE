import { useState, useCallback } from 'react';
import {
  BookOpen, Users, Calendar, ClipboardList,
  FileText, Award, GraduationCap, Plus, Upload,
  Download, Trash2, ChevronRight,
  Menu, Calculator, CheckCircle, AlertCircle,
  Settings, LogOut, Clock, Target, ListChecks, Save, Inbox, Database, Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { useEstudiantes } from '@/hooks/useEstudiantes';
import { useAuth } from '@/hooks/useAuth';
import { useEntregas } from '@/hooks/useEntregas';
import { useActividades } from '@/hooks/useActividades';
import type { Modulo, Actividad, Evaluacion } from '@/types';
import { MODULOS_4TO, MODULOS_5TO, TODOS_LOS_MODULOS, validarPorcentajesRA, calcularCalificacionFinal } from '@/types';
import * as XLSX from 'xlsx';
import './App.css';

import { LoginUnificado } from '@/components/LoginUnificado';
import { PortalEstudiante } from '@/components/PortalEstudiante';
import { ActividadEstudianteView } from '@/components/ActividadEstudianteView';
import { EvaluacionEstudianteView } from '@/components/EvaluacionEstudianteView';
import { EntregasDocenteView } from '@/components/EntregasDocenteView';
import { BancoPreguntasView } from '@/components/BancoPreguntasView';
import { useBancoPreguntas } from '@/hooks/useBancoPreguntas';
import { useEvaluaciones } from '@/hooks/useEvaluaciones';

type Vista = 'inicio' | 'modulo' | 'estudiantes' | 'plan-clases' | 'actividades' | 'evaluaciones' | 'proyectos' | 'calificaciones' | 'entregas' | 'banco-preguntas';

function App() {
  // ── Auth ──────────────────────────────────────────────
  const { sesion, error: errorAuth, login, logout, clearError } = useAuth();

  // ── Estado docente ────────────────────────────────────
  const [vistaActual, setVistaActual] = useState<Vista>('inicio');
  const [cursoSeleccionado, setCursoSeleccionado] = useState<'4to' | '5to'>('4to');
  const [moduloSeleccionado, setModuloSeleccionado] = useState<Modulo | null>(null);
  const [sidebarAbierto, setSidebarAbierto] = useState(true);
  const [dialogoAbierto, setDialogoAbierto] = useState(false);
  const [dialogoExcelAbierto, setDialogoExcelAbierto] = useState(false);
  const [nuevoEstudiante, setNuevoEstudiante] = useState({
    nombre: '', apellido: '', matricula: '', email: '', telefono: '', fechaNacimiento: '',
  });

  // Calificaciones editables (docente)
  const [calificacionesEditadas, setCalificacionesEditadas] = useState<Record<string, Record<string, number>>>({});

  // ── Estado estudiante ────────────────────────────────
  const [actividadAbierta, setActividadAbierta] = useState<Actividad | null>(null);
  const [evaluacionAbierta, setEvaluacionAbierta] = useState<Evaluacion | null>(null);

  // ── Nueva actividad (docente) ──────────────────────
  const [dialogoActividadAbierto, setDialogoActividadAbierto] = useState(false);
  const [nuevaActividad, setNuevaActividad] = useState({
    nombre: '', descripcion: '', fechaAsignacion: new Date().toISOString().split('T')[0],
    fechaEntrega: '', puntajeMaximo: 100, tipo: 'individual' as Actividad['tipo'], raId: '',
  });

  // ── Nueva evaluación (docente) ──────────────────────
  const [dialogoEvaluacionAbierto, setDialogoEvaluacionAbierto] = useState(false);
  const [nuevaEvaluacion, setNuevaEvaluacion] = useState({
    nombre: '', descripcion: '', tipo: 'parcial' as Evaluacion['tipo'],
    raIds: [] as string[], puntajeMaximo: 20, fecha: new Date().toISOString().split('T')[0],
    duracion: 60, preguntas: [] as any[],
  });
  const [busquedaPregunta, setBusquedaPregunta] = useState('');
  const [filtroRAPregunta, setFiltroRAPregunta] = useState('');

  const { toast } = useToast();
  const { agregarActividad, getActividadesDeModulo } = useActividades();
  const {
    estudiantes, agregarEstudiante, agregarEstudiantesBatch, eliminarEstudiante,
    getEstudiantesPorModulo, getEstudiantePorId, actualizarCalificacionRA, limpiarTodosLosDatos,
  } = useEstudiantes();
  const {
    agregarEntrega, getEntregaPorActividad, getEntregasPorEstudiante,
    getEntregasPorModulo, calificarEntrega, guardarBorrador, getBorrador,
  } = useEntregas();

  // ── Banco de Preguntas ────────────────────────────────
  const { preguntas, guardarPregunta, eliminarPregunta } = useBancoPreguntas();
  const { evaluacionesCustom, agregarEvaluacion, eliminarEvaluacion, getEvaluacionesDeModulo } = useEvaluaciones();

  // ── Handlers docente ──────────────────────────────────
  const seleccionarModulo = useCallback((modulo: Modulo) => {
    setModuloSeleccionado(modulo);
    setVistaActual('modulo');
    setCalificacionesEditadas({});
  }, []);

  const volverAlInicio = useCallback(() => {
    setVistaActual('inicio');
    setModuloSeleccionado(null);
    setCalificacionesEditadas({});
  }, []);

  const handleEditarCalificacion = (estudianteId: string, raId: string, valor: number) => {
    setCalificacionesEditadas(prev => ({
      ...prev,
      [estudianteId]: { ...(prev[estudianteId] || {}), [raId]: valor },
    }));
  };

  const handleGuardarCalificaciones = () => {
    if (!moduloSeleccionado) return;
    let cambios = 0;
    Object.entries(calificacionesEditadas).forEach(([estudianteId, rasEditados]) => {
      Object.entries(rasEditados).forEach(([raId, puntaje]) => {
        const ra = moduloSeleccionado.resultadosAprendizaje.find(r => r.id === raId);
        if (ra) {
          actualizarCalificacionRA(estudianteId, raId, { puntajeObtenido: puntaje });
          cambios++;
        }
      });
    });
    setCalificacionesEditadas({});
    toast({ title: '✓ Calificaciones guardadas', description: `${cambios} calificaciones actualizadas.` });
  };

  const handleAgregarEstudiante = () => {
    if (!moduloSeleccionado) return;
    if (!nuevoEstudiante.nombre || !nuevoEstudiante.apellido || !nuevoEstudiante.matricula) {
      toast({ title: 'Error', description: 'Complete los campos obligatorios', variant: 'destructive' });
      return;
    }
    agregarEstudiante({ ...nuevoEstudiante, curso: moduloSeleccionado.curso, moduloId: moduloSeleccionado.id });
    toast({ title: '✓ Estudiante agregado' });
    setNuevoEstudiante({ nombre: '', apellido: '', matricula: '', email: '', telefono: '', fechaNacimiento: '' });
    setDialogoAbierto(false);
  };

  const handleImportarExcel = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!moduloSeleccionado) return;
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet) as any[];
        const estudiantesImportados = jsonData.map((row) => ({
          nombre: row.Nombre || row.nombre || '',
          apellido: row.Apellido || row.apellido || '',
          matricula: row.Matricula || row.matricula || row.Matrícula || '',
          email: row.Email || row.email || '',
          telefono: row.Telefono || row.telefono || row.Teléfono || '',
          fechaNacimiento: row.FechaNacimiento || row.fechaNacimiento || '',
          curso: moduloSeleccionado.curso,
          moduloId: moduloSeleccionado.id,
        }));
        const validos = estudiantesImportados.filter(est => est.nombre && est.apellido && est.matricula);
        if (validos.length > 0) {
          agregarEstudiantesBatch(validos);
          toast({ title: '✓ Importados', description: `${validos.length} estudiantes importados.` });
        } else {
          toast({ title: 'Error', description: 'No se encontraron datos válidos.', variant: 'destructive' });
        }
        setDialogoExcelAbierto(false);
      } catch {
        toast({ title: 'Error', description: 'Error al procesar el archivo.', variant: 'destructive' });
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleExportarExcel = () => {
    if (!moduloSeleccionado) return;
    const est = getEstudiantesPorModulo(moduloSeleccionado.curso, moduloSeleccionado.id);
    const datos = est.map(e => ({
      Nombre: e.nombre, Apellido: e.apellido, Matricula: e.matricula,
      Email: e.email || '', Telefono: e.telefono || '',
      FechaRegistro: new Date(e.fechaRegistro).toLocaleDateString(),
    }));
    const ws = XLSX.utils.json_to_sheet(datos);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Estudiantes');
    XLSX.writeFile(wb, `Estudiantes_${moduloSeleccionado.codigo}.xlsx`);
    toast({ title: '✓ Exportado', description: 'Archivo Excel exportado.' });
  };

  // ── Handlers estudiante ───────────────────────────────
  const handleLogout = () => {
    logout();
    setActividadAbierta(null);
    setEvaluacionAbierta(null);
  };

  const handleEntregarActividad = (contenido: string) => {
    if (!sesion || !actividadAbierta) return;
    agregarEntrega(sesion.estudianteId!, actividadAbierta.id, sesion.moduloId!, contenido);
    toast({ title: '✓ Actividad entregada' });
  };

  const handleGuardarBorrador = (contenido: string) => {
    if (!sesion || !actividadAbierta) return;
    guardarBorrador(sesion.estudianteId!, actividadAbierta.id, contenido);
  };

  const handleCrearActividad = () => {
    if (!moduloSeleccionado) return;
    if (!nuevaActividad.nombre || !nuevaActividad.fechaEntrega || !nuevaActividad.raId) {
      toast({ title: 'Error', description: 'Complete los campos obligatorios.', variant: 'destructive' });
      return;
    }
    agregarActividad(moduloSeleccionado.id, nuevaActividad);
    toast({ title: '✓ Actividad creada', description: 'La actividad ya está disponible para los estudiantes.' });
    setNuevaActividad({
      nombre: '', descripcion: '', fechaAsignacion: new Date().toISOString().split('T')[0],
      fechaEntrega: '', puntajeMaximo: 100, tipo: 'individual', raId: '',
    });
    setDialogoActividadAbierto(false);
  };
  const handleCrearEvaluacion = () => {
    if (!moduloSeleccionado) return;
    if (!nuevaEvaluacion.nombre || !nuevaEvaluacion.fecha || nuevaEvaluacion.raIds.length === 0) {
      toast({ title: 'Error', description: 'Complete los campos obligatorios (Nombre, Fecha, RA).', variant: 'destructive' });
      return;
    }
    agregarEvaluacion(moduloSeleccionado.id, nuevaEvaluacion);
    toast({ title: '✓ Evaluación creada', description: 'La evaluación ahora es visible para los estudiantes.' });
    setNuevaEvaluacion({
      nombre: '', descripcion: '', tipo: 'parcial',
      raIds: [], puntajeMaximo: 20, fecha: new Date().toISOString().split('T')[0],
      duracion: 60, preguntas: [],
    });
    setDialogoEvaluacionAbierto(false);
  };

  const handleEntregarEvaluacion = (contenido: string) => {
    if (!sesion || !evaluacionAbierta) return;
    agregarEntrega(sesion.estudianteId!, evaluacionAbierta.id, sesion.moduloId!, contenido);
    toast({ title: '✓ Evaluación enviada' });
  };

  // ═══════════════════════════════════════════════════════
  // LOGIN (si no hay sesión)
  // ═══════════════════════════════════════════════════════
  if (!sesion) {
    return (
      <LoginUnificado
        onLogin={login}
        errorAuth={errorAuth}
        onClearError={clearError}
      />
    );
  }

  // ═══════════════════════════════════════════════════════
  // PORTAL ESTUDIANTE
  // ═══════════════════════════════════════════════════════
  if (sesion.rol === 'estudiante') {
    const modulo = TODOS_LOS_MODULOS.find(m => m.id === sesion.moduloId);
    const estudiante = getEstudiantePorId(sesion.estudianteId!);

    if (!modulo || !estudiante) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white gap-4">
          <p className="text-slate-400">No se pudo cargar la información del módulo.</p>
          <Button onClick={handleLogout} variant="outline">Volver al inicio</Button>
        </div>
      );
    }

    // Vista de evaluación abierta
    if (evaluacionAbierta) {
      const entrega = getEntregaPorActividad(sesion.estudianteId!, evaluacionAbierta.id);
      const raInfo = evaluacionAbierta.raIds.map(id => {
        const ra = modulo.resultadosAprendizaje.find(r => r.id === id);
        return ra ? { codigo: ra.codigo, nombre: ra.nombre } : null;
      }).filter(Boolean) as { codigo: string; nombre: string }[];
      return (
        <EvaluacionEstudianteView
          evaluacion={evaluacionAbierta}
          raInfo={raInfo}
          entregaExistente={entrega}
          onEntregar={handleEntregarEvaluacion}
          onVolver={() => setEvaluacionAbierta(null)}
        />
      );
    }

    // Vista de actividad abierta
    if (actividadAbierta) {
      const entrega = getEntregaPorActividad(sesion.estudianteId!, actividadAbierta.id);
      const raInfo = modulo.resultadosAprendizaje.find(r => r.id === actividadAbierta.raId);
      const borrador = getBorrador(sesion.estudianteId!, actividadAbierta.id);
      return (
        <ActividadEstudianteView
          actividad={actividadAbierta}
          entregaExistente={entrega}
          borrador={borrador}
          raInfo={raInfo ? { codigo: raInfo.codigo, nombre: raInfo.nombre } : undefined}
          onEntregar={handleEntregarActividad}
          onGuardarBorrador={handleGuardarBorrador}
          onVolver={() => setActividadAbierta(null)}
        />
      );
    }

    const entregasEstudiante = getEntregasPorEstudiante(sesion.estudianteId!);
    const calificaciones = estudiante.calificaciones.map(c => ({
      raId: c.raId, raCodigo: c.raCodigo, raNombre: c.raNombre,
      puntajeObtenido: c.puntajeObtenido, porcentaje: c.porcentaje,
    }));

    return (
      <PortalEstudiante
        sesion={sesion}
        modulo={modulo}
        entregas={entregasEstudiante}
        calificaciones={calificaciones}
        actividadesExtra={getActividadesDeModulo(modulo.id)}
        evaluacionesExtra={getEvaluacionesDeModulo(modulo.id)}
        onAbrirActividad={setActividadAbierta}
        onAbrirEvaluacion={setEvaluacionAbierta}
        onLogout={handleLogout}
      />
    );
  }

  // ═══════════════════════════════════════════════════════
  // PORTAL DOCENTE
  // ═══════════════════════════════════════════════════════

  // ── RENDERS DOCENTE ────────────────────────────────────
  const renderInicio = () => (
    <div className="space-y-8">
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl font-bold text-slate-900">Sistema de Gestión Educativa</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Plataforma integral para la gestión de módulos formativos, estudiantes, calificaciones y seguimiento académico
        </p>
      </div>
      <div className="flex justify-center">
        <Tabs value={cursoSeleccionado} onValueChange={(v: string) => setCursoSeleccionado(v as '4to' | '5to')} className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="4to" className="text-lg py-3"><GraduationCap className="w-5 h-5 mr-2" />4to Año</TabsTrigger>
            <TabsTrigger value="5to" className="text-lg py-3"><GraduationCap className="w-5 h-5 mr-2" />5to Año</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(cursoSeleccionado === '4to' ? MODULOS_4TO : MODULOS_5TO).map((modulo) => (
          <Card key={modulo.id} className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-blue-500" onClick={() => seleccionarModulo(modulo)}>
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">{modulo.codigo}</Badge>
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <CardTitle className="text-lg mt-2">{modulo.nombre}</CardTitle>
              <CardDescription className="text-sm line-clamp-2">{modulo.descripcion}</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm"><span className="text-slate-600">Duración:</span><span className="font-medium">{modulo.duracionHoras}h</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-600">Horas/semana:</span><span className="font-medium">{modulo.horasSemana}h</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-600">RAs:</span><span className="font-medium">{modulo.resultadosAprendizaje.length}</span></div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Estudiantes:</span>
                  <Badge variant="outline">{getEstudiantesPorModulo(cursoSeleccionado, modulo.id).length}</Badge>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-slate-50">
              <Button variant="ghost" className="w-full text-blue-600 hover:text-blue-700">Ver detalles <ChevronRight className="w-4 h-4 ml-1" /></Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <Card className="mt-8">
        <CardHeader><CardTitle className="flex items-center gap-2"><Award className="w-6 h-6 text-amber-500" />Resumen General</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg"><div className="text-3xl font-bold text-blue-600">{estudiantes.filter(e => e.curso === '4to').length}</div><div className="text-sm text-slate-600 mt-1">Estudiantes 4to</div></div>
            <div className="text-center p-4 bg-indigo-50 rounded-lg"><div className="text-3xl font-bold text-indigo-600">{estudiantes.filter(e => e.curso === '5to').length}</div><div className="text-sm text-slate-600 mt-1">Estudiantes 5to</div></div>
            <div className="text-center p-4 bg-emerald-50 rounded-lg"><div className="text-3xl font-bold text-emerald-600">{MODULOS_4TO.length + MODULOS_5TO.length}</div><div className="text-sm text-slate-600 mt-1">Total Módulos</div></div>
            <div className="text-center p-4 bg-amber-50 rounded-lg"><div className="text-3xl font-bold text-amber-600">{estudiantes.length}</div><div className="text-sm text-slate-600 mt-1">Total Estudiantes</div></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderModulo = () => {
    if (!moduloSeleccionado) return null;
    const estudiantesModulo = getEstudiantesPorModulo(moduloSeleccionado.curso, moduloSeleccionado.id);
    const porcentajesValidos = validarPorcentajesRA(moduloSeleccionado);
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <Button variant="ghost" onClick={volverAlInicio} className="mb-2">← Volver al inicio</Button>
            <h1 className="text-3xl font-bold text-slate-900">{moduloSeleccionado.nombre}</h1>
            <p className="text-slate-600 mt-1">{moduloSeleccionado.codigo}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setVistaActual('entregas')} className="flex items-center gap-2 border-blue-200 text-blue-700 hover:bg-blue-50">
              <Inbox className="w-4 h-4" />Bandeja de Entregas
            </Button>
            <Button variant="outline" onClick={() => setVistaActual('estudiantes')} className="flex items-center gap-2">
              <Users className="w-4 h-4" />Estudiantes ({estudiantesModulo.length})
            </Button>
            <Button onClick={() => setVistaActual('calificaciones')} className="flex items-center gap-2">
              <Award className="w-4 h-4" />Calificaciones
            </Button>
          </div>
        </div>
        {!porcentajesValidos && (
          <Alert variant="destructive"><AlertCircle className="h-4 w-4" /><AlertDescription>Los porcentajes de los RAs no suman 100%.</AlertDescription></Alert>
        )}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Duración Total', value: `${moduloSeleccionado.duracionHoras}h` },
            { label: 'Horas Semanales', value: `${moduloSeleccionado.horasSemana}h` },
            { label: 'Resultados de Aprendizaje', value: moduloSeleccionado.resultadosAprendizaje.length },
            { label: 'Estudiantes Inscritos', value: estudiantesModulo.length },
          ].map(({ label, value }) => (
            <Card key={label}><CardHeader className="pb-3"><CardTitle className="text-sm font-medium text-slate-600">{label}</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{value}</div></CardContent></Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-600" />Resultados de Aprendizaje (RAs)</CardTitle>
            <CardDescription>La suma debe ser 100 puntos.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {moduloSeleccionado.resultadosAprendizaje.map((ra) => (
                <div key={ra.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3"><Badge className="bg-blue-100 text-blue-800">{ra.codigo}</Badge><span className="font-medium">{ra.nombre}</span></div>
                    <Badge variant="outline" className="font-bold">{ra.porcentaje}%</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">{ra.descripcion}</p>
                  <Progress value={ra.porcentaje} className="h-2" />
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ra.criteriosEvaluacion.map(ce => (
                      <Badge key={ce.id} variant="secondary" className="text-xs">{ce.codigo}: {ce.descripcion.substring(0, 50)}...</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-slate-50 rounded-lg flex justify-between items-center">
              <span className="font-medium">Suma total de porcentajes:</span>
              <span className={`text-xl font-bold ${porcentajesValidos ? 'text-green-600' : 'text-red-600'}`}>
                {moduloSeleccionado.resultadosAprendizaje.reduce((acc, ra) => acc + ra.porcentaje, 0)} / 100
              </span>
            </div>
          </CardContent>
        </Card>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'Plan de Clases', Icon: Calendar, vista: 'plan-clases' as Vista },
            { label: 'Actividades', Icon: ClipboardList, vista: 'actividades' as Vista },
            { label: 'Evaluaciones', Icon: FileText, vista: 'evaluaciones' as Vista },
            { label: 'Proyectos', Icon: Award, vista: 'proyectos' as Vista },
            { label: 'Banco Preguntas', Icon: Database, vista: 'banco-preguntas' as Vista },
          ].map(({ label, Icon, vista }) => (
            <Button key={vista} variant="outline" className="h-auto py-4 flex flex-col items-center gap-2" onClick={() => setVistaActual(vista)}>
              <Icon className="w-6 h-6 text-blue-600" /><span>{label}</span>
            </Button>
          ))}
        </div>
      </div>
    );
  };

  const renderEstudiantes = () => {
    if (!moduloSeleccionado) return null;
    const estudiantesModulo = getEstudiantesPorModulo(moduloSeleccionado.curso, moduloSeleccionado.id);
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <Button variant="ghost" onClick={() => setVistaActual('modulo')} className="mb-2">← Volver al módulo</Button>
            <h1 className="text-3xl font-bold text-slate-900">Gestión de Estudiantes</h1>
            <p className="text-slate-600 mt-1">{moduloSeleccionado.nombre}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Dialog open={dialogoExcelAbierto} onOpenChange={setDialogoExcelAbierto}>
              <DialogTrigger asChild><Button variant="outline" className="flex items-center gap-2"><Upload className="w-4 h-4" />Importar Excel</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Importar desde Excel</DialogTitle><DialogDescription>Columnas: Nombre, Apellido, Matricula, Email, Telefono</DialogDescription></DialogHeader>
                <Input type="file" accept=".xlsx,.xls" onChange={handleImportarExcel} />
              </DialogContent>
            </Dialog>
            <Button variant="outline" onClick={handleExportarExcel} className="flex items-center gap-2"><Download className="w-4 h-4" />Exportar</Button>
            <Dialog open={dialogoAbierto} onOpenChange={setDialogoAbierto}>
              <DialogTrigger asChild><Button className="flex items-center gap-2"><Plus className="w-4 h-4" />Agregar</Button></DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader><DialogTitle>Agregar Estudiante</DialogTitle><DialogDescription>Los campos * son obligatorios. La contraseña por defecto = matrícula.</DialogDescription></DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div><Label>Nombre *</Label><Input value={nuevoEstudiante.nombre} onChange={e => setNuevoEstudiante({ ...nuevoEstudiante, nombre: e.target.value })} /></div>
                    <div><Label>Apellido *</Label><Input value={nuevoEstudiante.apellido} onChange={e => setNuevoEstudiante({ ...nuevoEstudiante, apellido: e.target.value })} /></div>
                  </div>
                  <div><Label>Matrícula *</Label><Input value={nuevoEstudiante.matricula} onChange={e => setNuevoEstudiante({ ...nuevoEstudiante, matricula: e.target.value })} /></div>
                  <div><Label>Email</Label><Input type="email" value={nuevoEstudiante.email} onChange={e => setNuevoEstudiante({ ...nuevoEstudiante, email: e.target.value })} /></div>
                  <div><Label>Teléfono</Label><Input value={nuevoEstudiante.telefono} onChange={e => setNuevoEstudiante({ ...nuevoEstudiante, telefono: e.target.value })} /></div>
                  <div className="bg-blue-50 p-3 rounded text-sm text-blue-700">💡 El estudiante iniciará sesión con su matrícula como contraseña.</div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogoAbierto(false)}>Cancelar</Button>
                  <Button onClick={handleAgregarEstudiante}>Guardar</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="w-5 h-5" />Lista de Estudiantes</CardTitle>
            <CardDescription>{estudiantesModulo.length} estudiantes · Contraseña por defecto = matrícula</CardDescription>
          </CardHeader>
          <CardContent>
            {estudiantesModulo.length === 0 ? (
              <div className="text-center py-12"><Users className="w-16 h-16 text-slate-300 mx-auto mb-4" /><h3 className="text-lg font-medium text-slate-600">Sin estudiantes aún</h3><p className="text-slate-500 mt-1">Agrega manualmente o importa desde Excel</p></div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Matrícula</TableHead><TableHead>Nombre</TableHead><TableHead>Apellido</TableHead>
                    <TableHead>Email</TableHead><TableHead>Teléfono</TableHead><TableHead>Registro</TableHead>
                    <TableHead className="text-right">Acción</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {estudiantesModulo.map(est => (
                    <TableRow key={est.id}>
                      <TableCell className="font-medium">{est.matricula}</TableCell>
                      <TableCell>{est.nombre}</TableCell><TableCell>{est.apellido}</TableCell>
                      <TableCell>{est.email || '-'}</TableCell><TableCell>{est.telefono || '-'}</TableCell>
                      <TableCell>{new Date(est.fechaRegistro).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => eliminarEstudiante(est.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderPlanClases = () => {
    if (!moduloSeleccionado) return null;
    return (
      <div className="space-y-6">
        <div><Button variant="ghost" onClick={() => setVistaActual('modulo')} className="mb-2">← Volver al módulo</Button><h1 className="text-3xl font-bold text-slate-900">Plan de Clases</h1><p className="text-slate-600 mt-1">{moduloSeleccionado.nombre}</p></div>
        <div className="space-y-4">
          {moduloSeleccionado.planClases.map(plan => (
            <Card key={plan.id} className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3"><Badge className="bg-blue-600">Semana {plan.semana}</Badge><CardTitle className="text-lg">{plan.tema}</CardTitle></div>
                  <span className="text-sm text-slate-500">{plan.fechaInicio} al {plan.fechaFin}</span>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[['Objetivos:', plan.objetivos], ['Contenidos:', plan.contenidos], ['Actividades Docente:', plan.actividadesDocente], ['Actividades Estudiante:', plan.actividadesEstudiante]].map(([label, items]) => (
                    <div key={label as string}><h4 className="font-medium text-sm text-slate-700 mb-2">{label}</h4><ul className="list-disc list-inside text-sm text-slate-600 space-y-1">{(items as string[]).map((it, i) => <li key={i}>{it}</li>)}</ul></div>
                  ))}
                </div>
                <Separator className="my-4" />
                <div className="flex flex-wrap gap-2">{plan.recursos.map((r, i) => <Badge key={i} variant="outline" className="text-xs">{r}</Badge>)}</div>
                <div className="mt-4 flex items-center gap-2"><span className="text-sm font-medium text-slate-700">RAs vinculados:</span><div className="flex gap-1">{plan.raIds.map(id => { const ra = moduloSeleccionado.resultadosAprendizaje.find(r => r.id === id); return ra ? <Badge key={id} className="bg-green-100 text-green-800 text-xs">{ra.codigo}</Badge> : null; })}</div></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  const renderActividades = () => {
    if (!moduloSeleccionado) return null;
    const actividadesCustom = getActividadesDeModulo(moduloSeleccionado.id);
    const todasAct = [...moduloSeleccionado.actividades, ...actividadesCustom];

    const getTipoBadge = (tipo: string) => ({
      individual: <Badge className="bg-blue-100 text-blue-800">Individual</Badge>,
      grupal: <Badge className="bg-green-100 text-green-800">Grupal</Badge>,
      practica: <Badge className="bg-amber-100 text-amber-800">Práctica</Badge>,
      investigacion: <Badge className="bg-purple-100 text-purple-800">Investigación</Badge>
    }[tipo] || <Badge variant="secondary">{tipo}</Badge>);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <Button variant="ghost" onClick={() => setVistaActual('modulo')} className="mb-2">← Volver al módulo</Button>
            <h1 className="text-3xl font-bold text-slate-900">Actividades</h1>
            <p className="text-slate-600 mt-1">{moduloSeleccionado.nombre}</p>
          </div>
          <Dialog open={dialogoActividadAbierto} onOpenChange={setDialogoActividadAbierto}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4" />Nueva Actividad
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Crear Nueva Actividad</DialogTitle>
                <DialogDescription>Asigna una tarea a tus estudiantes vinculada a un RA.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="act-nombre">Título de la actividad *</Label>
                    <Input id="act-nombre" placeholder="Ej: Investigación sobre..." value={nuevaActividad.nombre} onChange={e => setNuevaActividad({ ...nuevaActividad, nombre: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="act-tipo">Tipo</Label>
                    <select
                      id="act-tipo"
                      value={nuevaActividad.tipo}
                      onChange={e => setNuevaActividad({ ...nuevaActividad, tipo: e.target.value as any })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="individual">Individual</option>
                      <option value="grupal">Grupal</option>
                      <option value="practica">Práctica</option>
                      <option value="investigacion">Investigación</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="act-desc">Descripción / Instrucciones</Label>
                  <textarea
                    id="act-desc"
                    placeholder="Detalla lo que debe hacer el estudiante..."
                    value={nuevaActividad.descripcion}
                    onChange={e => setNuevaActividad({ ...nuevaActividad, descripcion: e.target.value })}
                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="act-entrega">Fecha de entrega *</Label>
                    <Input id="act-entrega" type="date" value={nuevaActividad.fechaEntrega} onChange={e => setNuevaActividad({ ...nuevaActividad, fechaEntrega: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="act-puntos">Puntaje Máximo</Label>
                    <Input id="act-puntos" type="number" value={nuevaActividad.puntajeMaximo} onChange={e => setNuevaActividad({ ...nuevaActividad, puntajeMaximo: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="act-ra">Resultado de Aprendizaje (RA) vinculado *</Label>
                  <select
                    id="act-ra"
                    value={nuevaActividad.raId}
                    onChange={e => setNuevaActividad({ ...nuevaActividad, raId: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Seleccione un RA...</option>
                    {moduloSeleccionado.resultadosAprendizaje.map(ra => (
                      <option key={ra.id} value={ra.id}>{ra.codigo}: {ra.nombre}</option>
                    ))}
                  </select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogoActividadAbierto(false)}>Cancelar</Button>
                <Button onClick={handleCrearActividad} className="bg-blue-600 hover:bg-blue-700">Crear Actividad</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {todasAct.map(act => {
            const ra = moduloSeleccionado.resultadosAprendizaje.find(r => r.id === act.raId);
            return (
              <Card key={act.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-2">{getTipoBadge(act.tipo)}<Badge variant="outline">{act.puntajeMaximo} pts</Badge></div>
                  <CardTitle className="text-lg">{act.nombre}</CardTitle>
                  <CardDescription>{act.descripcion}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex gap-4 text-slate-600"><span><span className="font-medium">Asignación:</span> {act.fechaAsignacion}</span><span><span className="font-medium">Entrega:</span> {act.fechaEntrega}</span></div>
                    {ra && <Badge className="bg-indigo-100 text-indigo-800 text-xs">{ra.codigo}: {ra.nombre.substring(0, 25)}...</Badge>}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };

  const renderEvaluaciones = () => {
    if (!moduloSeleccionado) return null;
    const evaluacionesCustomModulo = getEvaluacionesDeModulo(moduloSeleccionado.id);
    const todasEval = [...moduloSeleccionado.evaluaciones, ...evaluacionesCustomModulo];

    const colores = { parcial: 'bg-amber-50 border-amber-200', final: 'bg-blue-50 border-blue-200', recuperacion: 'bg-green-50 border-green-200' };
    const badges = { parcial: <Badge className="bg-amber-100 text-amber-800">Parcial</Badge>, final: <Badge className="bg-blue-100 text-blue-800">Final</Badge>, recuperacion: <Badge className="bg-green-100 text-green-800">Recuperación</Badge> };

    // Filtrar preguntas para el seleccionador
    const preguntasFiltradas = preguntas.filter(p => {
      const matchTexto = p.enunciado.toLowerCase().includes(busquedaPregunta.toLowerCase());
      const matchRA = !filtroRAPregunta || p.raId === filtroRAPregunta;
      return matchTexto && matchRA;
    });

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <Button variant="ghost" onClick={() => setVistaActual('modulo')} className="mb-2">← Volver al módulo</Button>
            <h1 className="text-3xl font-bold text-slate-900">Evaluaciones</h1>
            <p className="text-slate-600 mt-1">{moduloSeleccionado.nombre}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setVistaActual('banco-preguntas')}>
              <Database className="w-4 h-4 mr-2" />Gestionar Banco
            </Button>
            <Dialog open={dialogoEvaluacionAbierto} onOpenChange={setDialogoEvaluacionAbierto}>
              <DialogTrigger asChild>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white"><Plus className="w-4 h-4 mr-2" />Nueva Evaluación</Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Crear Nueva Evaluación</DialogTitle>
                  <DialogDescription>Configura una evaluación estructurada seleccionando preguntas del banco.</DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Título de la Evaluación *</Label>
                      <Input placeholder="Ej: Examen Primer Parcial" value={nuevaEvaluacion.nombre} onChange={e => setNuevaEvaluacion({ ...nuevaEvaluacion, nombre: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Tipo</Label>
                      <select value={nuevaEvaluacion.tipo} onChange={e => setNuevaEvaluacion({ ...nuevaEvaluacion, tipo: e.target.value as any })} className="w-full h-10 px-3 rounded-md border text-sm">
                        <option value="parcial">Parcial</option>
                        <option value="final">Final</option>
                        <option value="recuperacion">Recuperación</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Fecha *</Label>
                      <Input type="date" value={nuevaEvaluacion.fecha} onChange={e => setNuevaEvaluacion({ ...nuevaEvaluacion, fecha: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Puntaje Máximo</Label>
                      <Input type="number" value={nuevaEvaluacion.puntajeMaximo} onChange={e => setNuevaEvaluacion({ ...nuevaEvaluacion, puntajeMaximo: Number(e.target.value) })} />
                    </div>
                    <div className="space-y-2">
                      <Label>Duración (min)</Label>
                      <Input type="number" value={nuevaEvaluacion.duracion} onChange={e => setNuevaEvaluacion({ ...nuevaEvaluacion, duracion: Number(e.target.value) })} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>RAs a Evaluar (Selecciona al menos uno)</Label>
                    <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-lg border">
                      {moduloSeleccionado.resultadosAprendizaje.map(ra => {
                        const isSelected = nuevaEvaluacion.raIds.includes(ra.id);
                        return (
                          <Badge key={ra.id} variant={isSelected ? "default" : "outline"} className={`cursor-pointer ${isSelected ? 'bg-blue-600' : ''}`} onClick={() => {
                            const newRAs = isSelected ? nuevaEvaluacion.raIds.filter(id => id !== ra.id) : [...nuevaEvaluacion.raIds, ra.id];
                            setNuevaEvaluacion({ ...nuevaEvaluacion, raIds: newRAs });
                          }}>
                            {ra.codigo}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-base font-bold text-slate-800">Seleccionar Preguntas del Banco ({nuevaEvaluacion.preguntas.length} seleccionadas)</Label>
                      <Badge variant="secondary">{preguntasFiltradas.length} disponibles</Badge>
                    </div>

                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input placeholder="Buscar preguntas..." className="pl-9" value={busquedaPregunta} onChange={e => setBusquedaPregunta(e.target.value)} />
                      </div>
                      <select value={filtroRAPregunta} onChange={e => setFiltroRAPregunta(e.target.value)} className="w-40 px-3 rounded-md border text-sm">
                        <option value="">Todos los RAs</option>
                        {moduloSeleccionado.resultadosAprendizaje.map(ra => (
                          <option key={ra.id} value={ra.id}>{ra.codigo}</option>
                        ))}
                      </select>
                    </div>

                    <div className="border rounded-xl divide-y overflow-hidden max-h-[300px] overflow-y-auto bg-white">
                      {preguntasFiltradas.length === 0 ? (
                        <div className="p-8 text-center text-slate-500 italic">No se encontraron preguntas que coincidan.</div>
                      ) : (
                        preguntasFiltradas.map(p => {
                          const isSelected = nuevaEvaluacion.preguntas.some(ep => ep.id === p.id);
                          const ra = moduloSeleccionado.resultadosAprendizaje.find(r => r.id === p.raId);
                          return (
                            <div key={p.id} className={`p-3 flex items-start gap-3 hover:bg-slate-50 transition-colors ${isSelected ? 'bg-blue-50/50' : ''}`}>
                              <input type="checkbox" checked={isSelected} onChange={() => {
                                const newP = isSelected ? nuevaEvaluacion.preguntas.filter(ep => ep.id !== p.id) : [...nuevaEvaluacion.preguntas, p];
                                setNuevaEvaluacion({ ...nuevaEvaluacion, preguntas: newP });
                              }} className="mt-1 w-4 h-4 rounded text-blue-600" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-800 line-clamp-2">{p.enunciado}</p>
                                <div className="flex gap-2 mt-1">
                                  <Badge variant="outline" className="text-[10px] py-0">{p.tipo.toUpperCase()}</Badge>
                                  {ra && <span className="text-[10px] text-slate-400 font-bold">{ra.codigo}</span>}
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogoEvaluacionAbierto(false)}>Cancelar</Button>
                  <Button onClick={handleCrearEvaluacion} className="bg-indigo-600 hover:bg-indigo-700">Crear Evaluación</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {todasEval.map(ev => (
            <Card key={ev.id} className={`border-2 ${colores[ev.tipo] || 'bg-slate-50'}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                  {badges[ev.tipo] || <Badge>{ev.tipo}</Badge>}
                  <Badge variant="outline">{ev.puntajeMaximo} pts</Badge>
                  {ev.duracion && <Badge variant="outline" className="text-slate-600"><Clock className="w-3 h-3 mr-1" />{ev.duracion} min</Badge>}
                  {ev.preguntas && <Badge className="bg-purple-100 text-purple-800">Estructurada ({ev.preguntas.length} q)</Badge>}
                </div>
                <CardTitle className="text-lg">{ev.nombre}</CardTitle>
                <CardDescription>{ev.descripcion}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600"><span className="font-medium">Fecha:</span> {ev.fecha}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {ev.raIds.map(id => {
                        const ra = moduloSeleccionado.resultadosAprendizaje.find(r => r.id === id);
                        return ra ? <Badge key={id} className="bg-indigo-100 text-indigo-800 text-xs">{ra.codigo}</Badge> : null;
                      })}
                    </div>
                    {ev.id.startsWith('ev-custom-') && (
                      <Button variant="ghost" size="sm" onClick={() => eliminarEvaluacion(ev.id)} className="h-7 w-7 p-0 hover:bg-red-50 hover:text-red-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };


  const renderProyectos = () => {
    if (!moduloSeleccionado) return null;
    return (
      <div className="space-y-6">
        <div><Button variant="ghost" onClick={() => setVistaActual('modulo')} className="mb-2">← Volver al módulo</Button><h1 className="text-3xl font-bold text-slate-900">Proyectos</h1><p className="text-slate-600 mt-1">{moduloSeleccionado.nombre}</p></div>
        <div className="space-y-6">
          {moduloSeleccionado.proyectos.map(p => (
            <Card key={p.id} className="border-2 border-indigo-200">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
                <div className="flex items-center gap-2 mb-2"><Award className="w-5 h-5 text-indigo-600" /><Badge className="bg-indigo-100 text-indigo-800">Proyecto Integrador</Badge><Badge variant="outline">{p.rubrica.puntajeTotal} pts</Badge></div>
                <CardTitle className="text-xl">{p.nombre}</CardTitle><CardDescription className="text-base mt-1">{p.descripcion}</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="flex gap-4 mb-4 text-sm text-slate-600"><span><span className="font-medium">Asignación:</span> {p.fechaAsignacion}</span><span><span className="font-medium">Entrega:</span> {p.fechaEntrega}</span></div>
                <div className="mb-4"><h4 className="font-medium text-sm text-slate-700 mb-2 flex items-center gap-2"><Target className="w-4 h-4" />RAs a Evaluar:</h4><div className="flex gap-2">{p.raIds.map(id => { const ra = moduloSeleccionado.resultadosAprendizaje.find(r => r.id === id); return ra ? <Badge key={id} className="bg-green-100 text-green-800 text-xs">{ra.codigo}</Badge> : null; })}</div></div>
                <Separator className="my-4" />
                <h4 className="font-medium text-sm text-slate-700 mb-3 flex items-center gap-2"><ListChecks className="w-4 h-4" />Fases:</h4>
                <div className="space-y-3">{p.fases.map((f, fi) => (<div key={f.id} className="border rounded-lg p-3 bg-slate-50"><div className="flex justify-between mb-1"><span className="font-medium text-sm">Fase {fi + 1}: {f.nombre}</span><span className="text-xs text-slate-500">{f.fechaInicio} al {f.fechaFin}</span></div><p className="text-sm text-slate-600 mb-1">{f.descripcion}</p><div className="text-xs text-slate-500"><span className="font-medium">Entregables:</span> {f.entregables.join(', ')}</div></div>))}</div>
                <Separator className="my-4" />
                <h4 className="font-medium text-sm text-slate-700 mb-3">Rúbrica: {p.rubrica.nombre}</h4>
                <div className="space-y-2">{p.rubrica.criterios.map(c => (<div key={c.id} className="border rounded-lg p-3"><div className="flex justify-between mb-2"><span className="font-medium text-sm">{c.nombre}</span><Badge variant="outline">{c.puntajeMaximo} pts</Badge></div><p className="text-xs text-slate-600 mb-2">{c.descripcion}</p><div className="grid grid-cols-2 md:grid-cols-4 gap-2">{c.niveles.map(n => (<div key={n.id} className="bg-slate-100 rounded p-2 text-center"><div className="font-medium text-xs">{n.nombre}</div><div className="text-xs text-slate-600">{n.puntaje} pts</div></div>))}</div></div>))}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  const renderCalificaciones = () => {
    if (!moduloSeleccionado) return null;
    const estudiantesModulo = getEstudiantesPorModulo(moduloSeleccionado.curso, moduloSeleccionado.id);
    const hayCambios = Object.keys(calificacionesEditadas).length > 0;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <Button variant="ghost" onClick={() => setVistaActual('modulo')} className="mb-2">← Volver al módulo</Button>
            <h1 className="text-3xl font-bold text-slate-900">Calificaciones</h1>
            <p className="text-slate-600 mt-1">{moduloSeleccionado.nombre}</p>
          </div>
          <div className="flex gap-2">
            {hayCambios && (
              <Button onClick={handleGuardarCalificaciones} className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
                <Save className="w-4 h-4" />Guardar Cambios
              </Button>
            )}
            <Button variant="outline" className="flex items-center gap-2"><Download className="w-4 h-4" />Exportar Notas</Button>
          </div>
        </div>

        {hayCambios && (
          <Alert className="border-amber-300 bg-amber-50">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-700">Tienes cambios sin guardar. Haz clic en "Guardar Cambios" para confirmar.</AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Calculator className="w-5 h-5" />Registro de Calificaciones por RA</CardTitle>
            <CardDescription>Ingresa la nota de cada RA (0–100). Haz clic en "Guardar Cambios" para confirmar.</CardDescription>
          </CardHeader>
          <CardContent>
            {estudiantesModulo.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-600">No hay estudiantes registrados</h3>
                <Button className="mt-4" onClick={() => setVistaActual('estudiantes')}>Ir a Estudiantes</Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="sticky left-0 bg-white min-w-[160px]">Estudiante</TableHead>
                      <TableHead className="min-w-[100px]">Matrícula</TableHead>
                      {moduloSeleccionado.resultadosAprendizaje.map(ra => (
                        <TableHead key={ra.id} className="text-center min-w-[90px]">
                          <div className="text-xs font-bold">{ra.codigo}</div>
                          <div className="text-xs text-slate-400">({ra.porcentaje}%)</div>
                        </TableHead>
                      ))}
                      <TableHead className="text-center font-bold min-w-[80px]">Final</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {estudiantesModulo.map(est => {
                      const calsActualizadas = est.calificaciones.map(c => ({
                        ...c,
                        puntajeObtenido: calificacionesEditadas[est.id]?.[c.raId] ?? c.puntajeObtenido,
                      }));
                      const notaFinal = calcularCalificacionFinal(calsActualizadas);
                      return (
                        <TableRow key={est.id} className={calificacionesEditadas[est.id] ? 'bg-amber-50' : ''}>
                          <TableCell className="sticky left-0 bg-inherit font-medium">{est.apellido}, {est.nombre}</TableCell>
                          <TableCell>{est.matricula}</TableCell>
                          {moduloSeleccionado.resultadosAprendizaje.map(ra => {
                            const calRA = est.calificaciones.find(c => c.raId === ra.id);
                            const valorActual = calificacionesEditadas[est.id]?.[ra.id] ?? (calRA?.puntajeObtenido ?? 0);
                            const editado = calificacionesEditadas[est.id]?.[ra.id] !== undefined;
                            return (
                              <TableCell key={ra.id} className="text-center">
                                <Input
                                  type="number"
                                  min="0"
                                  max="100"
                                  className={`w-20 text-center mx-auto ${editado ? 'border-amber-400 bg-amber-50 font-semibold' : ''}`}
                                  value={valorActual}
                                  onChange={e => {
                                    const v = Math.min(100, Math.max(0, Number(e.target.value)));
                                    handleEditarCalificacion(est.id, ra.id, v);
                                  }}
                                />
                              </TableCell>
                            );
                          })}
                          <TableCell className="text-center">
                            <Badge className={`text-base ${notaFinal >= 70 ? 'bg-green-100 text-green-800' : notaFinal >= 60 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                              {notaFinal.toFixed(1)}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-sm">Leyenda de Resultados de Aprendizaje</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {moduloSeleccionado.resultadosAprendizaje.map(ra => (
                <div key={ra.id} className="flex items-start gap-2 text-sm"><Badge variant="outline">{ra.codigo}</Badge><span className="text-slate-600">{ra.nombre}</span></div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderEntregas = () => {
    if (!moduloSeleccionado) return null;
    const actividadesCustom = getActividadesDeModulo(moduloSeleccionado.id);
    const estudiantesModulo = getEstudiantesPorModulo(moduloSeleccionado.curso, moduloSeleccionado.id);
    const entregasModulo = getEntregasPorModulo(moduloSeleccionado.id);

    return (
      <EntregasDocenteView
        modulo={moduloSeleccionado}
        actividadesExtra={actividadesCustom}
        estudiantes={estudiantesModulo}
        entregas={entregasModulo}
        onCalificar={calificarEntrega}
        onVolver={() => setVistaActual('modulo')}
      />
    );
  };

  const renderContenido = () => {
    switch (vistaActual) {
      case 'inicio': return renderInicio();
      case 'modulo': return renderModulo();
      case 'estudiantes': return renderEstudiantes();
      case 'plan-clases': return renderPlanClases();
      case 'actividades': return renderActividades();
      case 'evaluaciones': return renderEvaluaciones();
      case 'proyectos': return renderProyectos();
      case 'calificaciones': return renderCalificaciones();
      case 'entregas': return renderEntregas();
      case 'banco-preguntas':
        return (
          <BancoPreguntasView
            preguntas={preguntas}
            resultadosAprendizaje={moduloSeleccionado?.resultadosAprendizaje || []}
            onGuardar={guardarPregunta}
            onEliminar={eliminarPregunta}
            onVolver={() => setVistaActual('modulo')}
          />
        );
      default: return renderInicio();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarAbierto(!sidebarAbierto)} className="lg:hidden"><Menu className="w-5 h-5" /></Button>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="font-bold text-lg leading-tight">Sistema de Gestión Educativa</h1>
                <p className="text-xs text-slate-500">MINISTERIO DE EDUCACIÓN TÉCNICO PROFESIONAL</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs text-slate-500 hidden sm:flex">
              {sesion.rol === 'docente' ? `Portal Docente (${evaluacionesCustom.length} evals)` : 'Portal Estudiante'}
            </Badge>
            <Button variant="ghost" size="icon"><Settings className="w-5 h-5" /></Button>
            <Button variant="ghost" size="icon" onClick={handleLogout} title="Cerrar sesión"><LogOut className="w-5 h-5" /></Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">{renderContenido()}</main>
      <footer className="bg-white border-t mt-auto">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-600">© 2025 Sistema de Gestión Educativa – MINISTERIO DE EDUCACIÓN TÉCNICO PROFESIONAL</p>
          <Button variant="ghost" size="sm" onClick={limpiarTodosLosDatos} className="text-red-600"><Trash2 className="w-4 h-4 mr-1" />Limpiar todos los datos</Button>
        </div>
      </footer>
    </div>
  );
}

export default App;
