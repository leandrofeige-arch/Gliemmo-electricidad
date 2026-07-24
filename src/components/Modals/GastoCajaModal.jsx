// src/components/Modals/GastoCajaModal.jsx
import React from 'react';
import { X, ArrowDownRight } from 'lucide-react';

export default function GastoCajaModal({
  setMostrarModalGastoCaja,
  handleGuardarGastoCaja,
  nuevoGastoForm,
  setNuevoGastoForm
}) {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex justify-center items-center p-3 z-50 print:hidden">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl relative border border-slate-200 max-h-[95vh] overflow-y-auto">
        <button type="button" onClick={() => setMostrarModalGastoCaja(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-base font-black text-slate-900 mb-1 flex items-center gap-2">
          <ArrowDownRight className="w-5 h-5 text-rose-600" /> Cargar Gasto
        </h3>
        <p className="text-xs text-slate-500 mb-3">Registrá salidas de dinero por materiales o gastos</p>

        <form onSubmit={handleGuardarGastoCaja} className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">Concepto del Gasto</label>
            <input type="text" value={nuevoGastoForm.concepto} onChange={(e) => setNuevoGastoForm({ ...nuevoGastoForm, concepto: e.target.value })} placeholder="Ej: Compra de térmicas" required className="w-full p-2 border border-slate-300 rounded-xl font-bold outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Monto ($)</label>
              <input type="number" value={nuevoGastoForm.monto} onChange={(e) => setNuevoGastoForm({ ...nuevoGastoForm, monto: e.target.value })} placeholder="0" required className="w-full p-2 border border-slate-300 rounded-xl font-black text-slate-900 outline-none" />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Categoría</label>
              <select value={nuevoGastoForm.categoria} onChange={(e) => setNuevoGastoForm({ ...nuevoGastoForm, categoria: e.target.value })} className="w-full p-2 border border-slate-300 rounded-xl font-bold bg-white outline-none">
                <option value="Materiales">Materiales</option>
                <option value="Colegio Técnicos">CPTBA</option>
                <option value="Combustible">Combustible</option>
                <option value="Herramientas">Herramientas</option>
                <option value="Varios">Varios</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Forma de Pago</label>
              <select value={nuevoGastoForm.formaPago} onChange={(e) => setNuevoGastoForm({ ...nuevoGastoForm, formaPago: e.target.value })} className="w-full p-2 border border-slate-300 rounded-xl font-bold bg-white outline-none">
                <option value="Efectivo">Efectivo</option>
                <option value="Transferencia">Transferencia</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Fecha</label>
              <input type="date" value={nuevoGastoForm.fecha} onChange={(e) => setNuevoGastoForm({ ...nuevoGastoForm, fecha: e.target.value })} required className="w-full p-2 border border-slate-300 rounded-xl font-bold outline-none" />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
            <button type="button" onClick={() => setMostrarModalGastoCaja(false)} className="px-3 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-rose-600 text-white font-bold rounded-xl shadow-md">Registrar Egreso</button>
          </div>
        </form>
      </div>
    </div>
  );
}