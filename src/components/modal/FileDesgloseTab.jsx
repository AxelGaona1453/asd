import React from 'react';
import { formatCurrency } from '../../utils/formatters';

export default function FileDesgloseTab({ archivo }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
          Detalle de Conceptos e Importes Rendidos
        </h4>
        <span className="text-xs text-slate-400 font-mono">
          Total: {formatCurrency(archivo.monto)}
        </span>
      </div>

      <div className="border border-slate-700/80 rounded-xl overflow-hidden bg-slate-900">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-800/90 text-slate-400 font-semibold border-b border-slate-700/80 uppercase">
            <tr>
              <th className="py-3 px-4">#</th>
              <th className="py-3 px-4">Concepto / Partida</th>
              <th className="py-3 px-4 text-right">Importe ARS</th>
              <th className="py-3 px-4 text-right">% del Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-slate-200">
            {archivo.desglose?.map((item, idx) => {
              const pct = archivo.monto > 0 ? ((item.monto / archivo.monto) * 100).toFixed(1) : '0.0';
              return (
                <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-400">{idx + 1}</td>
                  <td className="py-3 px-4 font-medium text-slate-100">{item.concepto}</td>
                  <td className="py-3 px-4 text-right font-mono text-emerald-400 font-semibold">
                    {formatCurrency(item.monto)}
                  </td>
                  <td className="py-3 px-4 text-right text-slate-400 font-mono">
                    {pct}%
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="bg-slate-800/80 font-bold border-t border-slate-700/80 text-slate-100">
            <tr>
              <td colSpan={2} className="py-3 px-4 text-right uppercase text-xs text-slate-400">Total Rendido:</td>
              <td className="py-3 px-4 text-right font-mono text-emerald-400">{formatCurrency(archivo.monto)}</td>
              <td className="py-3 px-4 text-right font-mono text-slate-400">100.0%</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
