// src/components/Modals/EditarClienteModal.jsx
import React from 'react';
import { X } from 'lucide-react';

export default function EditarClienteModal({
  setMostrarModalEditarCliente,
  handleGuardarClienteEditado,
  clienteAEditar,
  setClienteAEditar
}) {
  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex justify-center items-center p-3 z-50 print:hidden">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl relative border border-slate-200 max-h-[95vh] overflow-y-auto">
        <button type="button" onClick={() => setMostrarModalEditarCliente(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1">
          <X className="w-5 h-5" />
        </button>
        <h3 className="text-base font-black text-slate-900 mb-1">Editar Cliente</h3>
        <p className="text-xs text-slate-500 mb-3">Modificar datos fiscales</p>

        <form onSubmit={handleGuardarClienteEditado} className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">Nombre / Razón Social</label>
            <input 
              type="text" 
              value={clienteAEditar.nombreApellido} 
              onChange={(e) => setClienteAEditar({ ...clienteAEditar, nombreApellido: e.target.value.toUpperCase() })} 
              required 
              className="w-full p-2 border border-slate-300 rounded-lg font-bold uppercase" 
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Condición ARCA</label>
              <select 
                value={clienteAEditar.condicionArca || 'Consumidor Final'} 
                onChange={(e) => setClienteAEditar({ ...clienteAEditar, condicionArca: e.target.value })} 
                className="w-full p-2 border border-slate-300 rounded-lg font-bold bg-white text-slate-900"
              >
                <option value="Consumidor Final">Consumidor Final</option>
                <option value="Responsable Inscripto">Responsable Inscripto</option>
                <option value="Monotributista">Monotributista</option>
                <option value="Exento">Exento</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">
                {clienteAEditar.condicionArca === 'Consumidor Final' ? 'DNI' : 'CUIT'}
              </label>
              <input 
                type="text" 
                value={clienteAEditar.cuitDni} 
                onChange={(e) => setClienteAEditar({ ...clienteAEditar, cuitDni: e.target.value })} 
                required 
                className="w-full p-2 border border-slate-300 rounded-lg font-mono font-bold" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Teléfono</label>
              <input 
                type="text" 
                value={clienteAEditar.telefono} 
                onChange={(e) => setClienteAEditar({ ...clienteAEditar, telefono: e.target.value })} 
                required 
                className="w-full p-2 border border-slate-300 rounded-lg font-bold" 
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Email</label>
              <input 
                type="email" 
                value={clienteAEditar.email || ''} 
                onChange={(e) => setClienteAEditar({ ...clienteAEditar, email: e.target.value })} 
                className="w-full p-2 border border-slate-300 rounded-lg font-bold" 
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">Domicilio Fiscal</label>
            <input 
              type="text" 
              value={clienteAEditar.direccionFiscal} 
              onChange={(e) => setClienteAEditar({ ...clienteAEditar, direccionFiscal: e.target.value })} 
              required 
              className="w-full p-2 border border-slate-300 rounded-lg font-bold" 
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
            <button type="button" onClick={() => setMostrarModalEditarCliente(false)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
            <button type="submit" className="px-5 py-2 bg-blue-600 text-white font-bold rounded-xl">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
}