// src/components/Navigation/Sidebar.jsx
import React from 'react';
import { FileText, Users, DollarSign, Tag } from 'lucide-react';

export default function Sidebar({ seccion, setSeccion }) {
  return (
    <aside className="hidden md:flex w-64 bg-slate-950 text-slate-300 flex-col justify-between shadow-2xl border-r border-slate-800/80 print:hidden shrink-0">
      <div>
        <div className="p-5 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/60 p-1 flex items-center justify-center shadow-md overflow-hidden">
              <img 
                src="/logo.png" 
                alt="Gliemmo Logo" 
                className="w-full h-full object-contain" 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentNode.innerText = 'G';
                  e.target.parentNode.className = 'w-10 h-10 rounded-xl bg-blue-600 text-amber-400 font-black text-xl flex items-center justify-center border border-amber-400';
                }} 
              />
            </div>
            <div>
              <h1 className="font-extrabold text-base text-white tracking-tight leading-none">GLIEMMO</h1>
              <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold">Electricidad</span>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1.5">
          <button 
            onClick={() => setSeccion('certificados')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${seccion === 'certificados' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'hover:bg-slate-900 hover:text-white'}`}
          >
            <FileText className={`w-5 h-5 ${seccion === 'certificados' ? 'text-amber-400' : ''}`} /> Fichas de Recepción
          </button>

          <button 
            onClick={() => setSeccion('clientes')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${seccion === 'clientes' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'hover:bg-slate-900 hover:text-white'}`}
          >
            <Users className={`w-5 h-5 ${seccion === 'clientes' ? 'text-amber-400' : ''}`} /> Directorio de Clientes
          </button>

          <button 
            onClick={() => setSeccion('finanzas')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${seccion === 'finanzas' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'hover:bg-slate-900 hover:text-white'}`}
          >
            <DollarSign className={`w-5 h-5 ${seccion === 'finanzas' ? 'text-amber-400' : ''}`} /> Caja y Cobros
          </button>

          <button 
            onClick={() => setSeccion('costos')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${seccion === 'costos' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'hover:bg-slate-900 hover:text-white'}`}
          >
            <Tag className={`w-5 h-5 ${seccion === 'costos' ? 'text-amber-400' : ''}`} /> Costos de Obra Fijos
          </button>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800/80 bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center font-black text-amber-400 text-xs">GE</div>
          <div>
            <p className="text-xs font-bold text-white">Gliemmo Electricidad</p>
            <p className="text-[10px] text-amber-400 font-semibold">Sistema Optimizado</p>
          </div>
        </div>
      </div>
    </aside>
  );
}