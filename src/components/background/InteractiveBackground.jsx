import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

export const InteractiveBackground = () => {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates
    const mouse = {
      x: -1000,
      y: -1000,
      radius: 170, // Interactive connection & repulsion radius
      isMoving: false,
    };

    let moveTimeout;
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isMoving = true;
      setMousePos({ x: e.clientX, y: e.clientY });

      clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => {
        mouse.isMoving = false;
      }, 2000);
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      setMousePos({ x: -1000, y: -1000 });
    };

    // Click shockwave ripples
    let shockwaves = [];
    const handleClick = (e) => {
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 5,
        maxRadius: 220,
        opacity: 0.9,
        speed: 7,
      });

      // Give surrounding particles an energetic boost
      particles.forEach((p) => {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 220 && dist > 0) {
          const force = (220 - dist) / 220;
          p.vx += (dx / dist) * force * 12;
          p.vy += (dy / dist) * force * 12;
        }
      });
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);

    const isDark = theme === 'dark';

    // Particle Count scaled to screen width
    const particleCount = Math.min(Math.floor(width / 18), 75);
    let particles = [];

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseSize = Math.random() * 2.2 + 1.2;
        this.size = this.baseSize;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.density = Math.random() * 25 + 15;
        this.baseAlpha = Math.random() * 0.4 + 0.5;
        this.alpha = this.baseAlpha;
        this.depth = Math.random() * 0.6 + 0.4; // 3D parallax depth factor
        this.pulsePhase = Math.random() * Math.PI * 2;
      }

      update(scrollVelocity) {
        // Natural floating
        this.x += this.vx * this.depth;
        this.y += this.vy * this.depth;

        // Scroll velocity parallax: particles drift vertically with scroll speed
        this.y -= scrollVelocity * 0.25 * this.depth;

        // Subtle harmonic pulse
        this.pulsePhase += 0.02;
        this.size = this.baseSize + Math.sin(this.pulsePhase) * 0.4;

        // Boundary wrap-around
        if (this.x < -20) this.x = width + 20;
        if (this.x > width + 20) this.x = -20;
        if (this.y < -20) this.y = height + 20;
        if (this.y > height + 20) this.y = -20;

        // Friction to recover from shockwaves or mouse push
        if (Math.abs(this.vx) > 0.8) this.vx *= 0.94;
        if (Math.abs(this.vy) > 0.8) this.vy *= 0.94;

        // Interactive mouse repulsion physics
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          const forceDirectionX = dx / dist;
          const forceDirectionY = dy / dist;
          
          this.x -= forceDirectionX * force * 4.5;
          this.y -= forceDirectionY * force * 4.5;
          this.alpha = Math.min(1, this.baseAlpha + 0.4);
        } else {
          if (this.alpha > this.baseAlpha) {
            this.alpha -= 0.02;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        if (isDark) {
          ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
          ctx.shadowBlur = this.size * 2;
        } else {
          ctx.fillStyle = `rgba(15, 23, 42, ${this.alpha * 0.9})`;
          ctx.shadowColor = 'rgba(79, 70, 229, 0.4)';
          ctx.shadowBlur = this.size * 1.5;
        }

        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    initParticles();

    // Connect particles with filaments & draw interactive lines to mouse
    const drawConnections = () => {
      const maxDistance = 140;

      // 1. Connect nearby particles to each other
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const opacity = (1 - dist / maxDistance) * (isDark ? 0.28 : 0.22);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = isDark
              ? `rgba(255, 255, 255, ${opacity})`
              : `rgba(15, 23, 42, ${opacity})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
            ctx.closePath();
          }
        }

        // 2. Interactive: Connect particles directly to the mouse cursor!
        if (mouse.x > 0 && mouse.y > 0) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const mouseOpacity = (1 - dist / mouse.radius) * (isDark ? 0.65 : 0.55);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = isDark
              ? `rgba(255, 255, 255, ${mouseOpacity})`
              : `rgba(79, 70, 229, ${mouseOpacity})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
            ctx.closePath();
          }
        }
      }
    };

    // Update and draw expanding click shockwaves
    const drawShockwaves = () => {
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += sw.speed;
        sw.opacity *= 0.94;

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(255, 255, 255, ${sw.opacity * 0.7})`
          : `rgba(79, 70, 229, ${sw.opacity * 0.7})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.closePath();

        if (sw.radius > sw.maxRadius || sw.opacity < 0.02) {
          shockwaves.splice(i, 1);
        }
      }
    };

    let lastScrollY = window.scrollY;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const currentScrollY = window.scrollY;
      const scrollVelocity = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      // Update and draw particles
      particles.forEach((p) => {
        p.update(scrollVelocity);
        p.draw();
      });

      // Draw connection lines between particles and to mouse
      drawConnections();

      // Draw click shockwaves
      drawShockwaves();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      clearTimeout(moveTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-300">
      {/* Interactive Cursor Spotlight Glow */}
      {mousePos.x > 0 && mousePos.y > 0 && (
        <div
          className="absolute pointer-events-none transition-transform duration-75 ease-out rounded-full blur-[90px]"
          style={{
            left: mousePos.x - 220,
            top: mousePos.y - 220,
            width: 440,
            height: 440,
            background: isDark
              ? 'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, rgba(56, 189, 248, 0.08) 40%, transparent 70%)'
              : 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(15, 23, 42, 0.06) 40%, transparent 70%)',
          }}
        />
      )}

      {/* Dynamic Hardware-Accelerated Interactive Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Swiss Architectural Precise Grid Overlay */}
      <div className="absolute inset-0 swiss-grid-pattern pointer-events-none opacity-60 dark:opacity-40" />

      {/* Floating Ambient Tech Chips in Margins */}
      <div className="hidden xl:block absolute top-[18%] left-[4%] pointer-events-none select-none">
        <div className="px-3 py-1 rounded-md text-[11px] font-mono border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 text-zinc-500 backdrop-blur-xs animate-float">
          {'{ MERN }'}
        </div>
      </div>

      <div className="hidden xl:block absolute top-[45%] right-[5%] pointer-events-none select-none">
        <div className="px-3 py-1 rounded-md text-[11px] font-mono border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 text-zinc-500 backdrop-blur-xs animate-float" style={{ animationDelay: '2s' }}>
          {'<TypeScript />'}
        </div>
      </div>

      <div className="hidden xl:block absolute top-[75%] left-[6%] pointer-events-none select-none">
        <div className="px-3 py-1 rounded-md text-[11px] font-mono border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 text-zinc-500 backdrop-blur-xs animate-float" style={{ animationDelay: '4s' }}>
          {'[ Socket.io : Real-Time ]'}
        </div>
      </div>

      <div className="hidden xl:block absolute top-[85%] right-[8%] pointer-events-none select-none">
        <div className="px-3 py-1 rounded-md text-[11px] font-mono border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 text-zinc-500 backdrop-blur-xs animate-float" style={{ animationDelay: '1.5s' }}>
          {'60 FPS Motion'}
        </div>
      </div>

      {/* Soft Edge Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.03)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.45)_100%)] pointer-events-none" />
    </div>
  );
};
