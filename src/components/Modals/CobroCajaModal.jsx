// src/components/Modals/CobroCajaModal.jsx
import React from 'react';
import { X, DollarSign, Search } from 'lucide-react';

export default function CobroCajaModal({
  setMostrarModalCobroCaja,
  handleGuardarCobroDesdeCaja,
  busquedaCobroCaja,
  setBusquedaCobroCaja,
  cobroDesdeCajaForm,
  setCobroDesdeCajaForm,
  tramitesCobroCajaFiltrados,
  certificados
}) {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex justify-center items-center p-3 z-50 print:hidden">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl relative border border-slate-200 max-h-[95vh] overflow-y-auto">
        <button type="button" onClick={() => setMostrarModalCobroCaja(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1">
          <X className="w-5 h-5" />
        </button>
        
        <h3 className="text-base font-black text-slate-900 mb-1 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-emerald-600" /> Registrar Cobro
        </h3>
        <p className="text-xs text-slate-500 mb-3">Buscá la ficha e ingresá la entrega</p>

        <form onSubmit={handleGuardarCobroDesdeCaja} className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">Buscar Ficha / Cliente</label>
            <div className="relative mb-1.5">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Escribí para filtrar (#101, Pérez...)" 
                value={busquedaCobroCaja} 
                onChange={(e) => setBusquedaCobroCaja(e.target.value)} 
                className="w-full pl-8 pr-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold outline-none" 
              />
            </div>

            <select 
              value={cobroDesdeCajaForm.tramiteIdSeleccionado} 
              onChange={(e) => {
                const idElegido = e.target.value;
                const tramite = certificados.find(t => t.id === parseInt(idElegido));
                if (tramite) {
                  const p = parseFloat(tramite.presupuesto) || 0;
                  const a = (tramite.pagos || []).reduce((acc, item) => acc + (parseFloat(item.monto) || 0), 0);
                  const resta = p - a;
                  setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, tramiteIdSeleccionado: idElegido, monto: resta > 0 ? resta : '' });
                } else {
                  setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, tramiteIdSeleccionado: idElegido });
                }
              }} 
              required 
              size="3"
              className="w-full p-2 border border-slate-300 rounded-xl font-bold bg-white text-slate-900 outline-none text-xs"
            >
              {tramitesCobroCajaFiltrados.map(t => {
                const p = parseFloat(t.presupuesto) || 0;
                const a = (t.pagos || []).reduce((acc, item) => acc + (parseFloat(item.monto) || 0), 0);
                const resta = p - a;
                return (
                  <option key={t.id} value={t.id} className="p-1 hover:bg-emerald-50">
                    #{t.id.toString().slice(-4)} - {t.nombreApellido} (Resta: ${resta.toLocaleString('es-AR')})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Monto ($)</label>
              <input type="number" value={cobroDesdeCajaForm.monto} onChange={(e) => setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, monto: e.target.value })} placeholder="Ej: 50000" required className="w-full p-2 border border-slate-300 rounded-xl font-black text-slate-900 outline-none text-sm" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Forma Pago</label>
              <select value={cobroDesdeCajaForm.formaPago} onChange={(e) => setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, formaPago: e.target.value })} className="w-full p-2 border border-slate-300 rounded-xl font-bold bg-white outline-none">
                <option value="Efectivo">Efectivo</option>
                <option value="Transferencia">Transferencia</option>
                <option value="Cheque">💳 CHEQUE</option>
              </select>
            </div>
          </div>

          {cobroDesdeCajaForm.formaPago === 'Cheque' && (
            <div className="p-2.5 bg-blue-50/80 rounded-xl border border-blue-200 space-y-2">
              <span className="block font-black text-blue-900 uppercase text-[10px]">💳 Cheque Recibido:</span>
              <div>
                <label className="block text-[9.5px] font-bold text-slate-700 uppercase mb-0.5">Banco</label>
                <input type="text" value={cobroDesdeCajaForm.banco} onChange={(e) => setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, banco: e.target.value })} placeholder="Ej: Banco Provincia" required={cobroDesdeCajaForm.formaPago === 'Cheque'} className="w-full p-1.5 border border-slate-300 rounded-lg font-bold bg-white text-xs" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9.5px] font-bold text-slate-700 uppercase mb-0.5">Tipo</label>
                  <select value={cobroDesdeCajaForm.tipoCheque} onChange={(e) => setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, tipoCheque: e.target.value })} className="w-full p-1.5 border border-slate-300 rounded-lg font-bold bg-white text-xs">
                    <option value="Común">Común</option>
                    <option value="Diferido">Diferido</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9.5px] font-bold text-slate-700 uppercase mb-0.5">N° Cheque</label>
                  <input type="text" value={cobroDesdeCajaForm.numeroCheque} onChange={(e) => setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, numeroCheque: e.target.value })} placeholder="00012345" required={cobroDesdeCajaForm.formaPago === 'Cheque'} className="w-full p-1.5 border border-slate-300 rounded-lg font-mono font-bold bg-white text-xs" />
                </div>
              </div>

              <div>
                <label className="block text-[9.5px] font-bold text-slate-700 uppercase mb-0.5">Fecha Cobro</label>
                <input type="date" value={cobroDesdeCajaForm.fechaCobro} onChange={(e) => setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, fechaCobro: e.target.value })} required={cobroDesdeCajaForm.formaPago === 'Cheque'} className="w-full p-1.5 border border-slate-300 rounded-lg font-bold bg-white text-xs" />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Concepto</label>
              <input type="text" value={cobroDesdeCajaForm.concepto} onChange={(e) => setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, concepto: e.target.value })} placeholder="Ej: Seña / Entrega 2" className="w-full p-2 border border-slate-300 rounded-xl font-bold outline-none" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Fecha</label>
              <input type="date" value={cobroDesdeCajaForm.fecha} onChange={(e) => setCobroDesdeCajaForm({ ...cobroDesdeCajaForm, fecha: e.target.value })} required className="w-full p-2 border border-slate-300 rounded-xl font-bold outline-none" />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
            <button type="button" onClick={() => setMostrarModalCobroCaja(false)} className="px-3 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md">Registrar e Impactar</button>
          </div>
        </form>
      </div>
    </div>
  );
}