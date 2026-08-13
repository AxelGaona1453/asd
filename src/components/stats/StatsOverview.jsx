import React from 'react';
import { Building2, FolderArchive, DollarSign, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import StatCard from './StatCard';
import { calculateTreeStats } from '../../utils/treeUtils';
import { formatCurrency } from '../../utils/formatters';

export default function StatsOverview({ organismos = [] }) {
  const {
    totalOrganismos,
    totalRendiciones,
    totalMonto,
    aprobados,
    enRevision,
    observados
  } = calculateTreeStats(organismos);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Card 1: Total Organismos */}
      <StatCard title="Organismos Activos" icon={Building2} color="indigo">
        <div className="mt-3">
          <span className="text-2xl font-bold text-slate-100">{totalOrganismos}</span>
          <span className="text-xs text-slate-400 ml-2">ministerios y secretarías</span>
        </div>
        <div className="mt-2 flex items-center text-xs text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
          <span>100% integrados al sistema</span>
        </div>
      </StatCard>

      {/* Card 2: Total Rendiciones */}
      <StatCard title="Expedientes / Rendiciones" icon={FolderArchive} color="blue">
        <div className="mt-3">
          <span className="text-2xl font-bold text-slate-100">{totalRendiciones}</span>
          <span className="text-xs text-slate-400 ml-2">archivos presentados</span>
        </div>
        <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-300">
          <span className="text-emerald-400 font-semibold">{aprobados} apr.</span>
          <span className="text-blue-400 font-semibold">{enRevision} rev.</span>
          <span className="text-amber-400 font-semibold">{observados} obs.</span>
        </div>
      </StatCard>

      {/* Card 3: Monto Total Rendido */}
      <StatCard title="Monto Total Rendido" icon={DollarSign} color="emerald">
        <div className="mt-3">
          <span className="text-xl font-bold text-emerald-400 tracking-tight">{formatCurrency(totalMonto)}</span>
        </div>
        <p className="mt-2 text-[11px] text-slate-400 truncate">
          Acumulado Ejercicios 2025 - 2026
        </p>
      </StatCard>

      {/* Card 4: Estado General de Auditoría */}
      <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4 shadow-lg backdrop-blur-sm relative overflow-hidden group hover:border-slate-600 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Desglose de Auditoría</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-700 text-slate-300 font-mono">2026</span>
        </div>
        <div className="mt-3 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="flex items-center text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-1.5" /> Aprobadas
            </span>
            <span className="font-semibold text-emerald-400">{aprobados}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center text-slate-300">
              <Clock className="w-3.5 h-3.5 text-blue-400 mr-1.5" /> En Revisión
            </span>
            <span className="font-semibold text-blue-400">{enRevision}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center text-slate-300">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 mr-1.5" /> Observadas
            </span>
            <span className="font-semibold text-amber-400">{observados}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
