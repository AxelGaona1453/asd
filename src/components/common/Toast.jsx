import React, { useEffect } from 'react';
import { Download, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-slate-800 text-slate-100 border border-slate-700 p-4 rounded-xl shadow-2xl backdrop-blur-md animate-bounce-short">
      <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg border border-emerald-500/30">
        <Download className="w-5 h-5" />
      </div>
      <div>
        <h4 className="text-xs font-bold text-slate-100">Descarga Simulada Exitosamente</h4>
        <p className="text-xs text-slate-300 mt-0.5">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="ml-2 text-slate-400 hover:text-slate-200 cursor-pointer"
        aria-label="Cerrar notificación"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
