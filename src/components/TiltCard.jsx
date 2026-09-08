import React from 'react';
import { use3DTilt } from '../hooks/useParallax';
import './TiltCard.css';

/**
 * Reusable 3D Tilt Card wrapper with dynamic light reflection sheen
 * Transforms any card into an attractive, tactile 3D interactive element.
 */
const TiltCard = ({
  children,
  className = '',
  maxTilt = 10,
  perspective = 900,
  scale = 1.025,
  glare = true,
  glowColor = 'rgba(255, 165, 0, 0.25)',
  onClick,
  style = {},
}) => {
  const { tiltProps, glareStyle, isHovered } = use3DTilt({
    maxTilt,
    perspective,
    scale,
    glare,
  });

  return (
    <div
      className={`tilt-card-wrapper ${isHovered ? 'tilt-active' : ''} ${className}`}
      {...tiltProps}
      onClick={onClick}
      style={{ ...tiltProps.style, ...style }}
    >
      <div 
        className="tilt-card-glow" 
        style={{ background: `radial-gradient(circle at center, ${glowColor} 0%, transparent 70%)` }}
      />
      {glare && <div className="tilt-card-glare" style={glareStyle} />}
      <div className="tilt-card-inner">
        {children}
      </div>
    </div>
  );
};

export default TiltCard;
