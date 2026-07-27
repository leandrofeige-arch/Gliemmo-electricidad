// src/components/Modals/FichaModal.jsx
import React, { useState } from 'react';
import { 
  X, Search, UserCheck, ArrowLeft, ArrowRight, Printer, Receipt, Trash2,
  Folder, Upload, ExternalLink, Loader2
} from 'lucide-react';
import { subirArchivoGoogleDrive, crearCarpetaGoogleDrive } from '../../utils/googleDriveService';

export default function FichaModal({
  setMostrarModalFicha,
  tramiteEditandoId,
  pasoFicha,
  setPasoFicha,
  handleSubmit,
  formFicha,
  handleChange,
  setMostrarModalBuscarCliente,
  costosFijos,
  saldoRestaFicha,
  totalPresupuestadoFicha,
  handleAbrirPreguntaRecibo,
  handleElimINarPago,
  nuevoPagoParcial,
  setNuevoPagoParcial,
  handleFormaPagoChange,
  handleAgregarPago,
  handleAbrirPreguntaFicha
}) {
  const [subiendoDrive, setSubiendoDrive] = useState(false);
  const [guardandoFicha, setGuardandoFicha] = useState(false);

  // Manejar el guardado automático con creación de carpeta en Google Drive
  const handleGuardarConConfirmacion = async (e) => {
    e.preventDefault();
    setGuardandoFicha(true);

    try {
      // Si la ficha no tiene asignada una URL de Drive todavía, la crea automáticamente
      if (!formFicha.driveFolderUrl) {
        const idParaFolder = formFicha.id || tramiteEditandoId || Date.now();
        const folderUrl = await crearCarpetaGoogleDrive({
          tramiteId: idParaFolder,
          clienteNombre: formFicha.nombreApellido
        });

        handleChange({
          target: {
            name: 'driveFolderUrl',
            value: folderUrl
          }
        });
      }

      handleSubmit(e);
      alert('¡Ficha guardada con éxito y carpeta vinculada en Google Drive!');
    } catch (err) {
      alert('Error al guardar la Ficha: ' + err.message);
    } finally {
      setGuardandoFicha(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex justify-center items-center p-2 md:p-3 z-50 overflow-y-auto print:hidden">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-4 md:p-6 shadow-2xl relative border border-slate-200 h-[88vh] md:h-[640px] max-h-[92vh] flex flex-col justify-between">
        <div className="flex-1 flex flex-col min-h-0">
          <button type="button" onClick={() => setMostrarModalFicha(false)} className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>

          <div className="flex justify-between items-center mb-2 border-b border-slate-200 pb-2 shrink-0">
            <h3 className="text-sm md:text-base font-black text-slate-900 uppercase">
              {tramiteEditandoId ? `Modificar Ficha #${tramiteEditandoId.toString().slice(-4)}` : 'Nueva Ficha'}
            </h3>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">GLIEMMO</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 mb-3 text-center shrink-0">
            <button type="button" onClick={() => setPasoFicha(1)} className={`p-2 rounded-xl border text-[11px] font-bold transition-all ${pasoFicha === 1 ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 text-slate-600'}`}>1. Titular & Obra</button>
            <button type="button" onClick={() => setPasoFicha(2)} className={`p-2 rounded-xl border text-[11px] font-bold transition-all ${pasoFicha === 2 ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 text-slate-600'}`}>2. Trámite</button>
            <button type="button" onClick={() => setPasoFicha(3)} className={`p-2 rounded-xl border text-[11px] font-bold transition-all ${pasoFicha === 3 ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 text-slate-600'}`}>3. Caja & Pagos</button>
          </div>

          <form onSubmit={pasoFicha === 3 ? handleGuardarConConfirmacion : handleSubmit} className="flex-1 flex flex-col justify-between min-h-0 text-xs">
            <div className="flex-1 overflow-y-auto pr-1 space-y-3">
              {pasoFicha === 1 && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl border border-slate-200">
                    <button type="button" onClick={() => setMostrarModalBuscarCliente(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 text-[11px] shadow-xs">
                      <Search className="w-3.5 h-3.5" /> Buscar Cliente
                    </button>
                    <div className="flex items-center gap-1 text-[11px]">
                      <label className="font-bold text-slate-600">Fecha:</label>
                      <input type="date" name="fecha" value={formFicha.fecha} onChange={handleChange} required className="bg-transparent font-bold text-slate-900 outline-none" />
                    </div>
                  </div>

                  <div className="bg-slate-900 text-white p-2 px-3 rounded-xl font-black uppercase text-[11px] flex justify-between items-center">
                    <span>1. Titular</span>
                    {formFicha.clienteId && <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1"><UserCheck className="w-3 h-3" /> Vinculado</span>}
                  </div>

                  <div className="space-y-2">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Nombre / Razón Social</label>
                      <input type="text" name="nombreApellido" value={formFicha.nombreApellido} onChange={handleChange} placeholder="Ej: ROBERTO GÓMEZ" required className="w-full p-2 border border-slate-300 rounded-lg font-bold uppercase focus:border-blue-600 outline-none text-xs" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Condición ARCA</label>
                        <select name="condicionArca" value={formFicha.condicionArca} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg font-bold bg-white text-slate-900 outline-none text-xs">
                          <option value="Consumidor Final">Consumidor Final</option>
                          <option value="Responsable Inscripto">Responsable Inscripto</option>
                          <option value="Monotributista">Monotributista</option>
                          <option value="Exento">Exento</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">{formFicha.condicionArca === 'Consumidor Final' ? 'DNI' : 'CUIT'}</label>
                        <input type="text" name="cuitDni" value={formFicha.cuitDni} onChange={handleChange} placeholder={formFicha.condicionArca === 'Consumidor Final' ? 'Ej: 35123456' : 'Ej: 20-30123456-7'} required className="w-full p-2 border border-slate-300 rounded-lg font-mono font-bold focus:border-blue-600 outline-none text-xs" />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Teléfono</label>
                        <input type="tel" name="telefono" value={formFicha.telefono} onChange={handleChange} placeholder="221-456-7890" required className="w-full p-2 border border-slate-300 rounded-lg font-bold outline-none text-xs" />
                      </div>
                    </div>

                    <div className="bg-blue-50/80 p-2 rounded-xl border border-blue-200 space-y-1.5">
                      <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-800 text-[11px]">
                        <input type="checkbox" name="mismaDireccion" checked={formFicha.mismaDireccion} onChange={handleChange} className="w-4 h-4 accent-blue-600 rounded" />
                        <span>El Domicilio Fiscal es el mismo que la Obra</span>
                      </label>

                      {!formFicha.mismaDireccion && (
                        <div className="pt-1">
                          <label className="block font-black text-blue-900 uppercase text-[10px] mb-0.5">Domicilio Fiscal del Titular:</label>
                          <input type="text" name="direccionFiscal" value={formFicha.direccionFiscal} onChange={handleChange} placeholder="Ej: Av. 7 N° 500, La Plata" required={!formFicha.mismaDireccion} className="w-full p-2 border border-blue-300 rounded-lg font-bold bg-white text-slate-900 outline-none text-xs" />
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Email</label>
                        <input type="email" name="email" value={formFicha.email} onChange={handleChange} placeholder="ejemplo@correo.com" className="w-full p-2 border border-slate-300 rounded-lg font-bold outline-none text-xs" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Observaciones Titular</label>
                        <input type="text" name="observacionesTitular" value={formFicha.observacionesTitular || ''} onChange={handleChange} placeholder="Ej: Atiende por la mañana..." className="w-full p-2 border border-slate-300 rounded-lg font-semibold outline-none text-xs" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 text-white p-2 px-3 rounded-xl font-black uppercase text-[11px]">2. Ubicación Obra & Catastro</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div className="col-span-2">
                      <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Dirección de la Obra</label>
                      <input type="text" name="direccion" value={formFicha.direccion} onChange={handleChange} placeholder="Ej: Calle 7 N° 1234" required className="w-full p-2 border border-slate-300 rounded-lg font-bold outline-none text-xs" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Localidad</label>
                      <input type="text" name="localidad" value={formFicha.localidad} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-lg font-bold outline-none text-xs" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">C.P.</label>
                      <input type="text" name="cp" value={formFicha.cp} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg font-bold text-center outline-none text-xs" />
                    </div>

                    <div className="col-span-2 sm:col-span-4 bg-slate-100 p-2 rounded-xl border border-slate-200 grid grid-cols-5 gap-1 text-center">
                      <div><span className="block text-[9px] font-black text-slate-500 uppercase">Circ.</span><input type="text" name="circ" value={formFicha.circ} onChange={handleChange} className="w-full border-b border-slate-400 bg-transparent text-center font-black outline-none text-xs" /></div>
                      <div><span className="block text-[9px] font-black text-slate-500 uppercase">Secc.</span><input type="text" name="secc" value={formFicha.secc} onChange={handleChange} className="w-full border-b border-slate-400 bg-transparent text-center font-black outline-none text-xs" /></div>
                      <div><span className="block text-[9px] font-black text-slate-500 uppercase">Mz.</span><input type="text" name="mz" value={formFicha.mz} onChange={handleChange} className="w-full border-b border-slate-400 bg-transparent text-center font-black outline-none text-xs" /></div>
                      <div><span className="block text-[9px] font-black text-slate-500 uppercase">Pc.</span><input type="text" name="pc" value={formFicha.pc} onChange={handleChange} className="w-full border-b border-slate-400 bg-transparent text-center font-black outline-none text-xs" /></div>
                      <div><span className="block text-[9px] font-black text-slate-500 uppercase">Partida</span><input type="text" name="partida" value={formFicha.partida} onChange={handleChange} className="w-full border-b border-slate-400 bg-transparent text-center font-black outline-none text-xs" /></div>
                    </div>
                  </div>
                </div>
              )}

              {pasoFicha === 2 && (
                <div className="space-y-3">
                  <div className="bg-slate-900 text-white p-2 px-3 rounded-xl font-black uppercase text-[11px]">3. Especificación Técnica del Trámite</div>
                  
                  <div>
                    <label className="block font-bold text-slate-700 uppercase mb-1 text-[11px]">Tipo de Trámite / Arancel Oficial</label>
                    <select name="tipoTramite" value={formFicha.tipoTramite} onChange={handleChange} required className="w-full p-2.5 border border-slate-300 rounded-xl font-black outline-none bg-white text-xs">
                      {costosFijos.map(c => (
                        <option key={c.id} value={c.nombre}>{c.nombre}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase mb-1 text-[11px]">Observaciones Técnicas</label>
                    <textarea name="observaciones" value={formFicha.observaciones} onChange={handleChange} rows="2" placeholder="Ej: Jabalina a la vista. PAT dentro de norma..." className="w-full p-2 border border-slate-300 rounded-xl font-semibold outline-none resize-none text-xs"></textarea>
                  </div>

                  {/* SECCIÓN INTEGRADAS DE GOOGLE DRIVE & DOCUMENTACIÓN */}
                  <div className="bg-slate-900 text-white p-3 rounded-xl border border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-[11px] uppercase text-amber-400 flex items-center gap-1.5">
                        <Folder className="w-3.5 h-3.5 text-amber-400" /> Archivos & Google Drive
                      </span>
                      {formFicha.driveFolderUrl && (
                        <a 
                          href={formFicha.driveFolderUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-1 text-[10px] font-bold text-blue-400 hover:text-blue-300 bg-blue-500/20 px-2 py-1 rounded-lg border border-blue-500/30 transition"
                        >
                          <span>Abrir Carpeta Drive</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <label className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700/80 text-slate-200 text-xs font-bold py-2.5 px-3 rounded-xl border border-dashed border-slate-600 cursor-pointer transition">
                      {subiendoDrive ? (
                        <>
                          <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                          <span>Subiendo a Google Drive...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 text-amber-400" />
                          <span>Adjuntar Fotos / Planos PDF a Drive</span>
                        </>
                      )}
                      <input 
                        type="file" 
                        disabled={subiendoDrive}
                        onChange={async (e) => {
                          const files = Array.from(e.target.files);
                          if (files.length === 0) return;

                          setSubiendoDrive(true);
                          try {
                            for (const file of files) {
                              const res = await subirArchivoGoogleDrive({
                                tramiteId: formFicha.id || tramiteEditandoId || 'NUEVA',
                                clienteNombre: formFicha.nombreApellido || 'SIN_NOMBRE',
                                file: file
                              });

                              if (res && res.folderUrl) {
                                handleChange({
                                  target: {
                                    name: 'driveFolderUrl',
                                    value: res.folderUrl
                                  }
                                });
                              }
                            }
                            alert('¡Archivo subido exitosamente a Google Drive!');
                          } catch (err) {
                            alert('Error al subir a Google Drive: ' + err.message);
                          } finally {
                            setSubiendoDrive(false);
                          }
                        }} 
                        className="hidden" 
                        multiple
                      />
                    </label>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                    <span className="block font-black text-slate-800 uppercase text-[11px]">Estado de Avance del Expediente:</span>
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pt-1">
                      <label className="flex items-center gap-2 cursor-pointer font-black text-[11px] uppercase"><input type="checkbox" name="estadoHecho" checked={formFicha.estadoHecho} onChange={handleChange} className="w-4 h-4 accent-slate-900" /> Medido / Hecho</label>
                      <label className="flex items-center gap-2 cursor-pointer font-black text-[11px] uppercase"><input type="checkbox" name="estadoEnColegio" checked={formFicha.estadoEnColegio} onChange={handleChange} className="w-4 h-4 accent-blue-600" /> En Colegio</label>
                      <label className="flex items-center gap-2 cursor-pointer font-black text-[11px] uppercase"><input type="checkbox" name="estadoEntregado" checked={formFicha.estadoEntregado} onChange={handleChange} className="w-4 h-4 accent-emerald-600" /> Entregado</label>
                    </div>
                  </div>
                </div>
              )}

              {pasoFicha === 3 && (
                <div className="space-y-3">
                  <div className="bg-slate-900 text-white p-2 px-3 rounded-xl font-black uppercase text-[11px] flex justify-between items-center">
                    <span>4. Caja & Pagos Parciales</span>
                    {saldoRestaFicha > 0 ? (
                      <span className="text-[9.5px] font-black px-2 py-0.5 rounded bg-rose-500 text-white">RESTA: ${saldoRestaFicha.toLocaleString('es-AR')}</span>
                    ) : totalPresupuestadoFicha > 0 ? (
                      <span className="text-[9.5px] font-black px-2 py-0.5 rounded bg-emerald-500 text-white">SALDADO</span>
                    ) : null}
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Precio Lista ($)</label>
                        <input type="number" name="presupuestoLista" value={formFicha.presupuestoLista} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-lg font-bold text-slate-600 bg-slate-100 text-xs" />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 uppercase mb-0.5 text-[10px]">Descuento</label>
                        <div className="flex gap-1">
                          <input type="number" name="descuento" value={formFicha.descuento} onChange={handleChange} placeholder="0" className="w-full p-2 border border-slate-300 rounded-lg font-bold text-xs" />
                          <select name="tipoDescuento" value={formFicha.tipoDescuento} onChange={handleChange} className="p-2 border border-slate-300 rounded-lg font-bold bg-white text-xs">
                            <option value="porcentaje">%</option>
                            <option value="monto">$</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-blue-900 uppercase mb-0.5 text-[10px]">Presupuesto Final ($)</label>
                        <input type="number" name="presupuesto" value={formFicha.presupuesto} readOnly className="w-full p-2 border-2 border-blue-600 rounded-lg font-black text-blue-900 bg-blue-50/50 text-sm" />
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-600 uppercase block mb-1">Entregas Registradas:</span>
                      
                      {formFicha.pagos && formFicha.pagos.length > 0 ? (
                        <div className="space-y-1 mb-2 max-h-28 overflow-y-auto pr-1">
                          {formFicha.pagos.map((p) => (
                            <div key={p.id} className="p-1.5 bg-white rounded-lg border border-slate-200 flex justify-between items-center font-bold text-xs">
                              <div>
                                <span className="text-slate-900">{p.concepto} ({p.formaPago})</span>
                                <span className="text-[9.5px] text-slate-400 font-normal block">{p.fecha}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-emerald-700 font-mono text-xs">${p.monto.toLocaleString('es-AR')}</span>
                                <button type="button" onClick={() => handleAbrirPreguntaRecibo(formFicha, p)} className="p-1 text-blue-700 bg-blue-50 rounded"><Receipt className="w-3.5 h-3.5" /></button>
                                <button type="button" onClick={() => handleElimINarPago(p.id)} className="p-1 text-slate-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[10px] italic text-slate-400 mb-1">Sin entregas aún.</p>
                      )}
                    </div>

                    <div className="bg-blue-50/70 p-2 rounded-xl border border-blue-200 space-y-1.5">
                      <span className="text-[9.5px] font-black text-blue-900 uppercase block">+ Cargar Entrega / Pago</span>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-600 uppercase">Monto ($)</label>
                          <input type="number" value={nuevoPagoParcial.monto} onChange={(e) => setNuevoPagoParcial({ ...nuevoPagoParcial, monto: e.target.value })} placeholder="Ej: 50000" className="w-full p-1.5 border border-slate-300 rounded-lg font-bold bg-white text-xs" />
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-slate-600 uppercase">Concepto</label>
                          <input type="text" value={nuevoPagoParcial.concepto} onChange={(e) => setNuevoPagoParcial({ ...nuevoPagoParcial, concepto: e.target.value })} placeholder="Ej: Seña" className="w-full p-1.5 border border-slate-300 rounded-lg font-bold bg-white text-xs" />
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-slate-600 uppercase">Forma</label>
                          <select value={nuevoPagoParcial.formaPago} onChange={handleFormaPagoChange} className="w-full p-1.5 border border-slate-300 rounded-lg font-bold bg-white text-xs">
                            <option value="Efectivo">Efectivo</option>
                            <option value="Transferencia">Transferencia</option>
                            <option value="Cheque">💳 CHEQUE</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-slate-600 uppercase">Fecha</label>
                          <input type="date" value={nuevoPagoParcial.fecha} onChange={(e) => setNuevoPagoParcial({ ...nuevoPagoParcial, fecha: e.target.value })} className="w-full p-1.5 border border-slate-300 rounded-lg font-bold bg-white text-xs" />
                        </div>
                      </div>

                      <button type="button" onClick={handleAgregarPago} className="w-full py-2 bg-blue-600 text-white font-bold text-xs rounded-lg">
                        {nuevoPagoParcial.formaPago === 'Cheque' ? '💳 Cargar Cheque...' : '+ Agregar Pago'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-slate-200 mt-2 shrink-0">
              <div>
                {pasoFicha > 1 && (
                  <button type="button" onClick={() => setPasoFicha(pasoFicha - 1)} className="px-3 py-2 bg-slate-200 text-slate-800 font-bold rounded-xl flex items-center gap-1">
                    <ArrowLeft className="w-3.5 h-3.5" /> Atrás
                  </button>
                )}
              </div>

              <div className="flex gap-1.5">
                {tramiteEditandoId && (
                  <button type="button" onClick={() => handleAbrirPreguntaFicha(formFicha)} className="px-3 py-2 bg-slate-800 text-white font-bold rounded-xl flex items-center gap-1">
                    <Printer className="w-3.5 h-3.5" /> Imprimir
                  </button>
                )}

                {pasoFicha < 3 ? (
                  <button type="button" onClick={() => setPasoFicha(pasoFicha + 1)} className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-md flex items-center gap-1">
                    Siguiente <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    disabled={guardandoFicha}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition-colors flex items-center gap-2"
                  >
                    {guardandoFicha && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>Guardar Ficha</span>
                  </button>
                )}
              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}