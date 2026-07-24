// src/components/Modals/ChequeModal.jsx
import React from 'react';
import { X, CreditCard } from 'lucide-react';

export default function ChequeModal({
  setMostrarModalCheque,
  handleGuardarChequeModal,
  nuevoChequeForm,
  setNuevoChequeForm
}) {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex justify-center items-center p-3 z-50 print:hidden">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl relative border border-slate-200 max-h-[95vh] overflow-y-auto">
        <button type="button" onClick={() => setMostrarModalCheque(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-base font-black text-slate-900 mb-1 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-blue-600" /> Cargar Pago con Cheque
        </h3>
        <p className="text-xs text-slate-500 mb-3">Ingresá los datos del cheque</p>

        <form onSubmit={handleGuardarChequeModal} className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">Banco Emisor</label>
            <input 
              type="text" 
              value={nuevoChequeForm.banco} 
              onChange={(e) => setNuevoChequeForm({ ...nuevoChequeForm, banco: e.target.value })} 
              placeholder="Ej: Banco Provincia" 
              required 
              className="w-full p-2 border border-slate-300 rounded-lg font-bold" 
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Tipo Cheque</label>
              <select 
                value={nuevoChequeForm.tipoCheque} 
                onChange={(e) => setNuevoChequeForm({ ...nuevoChequeForm, tipoCheque: e.target.value })} 
                className="w-full p-2 border border-slate-300 rounded-lg font-bold bg-white"
              >
                <option value="Común">Común</option>
                <option value="Diferido">Diferido</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">N° Cheque</label>
              <input 
                type="text" 
                value={nuevoChequeForm.numeroCheque} 
                onChange={(e) => setNuevoChequeForm({ ...nuevoChequeForm, numeroCheque: e.target.value })} 
                placeholder="00012345" 
                required 
                className="w-full p-2 border border-slate-300 rounded-lg font-mono font-bold" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Monto ($)</label>
              <input 
                type="number" 
                value={nuevoChequeForm.monto} 
                onChange={(e) => setNuevoChequeForm({ ...nuevoChequeForm, monto: e.target.value })} 
                placeholder="0" 
                required 
                className="w-full p-2 border border-slate-300 rounded-lg font-black" 
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Concepto</label>
              <input 
                type="text" 
                value={nuevoChequeForm.concepto} 
                onChange={(e) => setNuevoChequeForm({ ...nuevoChequeForm, concepto: e.target.value })} 
                placeholder="Ej: Seña" 
                className="w-full p-2 border border-slate-300 rounded-lg font-bold" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Fecha Emisión</label>
              <input 
                type="date" 
                value={nuevoChequeForm.fechaPago} 
                onChange={(e) => setNuevoChequeForm({ ...nuevoChequeForm, fechaPago: e.target.value })} 
                required 
                className="w-full p-2 border border-slate-300 rounded-lg font-bold" 
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Fecha Cobro</label>
              <input 
                type="date" 
                value={nuevoChequeForm.fechaCobro} 
                onChange={(e) => setNuevoChequeForm({ ...nuevoChequeForm, fechaCobro: e.target.value })} 
                required 
                className="w-full p-2 border border-slate-300 rounded-lg font-bold" 
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
            <button type="button" onClick={() => setMostrarModalCheque(false)} className="px-3 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-md">Guardar Cheque</button>
          </div>
        </form>
      </div>
    </div>
  );
}