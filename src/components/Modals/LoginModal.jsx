// src/components/Modals/LoginModal.jsx
import React, { useState } from 'react';
import { Lock, Zap, ShieldCheck } from 'lucide-react';

export default function LoginModal({ onLogin }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin === '1234') {
      onLogin({ nombre: 'Administrador', rol: 'ADMIN' });
    } else if (pin === '0000') {
      onLogin({ nombre: 'Operador (Lectura)', rol: 'READONLY' });
    } else {
      setError('PIN incorrecto. Proba con 1234 (Admin) o 0000 (Lectura).');
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
        
        {/* Cabecera */}
        <div className="bg-slate-900 p-6 text-center text-white relative">
          <div className="w-14 h-14 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-blue-500/30">
            <Zap className="w-8 h-8 fill-current" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">Gliemmo Electricidad</h2>
          <p className="text-xs text-slate-400 mt-1">Gestión de Certificaciones & Trámites</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-2 text-center uppercase tracking-wider">
              Ingresá tu PIN de Acceso
            </label>
            <div className="relative">
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••"
                autoFocus
                className="w-full text-center text-3xl font-black tracking-widest py-3 bg-slate-100 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
            </div>
            {error && (
              <p className="text-[11px] text-red-500 font-semibold text-center mt-2 bg-red-50 py-1 px-2 rounded-lg border border-red-100">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-bold rounded-xl shadow-md transition-all text-sm flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            Ingresar al Sistema
          </button>

          {/* Ayuda de claves para desarrollo */}
          <div className="pt-2 border-t border-slate-100 text-center">
            <span className="text-[10px] text-slate-400 font-medium">
              Admin: <strong className="text-slate-600">1234</strong> | Lectura: <strong className="text-slate-600">0000</strong>
            </span>
          </div>
        </form>

      </div>
    </div>
  );
}