import React from 'react';
import { Calendar, UserCheck, FileText, Download } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export default function FilePreviewTab({ archivo, onDownload }) {
  return (
    <div className="space-y-6">
      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5">
          <span className="text-[11px] text-slate-400 uppercase font-medium">Monto Rendido</span>
          <p className="text-lg font-bold text-emerald-400 mt-0.5">{formatCurrency(archivo.monto)}</p>
        </div>
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5">
          <span className="text-[11px] text-slate-400 uppercase font-medium">Fecha de Presentación</span>
          <p className="text-sm font-semibold text-slate-200 mt-1 flex items-center">
            <Calendar className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
            {archivo.fechaEnvio}
          </p>
        </div>
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3.5">
          <span className="text-[11px] text-slate-400 uppercase font-medium">Auditor Asignado</span>
          <p className="text-sm font-semibold text-slate-200 mt-1 flex items-center">
            <UserCheck className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
            {archivo.auditor}
          </p>
        </div>
      </div>

      {/* Description & Auditor Comments Box */}
      <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 space-y-3">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Descripción del Expediente</h4>
          <p className="text-sm text-slate-200 mt-1 leading-relaxed">{archivo.descripcion}</p>
        </div>

        <div className="pt-3 border-t border-slate-700/60">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Dictamen de Auditoría</h4>
          <p className="text-sm text-slate-300 mt-1 italic bg-slate-900/60 p-3 rounded-lg border border-slate-800">
            "{archivo.comentarios}"
          </p>
        </div>
      </div>

      {/* Simulated Document Viewer Box */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 relative flex flex-col items-center justify-center min-h-[220px] text-center shadow-inner">
        {/* Simulated Official Document Stamp */}
        <div className="absolute top-4 right-4 rotate-12 border-2 border-indigo-500/40 rounded-lg px-3 py-1 bg-indigo-500/5 text-indigo-400 font-mono text-[10px] uppercase font-bold tracking-widest pointer-events-none">
          SIAP • Firma Digital Válida
        </div>

        <FileText className="w-12 h-12 text-slate-600 mb-3" />
        <h4 className="text-sm font-bold text-slate-200">Previsualización de Documento Oficial</h4>
        <p className="text-xs text-slate-400 max-w-md mt-1">
          Documento digital autenticado mediante Código QR institucional. Contiene {archivo.desglose?.length || 1} ítems comprobatorios.
        </p>
        
        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={() => onDownload(archivo)}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium text-xs shadow-md transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Descargar {archivo.tipoArchivo} completo ({archivo.tamanio})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
