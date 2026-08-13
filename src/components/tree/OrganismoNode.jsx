import React from 'react';
import { ChevronDown, ChevronRight, Building2 } from 'lucide-react';
import EjercicioNode from './EjercicioNode';
import { calculateOrganismoTotals } from '../../utils/treeUtils';
import { formatCurrency } from '../../utils/formatters';

export default function OrganismoNode({
  organismo,
  expandedNodes,
  toggleNode,
  onSelectFile,
  onDownloadFile
}) {
  const isOrgExpanded = expandedNodes[organismo.id] ?? false;
  const { totalRendiciones, totalMonto } = calculateOrganismoTotals(organismo);

  return (
    <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl overflow-hidden shadow-lg backdrop-blur-sm transition-all">
      {/* LEVEL 1: ORGANISMO HEADER */}
      <div
        onClick={() => toggleNode(organismo.id)}
        className="p-4 bg-slate-800/90 hover:bg-slate-750 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-700/50 group transition-colors"
      >
        <div className="flex items-center space-x-3">
          <button
            className="p-1 rounded hover:bg-slate-700 text-slate-400 group-hover:text-slate-200 transition-colors"
            aria-label={isOrgExpanded ? "Colapsar organismo" : "Expandir organismo"}
          >
            {isOrgExpanded ? (
              <ChevronDown className="w-5 h-5 text-indigo-400" />
            ) : (
              <ChevronRight className="w-5 h-5 text-slate-400" />
            )}
          </button>

          <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg border border-indigo-500/20 group-hover:scale-105 transition-transform">
            <Building2 className="w-5 h-5" />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">
                {organismo.codigo}
              </span>
              <h2 className="text-base font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">
                {organismo.nombre}
              </h2>
            </div>
            <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
              <span>{organismo.jurisdiccion}</span>
              <span>•</span>
              <span>Resp: <strong className="text-slate-300">{organismo.responsable}</strong></span>
            </div>
          </div>
        </div>

        {/* Right side stats metadata */}
        <div className="flex items-center space-x-4 pl-9 md:pl-0 text-xs">
          <div className="text-right">
            <span className="block font-bold text-slate-200">{totalRendiciones} Rendiciones</span>
            <span className="block text-emerald-400 font-mono">{formatCurrency(totalMonto)}</span>
          </div>

          <div className="hidden sm:block">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
              {organismo.estado}
            </span>
          </div>
        </div>
      </div>

      {/* LEVEL 1 BODY (Contains Level 2: Ejercicios Fiscales) */}
      {isOrgExpanded && (
        <div className="p-3 sm:p-4 bg-slate-900/60 border-t border-slate-800 space-y-3 relative tree-node-enter">
          {organismo.ejercicios.map((ejercicio) => (
            <EjercicioNode
              key={ejercicio.id}
              ejercicio={ejercicio}
              organismo={organismo}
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
