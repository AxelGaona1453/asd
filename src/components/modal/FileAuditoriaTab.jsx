import React from 'react';
import { CheckCircle2, UserCheck } from 'lucide-react';
import { ESTADOS_RENDICION } from '../../constants/rendicionesConstants';

export default function FileAuditoriaTab({ archivo }) {
  const statusConfig = ESTADOS_RENDICION[archivo.estado] || ESTADOS_RENDICION.Pendiente;

  return (
    <div className="space-y-4">
      <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
        Historial de Trazabilidad y Firmas Digitales
      </h4>

      <div className="relative border-l-2 border-slate-700 ml-4 space-y-6 py-2">
        <div className="relative pl-6">
          <div className="absolute -left-[9px] top-0.5 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-slate-900 flex items-center justify-center">
            <CheckCircle2 className="w-3 h-3 text-slate-950" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-100">Recepción Definitiva y Registro SIAF</span>
            <p className="text-xs text-slate-400 mt-0.5">{archivo.fechaEnvio} — Sistema Automático de Expedientes</p>
            <p className="text-xs text-slate-300 mt-1">Expediente caratulado e ingresado exitosamente.</p>
          </div>
        </div>

        <div className="relative pl-6">
          <div className="absolute -left-[9px] top-0.5 w-4 h-4 rounded-full bg-indigo-500 ring-4 ring-slate-900 flex items-center justify-center">
            <UserCheck className="w-3 h-3 text-slate-950" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-100">Asignación de Auditor Responsable</span>
            <p className="text-xs text-slate-400 mt-0.5">Asignado a: {archivo.auditor}</p>
            <p className="text-xs text-slate-300 mt-1">Verificación de requisitos formales y comprobantes adjuntos.</p>
          </div>
        </div>

        <div className="relative pl-6">
          <div className={`absolute -left-[9px] top-0.5 w-4 h-4 rounded-full ring-4 ring-slate-900 flex items-center justify-center ${statusConfig.dot}`}>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-100">Estado Actual: {archivo.estado}</span>
            <p className="text-xs text-slate-400 mt-0.5">Última actualización de dictamen</p>
            <p className="text-xs text-slate-300 mt-1 bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/80">
              {archivo.comentarios}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
