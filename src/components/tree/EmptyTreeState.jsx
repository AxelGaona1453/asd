import React from 'react';
import { Building2 } from 'lucide-react';

export default function EmptyTreeState() {
  return (
    <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-12 text-center my-6">
      <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
        <Building2 className="w-8 h-8" />
      </div>
      <h3 className="text-base font-semibold text-slate-200">No se encontraron organismos ni rendiciones</h3>
      <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
        No coinciden resultados con los filtros o el término de búsqueda introducido. Intenta cambiar los criterios de búsqueda.
      </p>
    </div>
  );
}
