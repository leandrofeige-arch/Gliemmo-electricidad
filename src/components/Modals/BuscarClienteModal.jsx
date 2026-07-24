// src/components/Modals/BuscarClienteModal.jsx
import React from 'react';
import { X, Search } from 'lucide-react';

export default function BuscarClienteModal({
  setMostrarModalBuscarCliente,
  busquedaModalCliente,
  setBusquedaModalCliente,
  clientesModalFiltrados,
  handleAsociarCliente
}) {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex justify-center items-center p-3 z-50 print:hidden">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto">
        <button type="button" onClick={() => setMostrarModalBuscarCliente(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-base font-black text-slate-900 mb-1">Buscar Cliente</h3>
        <p className="text-xs text-slate-500 mb-3">Ingresá Nombre o DNI/CUIT</p>

        <div className="relative mb-3">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Escribí para buscar..." 
            value={busquedaModalCliente} 
            onChange={(e) => setBusquedaModalCliente(e.target.value)} 
            className="w-full pl-9 pr-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold outline-none" 
          />
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {clientesModalFiltrados.map((cli) => (
            <div key={cli.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-900 text-xs">{cli.nombreApellido}</p>
                <p className="text-[10px] text-slate-500">{cli.cuitDni} • {cli.telefono}</p>
              </div>
              <button type="button" onClick={() => handleAsociarCliente(cli)} className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-lg">
                Asociar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}