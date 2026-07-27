// src/components/Views/FichasView.jsx
import React from 'react';
import { Plus, Filter, MapPin, Printer, Share2, Edit, Folder } from 'lucide-react';

export default function FichasView({
  certificadosFiltrados,
  filtroEstado,
  setFiltroEstado,
  handleNuevoTramite,
  handleEditarTramite,
  handleAbrirPreguntaFicha
}) {

  // Función auxiliar para copiar el link de carga único
  const handleCopiarLinkCarga = (e, cert) => {
    e.stopPropagation();
    const link = `${window.location.origin}?subirFotos=${cert.id}`;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(link)
        .then(() => alert(`¡Link de carga copiado para la Ficha #${cert.id}!\n\n${link}`))
        .catch(() => prompt('Copiá este enlace para el cliente:', link));
    } else {
      prompt('Copiá este enlace para el cliente:', link);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-lg md:text-2xl font-bold text-slate-900 tracking-tight">Fichas de Recepción</h2>
          <p className="text-slate-500 text-[11px] md:text-xs mt-0.5">Gestión de expedientes y entregas</p>
        </div>
        <button 
          type="button"
          onClick={handleNuevoTramite} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl text-xs md:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 cursor-pointer w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 text-amber-400 stroke-[3]" /> Cargar Nueva Ficha
        </button>
      </div>

      {/* FILTROS RÁPIDOS */}
      <div className="flex flex-nowrap overflow-x-auto pb-2 items-center gap-1.5 mb-3 no-scrollbar">
        <span className="text-[11px] font-bold text-slate-400 mr-1 flex items-center gap-1 shrink-0">
          <Filter className="w-3 h-3" /> Filtrar:
        </span>
        {['TODOS', 'HECHO', 'COLEGIO', 'ENTREGADO', 'PENDIENTE_PAGO'].map(st => (
          <button 
            key={st} 
            type="button"
            onClick={() => setFiltroEstado(st)} 
            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all shrink-0 ${
              filtroEstado === st ? 'bg-slate-900 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {st === 'TODOS' && 'Todos'}
            {st === 'HECHO' && 'Medidos'}
            {st === 'COLEGIO' && 'En Colegio'}
            {st === 'ENTREGADO' && 'Entregados'}
            {st === 'PENDIENTE_PAGO' && 'Con Saldo'}
          </button>
        ))}
      </div>

      {/* CONTENEDOR DE TARJETAS MÓVILES Y TABLA PC */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        
        {/* VISTA MÓVIL (TARJETAS) */}
        <div className="md:hidden divide-y divide-slate-100">
          {certificadosFiltrados.map((cert) => {
            const pres = parseFloat(cert.presupuesto) || 0;
            const abon = (cert.pagos || []).reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0);
            const saldo = pres - abon;
            const driveUrl = cert.driveFolderUrl || `https://drive.google.com/drive/u/0/search?q=${encodeURIComponent(`Ficha_${cert.id}`)}`;

            return (
              <div 
                key={cert.id} 
                onClick={() => handleEditarTramite(cert)} 
                className="p-3.5 space-y-2 cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-black text-slate-900">#{cert.id.toString().slice(-4)}</span>
                    <span className="text-[10px] text-slate-400 ml-2">{cert.fecha}</span>
                    <h4 className="font-bold text-slate-900 text-xs mt-0.5">{cert.nombreApellido}</h4>
                  </div>
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded border border-blue-100">
                    {cert.tipoTramite}
                  </span>
                </div>

                <div className="text-xs text-slate-600">
                  <p className="font-semibold text-slate-800 truncate">
                    <MapPin className="w-3 h-3 inline text-blue-600 mr-1" />{cert.direccion}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-[11px]">
                  <div className="flex gap-1 font-bold">
                    <span className={`px-1.5 py-0.5 text-[9px] font-black rounded ${cert.estadoHecho ? 'bg-slate-800 text-amber-400' : 'bg-slate-100 text-slate-400'}`}>HECHO</span>
                    <span className={`px-1.5 py-0.5 text-[9px] font-black rounded ${cert.estadoEnColegio ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>COL</span>
                    <span className={`px-1.5 py-0.5 text-[9px] font-black rounded ${cert.estadoEntregado ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'}`}>ENTR</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {saldo > 0 ? (
                      <span className="font-black text-rose-600 text-xs mr-1">Resta: ${saldo.toLocaleString('es-AR')}</span>
                    ) : (
                      <span className="font-bold text-emerald-700 text-xs mr-1">SALDADO</span>
                    )}

                    {/* BOTÓN GOOGLE DRIVE EN MÓVIL (SIEMPRE VISIBLE) */}
                    <a 
                      href={driveUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()} 
                      className="p-1.5 text-amber-600 bg-amber-50 hover:bg-amber-100 rounded border border-amber-200"
                      title="Abrir Carpeta Google Drive"
                    >
                      <Folder className="w-3.5 h-3.5 text-amber-500" />
                    </a>

                    {/* BOTÓN MÓVIL COPIAR LINK */}
                    <button 
                      type="button"
                      onClick={(e) => handleCopiarLinkCarga(e, cert)} 
                      className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200"
                      title="Copiar Link de Carga para Cliente"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>

                    <button 
                      type="button"
                      onClick={(e) => { e.stopPropagation(); handleAbrirPreguntaFicha(cert); }} 
                      className="p-1.5 text-slate-500 bg-slate-100 rounded"
                      title="Imprimir Ficha"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* VISTA COMPUTADORA (TABLA) */}
        <table className="hidden md:table w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-900 text-slate-300 uppercase text-[11px] font-bold tracking-wider">
            <tr>
              <th className="p-4">Ficha / Fecha</th>
              <th className="p-4">Titular / ARCA</th>
              <th className="p-4">Ubicación Obra</th>
              <th className="p-4">Trámite</th>
              <th className="p-4">Pagos / Saldo</th>
              <th className="p-4 text-center">Avance</th>
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {certificadosFiltrados.map((cert) => {
              const pres = parseFloat(cert.presupuesto) || 0;
              const abon = (cert.pagos || []).reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0);
              const saldo = pres - abon;
              const esCF = cert.condicionArca === 'Consumidor Final';
              const driveUrl = cert.driveFolderUrl || `https://drive.google.com/drive/u/0/search?q=${encodeURIComponent(`Ficha_${cert.id}`)}`;

              return (
                <tr key={cert.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => handleEditarTramite(cert)}>
                  <td className="p-4">
                    <span className="font-bold text-slate-900 block">#{cert.id.toString().slice(-4)}</span>
                    <span className="text-xs text-slate-400">{cert.fecha}</span>
                  </td>
                  <td className="p-4">
                    <p className="font-bold text-slate-900">{cert.nombreApellido}</p>
                    <p className="text-xs text-slate-500 font-mono">
                      <span className="font-sans font-bold text-blue-700 mr-1">[{cert.condicionArca || 'CF'}]</span> 
                      {esCF ? 'DNI' : 'CUIT'}: {cert.cuitDni}
                    </p>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-slate-800">{cert.direccion}</p>
                    <p className="text-[11px] text-slate-400 font-mono">Partida: {cert.partida || '—'}</p>
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-md border border-blue-100">
                      {cert.tipoTramite}
                    </span>
                  </td>
                  <td className="p-4">
                    <p className="text-xs text-slate-500 font-medium">Abonado: <strong className="text-slate-800">${abon.toLocaleString('es-AR')}</strong></p>
                    {saldo > 0 ? (
                      <span className="inline-block px-2 py-0.5 mt-0.5 bg-rose-100 text-rose-700 text-[10px] font-bold rounded-full">
                        Resta: ${saldo.toLocaleString('es-AR')}
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-0.5 mt-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">
                        SALDADO
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center gap-1">
                      <span className={`px-1.5 py-0.5 text-[10px] font-black rounded ${cert.estadoHecho ? 'bg-slate-800 text-amber-400' : 'bg-slate-100 text-slate-400'}`}>HECHO</span>
                      <span className={`px-1.5 py-0.5 text-[10px] font-black rounded ${cert.estadoEnColegio ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>COL</span>
                      <span className={`px-1.5 py-0.5 text-[10px] font-black rounded ${cert.estadoEntregado ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'}`}>ENTR</span>
                    </div>
                  </td>
                  <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      
                      {/* BOTÓN CARPETA GOOGLE DRIVE (SIEMPRE VISIBLE) */}
                      <a 
                        href={driveUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        title="Abrir Carpeta de Google Drive" 
                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition"
                      >
                        <Folder className="w-4 h-4 text-amber-500" />
                      </a>

                      {/* BOTÓN COPIAR LINK DE CARGA */}
                      <button 
                        type="button" 
                        onClick={(e) => handleCopiarLinkCarga(e, cert)} 
                        title="Copiar Link de Carga (Fotos/Planos)" 
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>

                      <button type="button" onClick={() => handleEditarTramite(cert)} title="Editar Ficha / Cargar Pagos" className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => handleAbrirPreguntaFicha(cert)} title="Imprimir Ficha" className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                        <Printer className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}