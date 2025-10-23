import React, { useState } from 'react';
import './Tooltip.css';

interface TooltipProps {
  children: React.ReactElement;
  content: React.ReactNode;
  delay?: number;
}

export const Tooltip = ({ children, content, delay = 300 }: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  let timeout: NodeJS.Timeout;

  const showTip = () => {
    timeout = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTip = () => {
    clearTimeout(timeout);
    setIsVisible(false);
  };

  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={showTip}
      onMouseLeave={hideTip}
    >
      {children}
      {isVisible && <div className="tooltip-bubble">{content}</div>}
    </div>
  );
};