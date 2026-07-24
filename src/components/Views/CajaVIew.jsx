// src/components/Views/CajaView.jsx
import React from 'react';
import { Plus, Printer, ArrowUpRight, ArrowDownRight, Wallet, Receipt } from 'lucide-react';

export default function CajaView({
  setBusquedaCobroCaja,
  setMostrarModalCobroCaja,
  setMostrarModalGastoCaja,
  handleImprimirCashflow,
  totalIngresosCaja,
  totalEgresosCaja,
  balanceNetoCaja,
  totalPendienteCobroGlobal,
  listaMovimientosCaja,
  handleAbrirPreguntaRecibo
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg md:text-2xl font-bold text-slate-900 tracking-tight">Caja & Cash Flow</h2>
          <p className="text-slate-500 text-[11px] md:text-xs mt-0.5">Control de ingresos por obra, gastos y balance</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button 
            type="button"
            onClick={() => { setBusquedaCobroCaja(''); setMostrarModalCobroCaja(true); }} 
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow-md flex-1 sm:flex-none justify-center"
          >
            <Plus className="w-4 h-4 stroke-[3]" /> Registrar Cobro
          </button>

          <button 
            type="button"
            onClick={() => setMostrarModalGastoCaja(true)} 
            className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow-md flex-1 sm:flex-none justify-center"
          >
            <Plus className="w-4 h-4 stroke-[3]" /> Cargar Gasto
          </button>

          <button 
            type="button"
            onClick={handleImprimirCashflow} 
            className="bg-slate-900 hover:bg-black text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow-md shrink-0"
          >
            <Printer className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>

      {/* TARJETAS DE INDICADORES */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-[9.5px] font-bold text-emerald-600 uppercase tracking-wider block flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" /> Ingresos Realizados
          </span>
          <p className="text-lg md:text-2xl font-black text-emerald-700 mt-0.5">${totalIngresosCaja.toLocaleString('es-AR')}</p>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-[9.5px] font-bold text-rose-600 uppercase tracking-wider block flex items-center gap-1">
            <ArrowDownRight className="w-3 h-3" /> Gastos / Egresos
          </span>
          <p className="text-lg md:text-2xl font-black text-rose-600 mt-0.5">${totalEgresosCaja.toLocaleString('es-AR')}</p>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider block flex items-center gap-1">
            <Wallet className="w-3 h-3 text-blue-600" /> Balance Neto
          </span>
          <p className={`text-lg md:text-2xl font-black mt-0.5 ${balanceNetoCaja >= 0 ? 'text-blue-900' : 'text-rose-700'}`}>
            ${balanceNetoCaja.toLocaleString('es-AR')}
          </p>
        </div>

        <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-[9.5px] font-bold text-amber-600 uppercase tracking-wider block">
            Por Cobrar
          </span>
          <p className="text-lg md:text-2xl font-black text-amber-700 mt-0.5">${totalPendienteCobroGlobal.toLocaleString('es-AR')}</p>
        </div>
      </div>

      {/* MOVIMIENTOS CAJA */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-3 bg-slate-900 text-white font-black uppercase text-xs flex justify-between items-center">
          <span>Libro Diario de Caja</span>
          <span className="text-[10px] font-normal text-slate-300">{listaMovimientosCaja.length} registros</span>
        </div>

        {/* VISTA MÓVIL */}
        <div className="md:hidden divide-y divide-slate-100">
          {listaMovimientosCaja.map((m) => (
            <div key={m.id} className="p-3 flex justify-between items-center text-xs">
              <div className="space-y-0.5 pr-2">
                <span className={`inline-block px-1.5 py-0.5 text-[8.5px] font-black rounded ${m.tipo === 'INGRESO' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  {m.tipo} • {m.categoria}
                </span>
                <p className="font-bold text-slate-800 leading-tight">{m.concepto}</p>
                <p className="text-[10px] text-slate-400">{m.fecha} • {m.formaPago}</p>
              </div>

              <div className="text-right shrink-0">
                <p className={`font-mono font-black text-xs ${m.tipo === 'INGRESO' ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {m.tipo === 'INGRESO' ? '+' : '-'}${m.monto.toLocaleString('es-AR')}
                </p>
                {m.tramiteOriginal && (
                  <button type="button" onClick={() => handleAbrirPreguntaRecibo(m.tramiteOriginal, m.pagoOriginal)} className="p-1 text-blue-600 bg-blue-50 rounded mt-1">
                    <Receipt className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* VISTA COMPUTADORA */}
        <table className="hidden md:table w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-black tracking-wider border-b border-slate-200">
            <tr>
              <th className="p-3">Fecha</th>
              <th className="p-3">Tipo / Categoría</th>
              <th className="p-3">Concepto & Detalle</th>
              <th className="p-3">Medio de Pago</th>
              <th className="p-3 text-right">Monto ($)</th>
              <th className="p-3 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {listaMovimientosCaja.map((m) => (
              <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-3 font-semibold text-slate-900">{m.fecha}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 text-[9.5px] font-black rounded ${m.tipo === 'INGRESO' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                    {m.tipo} • {m.categoria}
                  </span>
                </td>
                <td className="p-3 font-bold text-slate-800">{m.concepto}</td>
                <td className="p-3 text-xs font-semibold text-slate-600">{m.formaPago}</td>
                <td className={`p-3 text-right font-mono font-black text-sm ${m.tipo === 'INGRESO' ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {m.tipo === 'INGRESO' ? '+' : '-'}${m.monto.toLocaleString('es-AR')}
                </td>
                <td className="p-3 text-right">
                  {m.tramiteOriginal && (
                    <button type="button" onClick={() => handleAbrirPreguntaRecibo(m.tramiteOriginal, m.pagoOriginal)} title="Imprimir Recibo" className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                      <Receipt className="w-4 h-4 inline" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}