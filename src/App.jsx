// src/App.jsx
import React, { useState } from 'react';
import { Search, Users, LogOut } from 'lucide-react';

// Link para envio de subir por wp fotos obra
import ClienteUploadView from './components/Views/ClienteUploadView';

// Navegación
import Sidebar from './components/Navigation/Sidebar';
import BottomNav from './components/Navigation/BottomNav';

// Vistas
import FichasView from './components/Views/FichasView';
import ClientesView from './components/Views/ClientesView';
import CajaView from './components/Views/CajaView';
import CostosView from './components/Views/CostosView';

// Modales
import LoginModal from './components/Modals/LoginModal';
import UsuariosModal from './components/Modals/UsuariosModal';
import CobroCajaModal from './components/Modals/CobroCajaModal';
import GastoCajaModal from './components/Modals/GastoCajaModal';
import ChequeModal from './components/Modals/ChequeModal';
import EditarClienteModal from './components/Modals/EditarClienteModal';
import BuscarClienteModal from './components/Modals/BuscarClienteModal';
import PreguntaFichaModal from './components/Modals/PreguntaFichaModal';
import PreguntaReciboModal from './components/Modals/PreguntaReciboModal';
import HistorialClienteModal from './components/Modals/HistorialClienteModal';
import FichaModal from './components/Modals/FichaModal';

// Plantillas de Impresión
import FichaPrint from './components/Print/FichaPrint';
import ReciboPrint from './components/Print/ReciboPrint';
import { ReporteClientePrint, CashflowPrint } from './components/Print/ReportesPrint';

