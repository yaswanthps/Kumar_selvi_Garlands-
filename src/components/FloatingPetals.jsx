import React, { useEffect, useRef } from 'react';
import './FloatingPetals.css';

/**
 * FloatingPetals: An interactive multi-depth floral particle canvas.
 * Simulates gentle drifting rose, marigold, and jasmine petals with
 * mouse breeze physics and scroll-driven parallax speed.
 */
const FloatingPetals = ({ count = 35, interactive = true }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Handle resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse tracking for floral breeze
    let mouse = { x: -1000, y: -1000, vx: 0, vy: 0 };
    let lastMouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e) => {
      mouse.vx = (e.clientX - lastMouse.x) * 0.1;
      mouse.vy = (e.clientY - lastMouse.y) * 0.1;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      lastMouse.x = e.clientX;
      lastMouse.y = e.clientY;
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Track scroll for vertical breeze
    let lastScrollY = window.scrollY;
    let scrollSpeed = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollSpeed = (currentScrollY - lastScrollY) * 0.15;
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Types of petals: Rose, Marigold, Jasmine, Gold Sparkle
    const petalColors = [
      { r: 235, g: 70, b: 85, a: 0.75, type: 'rose' },       // Rose red
      { r: 255, g: 155, b: 0, a: 0.8, type: 'marigold' },    // Marigold orange
      { r: 255, g: 215, b: 0, a: 0.85, type: 'gold' },       // Gold shimmer
      { r: 255, g: 250, b: 240, a: 0.9, type: 'jasmine' },   // Jasmine petal
      { r: 245, g: 130, b: 32, a: 0.7, type: 'marigold' },   // Deep marigold
    ];

    // Initialize particles with 3 depth layers
    const particles = [];
    for (let i = 0; i < count; i++) {
      const depth = Math.random(); // 0 (far) to 1 (near)
      const colorDef = petalColors[Math.floor(Math.random() * petalColors.length)];
      
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: depth, // determines scale, speed, and parallax
        size: 5 + depth * 14,
        speedX: (Math.random() - 0.5) * (0.6 + depth * 0.8),
        speedY: 0.5 + depth * 1.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        oscillationSpeed: 0.01 + Math.random() * 0.02,
        oscillationAmp: 1 + depth * 2.5,
        oscillationOffset: Math.random() * Math.PI * 2,
        color: colorDef,
      });
    }

    let tick = 0;

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick++;

      // Smoothly decay scroll speed
      scrollSpeed *= 0.92;
      mouse.vx *= 0.9;
      mouse.vy *= 0.9;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Wave motion
        p.rotation += p.rotSpeed;
        const waveX = Math.sin(tick * p.oscillationSpeed + p.oscillationOffset) * p.oscillationAmp;

        // Base movement + scroll parallax reaction
        p.y += p.speedY + scrollSpeed * (0.3 + p.depth * 0.8);
        p.x += p.speedX + waveX;

        // Mouse interactive repulsion / breeze
        if (interactive) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140 * (0.5 + p.depth * 0.8);

          if (dist < maxDist && dist > 0) {
            const force = (1 - dist / maxDist) * 3;
            p.x += (dx / dist) * force + mouse.vx * p.depth * 0.8;
            p.y += (dy / dist) * force + mouse.vy * p.depth * 0.8;
            p.rotation += 0.05 * (p.rotSpeed > 0 ? 1 : -1);
          }
        }

        // Wrap around borders
        if (p.y > height + 40) {
          p.y = -30;
          p.x = Math.random() * width;
        } else if (p.y < -40) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }

        if (p.x > width + 40) p.x = -20;
        else if (p.x < -40) p.x = width + 20;

        // Draw Petal with organic curve
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        const { r, g, b, a } = p.color;
        const alpha = a * (0.4 + p.depth * 0.6);

        if (p.color.type === 'gold') {
          // Golden sparkle / fairy dust
          const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 0.8);
          gradient.addColorStop(0, `rgba(255, 245, 180, ${alpha})`);
          gradient.addColorStop(0.5, `rgba(255, 215, 0, ${alpha * 0.7})`);
          gradient.addColorStop(1, `rgba(255, 180, 0, 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Curled petal shape
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.8, -p.size * 0.6,
            p.size * 0.9, p.size * 0.5,
            0, p.size
          );
          ctx.bezierCurveTo(
            -p.size * 0.9, p.size * 0.5,
            -p.size * 0.8, -p.size * 0.6,
            0, -p.size
          );
          ctx.closePath();

          // Soft petal gradient with depth shadow
          const gradient = ctx.createLinearGradient(0, -p.size, 0, p.size);
          gradient.addColorStop(0, `rgba(${r + 30 > 255 ? 255 : r + 30}, ${g + 30 > 255 ? 255 : g + 30}, ${b + 30 > 255 ? 255 : b + 30}, ${alpha})`);
          gradient.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, ${alpha * 0.85})`);
          gradient.addColorStop(1, `rgba(${r - 20 < 0 ? 0 : r - 20}, ${g - 20 < 0 ? 0 : g - 20}, ${b - 20 < 0 ? 0 : b - 20}, ${alpha * 0.6})`);

          ctx.fillStyle = gradient;
          ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${p.depth * 0.35})`;
          ctx.shadowBlur = p.depth * 8;
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, [count, interactive]);

  return <canvas ref={canvasRef} className="floating-petals-canvas" aria-hidden="true" />;
};

export default FloatingPetals;
