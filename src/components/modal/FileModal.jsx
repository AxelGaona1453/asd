import React, { useState } from 'react';
import { Download, Shield } from 'lucide-react';
import FileModalHeader from './FileModalHeader';
import FileModalTabs from './FileModalTabs';
import FilePreviewTab from './FilePreviewTab';
import FileDesgloseTab from './FileDesgloseTab';
import FileAuditoriaTab from './FileAuditoriaTab';

export default function FileModal({ archivo, organismo, ejercicio, mes, onClose, onDownload }) {
  const [activeTab, setActiveTab] = useState('vista'); // 'vista' | 'desglose' | 'auditoria'

  if (!archivo) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-slate-900 border border-slate-700/90 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <FileModalHeader
          archivo={archivo}
          organismo={organismo}
          ejercicio={ejercicio}
          mes={mes}
          onClose={onClose}
        />

        {/* Modal Tabs Navigation */}
        <FileModalTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          desgloseCount={archivo.desglose?.length || 0}
        />

        {/* Modal Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'vista' && (
            <FilePreviewTab archivo={archivo} onDownload={onDownload} />
          )}

          {activeTab === 'desglose' && (
            <FileDesgloseTab archivo={archivo} />
          )}

          {activeTab === 'auditoria' && (
            <FileAuditoriaTab archivo={archivo} />
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Documento Oficial Certificado por Tribunal de Cuentas</span>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              onClick={() => onDownload(archivo)}
              className="flex-1 sm:flex-initial flex items-center justify-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg shadow transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Descargar {archivo.tipoArchivo}</span>
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-lg border border-slate-700 transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
