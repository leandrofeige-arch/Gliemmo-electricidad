// src/components/Print/ReportesPrint.jsx
import React from 'react';

export function ReporteClientePrint({ reporteClienteParaImprimir }) {
  if (!reporteClienteParaImprimir) return null;

  const { cliente, obras } = reporteClienteParaImprimir;
  const totalPresupuestado = obras.reduce((acc, o) => acc + (parseFloat(o.presupuesto) || 0), 0);
  const totalAbonado = obras.reduce((acc, o) => {
    const abonObra = (o.pagos || []).reduce((sub, p) => sub + (parseFloat(p.monto) || 0), 0);
    return acc + abonObra;
  }, 0);
  const totalDeuda = totalPresupuestado - totalAbonado;

  return (
    <div id="hoja-reporte-cliente-a4" className="hidden print:block p-6 bg-white text-slate-900 font-sans text-xs leading-tight">
      <div className="flex justify-between items-center border-b-2 border-slate-900 pb-2 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 border border-slate-900 rounded p-1 flex items-center justify-center shrink-0">
            <img src="/logo.png" alt="Gliemmo Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-lg font-black text-slate-950 uppercase">GLIEMMO ELECTRICIDAD</h1>
            <p className="text-[9px] font-bold text-amber-600 uppercase">Estado de Cuenta & Reporte de Obras</p>
          </div>
        </div>

        <div className="text-right border-l-2 border-slate-300 pl-3">
          <span className="text-[10px] font-black uppercase text-slate-500 block">REPORTE CONSOLIDADO</span>
          <span className="text-[10px] font-bold text-slate-800">Fecha Emisión: {new Date().toLocaleDateString('es-AR')}</span>
        </div>
      </div>

      <div className="border border-slate-900 rounded-lg p-2.5 mb-3 bg-slate-50">
        <p className="font-black text-[10.5px] uppercase text-slate-900 border-b border-slate-200 pb-0.5 mb-1.5">1. Información del Titular / Empresa:</p>
        <div className="grid grid-cols-3 gap-1.5 font-bold text-[11px]">
          <div className="col-span-2">RAZÓN SOCIAL: <span className="font-normal uppercase">{cliente.nombreApellido}</span></div>
          <div>{cliente.condicionArca === 'Consumidor Final' ? 'DNI' : 'CUIT'}: <span className="font-normal font-mono">{cliente.cuitDni}</span></div>
          <div>CONDICIÓN ARCA: <span className="font-normal">{cliente.condicionArca || 'CF'}</span></div>
          <div>TELÉFONO: <span className="font-normal">{cliente.telefono}</span></div>
          <div>EMAIL: <span className="font-normal">{cliente.email || '—'}</span></div>
          <div className="col-span-3 border-t border-slate-200 pt-1 mt-0.5">DOMICILIO FISCAL: <span className="font-normal">{cliente.direccionFiscal}</span></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3 p-2.5 bg-slate-100 rounded-lg border border-slate-300 text-center font-bold">
        <div>
          <span className="text-[9px] uppercase text-slate-500 block">Presupuestado Acumulado</span>
          <span className="text-sm text-slate-900 font-mono">${totalPresupuestado.toLocaleString('es-AR')}</span>
        </div>
        <div>
          <span className="text-[9px] uppercase text-slate-500 block">Abonado Acumulado</span>
          <span className="text-sm text-emerald-800 font-mono">${totalAbonado.toLocaleString('es-AR')}</span>
        </div>
        <div>
          <span className="text-[9px] uppercase text-slate-500 block">Saldo Pendiente Total</span>
          <span className={`text-sm font-mono ${totalDeuda > 0 ? 'text-rose-700 font-black' : 'text-emerald-700'}`}>${totalDeuda.toLocaleString('es-AR')}</span>
        </div>
      </div>

      <div className="border border-slate-900 rounded-lg overflow-hidden mb-6">
        <div className="bg-slate-900 text-white p-1.5 font-black uppercase text-[10.5px]">2. Detalle de Obras Realizadas</div>
        <table className="w-full text-left text-[11px]">
          <thead className="bg-slate-200 text-slate-800 font-black uppercase text-[9.5px] border-b border-slate-400">
            <tr>
              <th className="p-1.5">Ficha</th>
              <th className="p-1.5">Ubicación Obra</th>
              <th className="p-1.5">Trámite</th>
              <th className="p-1.5 text-center">Estado Avance</th>
              <th className="p-1.5 text-right">Presupuesto</th>
              <th className="p-1.5 text-right">Abonado</th>
              <th className="p-1.5 text-right">Saldo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {obras.map((o) => {
              const pres = parseFloat(o.presupuesto) || 0;
              const abon = (o.pagos || []).reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0);
              const resta = pres - abon;

              return (
                <tr key={o.id} className="font-semibold">
                  <td className="p-1.5 font-bold">#{o.id.toString().slice(-4)}</td>
                  <td className="p-1.5">
                    <p className="font-bold text-slate-900">{o.direccion}</p>
                    <p className="text-[9px] text-slate-500 font-mono">Partida: {o.partida || '—'}</p>
                  </td>
                  <td className="p-1.5">{o.tipoTramite}</td>
                  <td className="p-1.5 text-center">
                    {o.estadoEntregado ? <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 font-black rounded text-[9px]">ENTREGADO</span> : o.estadoEnColegio ? <span className="px-1.5 py-0.5 bg-blue-100 text-blue-900 font-black rounded text-[9px]">PARA ENTREGAR</span> : <span className="px-1.5 py-0.5 bg-amber-100 text-amber-900 font-black rounded text-[9px]">PENDIENTE</span>}
                  </td>
                  <td className="p-1.5 text-right font-mono">${pres.toLocaleString('es-AR')}</td>
                  <td className="p-1.5 text-right font-mono text-emerald-800">${abon.toLocaleString('es-AR')}</td>
                  <td className="p-1.5 text-right font-mono font-bold">{resta > 0 ? <span className="text-rose-700">${resta.toLocaleString('es-AR')}</span> : <span className="text-emerald-700">SALDADO</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-end pt-8">
        <div className="w-48 text-center border-t border-slate-800 pt-0.5 font-bold text-[9px] uppercase">Firma de Conformidad Cliente</div>
        <div className="w-48 text-center border-t-2 border-slate-900 pt-0.5 font-bold text-[9px] uppercase">Gliemmo Electricidad</div>
      </div>
    </div>
  );
}

export function CashflowPrint({ reporteCashflowParaImprimir, totalIngresosCaja, totalEgresosCaja, balanceNetoCaja, listaMovimientosCaja }) {
  if (!reporteCashflowParaImprimir) return null;

  return (
    <div id="hoja-cashflow-a4" className="hidden print:block p-6 bg-white text-slate-900 font-sans text-xs leading-tight">
      <div className="flex justify-between items-center border-b-2 border-slate-900 pb-2 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 border border-slate-900 rounded p-1 flex items-center justify-center shrink-0">
            <img src="/logo.png" alt="Gliemmo Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-lg font-black text-slate-950 uppercase">GLIEMMO ELECTRICIDAD</h1>
            <p className="text-[9px] font-bold text-amber-600 uppercase">Reporte Oficial de Caja & Flujo de Fondos</p>
          </div>
        </div>

        <div className="text-right border-l-2 border-slate-300 pl-3">
          <span className="text-[10px] font-black uppercase text-slate-500 block">ESTADO DE CAJA</span>
          <span className="text-[10px] font-bold text-slate-800">Fecha: {new Date().toLocaleDateString('es-AR')}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-slate-100 rounded-lg border border-slate-300 text-center font-bold">
        <div>
          <span className="text-[9px] uppercase text-slate-500 block">Total Ingresos Realizados</span>
          <span className="text-sm text-emerald-800 font-mono">${totalIngresosCaja.toLocaleString('es-AR')}</span>
        </div>
        <div>
          <span className="text-[9px] uppercase text-slate-500 block">Total Gastos / Egresos</span>
          <span className="text-sm text-rose-700 font-mono">${totalEgresosCaja.toLocaleString('es-AR')}</span>
        </div>
        <div>
          <span className="text-[9px] uppercase text-slate-500 block">Balance Neto Disponible</span>
          <span className="text-sm text-blue-900 font-mono font-black">${balanceNetoCaja.toLocaleString('es-AR')}</span>
        </div>
      </div>

      <div className="border border-slate-900 rounded-lg overflow-hidden mb-6">
        <div className="bg-slate-900 text-white p-1.5 font-black uppercase text-[10.5px]">Historial de Movimientos de Caja</div>
        <table className="w-full text-left text-[11px]">
          <thead className="bg-slate-200 text-slate-800 font-black uppercase text-[9.5px] border-b border-slate-400">
            <tr>
              <th className="p-1.5">Fecha</th>
              <th className="p-1.5">Tipo / Categoría</th>
              <th className="p-1.5">Concepto & Detalle</th>
              <th className="p-1.5">Medio Pago</th>
              <th className="p-1.5 text-right">Monto ($)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {listaMovimientosCaja.map((m) => (
              <tr key={m.id} className="font-semibold">
                <td className="p-1.5 font-bold">{m.fecha}</td>
                <td className="p-1.5">{m.tipo} • {m.categoria}</td>
                <td className="p-1.5">{m.concepto}</td>
                <td className="p-1.5">{m.formaPago}</td>
                <td className={`p-1.5 text-right font-mono font-bold ${m.tipo === 'INGRESO' ? 'text-emerald-800' : 'text-rose-700'}`}>
                  {m.tipo === 'INGRESO' ? '+' : '-'}${m.monto.toLocaleString('es-AR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end pt-8">
        <div className="w-48 text-center border-t-2 border-slate-900 pt-0.5 font-bold text-[9px] uppercase">Control Interno Gliemmo</div>
      </div>
    </div>
  );
}