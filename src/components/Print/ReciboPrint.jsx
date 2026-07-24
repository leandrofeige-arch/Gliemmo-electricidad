// src/components/Print/ReciboPrint.jsx
import React from 'react';
import { numeroALetras } from '../../utils/numberToWords';

export default function ReciboPrint({ reciboParaImprimir }) {
  if (!reciboParaImprimir) return null;

  return (
    <div id="hoja-recibo-a5-contenedor" className="hidden print:block bg-white text-slate-900 font-sans p-1">
      {['ORIGINAL - CLIENTE', ...(reciboParaImprimir.duplicado ? ['COPIA - EMPRESA'] : [])].map((tipoTalon, index) => {
        const pTotal = parseFloat(reciboParaImprimir.tramite.presupuesto) || 0;
        const aTotal = (reciboParaImprimir.tramite.pagos || []).reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0);
        const sTotal = pTotal - aTotal;

        return (
          <React.Fragment key={index}>
            {index > 0 && (
              <div className="my-2 border-b border-dashed border-slate-400 text-center relative h-1">
                <span className="bg-white px-2 text-[7px] font-mono text-slate-400 uppercase relative -top-1.5">✂ CORTE POR AQUÍ (DUPLICADO) ✂</span>
              </div>
            )}

            <div className="border border-slate-900 rounded-lg p-3 bg-white shadow-none text-[10px] leading-normal max-w-xl mx-auto">
              <div className="flex justify-between items-start border-b border-slate-800 pb-1.5 mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 border border-slate-900 rounded p-0.5 flex items-center justify-center shrink-0 bg-slate-50">
                    <img src="/logo.png" alt="Gliemmo Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h1 className="text-xs font-black tracking-tight text-slate-950 uppercase">GLIEMMO ELECTRICIDAD</h1>
                    <p className="text-[8px] font-bold text-amber-600 uppercase">Instalaciones & Certificaciones Electrotécnicas</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${
                    tipoTalon.includes('ORIGINAL') ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-100 text-slate-800 border-slate-300'
                  }`}>
                    {tipoTalon}
                  </span>
                  <p className="text-[10px] font-black text-slate-900 mt-0.5">RECIBO N° #{reciboParaImprimir.pago.id.toString().slice(-6)}</p>
                  <p className="text-[8.5px] font-bold text-slate-600">Fecha: {reciboParaImprimir.pago.fecha}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-2 rounded border border-slate-900 mb-2 space-y-0.5">
                <div className="flex justify-between items-center border-b border-slate-200 pb-0.5">
                  <span className="font-black text-slate-700 uppercase text-[9px]">RECIBIMOS LA SUMA DE:</span>
                  <span className="text-base font-black text-slate-950 font-mono">$ {parseFloat(reciboParaImprimir.pago.monto).toLocaleString('es-AR')}</span>
                </div>
                <p className="font-black text-slate-900 uppercase italic text-[8.5px]">({numeroALetras(reciboParaImprimir.pago.monto)})</p>
              </div>

              <div className="space-y-1 text-[9.5px] bg-white p-2 border border-slate-300 rounded mb-2">
                <div className="flex justify-between border-b border-slate-100 pb-0.5">
                  <span className="font-bold text-slate-600">RECIBIDO DE:</span>
                  <span className="font-black uppercase text-slate-900">{reciboParaImprimir.tramite.nombreApellido}</span>
                </div>

                <div className="flex justify-between border-b border-slate-100 pb-0.5">
                  <span className="font-bold text-slate-600">DNI / CUIT:</span>
                  <span className="font-mono font-bold text-slate-800">{reciboParaImprimir.tramite.cuitDni} ({reciboParaImprimir.tramite.condicionArca || 'CF'})</span>
                </div>

                <div className="flex justify-between border-b border-slate-100 pb-0.5">
                  <span className="font-bold text-blue-900">CORRESPONDIENTE AL TRÁMITE:</span>
                  <span className="font-black text-blue-950">Ficha #{reciboParaImprimir.tramite.id.toString().slice(-4)} — {reciboParaImprimir.tramite.tipoTramite}</span>
                </div>

                <div className="flex justify-between border-b border-slate-100 pb-0.5">
                  <span className="font-bold text-slate-600">UBICACIÓN OBRA:</span>
                  <span className="font-bold text-slate-800">{reciboParaImprimir.tramite.direccion} ({reciboParaImprimir.tramite.localidad})</span>
                </div>

                <div className="flex justify-between border-b border-slate-100 pb-0.5">
                  <span className="font-bold text-slate-600">CONCEPTO:</span>
                  <span className="font-bold text-slate-900">{reciboParaImprimir.pago.concepto}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-bold text-slate-600">FORMA DE PAGO:</span>
                  <span className="font-bold text-slate-900 uppercase">
                    {reciboParaImprimir.pago.formaPago}
                    {reciboParaImprimir.pago.chequeDetalle && ` (${reciboParaImprimir.pago.chequeDetalle.banco} N° ${reciboParaImprimir.pago.chequeDetalle.numeroCheque})`}
                  </span>
                </div>
              </div>

              <div className="p-1.5 bg-slate-100 rounded border border-slate-300 text-[8.5px] flex justify-between items-center mb-4 font-bold">
                <span className="text-slate-600">Presupuesto Obra Total: ${pTotal.toLocaleString('es-AR')}</span>
                <span className="text-slate-900 font-black">{sTotal <= 0 ? 'ESTADO PAGO: SALDADO 100%' : `SALDO RESTANTE PENDIENTE: $${sTotal.toLocaleString('es-AR')}`}</span>
              </div>

              <div className="flex justify-end pt-1">
                <div className="w-44 text-center border-t border-slate-900 pt-0.5">
                  <p className="text-[8px] font-black text-slate-900 uppercase">Gliemmo Electricidad</p>
                  <p className="text-[7.5px] font-semibold text-slate-500">Firma y Sello de Recepción</p>
                </div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}