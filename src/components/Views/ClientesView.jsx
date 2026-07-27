// src/components/Views/ClientesView.jsx
import React from 'react';
import { Search, MapPin, Phone, Edit, Eye } from 'lucide-react';
import { obtenerPrioridadObra } from '../../utils/numberToWords';

export default function ClientesView({ 
  clientesFiltrados, 
  busquedaClientes, 
  setBusquedaClientes, 
  certificados, 
  handleAbrirEditarCliente, 
  setClienteVerHistorial 
}) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-lg md:text-2xl font-bold text-slate-900 tracking-tight">Directorio de Clientes</h2>
          <p className="text-slate-500 text-[11px] md:text-xs mt-0.5">Control de clientes y obras por prioridad</p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar cliente por nombre o DNI/CUIT..." 
            value={busquedaClientes} 
            onChange={(e) => setBusquedaClientes(e.target.value)} 
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:border-blue-600 outline-none font-semibold shadow-xs" 
          />
        </div>
      </div>
        
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clientesFiltrados.map((cli) => {
          const tramitesCliente = certificados.filter(c => c.clienteId === cli.id);
          const obrasOrdenadas = [...tramitesCliente].sort((a, b) => obtenerPrioridadObra(a) - obtenerPrioridadObra(b));
          const esCF = cli.condicionArca === 'Consumidor Final';

          const deudaCliente = tramitesCliente.reduce((acc, t) => {
            const pres = parseFloat(t.presupuesto) || 0;
            const abon = (t.pagos || []).reduce((subAcc, p) => subAcc + (parseFloat(p.monto) || 0), 0);
            return acc + (pres - abon);
          }, 0);

          return (
            <div key={cli.id} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center font-black text-blue-700 text-sm">
                    {cli.nombreApellido.charAt(0)}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                      {cli.condicionArca || 'CF'}
                    </span>
                    <button type="button" onClick={() => handleAbrirEditarCliente(cli)} title="Editar Datos del Cliente" className="p-1 text-slate-400 hover:text-blue-600">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 text-sm mb-0.5">{cli.nombreApellido}</h3>
                <p className="text-[11px] font-mono font-bold text-slate-500 mb-2">{esCF ? 'DNI' : 'CUIT'}: {cli.cuitDni}</p>
                
                <div className="space-y-1 text-xs text-slate-500 mb-3">
                  <p className="flex items-center gap-1.5 font-semibold text-slate-700 truncate"><MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" /> {cli.direccionFiscal || 'No especificado'}</p>
                  <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {cli.telefono}</p>
                </div>

                {obrasOrdenadas.length > 0 && (
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-200/80 mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[9.5px] font-bold text-slate-400 uppercase">Obras ({obrasOrdenadas.length}):</span>
                      {deudaCliente > 0 ? (
                        <span className="text-[9.5px] font-black text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">Saldo: ${deudaCliente.toLocaleString('es-AR')}</span>
                      ) : (
                        <span className="text-[9.5px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">AL DÍA</span>
                      )}
                    </div>

                    <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                      {obrasOrdenadas.map((t) => {
                        return (
                          <div key={t.id} className="p-1.5 bg-white rounded-lg border border-slate-200 text-[10.5px] flex justify-between items-center">
                            <div className="overflow-hidden mr-2">
                              <p className="font-bold text-slate-800 truncate">{t.direccion}</p>
                            </div>
                            <div className="text-right shrink-0">
                              {t.estadoEntregado ? (
                                <span className="text-[8.5px] font-black px-1 py-0.5 bg-emerald-50 text-emerald-700 rounded">ENTREGADO</span>
                              ) : t.estadoEnColegio ? (
                                <span className="text-[8.5px] font-black px-1 py-0.5 bg-blue-50 text-blue-700 rounded">EN COLEGIO</span>
                              ) : (
                                <span className="text-[8.5px] font-black px-1 py-0.5 bg-amber-50 text-amber-700 rounded">PENDIENTE</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Obras: <strong className="text-blue-700 font-bold">{obrasOrdenadas.length}</strong></span>
                <button type="button" onClick={() => setClienteVerHistorial(cli)} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs flex items-center gap-1 shadow-xs cursor-pointer">
                  <Eye className="w-3.5 h-3.5" /> Ver Obras
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}