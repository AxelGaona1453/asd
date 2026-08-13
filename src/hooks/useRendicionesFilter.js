import { useState, useMemo } from 'react';
import { filterTreeData } from '../utils/treeUtils';

export function useRendicionesFilter(initialData = []) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEstado, setSelectedEstado] = useState('Todos');
  const [selectedYear, setSelectedYear] = useState('Todos');

  // Compute filtered dataset
  const filteredOrganismos = useMemo(() => {
    return filterTreeData(initialData, {
      searchTerm,
      selectedEstado,
      selectedYear
    });
  }, [initialData, searchTerm, selectedEstado, selectedYear]);

  // Compute count of matching items
  const matchingCounts = useMemo(() => {
    let organismosCount = filteredOrganismos.length;
    let archivosCount = 0;
    filteredOrganismos.forEach((org) => {
      org.ejercicios.forEach((ej) => {
        ej.meses.forEach((mes) => {
          archivosCount += mes.archivos.length;
        });
      });
    });
    return { organismos: organismosCount, archivos: archivosCount };
  }, [filteredOrganismos]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedEstado('Todos');
    setSelectedYear('Todos');
  };

  return {
    searchTerm,
    setSearchTerm,
    selectedEstado,
    setSelectedEstado,
    selectedYear,
    setSelectedYear,
    filteredOrganismos,
    matchingCounts,
    resetFilters
  };
}
