import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Hook to track scroll position and velocity smoothly
 */
export const useParallaxScroll = () => {
  const [scrollData, setScrollData] = useState({
    scrollY: 0,
    velocity: 0,
    progress: 0,
  });

  const lastScrollY = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const currentScrollY = window.scrollY;
      const now = performance.now();
      const dt = Math.max(1, now - lastTime.current);
      const dy = currentScrollY - lastScrollY.current;
      const velocity = (dy / dt) * 16; // normalized velocity

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(100, Math.max(0, (currentScrollY / maxScroll) * 100));

      lastScrollY.current = currentScrollY;
      lastTime.current = now;

      setScrollData({
        scrollY: currentScrollY,
        velocity,
        progress,
      });

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return scrollData;
};

/**
 * Hook to track mouse movement relative to container for 3D/depth parallax
 */
export const useMouseParallax = (strength = 15) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = null;

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = (e.clientX - centerX) / (rect.width / 2);
      const normY = (e.clientY - centerY) / (rect.height / 2);

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setOffset({
          x: Math.max(-1, Math.min(1, normX)) * strength,
          y: Math.max(-1, Math.min(1, normY)) * strength,
        });
      });
    };

    const handleMouseLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      setOffset({ x: 0, y: 0 });
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [strength]);

  return { containerRef, offset };
};

/**
 * Hook to compute parallax offset for any element relative to the viewport center
 */
export const useElementParallax = (speed = 0.2) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let ticking = false;

    const calculate = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        if (rect.top < windowHeight + 150 && rect.bottom > -150) {
          const elementCenter = rect.top + rect.height / 2;
          const viewportCenter = windowHeight / 2;
          const delta = elementCenter - viewportCenter;
          setOffset(delta * speed);
        }
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(calculate);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    calculate();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed]);

  return [ref, offset];
};

/**
 * Hook for smooth 3D tilt with dynamic light sheen/glare
 * Applies to any card to make it look ultra-attractive and tactile
 */
export const use3DTilt = ({
  maxTilt = 12,
  perspective = 1000,
  scale = 1.03,
  glare = true,
  easing = 'cubic-bezier(0.03, 0.98, 0.52, 0.99)',
} = {}) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({});

  const handleMouseMove = useCallback(
    (e) => {
      if (!cardRef.current) return;
      if (window.matchMedia('(pointer: coarse)').matches) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles (reversed for natural tilt)
      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      setTiltStyle({
        transform: `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
        transition: 'transform 0.1s ease-out',
        transformStyle: 'preserve-3d',
      });

      if (glare) {
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        setGlareStyle({
          background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 215, 0, 0.35) 0%, rgba(255, 255, 255, 0.15) 30%, transparent 70%)`,
          opacity: 1,
        });
      }
    },
    [maxTilt, perspective, scale, glare]
  );

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTiltStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: `transform 0.5s ${easing}`,
      transformStyle: 'preserve-3d',
    });
    if (glare) {
      setGlareStyle({
        opacity: 0,
        transition: 'opacity 0.5s ease-out',
      });
    }
  }, [perspective, easing, glare]);

  return {
    cardRef,
    tiltStyle,
    glareStyle,
    isHovered,
    tiltProps: {
      ref: cardRef,
      onMouseMove: handleMouseMove,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      style: tiltStyle,
    },
  };
};
