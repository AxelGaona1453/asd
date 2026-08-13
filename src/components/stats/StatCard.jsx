import React from 'react';

export default function StatCard({ title, icon: Icon, color = "indigo", children, bgIcon: BgIcon }) {
  const colorStyles = {
    indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 group-hover:text-indigo-500/10",
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20 group-hover:text-blue-500/10",
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 group-hover:text-emerald-500/10",
    amber: "bg-amber-500/10 text-amber-400 border-amber-500/20 group-hover:text-amber-500/10"
  };

  const currentStyle = colorStyles[color] || colorStyles.indigo;
  const BackgroundIcon = BgIcon || Icon;

  return (
    <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4 shadow-lg backdrop-blur-sm relative overflow-hidden group hover:border-slate-600 transition-all">
      {BackgroundIcon && (
        <div className={`absolute -right-3 -bottom-3 text-slate-700/30 transition-colors ${currentStyle.split(' ').pop()}`}>
          <BackgroundIcon className="w-24 h-24" />
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{title}</span>
        {Icon && (
          <div className={`p-2 rounded-lg border ${currentStyle.split(' ').slice(0, 3).join(' ')}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      {children}
    </div>
  );
}
