/**
 * Calculates total metrics across all organismos in the tree dataset.
 */
export const calculateTreeStats = (organismos = []) => {
  let totalOrganismos = organismos.length;
  let totalRendiciones = 0;
  let totalMonto = 0;
  let aprobados = 0;
  let enRevision = 0;
  let observados = 0;
  let pendientes = 0;

  organismos.forEach((org) => {
    org.ejercicios.forEach((ej) => {
      ej.meses.forEach((mes) => {
        mes.archivos.forEach((arch) => {
          totalRendiciones++;
          totalMonto += arch.monto;
          if (arch.estado === 'Aprobado') aprobados++;
          else if (arch.estado === 'En Revisión') enRevision++;
          else if (arch.estado === 'Observado') observados++;
          else if (arch.estado === 'Pendiente') pendientes++;
        });
      });
    });
  });

  return {
    totalOrganismos,
    totalRendiciones,
    totalMonto,
    aprobados,
    enRevision,
    observados,
    pendientes
  };
};

/**
 * Calculates aggregated totals (rendiciones count and total amount) for a single organism node.
 */
export const calculateOrganismoTotals = (organismo) => {
  let totalRendiciones = 0;
  let totalMonto = 0;

  organismo.ejercicios.forEach((ej) => {
    ej.meses.forEach((mes) => {
      totalRendiciones += mes.archivos.length;
      mes.archivos.forEach((a) => {
        totalMonto += a.monto;
      });
    });
  });

  return { totalRendiciones, totalMonto };
};

/**
 * Calculates aggregated totals for a single ejercicio fiscal node.
 */
export const calculateEjercicioTotals = (ejercicio) => {
  let totalRendiciones = 0;
  let totalMonto = 0;

  ejercicio.meses.forEach((mes) => {
    totalRendiciones += mes.archivos.length;
    mes.archivos.forEach((a) => {
      totalMonto += a.monto;
    });
  });

  return { totalRendiciones, totalMonto };
};

/**
 * Filters the organism tree based on search term, selected status, and selected year.
 */
export const filterTreeData = (organismos = [], { searchTerm = '', selectedEstado = 'Todos', selectedYear = 'Todos' }) => {
  const term = searchTerm.toLowerCase().trim();

  return organismos.map((org) => {
    const orgMatchesTerm =
      org.nombre.toLowerCase().includes(term) ||
      org.codigo.toLowerCase().includes(term) ||
      org.responsable.toLowerCase().includes(term);

    const filteredEjercicios = org.ejercicios
      .filter((ej) => selectedYear === 'Todos' || String(ej.year) === selectedYear)
      .map((ej) => {
        const ejMatchesTerm = orgMatchesTerm || String(ej.year).includes(term);

        const filteredMeses = ej.meses
          .map((mes) => {
            const mesMatchesTerm = ejMatchesTerm || mes.mes.toLowerCase().includes(term);

            const filteredArchivos = mes.archivos.filter((archivo) => {
              const statusMatch = selectedEstado === 'Todos' || archivo.estado === selectedEstado;
              const termMatch =
                mesMatchesTerm ||
                archivo.titulo.toLowerCase().includes(term) ||
                archivo.codigoRendicion.toLowerCase().includes(term) ||
                archivo.descripcion.toLowerCase().includes(term) ||
                archivo.auditor.toLowerCase().includes(term);

              return statusMatch && termMatch;
            });

            return {
              ...mes,
              archivos: filteredArchivos
            };
          })
          .filter((mes) => mes.archivos.length > 0);

        return {
          ...ej,
          meses: filteredMeses
        };
      })
      .filter((ej) => ej.meses.length > 0);

    return {
      ...org,
      ejercicios: filteredEjercicios
    };
  }).filter((org) => org.ejercicios.length > 0);
};
