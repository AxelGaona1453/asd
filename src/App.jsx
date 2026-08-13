import React, { useState } from 'react';
import { MOCK_ORGANISMOS } from './data/mockRendiciones';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import StatsOverview from './components/stats/StatsOverview';
import TreeControls from './components/TreeControls';
import RendicionesTree from './components/tree/RendicionesTree';
import FileModal from './components/modal/FileModal';
import Toast from './components/common/Toast';
import { useRendicionesFilter } from './hooks/useRendicionesFilter';
import { useTreeExpansion } from './hooks/useTreeExpansion';

export default function App() {
  const [selectedFileModal, setSelectedFileModal] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Hook 1: Filter & Search logic
  const {
    searchTerm,
    setSearchTerm,
    selectedEstado,
    setSelectedEstado,
    selectedYear,
    setSelectedYear,
    filteredOrganismos,
    matchingCounts,
    resetFilters
  } = useRendicionesFilter(MOCK_ORGANISMOS);

  // Hook 2: Tree node expansion logic
  const {
    expandedNodes,
    toggleNode,
    expandAll,
    collapseAll
  } = useTreeExpansion(MOCK_ORGANISMOS, filteredOrganismos, searchTerm, selectedEstado);

  // Reset filters & expand all nodes
  const handleResetAll = () => {
    resetFilters();
    expandAll();
  };

  // Handle simulated file download action
  const handleDownloadFile = (archivo) => {
    setToastMessage(`Iniciando descarga del expediente ${archivo.codigoRendicion} (${archivo.tipoArchivo})`);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex flex-col antialiased">
      {/* Top Header Navigation */}
      <Header onResetFilters={handleResetAll} />

      {/* Main Content Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Metric Summary KPI Cards */}
        <StatsOverview organismos={MOCK_ORGANISMOS} />

        {/* Tree Search & Filtering Controls Bar */}
        <TreeControls
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedEstado={selectedEstado}
          setSelectedEstado={setSelectedEstado}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          onExpandAll={expandAll}
          onCollapseAll={collapseAll}
          matchingCounts={matchingCounts}
        />

        {/* Hierarchical Rendiciones Tree View Component */}
        <RendicionesTree
          organismos={filteredOrganismos}
          expandedNodes={expandedNodes}
          toggleNode={toggleNode}
          onSelectFile={(archivo, organismo, ejercicio, mes) =>
            setSelectedFileModal({ archivo, organismo, ejercicio, mes })
          }
          onDownloadFile={handleDownloadFile}
          searchTerm={searchTerm}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modal for Rendición File Preview */}
      {selectedFileModal && (
        <FileModal
          archivo={selectedFileModal.archivo}
          organismo={selectedFileModal.organismo}
          ejercicio={selectedFileModal.ejercicio}
          mes={selectedFileModal.mes}
          onClose={() => setSelectedFileModal(null)}
          onDownload={handleDownloadFile}
        />
      )}

      {/* Toast Notification Alert */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
