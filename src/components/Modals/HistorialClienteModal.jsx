// src/components/Modals/HistorialClienteModal.jsx
import React from 'react';
import { X, Printer } from 'lucide-react';
import { obtenerPrioridadObra } from '../../utils/numberToWords';

export default function HistorialClienteModal({
  clienteVerHistorial,
  setClienteVerHistorial,
  certificados,
  handleImprimirReporteCliente,
  handleAbrirPreguntaFicha
}) {
  const tramitesCliente = certificados.filter(c => c.clienteId === clienteVerHistorial.id);
  const obrasOrdenadas = [...tramitesCliente].sort((a, b) => obtenerPrioridadObra(a) - obtenerPrioridadObra(b));

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex justify-center items-center p-3 z-50 print:hidden">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-5 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto">
        <button type="button" onClick={() => setClienteVerHistorial(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg">
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3 mb-3">
          <div>
            <h3 className="text-base md:text-lg font-black text-slate-900">{clienteVerHistorial.nombreApellido}</h3>
            <p className="text-xs text-slate-500">
              <span className="font-bold text-blue-700 mr-1">[{clienteVerHistorial.condicionArca || 'CF'}]</span>
              {clienteVerHistorial.cuitDni} • {clienteVerHistorial.telefono}
            </p>
          </div>

          <button 
            type="button" 
            onClick={() => handleImprimirReporteCliente(clienteVerHistorial, obrasOrdenadas)} 
            className="bg-slate-900 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shrink-0"
          >
            <Printer className="w-4 h-4 text-amber-400" /> Imprimir Reporte
          </button>
        </div>

        <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider mb-2">
          Obras ({obrasOrdenadas.length}) — Ordenadas por Prioridad
        </h4>

        <div className="space-y-2">
          {obrasOrdenadas.map(t => {
            const pres = parseFloat(t.presupuesto) || 0;
            const abon = (t.pagos || []).reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0);
            const saldo = pres - abon;

            return (
              <div key={t.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between items-start font-bold">
                  <div>
                    <p className="text-slate-900 text-xs">{t.direccion} ({t.localidad})</p>
                    <p className="text-[10px] text-slate-500 font-normal">Ficha #{t.id.toString().slice(-4)} • {t.fecha}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-bold rounded border border-blue-100 text-[9.5px]">
                    {t.tipoTramite}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-1 border-t border-slate-200">
                  <div>
                    {t.estadoEntregado ? (
                      <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 font-black rounded text-[9px]">3. ENTREGADO</span>
                    ) : t.estadoEnColegio ? (
                      <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 font-black rounded text-[9px]">2. PARA ENTREGAR</span>
                    ) : (
                      <span className="px-1.5 py-0.5 bg-amber-100 text-amber-900 font-black rounded text-[9px]">1. PENDIENTE</span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {saldo > 0 ? (
                      <span className="font-black text-rose-600 text-xs">Resta: ${saldo.toLocaleString('es-AR')}</span>
                    ) : (
                      <span className="font-bold text-emerald-700 text-xs">SALDADO</span>
                    )}

                    <button type="button" onClick={() => handleAbrirPreguntaFicha(t)} title="Imprimir Ficha" className="p-1 text-slate-700 bg-white rounded border border-slate-300">
                      <Printer className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}