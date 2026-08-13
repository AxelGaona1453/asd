import React from 'react';
import { X } from 'lucide-react';
import FileIcon from '../common/FileIcon';
import Badge from '../common/Badge';

export default function FileModalHeader({ archivo, organismo, ejercicio, mes, onClose }) {
  return (
    <div className="p-5 border-b border-slate-800 bg-slate-900/90 flex items-start justify-between gap-4">
      <div className="flex items-start space-x-3.5">
        <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 mt-0.5">
          <FileIcon type={archivo.tipoArchivo} className="w-6 h-6" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
              {archivo.codigoRendicion}
            </span>
            <Badge estado={archivo.estado} />
            <span className="text-xs text-slate-400">
              {archivo.tipoArchivo} • {archivo.tamanio}
            </span>
          </div>
          <h2 className="text-lg font-bold text-slate-100 mt-1">
            {archivo.titulo}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {organismo.nombre} — Ejercicio {ejercicio.year} ({mes.mes})
          </p>
        </div>
      </div>

      <button
        onClick={onClose}
        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
        aria-label="Cerrar modal"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}
