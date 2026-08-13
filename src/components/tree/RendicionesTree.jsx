import React from 'react';
import OrganismoNode from './OrganismoNode';
import EmptyTreeState from './EmptyTreeState';

export default function RendicionesTree({
  organismos = [],
  expandedNodes,
  toggleNode,
  onSelectFile,
  onDownloadFile
}) {
  if (!organismos || organismos.length === 0) {
    return <EmptyTreeState />;
  }

  return (
    <div className="space-y-4">
      {organismos.map((org) => (
        <OrganismoNode
          key={org.id}
          organismo={org}
          expandedNodes={expandedNodes}
          toggleNode={toggleNode}
          onSelectFile={onSelectFile}
          onDownloadFile={onDownloadFile}
        />
      ))}
    </div>
  );
}
