import React from 'react';
import { FileText, DollarSign, Shield } from 'lucide-react';

export default function FileModalTabs({ activeTab, setActiveTab, desgloseCount = 0 }) {
  return (
    <div className="flex items-center px-6 border-b border-slate-800 bg-slate-900/50 text-xs font-medium text-slate-400 space-x-6">
      <button
        onClick={() => setActiveTab('vista')}
        className={`py-3 border-b-2 transition-colors cursor-pointer flex items-center space-x-2 ${
          activeTab === 'vista'
            ? 'border-indigo-500 text-indigo-400 font-semibold'
            : 'border-transparent hover:text-slate-200'
        }`}
      >
        <FileText className="w-4 h-4" />
        <span>Previsualización del Documento</span>
      </button>

      <button
        onClick={() => setActiveTab('desglose')}
        className={`py-3 border-b-2 transition-colors cursor-pointer flex items-center space-x-2 ${
          activeTab === 'desglose'
            ? 'border-indigo-500 text-indigo-400 font-semibold'
            : 'border-transparent hover:text-slate-200'
        }`}
      >
        <DollarSign className="w-4 h-4" />
        <span>Desglose Presupuestario ({desgloseCount})</span>
      </button>

      <button
        onClick={() => setActiveTab('auditoria')}
        className={`py-3 border-b-2 transition-colors cursor-pointer flex items-center space-x-2 ${
          activeTab === 'auditoria'
            ? 'border-indigo-500 text-indigo-400 font-semibold'
            : 'border-transparent hover:text-slate-200'
        }`}
      >
        <Shield className="w-4 h-4" />
        <span>Registro de Auditoría</span>
      </button>
    </div>
  );
}
