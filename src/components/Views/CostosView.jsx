// src/components/Views/CostosView.jsx
import React from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function CostosView({ 
  costosFijos, 
  nuevoCostoForm, 
  setNuevoCostoForm, 
  handleGuardarNuevoCosto, 
  setCostoAEditar, 
  handleBorrarCosto 
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg md:text-2xl font-bold text-slate-900 tracking-tight">Costos Fijos / Aranceles</h2>
        <p className="text-slate-500 text-[11px] md:text-xs mt-0.5">Precios predefinidos de trámites</p>
      </div>

      <form onSubmit={handleGuardarNuevoCosto} className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-2 items-end">
        <div className="flex-1 w-full">
          <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Nombre Trabajo</label>
          <input 
            type="text" 
            value={nuevoCostoForm.nombre} 
            onChange={(e) => setNuevoCostoForm({ ...nuevoCostoForm, nombre: e.target.value })} 
            placeholder="Ej: Medición PAT Comercial" 
            required 
            className="w-full p-2 border border-slate-300 rounded-xl font-bold text-xs outline-none" 
          />
        </div>

        <div className="w-full sm:w-40">
          <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Precio ($)</label>
          <input 
            type="number" 
            value={nuevoCostoForm.precio} 
            onChange={(e) => setNuevoCostoForm({ ...nuevoCostoForm, precio: e.target.value })} 
            placeholder="Ej: 180000" 
            required 
            className="w-full p-2 border border-slate-300 rounded-xl font-black text-xs outline-none" 
          />
        </div>

        <button type="submit" className="w-full sm:w-auto px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1 shrink-0">
          <Plus className="w-4 h-4" /> Agregar
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="divide-y divide-slate-100">
          {costosFijos.map((costo) => (
            <div key={costo.id} className="p-3 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-slate-900">{costo.nombre}</p>
                <p className="font-mono font-black text-blue-900 text-sm">${costo.precio.toLocaleString('es-AR')}</p>
              </div>
              <div className="flex gap-1">
                <button type="button" onClick={() => setCostoAEditar(costo)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                <button type="button" onClick={() => handleBorrarCosto(costo.id)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}