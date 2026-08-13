import React from 'react';
import { Eye, Download } from 'lucide-react';
import FileIcon from '../common/FileIcon';
import Badge from '../common/Badge';
import { formatCurrency } from '../../utils/formatters';

export default function ArchivoRow({ archivo, organismo, ejercicio, mes, onSelectFile, onDownloadFile }) {
  return (
    <div className="relative">
      {/* Horizontal connector branch */}
      <div className="absolute -left-3 sm:-left-4 top-4 w-3.5 h-0.5 bg-slate-700/40"></div>

      {/* LEVEL 4: ARCHIVO / RENDICIÓN INDIVIDUAL ROW */}
      <div className="p-3 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 group transition-all">
        <div
          onClick={() => onSelectFile(archivo, organismo, ejercicio, mes)}
          className="flex items-start space-x-3 cursor-pointer flex-1"
        >
          <div className="p-2 bg-slate-800 rounded border border-slate-700 group-hover:bg-slate-700 transition-colors">
            <FileIcon type={archivo.tipoArchivo} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">
                {archivo.codigoRendicion}
              </span>
              <Badge estado={archivo.estado} />
            </div>

            <h4 className="text-xs font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors mt-0.5">
              {archivo.titulo}
            </h4>

            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
              {archivo.descripcion}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-400 mt-1">
              <span>Enviado: {archivo.fechaEnvio}</span>
              <span>•</span>
              <span>Tamaño: {archivo.tamanio}</span>
              <span>•</span>
              <span>Auditor: {archivo.auditor}</span>
            </div>
          </div>
        </div>

        {/* Right side file actions */}
        <div className="flex items-center justify-between sm:justify-end space-x-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
          <div className="text-left sm:text-right">
            <span className="text-xs font-mono font-bold text-emerald-400 block">
              {formatCurrency(archivo.monto)}
            </span>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectFile(archivo, organismo, ejercicio, mes);
              }}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs transition-colors cursor-pointer"
              title="Previsualizar expediente completo"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Ver</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDownloadFile(archivo);
              }}
              className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
              title="Descargar archivo adjunto"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
