// src/components/Modals/UsuariosModal.jsx
import React, { useState } from 'react';
import { X, UserPlus, Shield, Lock, Key, CheckSquare } from 'lucide-react';

export default function UsuariosModal({ setMostrarModalUsuarios, usuarios, setUsuarios }) {
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevoPin, setNuevoPin] = useState('');
  const [nuevoRol, setNuevoRol] = useState('OPERADOR');
  const [permisosForm, setPermisosForm] = useState({
    verFichas: true,
    editarFichas: true,
    verCaja: false,
    editarCaja: false,
    verCostos: false,
    gestionarUsuarios: false
  });

  const [usuarioEditandoPin, setUsuarioEditandoPin] = useState(null);
  const [pinCambio, setPinCambio] = useState('');

  // Crear Usuario
  const handleCrearUsuario = (e) => {
    e.preventDefault();
    if (!nuevoNombre.trim() || !nuevoPin || nuevoPin.length < 4) {
      alert('Ingresá un nombre válido y un PIN de 4 dígitos.');
      return;
    }

    if (usuarios.some(u => u.pin === nuevoPin)) {
      alert('Ese PIN ya está en uso por otro usuario. Elegí otro.');
      return;
    }

    const nuevoUsuario = {
      id: Date.now(),
      nombre: nuevoNombre.toUpperCase(),
      pin: nuevoPin,
      rol: nuevoRol,
      permisos: { ...permisosForm }
    };

    setUsuarios([...usuarios, nuevoUsuario]);
    setNuevoNombre('');
    setNuevoPin('');
    alert(`Usuario ${nuevoUsuario.nombre} creado con éxito.`);
  };

  // Cambiar PIN / Contraseña
  const handleGuardarNuevoPin = (id) => {
    if (!pinCambio || pinCambio.length < 4) {
      alert('El PIN debe ser de 4 dígitos');
      return;
    }
    setUsuarios(usuarios.map(u => u.id === id ? { ...u, pin: pinCambio } : u));
    setUsuarioEditandoPin(null);
    setPinCambio('');
    alert('Contraseña / PIN actualizado correctamente');
  };

  // Toggle Permiso en Usuario Existente
  const handleTogglePermisoUsuario = (usuarioId, clavePermiso) => {
    setUsuarios(usuarios.map(u => {
      if (u.id === usuarioId) {
        return {
          ...u,
          permisos: {
            ...u.permisos,
            [clavePermiso]: !u.permisos[clavePermiso]
          }
        };
      }
      return u;
    }));
  };

  // Eliminar Usuario
  const handleEliminarUsuario = (id) => {
    if (confirm('¿Seguro que querés eliminar este usuario?')) {
      setUsuarios(usuarios.filter(u => u.id !== id));
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 my-auto">
        
        {/* Cabecera Modal */}
        <div className="bg-slate-900 text-white p-4 md:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 rounded-xl border border-blue-500/30 text-blue-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base md:text-lg">Gestión de Usuarios y Permisos</h3>
              <p className="text-xs text-slate-400">Administrá accesos, PINs y roles de la app</p>
            </div>
          </div>
          <button 
            onClick={() => setMostrarModalUsuarios(false)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 md:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* FORMULARIO: CREAR NUEVO USUARIO */}
          <form onSubmit={handleCrearUsuario} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-blue-600" /> Nuevo Usuario
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Nombre / Operador</label>
                <input 
                  type="text" 
                  placeholder="EJ: MARÍA PÉREZ" 
                  value={nuevoNombre}
                  onChange={(e) => setNuevoNombre(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">PIN Acceso (4 dígitos)</label>
                <input 
                  type="password" 
                  maxLength={4}
                  placeholder="••••" 
                  value={nuevoPin}
                  onChange={(e) => setNuevoPin(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-center tracking-widest outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Rol</label>
                <select 
                  value={nuevoRol}
                  onChange={(e) => setNuevoRol(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold outline-none focus:border-blue-600"
                >
                  <option value="OPERADOR">OPERADOR</option>
                  <option value="ADMIN">ADMINISTRADOR</option>
                </select>
              </div>
            </div>

            {/* Checkboxes de Permisos al crear */}
            <div className="pt-2 border-t border-slate-200">
              <label className="block text-[11px] font-bold text-slate-600 mb-2">Permisos asignados:</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {Object.keys(permisosForm).map((permisoKey) => (
                  <label key={permisoKey} className="flex items-center gap-2 text-xs text-slate-700 bg-white p-2 rounded-lg border border-slate-200 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={permisosForm[permisoKey]}
                      onChange={(e) => setPermisosForm({ ...permisosForm, [permisoKey]: e.target.checked })}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="capitalize">{permisoKey.replace(/([A-Z])/g, ' $1')}</span>
                  </label>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" /> Crear Usuario
            </button>
          </form>

          {/* LISTADO DE USUARIOS REGISTRADOS */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-slate-500" /> Usuarios Registrados
            </h4>

            <div className="space-y-3">
              {usuarios.map(u => (
                <div key={u.id} className="p-4 bg-white border border-slate-200 rounded-xl space-y-3 shadow-xs">
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-800">{u.nombre}</span>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${u.rol === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'}`}>
                          {u.rol}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">PIN Actual: <strong className="text-slate-600">••••</strong></p>
                    </div>

                    <div className="flex items-center gap-2">
                      {usuarioEditandoPin === u.id ? (
                        <div className="flex items-center gap-1">
                          <input 
                            type="password"
                            maxLength={4}
                            placeholder="NUEVO PIN"
                            value={pinCambio}
                            onChange={(e) => setPinCambio(e.target.value)}
                            className="w-24 px-2 py-1 border border-blue-500 rounded text-xs text-center font-bold"
                          />
                          <button onClick={() => handleGuardarNuevoPin(u.id)} className="px-2 py-1 bg-emerald-600 text-white rounded text-xs font-bold">OK</button>
                          <button onClick={() => setUsuarioEditandoPin(null)} className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-xs font-bold">X</button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setUsuarioEditandoPin(u.id)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-1"
                        >
                          <Key className="w-3 h-3" /> Cambiar PIN
                        </button>
                      )}

                      {u.rol !== 'ADMIN' && (
                        <button 
                          onClick={() => handleEliminarUsuario(u.id)}
                          className="px-2 py-1 text-red-600 hover:bg-red-50 rounded-lg text-xs font-semibold"
                        >
                          Eliminar
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Permisos Dinámicos (Tildes en Vivo) */}
                  <div className="pt-2 border-t border-slate-100 grid grid-cols-2 md:grid-cols-3 gap-2">
                    {Object.keys(u.permisos || {}).map(permisoKey => (
                      <label key={permisoKey} className="flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={u.permisos[permisoKey]}
                          onChange={() => handleTogglePermisoUsuario(u.id, permisoKey)}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="capitalize">{permisoKey.replace(/([A-Z])/g, ' $1')}</span>
                      </label>
                    ))}
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}