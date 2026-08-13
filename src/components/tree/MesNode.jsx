import React from 'react';
import { ChevronDown, ChevronRight, FolderOpen, Folder } from 'lucide-react';
import ArchivoRow from './ArchivoRow';
import { formatCurrency } from '../../utils/formatters';

export default function MesNode({
  mes,
  organismo,
  ejercicio,
  expandedNodes,
  toggleNode,
  onSelectFile,
  onDownloadFile
}) {
  const isMesExpanded = expandedNodes[mes.id] ?? false;

  return (
    <div className="relative">
      {/* Horizontal connector branch */}
      <div className="absolute -left-3 sm:-left-4 top-4 w-3.5 h-0.5 bg-slate-700/50"></div>

      {/* LEVEL 3: MES HEADER */}
      <div
        onClick={() => toggleNode(mes.id)}
        className="p-2.5 bg-slate-800/60 hover:bg-slate-700/80 border border-slate-700/50 rounded-lg cursor-pointer flex items-center justify-between gap-3 group transition-colors"
      >
        <div className="flex items-center space-x-2.5">
          <button className="p-0.5 text-slate-400 group-hover:text-slate-200">
            {isMesExpanded ? (
              <ChevronDown className="w-4 h-4 text-emerald-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {isMesExpanded ? (
            <FolderOpen className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <Folder className="w-4 h-4 text-amber-400/80 shrink-0" />
          )}

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-200">
              {mes.mes}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded bg-slate-900/80 text-indigo-300 font-mono border border-slate-700">
              Rendiciones: <strong>{mes.archivos.length}</strong>
            </span>
          </div>
        </div>

        <div className="text-xs font-mono text-emerald-400 font-medium">
          {formatCurrency(mes.montoTotalMes)}
        </div>
      </div>

      {/* LEVEL 3 BODY (Contains Level 4: Archivos) */}
      {isMesExpanded && (
        <div className="mt-2 space-y-2 relative pl-6 sm:pl-8 tree-node-enter">
          {/* Tree line visual connector for Level 4 */}
          <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-0.5 bg-slate-700/40"></div>

          {mes.archivos.map((archivo) => (
            <ArchivoRow
              key={archivo.id}
              archivo={archivo}
              organismo={organismo}
              ejercicio={ejercicio}
              mes={mes}
              onSelectFile={onSelectFile}
              onDownloadFile={onDownloadFile}
            />
          ))}
        </div>
      )}
    </div>
  );
}
