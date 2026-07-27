// src/components/Views/ClienteUploadView.jsx
import React, { useState } from 'react';
import { Camera, FileText, CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';
import { subirArchivoGoogleDrive } from '../../utils/googleDriveService';

export default function ClienteUploadView({ tramiteId, certificados, setCertificados, onVolver }) {
  // Buscar la ficha según el ID del enlace
  const tramite = certificados.find(t => t.id.toString() === tramiteId.toString());
  
  const [subiendo, setSubiendo] = useState(false);
  const [archivosSubidos, setArchivosSubidos] = useState([]);
  const [mensajeExito, setMensajeExito] = useState(false);

  if (!tramite) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-xl font-bold text-red-400 mb-2">Ficha no encontrada</h2>
        <p className="text-slate-400 mb-6">El enlace ingresado es inválido o la ficha ya no existe.</p>
        <button onClick={onVolver} className="bg-slate-800 text-slate-200 px-4 py-2 rounded-lg font-bold">
          Volver
        </button>
      </div>
    );
  }

  const handleSubirArchivoCelular = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setSubiendo(true);
    try {
      for (const file of files) {
        // Enviar archivo directamente a Google Drive
        const res = await subirArchivoGoogleDrive({
          tramiteId: tramite.id,
          clienteNombre: tramite.nombreApellido,
          file: file
        });

        const nuevoAdjunto = {
          id: Date.now() + Math.random(),
          nombre: file.name,
          tipo: file.type.includes('image') ? 'imagen' : 'pdf',
          fecha: new Date().toLocaleDateString('es-AR')
        };

        // Guardar URL de Drive en la Ficha
        if (res && res.folderUrl) {
          setCertificados(prev => prev.map(item => {
            if (item.id.toString() === tramiteId.toString()) {
              return { ...item, driveFolderUrl: res.folderUrl };
            }
            return item;
          }));
        }

        setArchivosSubidos(prev => [nuevoAdjunto, ...prev]);
      }

      setMensajeExito(true);
      setTimeout(() => setMensajeExito(false), 5000);

    } catch (error) {
      alert('Error al subir el archivo desde el celular: ' + error.message);
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-4 font-sans">
      {/* Encabezado Corporativo Móvil */}
      <div className="w-full max-w-md text-center my-4">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          ⚡ Gliemmo Electricidad — Recepción
        </div>
        <h1 className="text-xl md:text-2xl font-black text-white uppercase">{tramite.nombreApellido}</h1>
        <p className="text-slate-400 text-xs mt-0.5">{tramite.direccion} — {tramite.localidad}</p>
        <p className="text-xs text-blue-400 mt-1 font-mono font-bold">Ficha N° #{tramite.id}</p>
      </div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-5">
        
        {mensajeExito && (
          <div className="bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 p-3 rounded-xl flex items-center gap-3 text-xs animate-pulse">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>¡Archivo recibido con éxito y guardado en la carpeta de la obra!</span>
          </div>
        )}

        {/* Zona de Botones de Carga Directa */}
        <div className="space-y-3">
          <label className={`flex flex-col items-center justify-center border-2 border-dashed border-blue-500/50 bg-blue-950/20 hover:bg-blue-950/40 text-blue-300 rounded-2xl p-6 cursor-pointer transition ${subiendo ? 'opacity-50 pointer-events-none' : ''}`}>
            {subiendo ? (
              <>
                <Loader2 className="w-10 h-10 mb-2 text-blue-400 animate-spin" />
                <span className="font-bold text-center text-sm">Subiendo foto a Google Drive...</span>
              </>
            ) : (
              <>
                <Camera className="w-10 h-10 mb-2 text-blue-400" />
                <span className="font-bold text-center text-sm">Sacar Foto o Seleccionar Galería</span>
                <span className="text-[11px] text-slate-400 mt-1 text-center">Tablero, Jabalina, Medición PAT, etc.</span>
              </>
            )}
            <input 
              type="file" 
              accept="image/*" 
              capture="environment" 
              multiple 
              disabled={subiendo}
              onChange={handleSubirArchivoCelular} 
              className="hidden" 
            />
          </label>

          <label className={`flex flex-col items-center justify-center border-2 border-dashed border-slate-700 bg-slate-800/40 hover:bg-slate-800 text-slate-300 rounded-2xl p-4 cursor-pointer transition ${subiendo ? 'opacity-50 pointer-events-none' : ''}`}>
            <FileText className="w-7 h-7 mb-1.5 text-amber-400" />
            <span className="font-bold text-center text-xs">Adjuntar Plano o Documento PDF</span>
            <input 
              type="file" 
              accept=".pdf,image/*" 
              multiple 
              disabled={subiendo}
              onChange={handleSubirArchivoCelular} 
              className="hidden" 
            />
          </label>
        </div>

        {/* Historial de la sesión actual */}
        <div>
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Archivos Subidos en esta Sesión ({archivosSubidos.length})
          </h3>

          {archivosSubidos.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-3 border border-slate-800/60 rounded-xl">
              Presioná los botones de arriba para enviar fotos o planos.
            </p>
          ) : (
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {archivosSubidos.map((arch) => (
                <div key={arch.id} className="flex items-center justify-between bg-slate-800/70 border border-slate-700/50 p-2.5 rounded-xl text-xs">
                  <div className="flex items-center gap-2 truncate">
                    {arch.tipo === 'imagen' ? <Camera className="w-4 h-4 text-blue-400 shrink-0" /> : <FileText className="w-4 h-4 text-amber-400 shrink-0" />}
                    <span className="truncate text-slate-200">{arch.nombre}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 shrink-0">{arch.fecha}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <button 
        onClick={onVolver}
        className="mt-6 flex items-center gap-2 text-xs text-slate-400 hover:text-white transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a la Aplicación Principal
      </button>
    </div>
  );
}