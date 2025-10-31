import React, { useState, useRef, useEffect } from 'react';
import { Download, Play, Pause, RefreshCw } from 'lucide-react';
import "./index.css"

const ParticleFXDesigner = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const [config, setConfig] = useState({
    preset: 'jetskiWake',
    particleCount: 30,
    lifetime: 60,
    speed: 2,
    spread: 80,
    size: 15,
    sizeVariation: 8,
    opacity: 0.7,
    gravity: 0.1,
    randomSeed: 12345,
    color1: '#ffffff',
    color2: '#4a9eff',
    color3: '#001a33',
    trailLength: 5,
    turbulence: 0.3,
    // Advanced physics
    vortexStrength: 0,
    vortexRadius: 150,
    windX: 0,
    windY: 0,
    drag: 0.98,
    flicker: 0,
    glow: 0,
    // Shape controls
    emitterShape: 'point', // point, line, circle
    emitterSize: 100,
    // Behavior
    fadeIn: 0.2,
    fadeOut: 0.3,
    scaleOverLife: 'grow-shrink', // constant, grow, shrink, grow-shrink
    // Lightning specific
    branchProbability: 0.3,
    segmentLength: 15,
    jitter: 10
  });

  const presets = {
    jetskiWake: {
      name: 'Jetski Wake',
      particleCount: 30,
      lifetime: 60,
      speed: 2,
      spread: 80,
      size: 15,
      sizeVariation: 8,
      opacity: 0.7,
      gravity: 0.1,
      color1: '#ffffff',
      color2: '#4a9eff',
      color3: '#001a33',
      trailLength: 5,
      turbulence: 0.3,
      vortexStrength: 0,
      windX: 0,
      windY: 0,
      drag: 0.98,
      flicker: 0,
      glow: 0,
      emitterShape: 'point',
      emitterSize: 100,
      fadeIn: 0.2,
      fadeOut: 0.3,
      scaleOverLife: 'grow-shrink',
      branchProbability: 0.3,
      segmentLength: 15,
      jitter: 10
    },
    vortex: {
      name: 'Vortex/Hurricane',
      particleCount: 60,
      lifetime: 90,
      speed: 0.5,
      spread: 360,
      size: 8,
      sizeVariation: 4,
      opacity: 0.6,
      gravity: -0.02,
      color1: '#4a9eff',
      color2: '#ffffff',
      color3: '#001f3f',
      trailLength: 8,
      turbulence: 0.2,
      vortexStrength: 0.15,
      vortexRadius: 120,
      windX: 0,
      windY: -0.5,
      drag: 0.995,
      flicker: 0,
      glow: 0.3,
      emitterShape: 'circle',
      emitterSize: 200,
      fadeIn: 0.3,
      fadeOut: 0.4,
      scaleOverLife: 'constant',
      branchProbability: 0.3,
      segmentLength: 15,
      jitter: 10
    },
    waterfall: {
      name: 'Waterfall',
      particleCount: 80,
      lifetime: 70,
      speed: 1,
      spread: 30,
      size: 10,
      sizeVariation: 5,
      opacity: 0.7,
      gravity: 0.25,
      color1: '#a8e6ff',
      color2: '#ffffff',
      color3: '#4a9eff',
      trailLength: 6,
      turbulence: 0.15,
      vortexStrength: 0,
      windX: 0,
      windY: 0,
      drag: 0.99,
      flicker: 0,
      glow: 0,
      emitterShape: 'line',
      emitterSize: 200,
      fadeIn: 0.1,
      fadeOut: 0.4,
      scaleOverLife: 'constant',
      branchProbability: 0.3,
      segmentLength: 15,
      jitter: 10
    },
    fire: {
      name: 'Fire',
      particleCount: 50,
      lifetime: 50,
      speed: 2,
      spread: 60,
      size: 25,
      sizeVariation: 12,
      opacity: 0.8,
      gravity: -0.15,
      color1: '#ff4500',
      color2: '#ffed4e',
      color3: '#ff0000',
      trailLength: 3,
      turbulence: 0.4,
      vortexStrength: 0,
      windX: 0,
      windY: -0.3,
      drag: 0.96,
      flicker: 0.3,
      glow: 0.5,
      emitterShape: 'line',
      emitterSize: 120,
      fadeIn: 0.1,
      fadeOut: 0.5,
      scaleOverLife: 'grow-shrink',
      branchProbability: 0.3,
      segmentLength: 15,
      jitter: 10
    },
    fireSmoke: {
      name: 'Fire with Smoke',
      particleCount: 70,
      lifetime: 80,
      speed: 1.5,
      spread: 70,
      size: 30,
      sizeVariation: 15,
      opacity: 0.6,
      gravity: -0.12,
      color1: '#ff4500',
      color2: '#666666',
      color3: '#333333',
      trailLength: 2,
      turbulence: 0.5,
      vortexStrength: 0.05,
      windX: 0.2,
      windY: -0.2,
      drag: 0.97,
      flicker: 0.25,
      glow: 0.3,
      emitterShape: 'circle',
      emitterSize: 80,
      fadeIn: 0.15,
      fadeOut: 0.6,
      scaleOverLife: 'grow',
      branchProbability: 0.3,
      segmentLength: 15,
      jitter: 10
    },
    lightning: {
      name: 'Lightning',
      particleCount: 8,
      lifetime: 12,
      speed: 8,
      spread: 20,
      size: 4,
      sizeVariation: 2,
      opacity: 1,
      gravity: 0,
      color1: '#ffffff',
      color2: '#a8e6ff',
      color3: '#4a9eff',
      trailLength: 0,
      turbulence: 0,
      vortexStrength: 0,
      windX: 0,
      windY: 0,
      drag: 1,
      flicker: 0.8,
      glow: 1,
      emitterShape: 'point',
      emitterSize: 100,
      fadeIn: 0,
      fadeOut: 0.9,
      scaleOverLife: 'constant',
      branchProbability: 0.3,
      segmentLength: 15,
      jitter: 10
    },
    explosion: {
      name: 'Explosion',
      particleCount: 50,
      lifetime: 45,
      speed: 5,
      spread: 360,
      size: 20,
      sizeVariation: 12,
      opacity: 0.9,
      gravity: 0.05,
      color1: '#ff6b00',
      color2: '#ffed4e',
      color3: '#ff0000',
      trailLength: 3,
      turbulence: 0.1,
      vortexStrength: 0,
      windX: 0,
      windY: 0,
      drag: 0.95,
      flicker: 0.2,
      glow: 0.6,
      emitterShape: 'point',
      emitterSize: 100,
      fadeIn: 0,
      fadeOut: 0.7,
      scaleOverLife: 'grow-shrink',
      branchProbability: 0.3,
      segmentLength: 15,
      jitter: 10
    },
    meteor: {
      name: 'Meteor Streak',
      particleCount: 15,
      lifetime: 80,
      speed: 6,
      spread: 15,
      size: 25,
      sizeVariation: 10,
      opacity: 0.85,
      gravity: 0.02,
      color1: '#ff4500',
      color2: '#ffd700',
      color3: '#ff6b00',
      trailLength: 12,
      turbulence: 0.05,
      vortexStrength: 0,
      windX: 0,
      windY: 0,
      drag: 0.99,
      flicker: 0.1,
      glow: 0.4,
      emitterShape: 'point',
      emitterSize: 100,
      fadeIn: 0,
      fadeOut: 0.3,
      scaleOverLife: 'constant',
      branchProbability: 0.3,
      segmentLength: 15,
      jitter: 10
    }
  };

  class SeededRandom {
    constructor(seed) {
      this.seed = seed;
    }

    next() {
      this.seed = (this.seed * 9301 + 49297) % 233280;
      return this.seed / 233280;
    }
  }

  const updateConfig = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const loadPreset = (presetKey) => {
    setConfig(prev => ({ ...prev, ...presets[presetKey], preset: presetKey }));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width = 800;
    const height = canvas.height = 600;

    let frame = 0;
    const totalFrames = config.lifetime;
    let particles = [];

    const initParticles = () => {
      const rng = new SeededRandom(config.randomSeed);
      particles = [];

      for (let i = 0; i < config.particleCount; i++) {
        const birthFrame = Math.floor((i / config.particleCount) * totalFrames);

        // Emitter shape positioning
        let emitX = 0, emitY = 0;
        if (config.emitterShape === 'line') {
          emitX = (rng.next() - 0.5) * config.emitterSize;
          emitY = 0;
        } else if (config.emitterShape === 'circle') {
          const angle = rng.next() * Math.PI * 2;
          const radius = rng.next() * config.emitterSize * 0.5;
          emitX = Math.cos(angle) * radius;
          emitY = Math.sin(angle) * radius;
        }

        particles.push({
          birthFrame,
          id: i,
          emitX,
          emitY,
          randAngle: rng.next(),
          randSpeed: rng.next(),
          randSize: rng.next(),
          randTurbulence: [rng.next(), rng.next(), rng.next()],
          randColor: rng.next(),
          randFlicker: rng.next(),
          // Lightning specific
          segments: [],
          needsRegen: true
        });
      }
    };

    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 255, g: 255, b: 255 };
    };

    const interpolateColor = (color1, color2, color3, factor) => {
      const c1 = hexToRgb(color1);
      const c2 = hexToRgb(color2);
      const c3 = hexToRgb(color3);

      if (factor < 0.5) {
        const f = factor * 2;
        return {
          r: Math.round(c1.r + (c2.r - c1.r) * f),
          g: Math.round(c1.g + (c2.g - c1.g) * f),
          b: Math.round(c1.b + (c2.b - c1.b) * f)
        };
      } else {
        const f = (factor - 0.5) * 2;
        return {
          r: Math.round(c2.r + (c3.r - c2.r) * f),
          g: Math.round(c2.g + (c3.g - c2.g) * f),
          b: Math.round(c2.b + (c3.b - c2.b) * f)
        };
      }
    };

    const generateLightningSegments = (p, startX, startY, targetX, targetY, rng) => {
      const segments = [];
      let currentX = startX;
      let currentY = startY;

      const dx = targetX - startX;
      const dy = targetY - startY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const steps = Math.floor(distance / config.segmentLength);

      for (let i = 0; i < steps; i++) {
        const progress = i / steps;
        const nextX = startX + dx * progress + (rng.next() - 0.5) * config.jitter;
        const nextY = startY + dy * progress + (rng.next() - 0.5) * config.jitter;

        segments.push({ x1: currentX, y1: currentY, x2: nextX, y2: nextY });

        // Random branching
        if (rng.next() < config.branchProbability && i > 2 && i < steps - 2) {
          const branchAngle = (rng.next() - 0.5) * Math.PI * 0.5;
          const branchLength = distance * (0.2 + rng.next() * 0.3);
          const branchX = currentX + Math.cos(branchAngle) * branchLength;
          const branchY = currentY + Math.sin(branchAngle) * branchLength;

          const branchSteps = Math.floor(branchLength / config.segmentLength);
          let bx = currentX, by = currentY;
          for (let j = 0; j < branchSteps; j++) {
            const bp = j / branchSteps;
            const nbx = currentX + (branchX - currentX) * bp + (rng.next() - 0.5) * config.jitter * 0.5;
            const nby = currentY + (branchY - currentY) * bp + (rng.next() - 0.5) * config.jitter * 0.5;
            segments.push({ x1: bx, y1: by, x2: nbx, y2: nby, isBranch: true });
            bx = nbx;
            by = nby;
          }
        }

        currentX = nextX;
        currentY = nextY;
      }

      segments.push({ x1: currentX, y1: currentY, x2: targetX, y2: targetY });
      return segments;
    };

    const drawLightning = (p, age) => {
      const progress = age / totalFrames;

      if (p.needsRegen || age === 0) {
        const rng = new SeededRandom(config.randomSeed + p.id * 1000 + Math.floor(age / 3));
        const angle = (p.randAngle - 0.5) * config.spread * (Math.PI / 180);
        const dist = config.speed * 30;
        const targetX = width / 2 + p.emitX + Math.cos(angle) * dist;
        const targetY = height / 2 + p.emitY + Math.sin(angle) * dist;
        p.segments = generateLightningSegments(p, width / 2 + p.emitX, height / 2 + p.emitY, targetX, targetY, rng);
        p.needsRegen = false;
      }

      // Flicker and fade
      const flickerAmount = 1 - config.flicker * (p.randFlicker * 0.5);
      let alpha = config.opacity * flickerAmount;

      if (progress < config.fadeIn) {
        alpha *= progress / config.fadeIn;
      }
      if (progress > 1 - config.fadeOut) {
        alpha *= (1 - progress) / config.fadeOut;
      }

      const color = interpolateColor(config.color1, config.color2, config.color3, progress);

      // Draw lightning bolts
      p.segments.forEach(seg => {
        const width = seg.isBranch ? config.size * 0.5 : config.size;

        if (config.glow > 0) {
          ctx.globalAlpha = alpha * 0.3;
          ctx.strokeStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
          ctx.lineWidth = width * (1 + config.glow * 3);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();

        // Core bright line
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = `rgb(255, 255, 255)`;
        ctx.lineWidth = width * 0.3;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();
      });
    };

    const drawParticle = (p, age) => {
      const progress = age / totalFrames;

      // Initial velocity
      const angle = (p.randAngle - 0.5) * config.spread * (Math.PI / 180);
      const speedMult = 0.5 + p.randSpeed * 1.5;
      let velX = Math.cos(angle) * config.speed * speedMult;
      let velY = Math.sin(angle) * config.speed * speedMult;

      // Physics simulation
      let x = width / 2 + p.emitX;
      let y = height / 2 + p.emitY;

      for (let t = 0; t < age; t++) {
        // Apply forces
        velX += config.windX;
        velY += config.windY + config.gravity;

        // Vortex force
        if (config.vortexStrength !== 0) {
          const centerX = width / 2;
          const centerY = height / 2;
          const dx = x - centerX;
          const dy = y - centerY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < config.vortexRadius && dist > 1) {
            const force = config.vortexStrength * (1 - dist / config.vortexRadius);
            // Tangential force (perpendicular to radius)
            velX += -dy / dist * force;
            velY += dx / dist * force;
            // Inward spiral
            velX += -dx / dist * force * 0.1;
            velY += -dy / dist * force * 0.1;
          }
        }

        // Turbulence
        const turbX = Math.sin(t * 0.1 + p.randTurbulence[0] * 10) * config.turbulence;
        const turbY = Math.cos(t * 0.15 + p.randTurbulence[1] * 10) * config.turbulence;
        velX += turbX;
        velY += turbY;

        // Drag
        velX *= config.drag;
        velY *= config.drag;

        // Update position
        x += velX;
        y += velY;
      }

      // Size evolution based on scaleOverLife
      let sizeProgress = 1;
      if (config.scaleOverLife === 'grow') {
        sizeProgress = progress;
      } else if (config.scaleOverLife === 'shrink') {
        sizeProgress = 1 - progress;
      } else if (config.scaleOverLife === 'grow-shrink') {
        sizeProgress = Math.sin(progress * Math.PI);
      }
      const size = (config.size + (p.randSize - 0.5) * config.sizeVariation) * sizeProgress;

      // Opacity with fade in/out and flicker
      const flickerAmount = 1 - config.flicker * Math.abs(Math.sin(age * 0.5 + p.randFlicker * 100) * 0.5);
      let alpha = config.opacity * flickerAmount;

      if (progress < config.fadeIn) {
        alpha *= progress / config.fadeIn;
      }
      if (progress > 1 - config.fadeOut) {
        alpha *= (1 - progress) / config.fadeOut;
      }

      // Color interpolation through 3 colors
      const colorProgress = progress;
      const color = interpolateColor(config.color1, config.color2, config.color3, colorProgress);

      // Draw glow
      if (config.glow > 0) {
        ctx.globalAlpha = alpha * config.glow * 0.3;
        const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, size * (1 + config.glow * 2));
        glowGradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 1)`);
        glowGradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(x, y, size * (1 + config.glow * 2), 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw particle
      ctx.globalAlpha = alpha;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 1)`);
      gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, 0.5)`);
      gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();

      // Draw trail
      if (config.trailLength > 0) {
        for (let t = 1; t <= config.trailLength; t++) {
          const trailAge = age - t * 2;
          if (trailAge < 0) continue;

          // Recalculate trail position
          let tx = width / 2 + p.emitX;
          let ty = height / 2 + p.emitY;
          let tvx = Math.cos(angle) * config.speed * speedMult;
          let tvy = Math.sin(angle) * config.speed * speedMult;

          for (let tt = 0; tt < trailAge; tt++) {
            tvx += config.windX;
            tvy += config.windY + config.gravity;

            if (config.vortexStrength !== 0) {
              const dx = tx - width / 2;
              const dy = ty - height / 2;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < config.vortexRadius && dist > 1) {
                const force = config.vortexStrength * (1 - dist / config.vortexRadius);
                tvx += -dy / dist * force;
                tvy += dx / dist * force;
                tvx += -dx / dist * force * 0.1;
                tvy += -dy / dist * force * 0.1;
              }
            }

            const tturbX = Math.sin(tt * 0.1 + p.randTurbulence[0] * 10) * config.turbulence;
            const tturbY = Math.cos(tt * 0.15 + p.randTurbulence[1] * 10) * config.turbulence;
            tvx += tturbX;
            tvy += tturbY;
            tvx *= config.drag;
            tvy *= config.drag;
            tx += tvx;
            ty += tvy;
          }

          const trailSize = size * (1 - t / config.trailLength) * 0.6;
          const trailAlpha = alpha * (1 - t / config.trailLength) * 0.5;

          ctx.globalAlpha = trailAlpha;
          ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 1)`;
          ctx.beginPath();
          ctx.arc(tx, ty, trailSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        const age = (frame - p.birthFrame + totalFrames) % totalFrames;
        if (age >= 0 && age < totalFrames) {
          if (config.preset === 'lightning') {
            drawLightning(p, age);
          } else {
            drawParticle(p, age);
          }
        }
      });

      frame = (frame + 1) % totalFrames;

      if (isPlaying) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    initParticles();
    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [config, isPlaying]);

  const exportSpriteSheet = async () => {
    setIsExporting(true);
    setExportProgress(0);

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    const totalFrames = config.lifetime;
    const frames = [];

    const rng = new SeededRandom(config.randomSeed);
    const particles = [];

    for (let i = 0; i < config.particleCount; i++) {
      const birthFrame = Math.floor((i / config.particleCount) * totalFrames);
      let emitX = 0, emitY = 0;

      if (config.emitterShape === 'line') {
        emitX = (rng.next() - 0.5) * config.emitterSize;
        emitY = 0;
      } else if (config.emitterShape === 'circle') {
        const angle = rng.next() * Math.PI * 2;
        const radius = rng.next() * config.emitterSize * 0.5;
        emitX = Math.cos(angle) * radius;
        emitY = Math.sin(angle) * radius;
      }

      particles.push({
        birthFrame,
        id: i,
        emitX,
        emitY,
        randAngle: rng.next(),
        randSpeed: rng.next(),
        randSize: rng.next(),
        randTurbulence: [rng.next(), rng.next(), rng.next()],
        randColor: rng.next(),
        randFlicker: rng.next(),
        segments: [],
        needsRegen: true
      });
    }

    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 255, g: 255, b: 255 };
    };

    const interpolateColor = (color1, color2, color3, factor) => {
      const c1 = hexToRgb(color1);
      const c2 = hexToRgb(color2);
      const c3 = hexToRgb(color3);
      if (factor < 0.5) {
        const f = factor * 2;
        return {
          r: Math.round(c1.r + (c2.r - c1.r) * f),
          g: Math.round(c1.g + (c2.g - c1.g) * f),
          b: Math.round(c1.b + (c2.b - c1.b) * f)
        };
      } else {
        const f = (factor - 0.5) * 2;
        return {
          r: Math.round(c2.r + (c3.r - c2.r) * f),
          g: Math.round(c2.g + (c3.g - c2.g) * f),
          b: Math.round(c2.b + (c3.b - c2.b) * f)
        };
      }
    };

    // Render each frame
    for (let frameNum = 0; frameNum < totalFrames; frameNum++) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        const age = (frameNum - p.birthFrame + totalFrames) % totalFrames;
        if (age >= 0 && age < totalFrames) {
          const progress = age / totalFrames;
          const angle = (p.randAngle - 0.5) * config.spread * (Math.PI / 180);
          const speedMult = 0.5 + p.randSpeed * 1.5;

          let x = canvas.width / 2 + p.emitX;
          let y = canvas.height / 2 + p.emitY;
          let velX = Math.cos(angle) * config.speed * speedMult;
          let velY = Math.sin(angle) * config.speed * speedMult;

          for (let t = 0; t < age; t++) {
            velX += config.windX;
            velY += config.windY + config.gravity;

            if (config.vortexStrength !== 0) {
              const dx = x - canvas.width / 2;
              const dy = y - canvas.height / 2;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < config.vortexRadius && dist > 1) {
                const force = config.vortexStrength * (1 - dist / config.vortexRadius);
                velX += -dy / dist * force;
                velY += dx / dist * force;
                velX += -dx / dist * force * 0.1;
                velY += -dy / dist * force * 0.1;
              }
            }

            const turbX = Math.sin(t * 0.1 + p.randTurbulence[0] * 10) * config.turbulence;
            const turbY = Math.cos(t * 0.15 + p.randTurbulence[1] * 10) * config.turbulence;
            velX += turbX;
            velY += turbY;
            velX *= config.drag;
            velY *= config.drag;
            x += velX;
            y += velY;
          }

          let sizeProgress = 1;
          if (config.scaleOverLife === 'grow') sizeProgress = progress;
          else if (config.scaleOverLife === 'shrink') sizeProgress = 1 - progress;
          else if (config.scaleOverLife === 'grow-shrink') sizeProgress = Math.sin(progress * Math.PI);

          const size = (config.size + (p.randSize - 0.5) * config.sizeVariation) * sizeProgress;
          const flickerAmount = 1 - config.flicker * Math.abs(Math.sin(age * 0.5 + p.randFlicker * 100) * 0.5);
          let alpha = config.opacity * flickerAmount;

          if (progress < config.fadeIn) alpha *= progress / config.fadeIn;
          if (progress > 1 - config.fadeOut) alpha *= (1 - progress) / config.fadeOut;

          const color = interpolateColor(config.color1, config.color2, config.color3, progress);

          // Draw glow
          if (config.glow > 0) {
            ctx.globalAlpha = alpha * config.glow * 0.3;
            const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, size * (1 + config.glow * 2));
            glowGradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 1)`);
            glowGradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
            ctx.fillStyle = glowGradient;
            ctx.beginPath();
            ctx.arc(x, y, size * (1 + config.glow * 2), 0, Math.PI * 2);
            ctx.fill();
          }

          // Draw main particle
          ctx.globalAlpha = alpha;
          const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
          gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 1)`);
          gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, 0.5)`);
          gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();

          // Draw trail
          if (config.trailLength > 0) {
            for (let tl = 1; tl <= config.trailLength; tl++) {
              const trailAge = age - tl * 2;
              if (trailAge < 0) continue;

              let tx = canvas.width / 2 + p.emitX;
              let ty = canvas.height / 2 + p.emitY;
              let tvx = Math.cos(angle) * config.speed * speedMult;
              let tvy = Math.sin(angle) * config.speed * speedMult;

              for (let tt = 0; tt < trailAge; tt++) {
                tvx += config.windX;
                tvy += config.windY + config.gravity;

                if (config.vortexStrength !== 0) {
                  const dx = tx - canvas.width / 2;
                  const dy = ty - canvas.height / 2;
                  const dist = Math.sqrt(dx * dx + dy * dy);
                  if (dist < config.vortexRadius && dist > 1) {
                    const force = config.vortexStrength * (1 - dist / config.vortexRadius);
                    tvx += -dy / dist * force;
                    tvy += dx / dist * force;
                    tvx += -dx / dist * force * 0.1;
                    tvy += -dy / dist * force * 0.1;
                  }
                }

                const tturbX = Math.sin(tt * 0.1 + p.randTurbulence[0] * 10) * config.turbulence;
                const tturbY = Math.cos(tt * 0.15 + p.randTurbulence[1] * 10) * config.turbulence;
                tvx += tturbX;
                tvy += tturbY;
                tvx *= config.drag;
                tvy *= config.drag;
                tx += tvx;
                ty += tvy;
              }

              const trailSize = size * (1 - tl / config.trailLength) * 0.6;
              const trailAlpha = alpha * (1 - tl / config.trailLength) * 0.5;

              ctx.globalAlpha = trailAlpha;
              ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 1)`;
              ctx.beginPath();
              ctx.arc(tx, ty, trailSize, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      });

      frames.push(canvas.toDataURL('image/png'));
      setExportProgress(Math.round((frameNum + 1) / totalFrames * 100));
      await new Promise(resolve => setTimeout(resolve, 0));
    }

    // Download all frames
    for (let i = 0; i < frames.length; i++) {
      const link = document.createElement('a');
      link.download = `frame_${String(i).padStart(4, '0')}.png`;
      link.href = frames[i];
      link.click();
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    setIsExporting(false);
    setExportProgress(0);
  };

  return (
    <div className="w-full h-screen bg-gray-900 text-white flex gap-4 p-4 overflow-hidden">
      <div className="flex-1 flex flex-col min-w-0">
        <div className="bg-black rounded-lg p-4 mb-4 flex-shrink-0">
          <canvas ref={canvasRef} className="w-full" />
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded"
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>

          <button
            onClick={() => updateConfig('randomSeed', Math.floor(Math.random() * 999999))}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded"
          >
            <RefreshCw size={16} />
            New Seed
          </button>

          <button
            onClick={exportSpriteSheet}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded disabled:opacity-50"
          >
            <Download size={16} />
            {isExporting ? `Exporting ${exportProgress}%` : 'Export Frames'}
          </button>
        </div>
      </div>

      <div className="w-80 bg-gray-800 rounded-lg p-4 overflow-y-auto flex-shrink-0">
        <h2 className="text-xl font-bold mb-4">Effect Designer</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Preset</label>
          <select
            value={config.preset}
            onChange={(e) => loadPreset(e.target.value)}
            className="w-full px-3 py-2 bg-gray-700 rounded text-sm"
          >
            {Object.entries(presets).map(([key, preset]) => (
              <option key={key} value={key}>{preset.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-3 text-sm">
          <div>
            <label className="block mb-1">Particles: {config.particleCount}</label>
            <input type="range" min="5" max="100" value={config.particleCount}
              onChange={(e) => updateConfig('particleCount', parseInt(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Lifetime: {config.lifetime}</label>
            <input type="range" min="12" max="120" value={config.lifetime}
              onChange={(e) => updateConfig('lifetime', parseInt(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Speed: {config.speed.toFixed(1)}</label>
            <input type="range" min="0.5" max="10" step="0.1" value={config.speed}
              onChange={(e) => updateConfig('speed', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Spread: {config.spread}°</label>
            <input type="range" min="0" max="360" value={config.spread}
              onChange={(e) => updateConfig('spread', parseInt(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Size: {config.size}</label>
            <input type="range" min="2" max="50" value={config.size}
              onChange={(e) => updateConfig('size', parseInt(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Size Variation: {config.sizeVariation}</label>
            <input type="range" min="0" max="30" value={config.sizeVariation}
              onChange={(e) => updateConfig('sizeVariation', parseInt(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Opacity: {config.opacity.toFixed(2)}</label>
            <input type="range" min="0.1" max="1" step="0.05" value={config.opacity}
              onChange={(e) => updateConfig('opacity', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Gravity: {config.gravity.toFixed(2)}</label>
            <input type="range" min="-0.3" max="0.3" step="0.01" value={config.gravity}
              onChange={(e) => updateConfig('gravity', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Trail: {config.trailLength}</label>
            <input type="range" min="0" max="15" value={config.trailLength}
              onChange={(e) => updateConfig('trailLength', parseInt(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Turbulence: {config.turbulence.toFixed(2)}</label>
            <input type="range" min="0" max="1" step="0.05" value={config.turbulence}
              onChange={(e) => updateConfig('turbulence', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <hr className="border-gray-600 my-3" />
          <h3 className="font-semibold text-base">Advanced Physics</h3>

          <div>
            <label className="block mb-1">Vortex Strength: {config.vortexStrength.toFixed(2)}</label>
            <input type="range" min="0" max="0.5" step="0.01" value={config.vortexStrength}
              onChange={(e) => updateConfig('vortexStrength', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Vortex Radius: {config.vortexRadius}</label>
            <input type="range" min="50" max="300" value={config.vortexRadius}
              onChange={(e) => updateConfig('vortexRadius', parseInt(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Wind X: {config.windX.toFixed(2)}</label>
            <input type="range" min="-1" max="1" step="0.05" value={config.windX}
              onChange={(e) => updateConfig('windX', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Wind Y: {config.windY.toFixed(2)}</label>
            <input type="range" min="-1" max="1" step="0.05" value={config.windY}
              onChange={(e) => updateConfig('windY', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Drag: {config.drag.toFixed(3)}</label>
            <input type="range" min="0.9" max="1" step="0.005" value={config.drag}
              onChange={(e) => updateConfig('drag', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Flicker: {config.flicker.toFixed(2)}</label>
            <input type="range" min="0" max="1" step="0.05" value={config.flicker}
              onChange={(e) => updateConfig('flicker', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Glow: {config.glow.toFixed(2)}</label>
            <input type="range" min="0" max="1" step="0.05" value={config.glow}
              onChange={(e) => updateConfig('glow', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <hr className="border-gray-600 my-3" />
          <h3 className="font-semibold text-base">Emitter Shape</h3>

          <div>
            <label className="block mb-1">Shape</label>
            <select
              value={config.emitterShape}
              onChange={(e) => updateConfig('emitterShape', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 rounded"
            >
              <option value="point">Point</option>
              <option value="line">Line</option>
              <option value="circle">Circle</option>
            </select>
          </div>

          <div>
            <label className="block mb-1">Emitter Size: {config.emitterSize}</label>
            <input type="range" min="10" max="300" value={config.emitterSize}
              onChange={(e) => updateConfig('emitterSize', parseInt(e.target.value))}
              className="w-full" />
          </div>

          <hr className="border-gray-600 my-3" />
          <h3 className="font-semibold text-base">Behavior</h3>

          <div>
            <label className="block mb-1">Fade In: {config.fadeIn.toFixed(2)}</label>
            <input type="range" min="0" max="0.5" step="0.05" value={config.fadeIn}
              onChange={(e) => updateConfig('fadeIn', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Fade Out: {config.fadeOut.toFixed(2)}</label>
            <input type="range" min="0" max="0.9" step="0.05" value={config.fadeOut}
              onChange={(e) => updateConfig('fadeOut', parseFloat(e.target.value))}
              className="w-full" />
          </div>

          <div>
            <label className="block mb-1">Scale Over Life</label>
            <select
              value={config.scaleOverLife}
              onChange={(e) => updateConfig('scaleOverLife', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 rounded"
            >
              <option value="constant">Constant</option>
              <option value="grow">Grow</option>
              <option value="shrink">Shrink</option>
              <option value="grow-shrink">Grow then Shrink</option>
            </select>
          </div>

          {config.preset === 'lightning' && (
            <>
              <hr className="border-gray-600 my-3" />
              <h3 className="font-semibold text-base">Lightning</h3>

              <div>
                <label className="block mb-1">Branch Probability: {config.branchProbability.toFixed(2)}</label>
                <input type="range" min="0" max="0.8" step="0.05" value={config.branchProbability}
                  onChange={(e) => updateConfig('branchProbability', parseFloat(e.target.value))}
                  className="w-full" />
              </div>

              <div>
                <label className="block mb-1">Segment Length: {config.segmentLength}</label>
                <input type="range" min="5" max="30" value={config.segmentLength}
                  onChange={(e) => updateConfig('segmentLength', parseInt(e.target.value))}
                  className="w-full" />
              </div>

              <div>
                <label className="block mb-1">Jitter: {config.jitter}</label>
                <input type="range" min="0" max="30" value={config.jitter}
                  onChange={(e) => updateConfig('jitter', parseInt(e.target.value))}
                  className="w-full" />
              </div>
            </>
          )}

          <hr className="border-gray-600 my-3" />
          <h3 className="font-semibold text-base">Colors</h3>

          <div>
            <label className="block mb-1">Color 1 (Start)</label>
            <input type="color" value={config.color1}
              onChange={(e) => updateConfig('color1', e.target.value)}
              className="w-full h-10 rounded" />
          </div>

          <div>
            <label className="block mb-1">Color 2 (Middle)</label>
            <input type="color" value={config.color2}
              onChange={(e) => updateConfig('color2', e.target.value)}
              className="w-full h-10 rounded" />
          </div>

          <div>
            <label className="block mb-1">Color 3 (End)</label>
            <input type="color" value={config.color3}
              onChange={(e) => updateConfig('color3', e.target.value)}
              className="w-full h-10 rounded" />
          </div>

          <hr className="border-gray-600 my-3" />

          <div>
            <label className="block mb-1">Random Seed: {config.randomSeed}</label>
            <input type="number" value={config.randomSeed}
              onChange={(e) => updateConfig('randomSeed', parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-gray-700 rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}
export default ParticleFXDesigner