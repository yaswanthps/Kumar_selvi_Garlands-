import React from 'react';
import { Sparkles, Flower2 } from 'lucide-react';
import { useParallaxScroll } from '../hooks/useParallax';
import './ParallaxMarquee.css';

const items = [
  "Freshly Harvested Jasmine & Marigolds",
  "Traditional Muhurtham & Royal Garlands",
  "Hand-Strung By Master Artisans",
  "Auspicious Temple & Deity Malas",
  "Bespoke Bridal Creations",
  "20+ Years Heritage of Devotion"
];

const ParallaxMarquee = ({ reverse = false }) => {
  const { scrollY, velocity } = useParallaxScroll();

  // Scroll offset creates subtle dynamic shift based on scroll direction & speed
  const dynamicOffset = (scrollY * (reverse ? 0.25 : -0.25)) + (velocity * 2);

  return (
    <div className={`parallax-marquee-container ${reverse ? 'marquee-reverse' : ''}`}>
      <div 
        className="parallax-marquee-track"
        style={{
          transform: `translate3d(${dynamicOffset % 600}px, 0, 0)`
        }}
      >
        <div className="marquee-content">
          {items.concat(items).map((text, idx) => (
            <span key={idx} className="marquee-item">
              <Flower2 size={16} className="marquee-icon" />
              <span>{text}</span>
              <Sparkles size={14} className="marquee-sparkle" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ParallaxMarquee;
