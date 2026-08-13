import { useState, useEffect } from 'react';

export function useTreeExpansion(data = [], filteredData = [], searchTerm = '', selectedEstado = 'Todos') {
  const [expandedNodes, setExpandedNodes] = useState({});

  // Initialize default expanded state (Expand organisms & 2026 Febrero by default)
  useEffect(() => {
    const initialExpanded = {};
    data.forEach((org) => {
      initialExpanded[org.id] = true; // Level 1 expanded by default
      org.ejercicios.forEach((ej) => {
        if (ej.year === 2026) {
          initialExpanded[ej.id] = true; // Level 2 2026 expanded
          ej.meses.forEach((mes) => {
            if (mes.numMes === 2) {
              initialExpanded[mes.id] = true; // Level 3 Febrero expanded
            }
          });
        }
      });
    });
    setExpandedNodes(initialExpanded);
  }, [data]);

  // Auto-expand all matching nodes when actively searching or filtering by status
  useEffect(() => {
    if (searchTerm.trim() !== '' || selectedEstado !== 'Todos') {
      const autoExpanded = { ...expandedNodes };
      filteredData.forEach((org) => {
        autoExpanded[org.id] = true;
        org.ejercicios.forEach((ej) => {
          autoExpanded[ej.id] = true;
          ej.meses.forEach((mes) => {
            autoExpanded[mes.id] = true;
          });
        });
      });
      setExpandedNodes(autoExpanded);
    }
  }, [searchTerm, selectedEstado, filteredData]);

  // Toggle single node expansion state
  const toggleNode = (nodeId) => {
    setExpandedNodes((prev) => ({
      ...prev,
      [nodeId]: !prev[nodeId]
    }));
  };

  // Expand all nodes in dataset
  const expandAll = () => {
    const allExpanded = {};
    data.forEach((org) => {
      allExpanded[org.id] = true;
      org.ejercicios.forEach((ej) => {
        allExpanded[ej.id] = true;
        ej.meses.forEach((mes) => {
          allExpanded[mes.id] = true;
        });
      });
    });
    setExpandedNodes(allExpanded);
  };

  // Collapse all nodes in tree
  const collapseAll = () => {
    setExpandedNodes({});
  };

  return {
    expandedNodes,
    toggleNode,
    expandAll,
    collapseAll
  };
}
