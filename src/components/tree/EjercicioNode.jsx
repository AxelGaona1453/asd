import React from 'react';
import { ChevronDown, ChevronRight, CalendarRange } from 'lucide-react';
import MesNode from './MesNode';
import { calculateEjercicioTotals } from '../../utils/treeUtils';
import { formatCurrency } from '../../utils/formatters';

export default function EjercicioNode({
  ejercicio,
  organismo,
  expandedNodes,
  toggleNode,
  onSelectFile,
  onDownloadFile
}) {
  const isEjExpanded = expandedNodes[ejercicio.id] ?? false;
  const { totalRendiciones, totalMonto } = calculateEjercicioTotals(ejercicio);

  return (
    <div className="relative pl-6 sm:pl-8">
      {/* Tree line visual connector for Level 2 */}
      <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-0.5 bg-slate-700/60"></div>
      <div className="absolute left-3 sm:left-4 top-5 w-3.5 h-0.5 bg-slate-700/60"></div>

      {/* LEVEL 2: EJERCICIO FISCAL HEADER */}
      <div
        onClick={() => toggleNode(ejercicio.id)}
        className="p-3 bg-slate-800/80 hover:bg-slate-750 border border-slate-700/70 rounded-lg cursor-pointer flex items-center justify-between gap-3 group transition-colors shadow-sm"
      >
        <div className="flex items-center space-x-2.5">
          <button className="p-1 text-slate-400 group-hover:text-slate-200">
            {isEjExpanded ? (
              <ChevronDown className="w-4 h-4 text-blue-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </button>

          <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20">
            <CalendarRange className="w-4 h-4" />
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm font-bold text-slate-100">
              Ejercicio Fiscal {ejercicio.year}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">
              {ejercicio.estado}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <span className="text-slate-400">{ejercicio.meses.length} meses registrados</span>
          <span className="font-mono text-slate-300 font-medium">({totalRendiciones} rendiciones)</span>
          <span className="font-mono text-emerald-400 font-semibold hidden sm:inline">
            {formatCurrency(totalMonto)}
          </span>
        </div>
      </div>

      {/* LEVEL 2 BODY (Contains Level 3: Meses) */}
      {isEjExpanded && (
        <div className="mt-2.5 space-y-2.5 relative pl-6 sm:pl-8 tree-node-enter">
          {/* Tree line visual connector for Level 3 */}
          <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-0.5 bg-slate-700/50"></div>

          {ejercicio.meses.map((mes) => (
            <MesNode
              key={mes.id}
              mes={mes}
              organismo={organismo}
              ejercicio={ejercicio}
              expandedNodes={expandedNodes}
              toggleNode={toggleNode}
              onSelectFile={onSelectFile}
              onDownloadFile={onDownloadFile}
            />
          ))}
        </div>
      )}
    </div>
  );
}
