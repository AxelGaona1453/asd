import React from 'react';
import { ESTADOS_RENDICION } from '../../constants/rendicionesConstants';

/**
 * Reusable badge component for displaying rendición status labels.
 */
export default function Badge({ estado, className = '' }) {
  const statusConfig = ESTADOS_RENDICION[estado] || ESTADOS_RENDICION.Pendiente;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold border ${statusConfig.bg} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`}></span>
      {estado}
    </span>
  );
}
