// src/components/Print/FichaPrint.jsx
import React from 'react';

export default function FichaPrint({ tramiteParaImprimir }) {
  if (!tramiteParaImprimir) return null;

  return (
    <div id="hoja-impresion-duplex" className="hidden print:block bg-white text-slate-900 font-sans text-[10px] leading-tight p-2">
      {tramiteParaImprimir.conDuplicadoCliente && (
        <>
          <div className="border border-slate-900 rounded-lg p-2.5 relative mb-2">
            <span className="absolute top-2 right-2 bg-blue-900 text-white font-black text-[8.5px] px-2 py-0.5 rounded uppercase">ORIGINAL - CLIENTE</span>

            <div className="flex items-center gap-3 border-b border-slate-800 pb-1.5 mb-2">
              <div className="w-9 h-9 border border-slate-800 rounded p-0.5 flex items-center justify-center shrink-0">
                <img src="/logo.png" alt="Gliemmo Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex-1">
                <h1 className="text-sm font-black text-slate-900 uppercase">GLIEMMO ELECTRICIDAD</h1>
                <p className="text-[8px] font-bold text-amber-600 uppercase">Comprobante Recepción de Trámite</p>
              </div>
              <div className="text-right pr-28">
                <p className="text-[8px] font-bold text-slate-500 uppercase">Ficha N°</p>
                <p className="text-sm font-black text-slate-900">#{tramiteParaImprimir.id.toString().slice(-4)}</p>
                <p className="text-[8px] text-slate-600 font-semibold">{tramiteParaImprimir.fecha}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 mb-1.5 bg-slate-50 p-1.5 rounded border border-slate-200 font-bold">
              <div className="col-span-2">TITULAR / SOLICITANTE: <span className="font-normal uppercase">{tramiteParaImprimir.nombreApellido}</span></div>
              <div>TELÉFONO: <span className="font-normal">{tramiteParaImprimir.telefono}</span></div>
              <div>TIPO TRÁMITE: <span className="font-normal">{tramiteParaImprimir.tipoTramite}</span></div>
            </div>

            <div className="p-1.5 border border-slate-300 rounded mb-1.5 font-bold space-y-0.5">
              <div>DIRECCIÓN DE LA OBRA: <span className="font-normal">{tramiteParaImprimir.direccion} ({tramiteParaImprimir.localidad})</span></div>
              {tramiteParaImprimir.observaciones && <div className="text-[9px]">OBSERVACIONES: <span className="font-normal">{tramiteParaImprimir.observaciones}</span></div>}
            </div>

            <div className="flex justify-between items-end pt-1">
              <p className="text-[7.5px] text-slate-500 font-semibold max-w-xs">Conservar este comprobante para la verificación y retiro del trámite.</p>
              <div className="w-48 text-center border-t border-slate-800 pt-0.5 font-bold text-[8px] uppercase">Firma y Sello Recepción Gliemmo</div>
            </div>
          </div>

          <div className="my-1.5 border-b border-dashed border-slate-400 text-center relative h-1">
            <span className="bg-white px-2 text-[7px] font-mono text-slate-400 uppercase relative -top-1.5">✂ CORTE POR AQUÍ ✂</span>
          </div>
        </>
      )}

      <div className="border border-slate-900 rounded-lg p-3 relative flex-1 flex flex-col justify-between">
        <div>
          <span className="absolute top-2 right-2 bg-slate-900 text-white font-black text-[9px] px-2 py-0.5 rounded uppercase">COPIA - EMPRESA / CPTBA</span>

          <div className="flex items-center gap-3 border-b border-slate-900 pb-2 mb-2">
            <div className="w-11 h-11 border border-slate-900 rounded p-0.5 flex items-center justify-center shrink-0">
              <img src="/logo.png" alt="Gliemmo Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex-1">
              <h1 className="text-base font-black text-slate-950 uppercase">GLIEMMO ELECTRICIDAD</h1>
              <p className="text-[8.5px] font-bold text-amber-600 uppercase mt-0.5">Ficha de Control Interno & Visado CPTBA</p>
            </div>
            <div className="text-right pr-32">
              <p className="text-[8.5px] font-bold text-slate-500 uppercase">Ficha N°</p>
              <p className="text-xl font-black text-slate-900">#{tramiteParaImprimir.id.toString().slice(-4)}</p>
              <p className="text-[9px] text-slate-600 font-semibold">{tramiteParaImprimir.fecha}</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5 mb-2 bg-slate-50 p-2 rounded border border-slate-300 font-bold text-[10px]">
            <div className="col-span-2">TITULAR: <span className="font-normal uppercase">{tramiteParaImprimir.nombreApellido}</span></div>
            <div>ARCA: <span className="font-normal">{tramiteParaImprimir.condicionArca || 'CF'}</span></div>
            <div>{tramiteParaImprimir.condicionArca === 'Consumidor Final' ? 'DNI' : 'CUIT'}: <span className="font-normal font-mono">{tramiteParaImprimir.cuitDni}</span></div>
            <div className="col-span-2">TELÉFONO: <span className="font-normal">{tramiteParaImprimir.telefono}</span></div>
            <div className="col-span-2">EMAIL: <span className="font-normal">{tramiteParaImprimir.email || '—'}</span></div>
            <div className="col-span-4 border-t border-slate-200 pt-1 mt-0.5">DOMICILIO FISCAL: <span className="font-normal">{tramiteParaImprimir.direccionFiscal || tramiteParaImprimir.direccion}</span></div>
          </div>

          <div className="border border-slate-900 rounded p-2 mb-2 space-y-1 bg-white">
            <p className="font-black text-[9.5px] uppercase text-slate-900 border-b border-slate-200 pb-0.5">Ubicación Obra y Nomenclatura Catastral (CPTBA):</p>
            <div className="grid grid-cols-3 gap-1 font-bold text-[10px]">
              <div className="col-span-2">DIRECCIÓN OBRA: <span className="font-normal">{tramiteParaImprimir.direccion} ({tramiteParaImprimir.localidad})</span></div>
              <div>PARTIDA: <span className="font-black font-mono text-blue-900">{tramiteParaImprimir.partida || '—'}</span></div>
            </div>
            <div className="bg-slate-100 p-1.5 rounded grid grid-cols-4 gap-1 text-center font-black text-[9.5px]">
              <div>CIRC: <span className="font-normal">{tramiteParaImprimir.circ || '—'}</span></div>
              <div>SECC: <span className="font-normal">{tramiteParaImprimir.secc || '—'}</span></div>
              <div>MZ: <span className="font-normal">{tramiteParaImprimir.mz || '—'}</span></div>
              <div>PC: <span className="font-normal">{tramiteParaImprimir.pc || '—'}</span></div>
            </div>
          </div>

          {(() => {
            const pTot = parseFloat(tramiteParaImprimir.presupuesto) || 0;
            const aTot = (tramiteParaImprimir.pagos || []).reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0);
            const sTot = pTot - aTot;

            return (
              <div className="grid grid-cols-2 gap-2 mb-2 font-bold text-[10px]">
                <div className="p-2 border border-slate-300 rounded">
                  TIPO TRÁMITE: <span className="font-normal">{tramiteParaImprimir.tipoTramite}</span>
                  {tramiteParaImprimir.observaciones && <p className="text-[9px] font-normal mt-1">Obs: {tramiteParaImprimir.observaciones}</p>}
                </div>

                <div className="p-2 bg-slate-100 border border-slate-300 rounded grid grid-cols-2 gap-0.5">
                  <div>PRESUPUESTO: <span className="font-normal">${pTot.toLocaleString('es-AR')}</span></div>
                  <div>ABONADO: <span className="font-normal">${aTot.toLocaleString('es-AR')}</span></div>
                  <div className="col-span-2 border-t border-slate-300 pt-0.5 text-xs">
                    ESTADO: <span className="font-black text-slate-900">{sTot <= 0 ? 'SALDADO' : `RESTA $${sTot.toLocaleString('es-AR')}`}</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        <div className="flex justify-end pt-4">
          <div className="w-56 text-center border-t border-slate-900 pt-0.5 font-bold text-[9px] uppercase">Firma del Solicitante / Cliente</div>
        </div>
      </div>
    </div>
  );
}