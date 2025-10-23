import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import './Panel.css';

interface PanelProps {
  title: string;
  children: React.ReactNode;
  collapsible?: boolean;
}

export const Panel = ({ title, children, collapsible }: PanelProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>{title}</h3>
        {collapsible && (
          <button
            className="panel-collapse-button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-expanded={!isCollapsed}
          >
            <ChevronDown
              size={18}
              className={clsx('panel-chevron', isCollapsed && 'panel-chevron-collapsed')}
            />
          </button>
        )}
      </div>
      {!isCollapsed && <div className="panel-content">{children}</div>}
    </div>
  );
};