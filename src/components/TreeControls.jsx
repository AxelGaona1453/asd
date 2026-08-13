import React from 'react';
import { Search, Filter, ChevronsDown, ChevronsUp, X, Sparkles } from 'lucide-react';

export default function TreeControls({
  searchTerm,
  setSearchTerm,
  selectedEstado,
  setSelectedEstado,
  selectedYear,
  setSelectedYear,
  onExpandAll,
  onCollapseAll,
  matchingCounts
}) {
  const estadosList = ['Todos', 'Aprobado', 'En Revisión', 'Observado', 'Pendiente'];
  const yearsList = ['Todos', '2026', '2025'];

  const hasActiveFilters = searchTerm !== '' || selectedEstado !== 'Todos' || selectedYear !== 'Todos';

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedEstado('Todos');
    setSelectedYear('Todos');
  };

  return (
    <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4 mb-6 shadow-md backdrop-blur-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Search Bar */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por organismo, año, mes, título o código de rendición..."
            className="w-full pl-10 pr-9 py-2 bg-slate-900/80 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Dropdowns & Actions */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Year Filter */}
          <div className="flex items-center space-x-1 bg-slate-900/80 border border-slate-700 rounded-lg px-2 py-1 text-xs">
            <span className="text-slate-400 text-[11px] font-medium mr-1">Año:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer pr-1"
            >
              {yearsList.map(yr => (
                <option key={yr} value={yr} className="bg-slate-900 text-slate-200">
                  {yr === 'Todos' ? 'Todos los años' : yr}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-1 bg-slate-900/80 border border-slate-700 rounded-lg px-2 py-1 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400 mr-1" />
            <span className="text-slate-400 text-[11px] font-medium mr-1">Estado:</span>
            <select
              value={selectedEstado}
              onChange={(e) => setSelectedEstado(e.target.value)}
              className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer pr-1"
            >
              {estadosList.map(est => (
                <option key={est} value={est} className="bg-slate-900 text-slate-200">
                  {est === 'Todos' ? 'Todos los estados' : est}
                </option>
              ))}
            </select>
          </div>

          {/* Clear Filters button */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/30 text-xs transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Limpiar filtros</span>
            </button>
          )}

          {/* Divider */}
          <div className="hidden sm:block h-6 w-[1px] bg-slate-700"></div>

          {/* Expand/Collapse All Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onExpandAll}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-700/60 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-600/60 transition-colors cursor-pointer shadow-sm"
              title="Desplegar todas las ramas del árbol"
            >
              <ChevronsDown className="w-4 h-4 text-indigo-400" />
              <span>Expandir Todo</span>
            </button>
            
            <button
              onClick={onCollapseAll}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-700/60 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-600/60 transition-colors cursor-pointer shadow-sm"
              title="Colapsar todas las ramas"
            >
              <ChevronsUp className="w-4 h-4 text-slate-400" />
              <span>Colapsar Todo</span>
            </button>
          </div>

        </div>

      </div>

      {/* Results status notice */}
      {hasActiveFilters && (
        <div className="mt-3 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-indigo-300">
          <div className="flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>
              Filtro activo: mostrando <strong>{matchingCounts.organismos} organismos</strong> y <strong>{matchingCounts.archivos} rendiciones</strong> encontradas.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