export default function App() {

  // 1. TRÁMITES / CERTIFICADOS (Declarado al inicio para estar disponible)
  const [certificados, setCertificados] = useState([
    {
      id: 101,
      clienteId: 1,
      fecha: '2026-07-10',
      presupuestoLista: '600000',
      descuento: '0',
      tipoDescuento: 'porcentaje',
      presupuesto: '600000',
      pagos: [
        { id: 1, fecha: '2026-07-10', monto: 300000, concepto: 'Seña 50% Obra', formaPago: 'Transferencia' },
        { 
          id: 2, fecha: '2026-07-20', monto: 300000, concepto: 'Pago con Cheque Diferido', formaPago: 'Cheque',
          chequeDetalle: { banco: 'Banco Provincia', tipoCheque: 'Diferido', numeroCheque: '00045892', fechaPago: '2026-07-20', fechaCobro: '2026-08-20' }
        }
      ],
      condicionArca: 'Responsable Inscripto',
      nombreApellido: 'DESARROLLOS URBANOS S.A.',
      cuitDni: '30-71122334-9',
      telefono: '221-411-2233',
      email: 'obras@desarrollosurbanos.com',
      direccionFiscal: 'Calle 50 N° 850, La Plata',
      mismaDireccion: false,
      direccion: 'Edificio Torre I - Calle 50 N° 852',
      localidad: 'La Plata',
      cp: '1900',
      circ: 'I', secc: 'A', mz: '14', pc: '2', partida: '055-9012',
      tipoTramite: 'Obra / Gabinete Colectivo',
      rubro: '',
      observaciones: 'Instalación colectiva aprobada.',
      estadoHecho: true,
      estadoEnColegio: true,
      estadoEntregado: true
    }
  ]);

  // -------------------------------------------------------------------------
  // 🚀 INTERCEPTOR PÚBLICO MÓVIL (MUESTRA LA VISTA DE CARGA SIN PEDIR LOGIN)
  // -------------------------------------------------------------------------
  const queryParams = new URLSearchParams(window.location.search);
  const subirFotosId = queryParams.get('subirFotos');

  if (subirFotosId) {
    return (
      <ClienteUploadView 
        tramiteId={subirFotosId} 
        certificados={certificados} 
        setCertificados={setCertificados} 
        onVolver={() => window.location.href = window.location.origin} 
      />
    );
  }
  // -------------------------------------------------------------------------

  const [seccion, setSeccion] = useState('certificados');
  const [mostrarModalFicha, setMostrarModalFicha] = useState(false);
  const [pasoFicha, setPasoFicha] = useState(1);

  // ESTADO DE USUARIOS Y PERMISOS
  const [usuarios, setUsuarios] = useState([
    { 
      id: 1, 
      nombre: 'ADMINISTRADOR', 
      pin: '1234', 
      rol: 'ADMIN',
      permisos: { verFichas: true, editarFichas: true, verCaja: true, editarCaja: true, verCostos: true, gestionarUsuarios: true }
    },
    { 
      id: 2, 
      nombre: 'OPERADOR LECTURA', 
      pin: '0000', 
      rol: 'OPERADOR',
      permisos: { verFichas: true, editarFichas: false, verCaja: false, editarCaja: false, verCostos: false, gestionarUsuarios: false }
    }
  ]);

  const [usuario, setUsuario] = useState(null);
  const [mostrarModalUsuarios, setMostrarModalUsuarios] = useState(false);

  const handleLogout = () => {
    setUsuario(null);
  };

  const [mostrarModalBuscarCliente, setMostrarModalBuscarCliente] = useState(false);
  const [mostrarModalEditarCliente, setMostrarModalEditarCliente] = useState(false);
  const [mostrarModalCheque, setMostrarModalCheque] = useState(false);
  
  // Modales de Caja
  const [mostrarModalCobroCaja, setMostrarModalCobroCaja] = useState(false);
  const [busquedaCobroCaja, setBusquedaCobroCaja] = useState('');
  const [mostrarModalGastoCaja, setMostrarModalGastoCaja] = useState(false);

  const [clienteAEditar, setClienteAEditar] = useState(null);
  const [clienteVerHistorial, setClienteVerHistorial] = useState(null);
  
  // Impresiones
  const [modalPreguntaRecibo, setModalPreguntaRecibo] = useState(null);
  const [modalPreguntaFicha, setModalPreguntaFicha] = useState(null);
  const [imprimirDuplicadoRecibo, setImprimirDuplicadoRecibo] = useState(true);
  const [imprimirConClienteFicha, setImprimirConClienteFicha] = useState(true);

  // Buscadores
  const [busquedaTramites, setBusquedaTramites] = useState('');
  const [busquedaClientes, setBusquedaClientes] = useState('');
  const [busquedaModalCliente, setBusquedaModalCliente] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('TODOS');

  // Edición
  const [tramiteEditandoId, setTramiteEditandoId] = useState(null);
  
  // Estados de Impresión
  const [tramiteParaImprimir, setTramiteParaImprimir] = useState(null);
  const [reciboParaImprimir, setReciboParaImprimir] = useState(null);
  const [reporteClienteParaImprimir, setReporteClienteParaImprimir] = useState(null);
  const [reporteCashflowParaImprimir, setReporteCashflowParaImprimir] = useState(false);

  // COSTOS DE OBRA FIJA
  const [costosFijos, setCostosFijos] = useState([
    { id: 1, nombre: 'Residencial Monofásico', precio: 150000 },
    { id: 2, nombre: 'Residencial Trifásico', precio: 220000 },
    { id: 3, nombre: 'Comercial', precio: 320000 },
    { id: 4, nombre: 'Obra / Gabinete Colectivo', precio: 600000 },
    { id: 5, nombre: 'Medición Protocolar PAT', precio: 180000 },
    { id: 6, nombre: 'Informe Técnico Electrotécnico', precio: 200000 }
  ]);

  const [nuevoCostoForm, setNuevoCostoForm] = useState({ nombre: '', precio: '' });
  const [costoAEditar, setCostoAEditar] = useState(null);

  // GASTOS DE CAJA
  const [gastosVarios, setGastosVarios] = useState([
    { id: 1, fecha: '2026-07-12', concepto: 'Compra de Gabinete Colectivo y Cables', monto: 120000, tipo: 'EGRESO', formaPago: 'Efectivo', categoria: 'Materiales' },
    { id: 2, fecha: '2026-07-18', concepto: 'Aporte de Visado CPTBA', monto: 35000, tipo: 'EGRESO', formaPago: 'Transferencia', categoria: 'Colegio Técnicos' }
  ]);

  const [nuevoGastoForm, setNuevoGastoForm] = useState({
    concepto: '',
    monto: '',
    formaPago: 'Efectivo',
    categoria: 'Materiales',
    fecha: new Date().toISOString().split('T')[0]
  });

  // FORMULARIO COBRO CAJA
  const [cobroDesdeCajaForm, setCobroDesdeCajaForm] = useState({
    tramiteIdSeleccionado: '',
    monto: '',
    concepto: 'Pago Parcial / Seña',
    formaPago: 'Efectivo',
    fecha: new Date().toISOString().split('T')[0],
    banco: '',
    tipoCheque: 'Común',
    numeroCheque: '',
    fechaCobro: new Date().toISOString().split('T')[0]
  });

  const [nuevoPagoParcial, setNuevoPagoParcial] = useState({
    monto: '',
    concepto: 'Seña / Pago Parcial',
    formaPago: 'Efectivo',
    fecha: new Date().toISOString().split('T')[0]
  });

  const [nuevoChequeForm, setNuevoChequeForm] = useState({
    banco: '',
    tipoCheque: 'Común',
    numeroCheque: '',
    monto: '',
    fechaPago: new Date().toISOString().split('T')[0],
    fechaCobro: new Date().toISOString().split('T')[0],
    concepto: 'Pago con Cheque'
  });

  // CLIENTES
  const [clientes, setClientes] = useState([
    {
      id: 1,
      condicionArca: 'Responsable Inscripto',
      nombreApellido: 'DESARROLLOS URBANOS S.A.',
      cuitDni: '30-71122334-9',
      telefono: '221-411-2233',
      email: 'obras@desarrollosurbanos.com',
      direccionFiscal: 'Calle 50 N° 850, La Plata'
    },
    {
      id: 2,
      condicionArca: 'Consumidor Final',
      nombreApellido: 'JUAN PÉREZ',
      cuitDni: '32123456',
      telefono: '221-456-7890',
      email: 'juan.perez@email.com',
      direccionFiscal: 'Calle 7 N° 1234, La Plata'
    }
  ]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const valorNuevo = type === 'checkbox' ? checked : value;

    setFormFicha(prev => {
      const estadoActualizado = { ...prev, [name]: valorNuevo };

      if (name === 'mismaDireccion') {
        if (valorNuevo === true) {
          estadoActualizado.direccion = prev.direccionFiscal || prev.direccion;
          estadoActualizado.direccionFiscal = prev.direccionFiscal || prev.direccion;
        }
      }

      if (name === 'direccion' && prev.mismaDireccion) {
        estadoActualizado.direccionFiscal = valorNuevo;
      }

      if (name === 'direccionFiscal' && prev.mismaDireccion) {
        estadoActualizado.direccion = valorNuevo;
      }

      if (name === 'tipoTramite') {
        const costoEncontrado = costosFijos.find(c => c.nombre === valorNuevo);
        if (costoEncontrado) {
          estadoActualizado.presupuestoLista = costoEncontrado.precio;
          estadoActualizado.presupuesto = calcularPresupuestoFinal(costoEncontrado.precio, estadoActualizado.descuento, estadoActualizado.tipoDescuento);
        }
      }

      if (name === 'presupuestoLista' || name === 'descuento' || name === 'tipoDescuento') {
        const pLista = parseFloat(name === 'presupuestoLista' ? valorNuevo : prev.presupuestoLista) || 0;
        const desc = parseFloat(name === 'descuento' ? valorNuevo : prev.descuento) || 0;
        const tipoD = name === 'tipoDescuento' ? valorNuevo : prev.tipoDescuento;
        estadoActualizado.presupuesto = calcularPresupuestoFinal(pLista, desc, tipoD);
      }
      
      return estadoActualizado;
    });
  };

  const [formFicha, setFormFicha] = useState({
    clienteId: null,
    fecha: new Date().toISOString().split('T')[0],
    condicionArca: 'Consumidor Final',
    nombreApellido: '',
    cuitDni: '',
    telefono: '',
    email: '',
    direccionFiscal: '',
    mismaDireccion: true,
    direccion: '',
    localidad: 'La Plata',
    cp: '1900',
    circ: '', secc: '', mz: '', pc: '', partida: '',
    tipoTramite: 'Residencial Monofásico',
    rubro: '',
    observaciones: '',
    presupuestoLista: '150000',
    descuento: '0',
    tipoDescuento: 'porcentaje',
    presupuesto: '150000',
    pagos: [],
    estadoHecho: false,
    estadoEnColegio: false,
    estadoEntregado: false
  });

  function calcularPresupuestoFinal(pLista, descuento, tipoDescuento) {
    let final = parseFloat(pLista) || 0;
    const desc = parseFloat(descuento) || 0;
    if (tipoDescuento === 'porcentaje') {
      final = final - (final * (desc / 100));
    } else {
      final = final - desc;
    }
    return Math.max(0, final);
  }

  const handleFormaPagoChange = (e) => {
    const seleccion = e.target.value;
    setNuevoPagoParcial({ ...nuevoPagoParcial, formaPago: seleccion });

    if (seleccion === 'Cheque') {
      setNuevoChequeForm({
        banco: '',
        tipoCheque: 'Común',
        numeroCheque: '',
        monto: nuevoPagoParcial.monto || '',
        fechaPago: new Date().toISOString().split('T')[0],
        fechaCobro: new Date().toISOString().split('T')[0],
        concepto: nuevoPagoParcial.concepto || 'Pago con Cheque'
      });
      setMostrarModalCheque(true);
    }
  };

  const handleAgregarPago = () => {
    if (nuevoPagoParcial.formaPago === 'Cheque') {
      setNuevoChequeForm({
        banco: '',
        tipoCheque: 'Común',
        numeroCheque: '',
        monto: nuevoPagoParcial.monto || '',
        fechaPago: new Date().toISOString().split('T')[0],
        fechaCobro: new Date().toISOString().split('T')[0],
        concepto: nuevoPagoParcial.concepto || 'Pago con Cheque'
      });
      setMostrarModalCheque(true);
      return;
    }

    if (!nuevoPagoParcial.monto || parseFloat(nuevoPagoParcial.monto) <= 0) {
      alert('Ingresá un monto válido');
      return;
    }

    const pagoObj = {
      id: Date.now(),
      fecha: nuevoPagoParcial.fecha,
      monto: parseFloat(nuevoPagoParcial.monto),
      concepto: nuevoPagoParcial.concepto || 'Pago Parcial',
      formaPago: nuevoPagoParcial.formaPago
    };

    setFormFicha(prev => ({ ...prev, pagos: [...prev.pagos, pagoObj] }));
    setNuevoPagoParcial({
      monto: '',
      concepto: 'Pago Parcial',
      formaPago: 'Efectivo',
      fecha: new Date().toISOString().split('T')[0]
    });
  };

  const handleGuardarChequeModal = (e) => {
    e.preventDefault();
    if (!nuevoChequeForm.monto || parseFloat(nuevoChequeForm.monto) <= 0) {
      alert('Por favor ingresá un monto válido para el cheque');
      return;
    }

    const pagoChequeObj = {
      id: Date.now(),
      fecha: nuevoChequeForm.fechaPago,
      monto: parseFloat(nuevoChequeForm.monto),
      concepto: nuevoChequeForm.concepto || `Cheque ${nuevoChequeForm.tipoCheque} N° ${nuevoChequeForm.numeroCheque}`,
      formaPago: 'Cheque',
      chequeDetalle: {
        banco: nuevoChequeForm.banco,
        tipoCheque: nuevoChequeForm.tipoCheque,
        numeroCheque: nuevoChequeForm.numeroCheque,
        fechaPago: nuevoChequeForm.fechaPago,
        fechaCobro: nuevoChequeForm.fechaCobro
      }
    };

    setFormFicha(prev => ({ ...prev, pagos: [...prev.pagos, pagoChequeObj] }));
    setMostrarModalCheque(false);
  };

  const handleGuardarCobroDesdeCaja = (e) => {
    e.preventDefault();
    if (!cobroDesdeCajaForm.tramiteIdSeleccionado) {
      alert('Por favor seleccioná una Ficha / Trámite de la lista');
      return;
    }
    if (!cobroDesdeCajaForm.monto || parseFloat(cobroDesdeCajaForm.monto) <= 0) {
      alert('Ingresá un monto válido para el cobro');
      return;
    }

    const idNum = parseInt(cobroDesdeCajaForm.tramiteIdSeleccionado);
    
    let nuevoPago = {
      id: Date.now(),
      fecha: cobroDesdeCajaForm.fecha,
      monto: parseFloat(cobroDesdeCajaForm.monto),
      concepto: cobroDesdeCajaForm.concepto || 'Cobro registrado en Caja',
      formaPago: cobroDesdeCajaForm.formaPago
    };

    if (cobroDesdeCajaForm.formaPago === 'Cheque') {
      if (!cobroDesdeCajaForm.banco || !cobroDesdeCajaForm.numeroCheque) {
        alert('Por favor completá Banco y Número de Cheque');
        return;
      }
      nuevoPago.chequeDetalle = {
        banco: cobroDesdeCajaForm.banco,
        tipoCheque: cobroDesdeCajaForm.tipoCheque,
        numeroCheque: cobroDesdeCajaForm.numeroCheque,
        fechaPago: cobroDesdeCajaForm.fecha,
        fechaCobro: cobroDesdeCajaForm.fechaCobro
      };
      nuevoPago.concepto = cobroDesdeCajaForm.concepto || `Cheque ${cobroDesdeCajaForm.tipoCheque} N° ${cobroDesdeCajaForm.numeroCheque}`;
    }

    setCertificados(certificados.map(t => {
      if (t.id === idNum) {
        return {
          ...t,
          pagos: [...(t.pagos || []), nuevoPago]
        };
      }
      return t;
    }));

    setMostrarModalCobroCaja(false);
    setBusquedaCobroCaja('');
    setCobroDesdeCajaForm({
      tramiteIdSeleccionado: '',
      monto: '',
      concepto: 'Pago Parcial / Seña',
      formaPago: 'Efectivo',
      fecha: new Date().toISOString().split('T')[0],
      banco: '',
      tipoCheque: 'Común',
      numeroCheque: '',
      fechaCobro: new Date().toISOString().split('T')[0]
    });
  };

  const handleGuardarGastoCaja = (e) => {
    e.preventDefault();
    if (!nuevoGastoForm.concepto || !nuevoGastoForm.monto || parseFloat(nuevoGastoForm.monto) <= 0) {
      alert('Completá concepto y monto válido para el gasto');
      return;
    }

    const gastoObj = {
      id: Date.now(),
      fecha: nuevoGastoForm.fecha,
      concepto: nuevoGastoForm.concepto,
      monto: parseFloat(nuevoGastoForm.monto),
      tipo: 'EGRESO',
      formaPago: nuevoGastoForm.formaPago,
      categoria: nuevoGastoForm.categoria
    };

    setGastosVarios([gastoObj, ...gastosVarios]);
    setMostrarModalGastoCaja(false);
    setNuevoGastoForm({
      concepto: '',
      monto: '',
      formaPago: 'Efectivo',
      categoria: 'Materiales',
      fecha: new Date().toISOString().split('T')[0]
    });
  };

  const handleElimINarPago = (pagoId) => {
    setFormFicha(prev => ({ ...prev, pagos: prev.pagos.filter(p => p.id !== pagoId) }));
  };

  const handleGuardarNuevoCosto = (e) => {
    e.preventDefault();
    if (!nuevoCostoForm.nombre || !nuevoCostoForm.precio) return;
    const nuevo = {
      id: Date.now(),
      nombre: nuevoCostoForm.nombre,
      precio: parseFloat(nuevoCostoForm.precio)
    };
    setCostosFijos([...costosFijos, nuevo]);
    setNuevoCostoForm({ nombre: '', precio: '' });
  };

  const handleBorrarCosto = (id) => {
    setCostosFijos(costosFijos.filter(c => c.id !== id));
  };

  const handleGuardarEdicionCosto = (e) => {
    e.preventDefault();
    setCostosFijos(costosFijos.map(c => c.id === costoAEditar.id ? costoAEditar : c));
    setCostoAEditar(null);
  };

  const handleAbrirEditarCliente = (cliente) => {
    setClienteAEditar({ ...cliente });
    setMostrarModalEditarCliente(true);
  };

  const handleGuardarClienteEditado = (e) => {
    e.preventDefault();
    setClientes(clientes.map(c => c.id === clienteAEditar.id ? clienteAEditar : c));
    setCertificados(certificados.map(t => {
      if (t.clienteId === clienteAEditar.id) {
        return {
          ...t,
          condicionArca: clienteAEditar.condicionArca,
          nombreApellido: clienteAEditar.nombreApellido,
          cuitDni: clienteAEditar.cuitDni,
          telefono: clienteAEditar.telefono,
          email: clienteAEditar.email,
          direccionFiscal: clienteAEditar.direccionFiscal
        };
      }
      return t;
    }));
    setMostrarModalEditarCliente(false);
  };

  const handleNuevoTramite = () => {
    setTramiteEditandoId(null);
    setPasoFicha(1);
    const primerCosto = costosFijos[0] ? costosFijos[0].precio : 150000;
    setFormFicha({
      clienteId: null,
      fecha: new Date().toISOString().split('T')[0],
      condicionArca: 'Consumidor Final',
      nombreApellido: '', cuitDni: '', telefono: '', email: '', direccionFiscal: '', mismaDireccion: true, direccion: '',
      localidad: 'La Plata', cp: '1900', circ: '', secc: '', mz: '', pc: '', partida: '',
      tipoTramite: costosFijos[0] ? costosFijos[0].nombre : 'Residencial Monofásico', 
      rubro: '', observaciones: '',
      presupuestoLista: primerCosto,
      descuento: '0',
      tipoDescuento: 'porcentaje',
      presupuesto: primerCosto, 
      pagos: [],
      estadoHecho: false, estadoEnColegio: false, estadoEntregado: false
    });
    setMostrarModalFicha(true);
  };

  const handleEditarTramite = (tramite) => {
    setTramiteEditandoId(tramite.id);
    setPasoFicha(1);
    setFormFicha({ 
      ...tramite, 
      presupuestoLista: tramite.presupuestoLista || tramite.presupuesto,
      descuento: tramite.descuento || '0',
      tipoDescuento: tramite.tipoDescuento || 'porcentaje',
      pagos: tramite.pagos || [] 
    });
    setMostrarModalFicha(true);
  };

  const handleAsociarCliente = (cliente) => {
    setFormFicha(prev => {
      const esMisma = prev.mismaDireccion;
      const domFiscal = cliente.direccionFiscal || '';
      return {
        ...prev,
        clienteId: cliente.id,
        condicionArca: cliente.condicionArca || 'Consumidor Final',
        nombreApellido: cliente.nombreApellido,
        cuitDni: cliente.cuitDni,
        telefono: cliente.telefono,
        email: cliente.email || '',
        direccionFiscal: domFiscal,
        direccion: esMisma ? domFiscal : (prev.direccion || '')
      };
    });
    setMostrarModalBuscarCliente(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (pasoFicha < 3) {
      setPasoFicha(prev => prev + 1);
      return;
    }

    if (!formFicha.nombreApellido || !formFicha.direccion) {
      alert('Por favor completá Nombre del Titular y Dirección de Obra');
      return;
    }

    let idClienteFinal = formFicha.clienteId;
    const domFiscalDefinitivo = formFicha.mismaDireccion ? formFicha.direccion : (formFicha.direccionFiscal || formFicha.direccion);

    if (!idClienteFinal) {
      const existe = clientes.find(c => c.cuitDni === formFicha.cuitDni);
      if (existe) {
        idClienteFinal = existe.id;
      } else {
        const nuevoCli = {
          id: Date.now(),
          condicionArca: formFicha.condicionArca,
          nombreApellido: formFicha.nombreApellido.toUpperCase(),
          cuitDni: formFicha.cuitDni,
          telefono: formFicha.telefono,
          email: formFicha.email,
          direccionFiscal: domFiscalDefinitivo
        };
        setClientes(prev => [...prev, nuevoCli]);
        idClienteFinal = nuevoCli.id;
      }
    }

    const fichaGuardar = {
      ...formFicha,
      clienteId: idClienteFinal,
      nombreApellido: formFicha.nombreApellido.toUpperCase(),
      direccionFiscal: domFiscalDefinitivo
    };

    if (tramiteEditandoId) {
      setCertificados(certificados.map(c => c.id === tramiteEditandoId ? fichaGuardar : c));
    } else {
      setCertificados([{ id: Date.now(), ...fichaGuardar }, ...certificados]);
    }

    setMostrarModalFicha(false);
  };

  const handleAbrirPreguntaFicha = (tramite) => {
    setModalPreguntaFicha(tramite);
  };

  const handleConfirmarImpresionFicha = () => {
    setReciboParaImprimir(null);
    setReporteClienteParaImprimir(null);
    setReporteCashflowParaImprimir(false);
    setTramiteParaImprimir({ ...modalPreguntaFicha, conDuplicadoCliente: imprimirConClienteFicha });
    setModalPreguntaFicha(null);
    setTimeout(() => { window.print(); }, 150);
  };

  const handleAbrirPreguntaRecibo = (tramite, pago) => {
    setModalPreguntaRecibo({ tramite, pago });
  };

  const handleConfirmarImpresionRecibo = () => {
    const { tramite, pago } = modalPreguntaRecibo;
    setTramiteParaImprimir(null);
    setReporteClienteParaImprimir(null);
    setReporteCashflowParaImprimir(false);
    setReciboParaImprimir({ tramite, pago, duplicado: imprimirDuplicadoRecibo });
    setModalPreguntaRecibo(null);
    setTimeout(() => { window.print(); }, 150);
  };

  const handleImprimirReporteCliente = (cliente, obrasOrdenadas) => {
    setTramiteParaImprimir(null);
    setReciboParaImprimir(null);
    setReporteCashflowParaImprimir(false);
    setReporteClienteParaImprimir({ cliente, obras: obrasOrdenadas });
    setTimeout(() => { window.print(); }, 150);
  };

  const handleImprimirCashflow = () => {
    setTramiteParaImprimir(null);
    setReciboParaImprimir(null);
    setReporteClienteParaImprimir(null);
    setReporteCashflowParaImprimir(true);
    setTimeout(() => { window.print(); }, 150);
  };

  // MOVIMIENTOS CAJA
  let listaMovimientosCaja = [];

  certificados.forEach(t => {
    (t.pagos || []).forEach(p => {
      listaMovimientosCaja.push({
        id: `PAGO-${p.id}`,
        fecha: p.fecha,
        concepto: `${p.concepto} (Ficha #${t.id.toString().slice(-4)} - ${t.nombreApellido})`,
        monto: parseFloat(p.monto),
        tipo: 'INGRESO',
        formaPago: p.formaPago,
        categoria: 'Cobro de Obra / Trámite',
        tramiteOriginal: t,
        pagoOriginal: p
      });
    });
  });

  gastosVarios.forEach(g => {
    listaMovimientosCaja.push({
      id: `GASTO-${g.id}`,
      fecha: g.fecha,
      concepto: g.concepto,
      monto: parseFloat(g.monto),
      tipo: 'EGRESO',
      formaPago: g.formaPago,
      categoria: g.categoria
    });
  });

  listaMovimientosCaja.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

  // CÁLCULOS KPI
  const totalIngresosCaja = listaMovimientosCaja.filter(m => m.tipo === 'INGRESO').reduce((acc, m) => acc + m.monto, 0);
  const totalEgresosCaja = listaMovimientosCaja.filter(m => m.tipo === 'EGRESO').reduce((acc, m) => acc + m.monto, 0);
  const balanceNetoCaja = totalIngresosCaja - totalEgresosCaja;

  const totalPresupuestadoGlobal = certificados.reduce((acc, c) => acc + (parseFloat(c.presupuesto) || 0), 0);
  const totalAbonadoGlobal = certificados.reduce((acc, c) => {
    const ab = (c.pagos || []).reduce((sub, p) => sub + (parseFloat(p.monto) || 0), 0);
    return acc + ab;
  }, 0);
  const totalPendienteCobroGlobal = totalPresupuestadoGlobal - totalAbonadoGlobal;

  const totalPresupuestadoFicha = parseFloat(formFicha.presupuesto) || 0;
  const totalAbonadoFicha = (formFicha.pagos || []).reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0);
  const saldoRestaFicha = totalPresupuestadoFicha - totalAbonadoFicha;

  // FILTROS
  const certificadosFiltrados = certificados.filter(c => {
    const coincideTexto = 
      c.nombreApellido.toLowerCase().includes(busquedaTramites.toLowerCase()) || 
      c.direccion.toLowerCase().includes(busquedaTramites.toLowerCase()) ||
      c.cuitDni.includes(busquedaTramites) ||
      c.partida.includes(busquedaTramites) ||
      c.id.toString().includes(busquedaTramites);

    const pres = parseFloat(c.presupuesto) || 0;
    const abon = (c.pagos || []).reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0);
    const tieneSaldo = (pres - abon) > 0;

    if (filtroEstado === 'HECHO') return coincideTexto && c.estadoHecho && !c.estadoEnColegio;
    if (filtroEstado === 'COLEGIO') return coincideTexto && c.estadoEnColegio && !c.estadoEntregado;
    if (filtroEstado === 'ENTREGADO') return coincideTexto && c.estadoEntregado;
    if (filtroEstado === 'PENDIENTE_PAGO') return coincideTexto && tieneSaldo;

    return coincideTexto;
  });

  const clientesFiltrados = clientes.filter(c => 
    c.nombreApellido.toLowerCase().includes(busquedaClientes.toLowerCase()) || 
    c.cuitDni.includes(busquedaClientes) ||
    c.telefono.includes(busquedaClientes)
  );

  const clientesModalFiltrados = clientes.filter(c => 
    c.nombreApellido.toLowerCase().includes(busquedaModalCliente.toLowerCase()) || 
    c.cuitDni.includes(busquedaModalCliente)
  );

  const tramitesCobroCajaFiltrados = certificados.filter(t => 
    t.nombreApellido.toLowerCase().includes(busquedaCobroCaja.toLowerCase()) ||
    t.direccion.toLowerCase().includes(busquedaCobroCaja.toLowerCase()) ||
    t.id.toString().includes(busquedaCobroCaja)
  );

  // -------------------------------------------------------------
  // SI NO HAY SESIÓN INICIADA -> MUESTRA LOGIN
  // -------------------------------------------------------------
  if (!usuario) {
    return <LoginModal onLogin={(usr) => setUsuario(usr)} usuarios={usuarios} />;
  }

  // Si pasa la validación, recién ahí renderiza todo el sistema:
  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-100 font-sans text-slate-800 antialiased overflow-hidden pb-16 md:pb-0">
      
      {/* REGLAS IMPRESIÓN */}
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0.8cm; }
          html, body { height: 100% !important; margin: 0 !important; padding: 0 !important; background: white !important; }
          body * { visibility: hidden; }

          #hoja-impresion-duplex, #hoja-impresion-duplex * { visibility: visible; }
          #hoja-impresion-duplex { position: absolute; left: 0; top: 0; width: 100% !important; max-height: 280mm !important; padding: 0; margin: 0; background: white !important; box-sizing: border-box; }

          #hoja-recibo-a5-contenedor, #hoja-recibo-a5-contenedor * { visibility: visible; }
          #hoja-recibo-a5-contenedor { position: absolute; left: 0; top: 0; width: 100%; padding: 0; margin: 0; background: white !important; }

          #hoja-reporte-cliente-a4, #hoja-reporte-cliente-a4 * { visibility: visible; }
          #hoja-reporte-cliente-a4 { position: absolute; left: 0; top: 0; width: 100%; padding: 0; margin: 0; background: white !important; }

          #hoja-cashflow-a4, #hoja-cashflow-a4 * { visibility: visible; }
          #hoja-cashflow-a4 { position: absolute; left: 0; top: 0; width: 100%; padding: 0; margin: 0; background: white !important; }
        }
      `}</style>

      {/* NAVEGACIÓN */}
      <Sidebar seccion={seccion} setSeccion={setSeccion} />
      <BottomNav seccion={seccion} setSeccion={setSeccion} />

      {/* ÁREA PRINCIPAL */}
      <div className="flex-1 flex flex-col overflow-hidden print:hidden">
        {/* HEADER DE LA APLICACIÓN */}
        <header className="h-14 md:h-16 bg-white border-b border-slate-200/80 px-4 md:px-8 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Buscar cliente, obra, CUIT/DNI, partida..." 
                value={busquedaTramites} 
                onChange={(e) => setBusquedaTramites(e.target.value)} 
                className="w-full pl-9 pr-3 py-2 bg-slate-100 border border-transparent rounded-xl text-xs focus:bg-white focus:border-blue-600 outline-none font-semibold" 
              />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            {/* Botón Administrar Usuarios (Solo si el usuario tiene permiso o es ADMIN) */}
            {(usuario.rol === 'ADMIN' || usuario.permisos?.gestionarUsuarios) && (
              <button
                onClick={() => setMostrarModalUsuarios(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold rounded-xl border border-purple-200 transition-colors"
              >
                <Users className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Usuarios</span>
              </button>
            )}

            {/* Badge Usuario Activo */}
            <span className="text-[11px] md:text-xs font-bold px-2.5 py-1.5 bg-blue-50 text-blue-700 rounded-xl border border-blue-100">
              {usuario.nombre} ({usuario.rol})
            </span>

            {/* BOTÓN CERRAR SESIÓN */}
            <button
              onClick={handleLogout}
              title="Cerrar Sesión"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-xl border border-red-200 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-3 md:p-8 bg-slate-50/60">
          {seccion === 'certificados' && (
            <FichasView 
              certificadosFiltrados={certificadosFiltrados}
              filtroEstado={filtroEstado}
              setFiltroEstado={setFiltroEstado}
              handleNuevoTramite={handleNuevoTramite}
              handleEditarTramite={handleEditarTramite}
              handleAbrirPreguntaFicha={handleAbrirPreguntaFicha}
            />
          )}

          {seccion === 'clientes' && (
            <ClientesView 
              clientesFiltrados={clientesFiltrados}
              busquedaClientes={busquedaClientes}
              setBusquedaClientes={setBusquedaClientes}
              certificados={certificados}
              handleAbrirEditarCliente={handleAbrirEditarCliente}
              setClienteVerHistorial={setClienteVerHistorial}
            />
          )}

          {seccion === 'finanzas' && (
            <CajaView 
              setBusquedaCobroCaja={setBusquedaCobroCaja}
              setMostrarModalCobroCaja={setMostrarModalCobroCaja}
              setMostrarModalGastoCaja={setMostrarModalGastoCaja}
              handleImprimirCashflow={handleImprimirCashflow}
              totalIngresosCaja={totalIngresosCaja}
              totalEgresosCaja={totalEgresosCaja}
              balanceNetoCaja={balanceNetoCaja}
              totalPendienteCobroGlobal={totalPendienteCobroGlobal}
              listaMovimientosCaja={listaMovimientosCaja}
              handleAbrirPreguntaRecibo={handleAbrirPreguntaRecibo}
            />
          )}

          {seccion === 'costos' && (
            <CostosView 
              costosFijos={costosFijos}
              nuevoCostoForm={nuevoCostoForm}
              setNuevoCostoForm={setNuevoCostoForm}
              handleGuardarNuevoCosto={handleGuardarNuevoCosto}
              setCostoAEditar={setCostoAEditar}
              handleBorrarCosto={handleBorrarCosto}
            />
          )}
        </main>
      </div>

      {/* MODALES */}
      {mostrarModalCobroCaja && (
        <CobroCajaModal 
          setMostrarModalCobroCaja={setMostrarModalCobroCaja}
          handleGuardarCobroDesdeCaja={handleGuardarCobroDesdeCaja}
          busquedaCobroCaja={busquedaCobroCaja}
          setBusquedaCobroCaja={setBusquedaCobroCaja}
          cobroDesdeCajaForm={cobroDesdeCajaForm}
          setCobroDesdeCajaForm={setCobroDesdeCajaForm}
          tramitesCobroCajaFiltrados={tramitesCobroCajaFiltrados}
          certificados={certificados}
        />
      )}

      {mostrarModalGastoCaja && (
        <GastoCajaModal 
          setMostrarModalGastoCaja={setMostrarModalGastoCaja}
          handleGuardarGastoCaja={handleGuardarGastoCaja}
          nuevoGastoForm={nuevoGastoForm}
          setNuevoGastoForm={setNuevoGastoForm}
        />
      )}

      {mostrarModalFicha && (
        <FichaModal 
          setMostrarModalFicha={setMostrarModalFicha}
          tramiteEditandoId={tramiteEditandoId}
          pasoFicha={pasoFicha}
          setPasoFicha={setPasoFicha}
          handleSubmit={handleSubmit}
          formFicha={formFicha}
          handleChange={handleChange}
          setMostrarModalBuscarCliente={setMostrarModalBuscarCliente}
          costosFijos={costosFijos}
          saldoRestaFicha={saldoRestaFicha}
          totalPresupuestadoFicha={totalPresupuestadoFicha}
          handleAbrirPreguntaRecibo={handleAbrirPreguntaRecibo}
          handleElimINarPago={handleElimINarPago}
          nuevoPagoParcial={nuevoPagoParcial}
          setNuevoPagoParcial={setNuevoPagoParcial}
          handleFormaPagoChange={handleFormaPagoChange}
          handleAgregarPago={handleAgregarPago}
          handleAbrirPreguntaFicha={handleAbrirPreguntaFicha}
        />
      )}

      {mostrarModalCheque && (
        <ChequeModal 
          setMostrarModalCheque={setMostrarModalCheque}
          handleGuardarChequeModal={handleGuardarChequeModal}
          nuevoChequeForm={nuevoChequeForm}
          setNuevoChequeForm={setNuevoChequeForm}
        />
      )}

      {mostrarModalEditarCliente && clienteAEditar && (
        <EditarClienteModal 
          setMostrarModalEditarCliente={setMostrarModalEditarCliente}
          handleGuardarClienteEditado={handleGuardarClienteEditado}
          clienteAEditar={clienteAEditar}
          setClienteAEditar={setClienteAEditar}
        />
      )}

      {mostrarModalBuscarCliente && (
        <BuscarClienteModal 
          setMostrarModalBuscarCliente={setMostrarModalBuscarCliente}
          busquedaModalCliente={busquedaModalCliente}
          setBusquedaModalCliente={setBusquedaModalCliente}
          clientesModalFiltrados={clientesModalFiltrados}
          handleAsociarCliente={handleAsociarCliente}
        />
      )}

      {/* MODAL GESTIÓN DE USUARIOS */}
      {mostrarModalUsuarios && (
        <UsuariosModal 
          setMostrarModalUsuarios={setMostrarModalUsuarios}
          usuarios={usuarios}
          setUsuarios={setUsuarios}
        />
      )}

      {modalPreguntaFicha && (
        <PreguntaFichaModal 
          modalPreguntaFicha={modalPreguntaFicha}
          setModalPreguntaFicha={setModalPreguntaFicha}
          imprimirConClienteFicha={imprimirConClienteFicha}
          setImprimirConClienteFicha={setImprimirConClienteFicha}
          handleConfirmarImpresionFicha={handleConfirmarImpresionFicha}
        />
      )}

      {modalPreguntaRecibo && (
        <PreguntaReciboModal 
          modalPreguntaRecibo={modalPreguntaRecibo}
          setModalPreguntaRecibo={setModalPreguntaRecibo}
          imprimirDuplicadoRecibo={imprimirDuplicadoRecibo}
          setImprimirDuplicadoRecibo={setImprimirDuplicadoRecibo}
          handleConfirmarImpresionRecibo={handleConfirmarImpresionRecibo}
        />
      )}

      {clienteVerHistorial && (
        <HistorialClienteModal 
          clienteVerHistorial={clienteVerHistorial}
          setClienteVerHistorial={setClienteVerHistorial}
          certificados={certificados}
          handleImprimirReporteCliente={handleImprimirReporteCliente}
          handleAbrirPreguntaFicha={handleAbrirPreguntaFicha}
        />
      )}

      {/* VISTAS DE IMPRESIÓN */}
      <FichaPrint tramiteParaImprimir={tramiteParaImprimir} />
      <ReciboPrint reciboParaImprimir={reciboParaImprimir} />
      <ReporteClientePrint reporteClienteParaImprimir={reporteClienteParaImprimir} />
      <CashflowPrint 
        reporteCashflowParaImprimir={reporteCashflowParaImprimir}
        totalIngresosCaja={totalIngresosCaja}
        totalEgresosCaja={totalEgresosCaja}
        balanceNetoCaja={balanceNetoCaja}
        listaMovimientosCaja={listaMovimientosCaja}
      />

    </div>
  );
}