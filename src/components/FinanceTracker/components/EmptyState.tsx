import React from 'react';

interface EmptyStateProps {
  icon: string;
  title: string;
  subtitle?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, subtitle }) => {
  return (
    <div className="text-center text-blue-400 py-8">
      <div className="text-4xl mb-2">{icon}</div>
      <div className="text-sm">{title}</div>
      {subtitle && <div className="text-xs text-blue-500">{subtitle}</div>}
    </div>
  );
};
