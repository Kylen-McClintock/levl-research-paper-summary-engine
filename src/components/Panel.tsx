import React from 'react';

interface PanelProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  borderColor?: 'cyan' | 'green' | 'magenta' | 'none';
  icon?: React.ReactNode;
}

const PANEL_BORDER_CLASSES: Record<'cyan' | 'green' | 'magenta' | 'none', string> = {
  cyan: 'border-cyan',
  green: 'border-green',
  magenta: 'border-magenta',
  none: '',
};

const PANEL_TEXT_CLASSES: Record<'cyan' | 'green' | 'magenta' | 'none', string> = {
  cyan: 'text-cyan',
  green: 'text-green',
  magenta: 'text-magenta',
  none: 'text-primary',
};

export const Panel: React.FC<PanelProps> = ({
  children,
  title,
  className = '',
  borderColor = 'none',
  icon
}) => {
  const borderClass = PANEL_BORDER_CLASSES[borderColor];
  const textClass = PANEL_TEXT_CLASSES[borderColor];

  return (
    <div className={`panel ${borderClass} ${className} flex flex-col gap-3 relative`}>
      {title && (
        <div className="flex items-center gap-2 mb-1">
          {icon && <span className={`text-xl ${textClass}`}>{icon}</span>}
          <h2 className={`uppercase text-sm tracking-wider m-0 ${textClass}`}>{title}</h2>
        </div>
      )}
      <div className="flex-1 w-full h-full">
        {children}
      </div>
    </div>
  );
};
