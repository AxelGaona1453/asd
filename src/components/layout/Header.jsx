import { Landmark, ShieldCheck, FileSpreadsheet, RefreshCw } from 'lucide-react';

export default function Header({ onResetFilters }) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 backdrop-blur-md bg-slate-900/90 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-lg shadow-indigo-500/20 text-white border border-indigo-400/30">
              <Landmark className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold text-slate-100 tracking-tight">
                  Portal de Rendiciones de Cuentas
                </h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  Sector Público
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Árbol jerárquico interactivo de expedientes, ejercicios y rendiciones por organismo
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <div className="hidden sm:flex items-center px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Jurisdicción: <strong>Provincia de Formosayork</strong></span>
            </div>

            <div className="hidden sm:flex items-center px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 space-x-2">
              <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
              <span>SIAF-GP v3.8</span>
            </div>

            <button
              onClick={onResetFilters}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition-colors cursor-pointer text-xs font-medium"
              title="Restablecer vista y expandir por defecto"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restablecer</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
