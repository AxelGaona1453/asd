import React from 'react';
import { FileSpreadsheet, Archive, FileText } from 'lucide-react';

/**
 * Reusable icon component for rendering file type icons (XLSX, ZIP, PDF, etc.)
 */
export default function FileIcon({ type, className = "w-4 h-4" }) {
  switch (type) {
    case 'XLSX':
      return <FileSpreadsheet className={`${className} text-emerald-400 shrink-0`} />;
    case 'ZIP':
      return <Archive className={`${className} text-amber-400 shrink-0`} />;
    default:
      return <FileText className={`${className} text-indigo-400 shrink-0`} />;
  }
}
