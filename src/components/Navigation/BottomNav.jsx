// src/components/Navigation/BottomNav.jsx
import React from 'react';
import { FileText, Users, DollarSign, Tag } from 'lucide-react';

export default function BottomNav({ seccion, setSeccion }) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950 text-slate-300 border-t border-slate-800 z-40 flex justify-around items-center h-16 px-1 print:hidden">
      <button 
        onClick={() => setSeccion('certificados')} 
        className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold ${seccion === 'certificados' ? 'text-amber-400 bg-slate-900' : 'text-slate-400'}`}
      >
        <FileText className="w-5 h-5" /> Fichas
      </button>

      <button 
        onClick={() => setSeccion('clientes')} 
        className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold ${seccion === 'clientes' ? 'text-amber-400 bg-slate-900' : 'text-slate-400'}`}
      >
        <Users className="w-5 h-5" /> Clientes
      </button>

      <button 
        onClick={() => setSeccion('finanzas')} 
        className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold ${seccion === 'finanzas' ? 'text-amber-400 bg-slate-900' : 'text-slate-400'}`}
      >
        <DollarSign className="w-5 h-5" /> Caja
      </button>

      <button 
        onClick={() => setSeccion('costos')} 
        className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-bold ${seccion === 'costos' ? 'text-amber-400 bg-slate-900' : 'text-slate-400'}`}
      >
        <Tag className="w-5 h-5" /> Costos
      </button>
    </div>
  );
}