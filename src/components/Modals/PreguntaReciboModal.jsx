// src/components/Modals/PreguntaReciboModal.jsx
import React from 'react';
import { X, Receipt, Printer } from 'lucide-react';

export default function PreguntaReciboModal({
  modalPreguntaRecibo,
  setModalPreguntaRecibo,
  imprimirDuplicadoRecibo,
  setImprimirDuplicadoRecibo,
  handleConfirmarImpresionRecibo
}) {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex justify-center items-center p-3 z-50 print:hidden">
      <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl relative border border-slate-200">
        <button type="button" onClick={() => setModalPreguntaRecibo(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-base font-black text-slate-900 mb-1 flex items-center gap-2">
          <Receipt className="w-5 h-5 text-blue-600" /> Imprimir Recibo
        </h3>
        <p className="text-xs text-slate-500 mb-3">
          Monto: <strong className="text-slate-900">${modalPreguntaRecibo.pago.monto.toLocaleString('es-AR')}</strong> ({modalPreguntaRecibo.pago.concepto})
        </p>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 mb-4 space-y-2">
          <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-800 text-xs">
            <input 
              type="checkbox" 
              checked={imprimirDuplicadoRecibo} 
              onChange={(e) => setImprimirDuplicadoRecibo(e.target.checked)} 
              className="w-4 h-4 accent-blue-600 rounded" 
            />
            <span>Imprimir por Duplicado (Original + Copia)</span>
          </label>
        </div>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setModalPreguntaRecibo(null)} className="px-3 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl text-xs">
            Cancelar
          </button>
          <button type="button" onClick={handleConfirmarImpresionRecibo} className="px-5 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5">
            <Printer className="w-4 h-4" /> Imprimir Recibo
          </button>
        </div>
      </div>
    </div>
  );
}