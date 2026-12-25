import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Flame, Sparkles, TrendingUp, Users } from 'lucide-react';
import { School } from '../types/carnaval';
import { VenueEconomyService } from '../services/venueEconomyService';

interface DesfileVenueSceneCanvasProps {
  school: School;
  year: number;
  minute: number;
  duration: number;
  isPlaying: boolean;
  isFinished: boolean;
  currentSector: string;
  checkpoints: string[];
  crowdEnergy: number;
  highlightedMoments: number;
  latestEventLabel?: string;
  onTriggerCrowdMoment: () => void;
  onTriggerSponsorMoment: () => void;
  onInspect3DFloats: () => void;
}

interface CanvasParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  rotation: number;
  vRot: number;
}

interface RippleWave {
  progress: number; // 0 -> 1
  color: string;
  kind: 'crowd' | 'spotlight';
}

function normalizeHex(color: string | undefined, fallback: string): string {
  if (!color || typeof color !== 'string') return fallback;
  const trimmed = color.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed) || /^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

export const DesfileVenueSceneCanvas: React.FC<DesfileVenueSceneCanvasProps> = ({
  school,
  year,
  minute,
  duration,
  isPlaying,
  isFinished,
  currentSector,
  checkpoints,
  crowdEnergy,
  highlightedMoments,
  latestEventLabel,
  onTriggerCrowdMoment,
  onTriggerSponsorMoment,
  onInspect3DFloats
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<CanvasParticle[]>([]);
  const wavesRef = useRef<RippleWave[]>([]);
  const spotlightFlashRef = useRef<number>(0);
  const crowdPulseRef = useRef<number>(0);

  const [crowdCooldown, setCrowdCooldown] = useState(false);
  const [sponsorCooldown, setSponsorCooldown] = useState(false);

  const venueProfile = useMemo(
    () => VenueEconomyService.getVenueProfile(school.division),
    [school.division]
  );

  const projectedImpact = useMemo(
    () =>
      VenueEconomyService.computePostParadeVenueImpact(school, {
        crowdEnergy,
        highlightedMoments,
        timeStatus: 'regular'
      }),
    [school, crowdEnergy, highlightedMoments]
  );

  const isSapucai = venueProfile.venueId === 'sapucai';
  const progress = Math.max(0, Math.min(1, minute / Math.max(1, duration)));

  const primaryColor = normalizeHex(school.colors?.primary, isSapucai ? '#f59e0b' : '#a855f7');
  const secondaryColor = normalizeHex(school.colors?.secondary, '#f8fafc');

  // Spawn celebratory particles on canvas
  const spawnVisualBurst = (kind: 'crowd' | 'spotlight') => {
    const canvas = canvasRef.current;
    const width = canvas ? canvas.clientWidth : 900;
    const height = canvas ? canvas.clientHeight : 320;
    const palette =
      kind === 'crowd'
        ? [primaryColor, secondaryColor, '#fbbf24', '#34d399', '#f472b6']
        : ['#fef08a', '#f59e0b', '#ffffff', primaryColor];

    const count = kind === 'crowd' ? 38 : 24;
    for (let i = 0; i < count; i++) {
      const originX =
        kind === 'crowd'
          ? width * (0.12 + Math.random() * 0.76)
          : width * (0.28 + Math.random() * 0.44);
      const originY =
        kind === 'crowd'
          ? height * (0.35 + Math.random() * 0.25)
          : height * (0.16 + Math.random() * 0.28);
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: (Math.random() - 0.5) * (kind === 'crowd' ? 110 : 75),
        vy: -(40 + Math.random() * 95),
        size: 3 + Math.random() * 4.5,
        color: palette[i % palette.length],
        life: 0,
        maxLife: 1.1 + Math.random() * 0.9,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 9
      });
    }

    wavesRef.current.push({
      progress: 0,
      color: kind === 'crowd' ? primaryColor : '#fbbf24',
      kind
    });

    if (kind === 'crowd') {
      crowdPulseRef.current = 1;
    } else {
      spotlightFlashRef.current = 1;
    }
  };

  const handleCrowdClick = () => {
    if (isFinished || crowdCooldown) return;
    onTriggerCrowdMoment();
    spawnVisualBurst('crowd');
    setCrowdCooldown(true);
    window.setTimeout(() => setCrowdCooldown(false), 2600);
  };

  const handleSponsorClick = () => {
    if (isFinished || sponsorCooldown) return;
    onTriggerSponsorMoment();
    spawnVisualBurst('spotlight');
    setSponsorCooldown(true);
    window.setTimeout(() => setSponsorCooldown(false), 3200);
  };

  // High-DPI real-time animated passarela renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    // Pre-generate deterministic crowd light seeds
    const crowdSeeds = Array.from({ length: 130 }, (_, i) => ({
      side: i % 2 === 0 ? -1 : 1,
      tier: (i % 5) / 4, // 0..1 depth along stands
      along: ((i * 37) % 100) / 100, // 0..1 along avenue
      phase: i * 0.73,
      huePick: i % 4
    }));

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (!prefersReducedMotion) {
        elapsed += dt * (isPlaying ? 1 : 0.25);
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssWidth = Math.max(320, canvas.clientWidth);
      const cssHeight = Math.max(220, canvas.clientHeight);
      if (canvas.width !== Math.round(cssWidth * dpr) || canvas.height !== Math.round(cssHeight * dpr)) {
        canvas.width = Math.round(cssWidth * dpr);
        canvas.height = Math.round(cssHeight * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const W = cssWidth;
      const H = cssHeight;
      const horizonY = H * 0.36;
      const vpX = W * 0.5;

      // Decay interactive pulses
      crowdPulseRef.current = Math.max(0, crowdPulseRef.current - dt * 1.1);
      spotlightFlashRef.current = Math.max(0, spotlightFlashRef.current - dt * 1.25);

      // 1. Night Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + 35);
      if (isSapucai) {
        skyGrad.addColorStop(0, '#040814');
        skyGrad.addColorStop(0.55, '#0b1630');
        skyGrad.addColorStop(1, '#1b2645');
      } else {
        skyGrad.addColorStop(0, '#0c0716');
        skyGrad.addColorStop(0.55, '#1e1133');
        skyGrad.addColorStop(1, '#311a3f');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle starfield
      ctx.fillStyle = 'rgba(248, 250, 252, 0.45)';
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 197 + 43) % 1000) / 1000 * W;
        const sy = ((i * 89 + 17) % 1000) / 1000 * (horizonY * 0.78);
        const tw = 0.7 + 0.5 * Math.sin(elapsed * 2 + i);
        ctx.fillRect(sx, sy, tw * 1.5, tw * 1.5);
      }

      // 2. Sweeping Venue Searchlights / Spotlights
      const beamCount = isSapucai ? 4 : 2;
      for (let b = 0; b < beamCount; b++) {
        const baseX = W * (0.15 + (b / Math.max(1, beamCount - 1)) * 0.7);
        const sway = Math.sin(elapsed * (0.65 + b * 0.18) + b * 1.7) * (W * 0.14);
        const tipX = baseX + sway;
        const beamAlpha = (isSapucai ? 0.08 : 0.065) + spotlightFlashRef.current * 0.14;
        const beamGrad = ctx.createLinearGradient(baseX, horizonY, tipX, 0);
        beamGrad.addColorStop(
          0,
          isSapucai
            ? `rgba(251, 191, 36, ${beamAlpha * 1.4})`
            : `rgba(216, 180, 254, ${beamAlpha * 1.4})`
        );
        beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(baseX - 10, horizonY + 10);
        ctx.lineTo(baseX + 10, horizonY + 10);
        ctx.lineTo(tipX + 46, 0);
        ctx.lineTo(tipX - 46, 0);
        ctx.closePath();
        ctx.fill();
      }

      // 3. Venue-Specific Horizon Architecture
      const roadTopHalfW = W * (isSapucai ? 0.12 : 0.15);
      const roadBotHalfW = W * (isSapucai ? 0.36 : 0.42);

      if (isSapucai) {
        // Distant Rio city skyline glow
        const cityGlow = ctx.createRadialGradient(vpX, horizonY + 8, 8, vpX, horizonY + 8, W * 0.38);
        cityGlow.addColorStop(0, 'rgba(251, 191, 36, 0.22)');
        cityGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = cityGlow;
        ctx.fillRect(0, horizonY - 70, W, 95);

        // Iconic Oscar Niemeyer Arco da Praça da Apoteose
        const archW = W * 0.26;
        const archH = H * 0.25;
        ctx.save();
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = Math.max(5, W * 0.0085);
        ctx.shadowColor = 'rgba(251, 191, 36, 0.45)';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(vpX - archW * 0.5, horizonY + 6);
        ctx.quadraticCurveTo(vpX, horizonY - archH * 1.25, vpX + archW * 0.5, horizonY + 6);
        ctx.stroke();

        // Inner concrete M-silhouette pillar detail
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(vpX - archW * 0.28, horizonY + 6);
        ctx.lineTo(vpX - archW * 0.22, horizonY - archH * 0.38);
        ctx.lineTo(vpX + archW * 0.22, horizonY - archH * 0.38);
        ctx.lineTo(vpX + archW * 0.28, horizonY + 6);
        ctx.stroke();
        ctx.restore();

        // Multi-tier Concrete Grandstands (Left & Right)
        for (const side of [-1, 1]) {
          // Outer cantilevered concrete shell
          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.moveTo(vpX + side * (roadTopHalfW + 8), horizonY + 2);
          ctx.lineTo(vpX + side * (roadTopHalfW + W * 0.16), horizonY - 26);
          ctx.lineTo(vpX + side * (W * 0.52), H * 0.56);
          ctx.lineTo(vpX + side * (roadBotHalfW + 10), H);
          ctx.closePath();
          ctx.fill();

          // Warm glowing Camarote & Frisa strips
          for (let tier = 0; tier < 3; tier++) {
            const tOffset = tier * 0.045;
            ctx.strokeStyle =
              tier === 0
                ? 'rgba(251, 191, 36, 0.65)'
                : tier === 1
                ? 'rgba(248, 250, 252, 0.26)'
                : 'rgba(148, 163, 184, 0.24)';
            ctx.lineWidth = tier === 0 ? 3 : 1.5;
            ctx.beginPath();
            ctx.moveTo(vpX + side * (roadTopHalfW + 10 + tier * 12), horizonY + 4 - tier * 8);
            ctx.lineTo(vpX + side * (roadBotHalfW + 14 + W * tOffset), H - tier * 36);
            ctx.stroke();
          }

          // Stadium light masts along Sapucaí
          for (let m = 0; m < 4; m++) {
            const p = (m + 0.35) / 4;
            const mx = vpX + side * (roadTopHalfW + 18 + (roadBotHalfW - roadTopHalfW + 30) * p);
            const my = horizonY + (H - horizonY) * p;
            const mastH = 26 + p * 34;
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(mx, my - mastH);
            ctx.stroke();

            // Bright broadcast floodlight head
            const lampGlow = ctx.createRadialGradient(mx, my - mastH, 1, mx, my - mastH, 16 + p * 12);
            lampGlow.addColorStop(0, 'rgba(255, 251, 235, 0.95)');
            lampGlow.addColorStop(0.4, 'rgba(251, 191, 36, 0.35)');
            lampGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
            ctx.fillStyle = lampGlow;
            ctx.beginPath();
            ctx.arc(mx, my - mastH, 16 + p * 12, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else {
        // ESTRADA INTENDENTE MAGALHÃES (Campinho / Madureira)
        // Warm Zona Norte urban glow
        const znGlow = ctx.createRadialGradient(vpX, horizonY + 6, 8, vpX, horizonY + 6, W * 0.42);
        znGlow.addColorStop(0, 'rgba(245, 158, 11, 0.25)');
        znGlow.addColorStop(0.55, 'rgba(168, 85, 247, 0.16)');
        znGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = znGlow;
        ctx.fillRect(0, horizonY - 60, W, 90);

        // Closer tubular popular grandstands & street railings
        for (const side of [-1, 1]) {
          ctx.fillStyle = '#1b162d';
          ctx.beginPath();
          ctx.moveTo(vpX + side * (roadTopHalfW + 5), horizonY + 4);
          ctx.lineTo(vpX + side * (roadTopHalfW + W * 0.12), horizonY - 14);
          ctx.lineTo(vpX + side * (W * 0.52), H * 0.65);
          ctx.lineTo(vpX + side * (roadBotHalfW + 6), H);
          ctx.closePath();
          ctx.fill();

          // Metal popular railing ("grade da Intendente")
          ctx.strokeStyle = 'rgba(226, 232, 240, 0.52)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(vpX + side * (roadTopHalfW + 6), horizonY + 4);
          ctx.lineTo(vpX + side * (roadBotHalfW + 8), H);
          ctx.stroke();

          // Warm Rio Zona Norte sodium streetlamps
          for (let m = 0; m < 4; m++) {
            const p = (m + 0.28) / 4;
            const mx = vpX + side * (roadTopHalfW + 10 + (roadBotHalfW - roadTopHalfW + 14) * p);
            const my = horizonY + (H - horizonY) * p;
            const poleH = 24 + p * 36;
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(mx, my - poleH);
            ctx.lineTo(mx - side * (10 + p * 12), my - poleH - 3);
            ctx.stroke();

            const lampX = mx - side * (10 + p * 12);
            const lampY = my - poleH - 3;
            const sodium = ctx.createRadialGradient(lampX, lampY, 1, lampX, lampY, 18 + p * 14);
            sodium.addColorStop(0, 'rgba(254, 243, 199, 0.95)');
            sodium.addColorStop(0.45, 'rgba(245, 158, 11, 0.42)');
            sodium.addColorStop(1, 'rgba(245, 158, 11, 0)');
            ctx.fillStyle = sodium;
            ctx.beginPath();
            ctx.arc(lampX, lampY, 18 + p * 14, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Iconic Pórtico da Intendente Magalhães spanning over the avenue
        const portalW = roadTopHalfW * 2.55;
        const portalH = H * 0.22;
        const portalTopY = horizonY - portalH;
        const portalLeft = vpX - portalW * 0.5;
        const portalRight = vpX + portalW * 0.5;

        // Truss columns
        ctx.fillStyle = '#312e81';
        ctx.fillRect(portalLeft - 5, portalTopY, 8, portalH + 8);
        ctx.fillRect(portalRight - 3, portalTopY, 8, portalH + 8);

        // Overhead illuminated banner beam
        const portalGrad = ctx.createLinearGradient(portalLeft, portalTopY, portalRight, portalTopY);
        portalGrad.addColorStop(0, '#581c87');
        portalGrad.addColorStop(0.5, '#7e22ce');
        portalGrad.addColorStop(1, '#581c87');
        ctx.fillStyle = portalGrad;
        ctx.fillRect(portalLeft - 4, portalTopY, portalW + 8, 20);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(portalLeft - 4, portalTopY, portalW + 8, 20);

        // Banner typography
        ctx.fillStyle = '#fef3c7';
        ctx.font = `700 ${Math.max(8, Math.min(11, Math.round(W * 0.0115)))}px ui-sans-serif, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('INTENDENTE MAGALHÃES · SUPERLIGA', vpX, portalTopY + 10);

        // Overhead festive street-carnival light cables
        for (let c = 0; c < 3; c++) {
          const p = 0.22 + c * 0.26;
          const spanX = roadTopHalfW + (roadBotHalfW - roadTopHalfW) * p + 14;
          const cableY = horizonY - 12 + p * 44;
          ctx.strokeStyle = 'rgba(248, 250, 252, 0.22)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(vpX - spanX, cableY);
          ctx.quadraticCurveTo(vpX, cableY + 12 + p * 8, vpX + spanX, cableY);
          ctx.stroke();

          // Bulbs on cable
          const bulbs = 9;
          for (let b = 1; b < bulbs; b++) {
            const t = b / bulbs;
            const bx = (vpX - spanX) + (spanX * 2) * t;
            const sag = 4 * t * (1 - t) * (12 + p * 8);
            const by = cableY + sag;
            const bulbPalette = ['#fbbf24', '#f472b6', '#38bdf8', '#a855f7'];
            ctx.fillStyle = bulbPalette[(b + c) % bulbPalette.length];
            ctx.beginPath();
            ctx.arc(bx, by, 1.8 + p * 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 4. Perspective Runway / Avenue Surface
      const roadGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      if (isSapucai) {
        roadGrad.addColorStop(0, '#1e293b');
        roadGrad.addColorStop(0.5, '#0f172a');
        roadGrad.addColorStop(1, '#111827');
      } else {
        roadGrad.addColorStop(0, '#1f2430');
        roadGrad.addColorStop(0.5, '#18181b');
        roadGrad.addColorStop(1, '#0f1015');
      }
      ctx.fillStyle = roadGrad;
      ctx.beginPath();
      ctx.moveTo(vpX - roadTopHalfW, horizonY + 2);
      ctx.lineTo(vpX + roadTopHalfW, horizonY + 2);
      ctx.lineTo(vpX + roadBotHalfW, H);
      ctx.lineTo(vpX - roadBotHalfW, H);
      ctx.closePath();
      ctx.fill();

      // Track curbs / lane edges
      ctx.strokeStyle = isSapucai ? 'rgba(248, 250, 252, 0.7)' : 'rgba(248, 250, 252, 0.5)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(vpX - roadTopHalfW, horizonY + 2);
      ctx.lineTo(vpX - roadBotHalfW, H);
      ctx.moveTo(vpX + roadTopHalfW, horizonY + 2);
      ctx.lineTo(vpX + roadBotHalfW, H);
      ctx.stroke();

      // Center avenue markings
      ctx.save();
      ctx.strokeStyle = isSapucai
        ? 'rgba(251, 191, 36, 0.25)'
        : 'rgba(250, 204, 21, 0.42)';
      ctx.lineWidth = isSapucai ? 1.5 : 2;
      ctx.setLineDash(isSapucai ? [10, 12] : [8, 8]);
      ctx.beginPath();
      ctx.moveTo(vpX, horizonY + 6);
      ctx.lineTo(vpX, H);
      ctx.stroke();
      ctx.restore();

      // Horizontal progress band projected onto avenue floor
      const progressBandY = H - (H - horizonY - 12) * progress;
      const bandHalfW =
        roadTopHalfW + (roadBotHalfW - roadTopHalfW) * ((progressBandY - horizonY) / (H - horizonY));
      const bandGrad = ctx.createLinearGradient(vpX - bandHalfW, progressBandY, vpX + bandHalfW, progressBandY);
      bandGrad.addColorStop(0, 'rgba(0,0,0,0)');
      bandGrad.addColorStop(0.5, `${primaryColor}55`);
      bandGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bandGrad;
      ctx.fillRect(vpX - bandHalfW, progressBandY - 8, bandHalfW * 2, 16);

      // 5. Animated Crowd Lights in Grandstands / Grade
      const energyBoost = 0.55 + (crowdEnergy / 100) * 0.65 + crowdPulseRef.current * 0.6;
      for (const s of crowdSeeds) {
        const depth = s.along; // 0 = far, 1 = near
        const baseRoadX = roadTopHalfW + (roadBotHalfW - roadTopHalfW) * depth;
        const standSpread = (isSapucai ? 16 + s.tier * 52 : 10 + s.tier * 36) * (0.4 + depth * 0.85);
        const cx = vpX + s.side * (baseRoadX + standSpread);
        const swayY = Math.sin(elapsed * (3.2 + energyBoost * 1.5) + s.phase) * (1.8 + crowdPulseRef.current * 2.5);
        const cy =
          horizonY +
          6 +
          (H - horizonY - 10) * depth -
          s.tier * (isSapucai ? 32 : 18) * (0.35 + depth * 0.75) +
          swayY;

        if (cx < 2 || cx > W - 2 || cy < horizonY - 45 || cy > H - 4) continue;

        const r = (1.1 + depth * 1.7) * (1 + crowdPulseRef.current * 0.25);
        const color =
          s.huePick === 0
            ? primaryColor
            : s.huePick === 1
            ? secondaryColor
            : s.huePick === 2
            ? '#fbbf24'
            : '#e2e8f0';
        ctx.globalAlpha = Math.min(0.95, 0.35 + depth * 0.5 + crowdPulseRef.current * 0.25);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 6. Live School Procession moving from bottom (Concentração) toward horizon (Apoteose / Dispersão)
      // Procession head moves smoothly with `progress` (0.1 -> 0.92)
      const headT = 0.14 + progress * 0.76; // 0 = near bottom, 1 = far horizon
      const sections: Array<{
        kind: 'comissao' | 'casal' | 'abre_alas' | 'ala1' | 'bateria' | 'alegoria2' | 'ala2';
        offset: number;
      }> = [
        { kind: 'comissao', offset: 0.0 },
        { kind: 'casal', offset: -0.08 },
        { kind: 'abre_alas', offset: -0.18 },
        { kind: 'ala1', offset: -0.29 },
        { kind: 'bateria', offset: -0.4 },
        { kind: 'alegoria2', offset: -0.52 },
        { kind: 'ala2', offset: -0.63 }
      ];

      // Draw back-to-front (farther toward horizon first)
      for (const sec of sections) {
        const t = headT + sec.offset; // 0 = near bottom, 1 = horizon
        if (t < -0.05 || t > 1.02) continue;

        const depthFromHorizon = Math.max(0.05, 1 - t); // 0 = horizon, 1 = bottom
        const y = horizonY + 12 + (H - horizonY - 22) * depthFromHorizon;
        const scale = 0.34 + depthFromHorizon * 0.85;
        const laneW = (roadTopHalfW + (roadBotHalfW - roadTopHalfW) * depthFromHorizon) * 0.72;
        const beat = Math.sin(elapsed * 7.5 + sec.offset * 12);

        if (sec.kind === 'abre_alas' || sec.kind === 'alegoria2') {
          // Sculpted Carnival Float (Alegoria)
          const fw = (sec.kind === 'abre_alas' ? 68 : 56) * scale;
          const fh = (sec.kind === 'abre_alas' ? 26 : 22) * scale;

          // Float underglow on avenue
          const glow = ctx.createRadialGradient(vpX, y + 3, 2, vpX, y + 3, fw * 0.85);
          glow.addColorStop(0, `${primaryColor}88`);
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.ellipse(vpX, y + 4 * scale, fw * 0.8, fh * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();

          // Float tiered chassis
          ctx.fillStyle = primaryColor;
          ctx.fillRect(vpX - fw * 0.5, y - fh * 0.55, fw, fh * 0.55);
          ctx.fillStyle = secondaryColor;
          ctx.fillRect(vpX - fw * 0.34, y - fh * 0.95, fw * 0.68, fh * 0.42);

          // Golden crown / sculptural crest
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.moveTo(vpX - fw * 0.22, y - fh * 0.95);
          ctx.lineTo(vpX, y - fh * 1.48 - beat * 1.2 * scale);
          ctx.lineTo(vpX + fw * 0.22, y - fh * 0.95);
          ctx.closePath();
          ctx.fill();

          // Rim LEDs
          ctx.fillStyle = '#fef9c3';
          for (let l = -2; l <= 2; l++) {
            ctx.beginPath();
            ctx.arc(vpX + l * (fw * 0.2), y - fh * 0.25, 1.5 * scale, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (sec.kind === 'casal') {
          // 1º Casal MS/PB with waving pavilhão
          const flagWave = Math.sin(elapsed * 6.5) * 4 * scale;
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = Math.max(1.2, 1.8 * scale);
          ctx.beginPath();
          ctx.moveTo(vpX, y);
          ctx.lineTo(vpX, y - 22 * scale);
          ctx.stroke();

          ctx.fillStyle = primaryColor;
          ctx.beginPath();
          ctx.moveTo(vpX, y - 22 * scale);
          ctx.quadraticCurveTo(vpX + 10 * scale, y - 24 * scale + flagWave, vpX + 19 * scale, y - 19 * scale + flagWave);
          ctx.lineTo(vpX + 19 * scale, y - 10 * scale + flagWave);
          ctx.quadraticCurveTo(vpX + 10 * scale, y - 14 * scale + flagWave, vpX, y - 12 * scale);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = secondaryColor;
          ctx.beginPath();
          ctx.arc(vpX - 6 * scale, y - 4 * scale, 3.2 * scale, 0, Math.PI * 2);
          ctx.arc(vpX + 4 * scale, y - 4 * scale, 3.4 * scale, 0, Math.PI * 2);
          ctx.fill();
        } else if (sec.kind === 'bateria') {
          // Bateria with rhythmic acoustic beat pulse rings
          const ringR = (14 + ((elapsed * 26) % 18)) * scale;
          ctx.strokeStyle = `rgba(251, 191, 36, ${Math.max(0.08, 0.55 - ((elapsed * 26) % 18) / 34)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(vpX, y, ringR * 1.4, ringR * 0.45, 0, 0, Math.PI * 2);
          ctx.stroke();

          const cols = 7;
          for (let c = 0; c < cols; c++) {
            const rx = vpX + ((c - (cols - 1) / 2) / ((cols - 1) / 2)) * (laneW * 0.62);
            const ry = y + (c % 2 === 0 ? -2 : 2) * scale + beat * 1.2 * scale;
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(rx, ry, 2.7 * scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = primaryColor;
            ctx.beginPath();
            ctx.arc(rx, ry - 3 * scale, 2.1 * scale, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Comissão de Frente or Colored Alas
          const count = sec.kind === 'comissao' ? 6 : 9;
          for (let d = 0; d < count; d++) {
            const frac = (d / Math.max(1, count - 1)) * 2 - 1;
            const dx = vpX + frac * laneW * (sec.kind === 'comissao' ? 0.48 : 0.72);
            const dy = y + Math.sin(elapsed * 6 + d * 0.9) * 2.1 * scale;
            ctx.fillStyle = d % 2 === 0 ? primaryColor : secondaryColor;
            ctx.beginPath();
            ctx.arc(dx, dy, (sec.kind === 'comissao' ? 3.2 : 2.6) * scale, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 7. Interactive Ripple Waves & Celebratory Confetti Particles
      wavesRef.current = wavesRef.current.filter((w) => w.progress < 1);
      for (const w of wavesRef.current) {
        w.progress += dt * 1.25;
        const alpha = Math.max(0, 1 - w.progress) * 0.55;
        ctx.strokeStyle = w.kind === 'spotlight' ? `rgba(254, 240, 138, ${alpha})` : w.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(
          vpX,
          H * 0.62,
          w.progress * W * 0.48,
          w.progress * H * 0.28,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      particlesRef.current = particlesRef.current.filter((p) => p.life < p.maxLife);
      for (const p of particlesRef.current) {
        p.life += dt;
        p.vy += 120 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.vRot * dt;
        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
        ctx.restore();
      }

      // 8. Top & Bottom Subtle Contrast Scrims for crisp HUD legibility
      const topScrim = ctx.createLinearGradient(0, 0, 0, 62);
      topScrim.addColorStop(0, 'rgba(2, 6, 23, 0.82)');
      topScrim.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = topScrim;
      ctx.fillRect(0, 0, W, 62);

      const botScrim = ctx.createLinearGradient(0, H - 56, 0, H);
      botScrim.addColorStop(0, 'rgba(2, 6, 23, 0)');
      botScrim.addColorStop(1, 'rgba(2, 6, 23, 0.88)');
      ctx.fillStyle = botScrim;
      ctx.fillRect(0, H - 56, W, 56);

      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isSapucai, progress, isPlaying, primaryColor, secondaryColor, crowdEnergy]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-xl">
      {/* Live Visual Stage */}
      <div className="relative w-full h-[250px] sm:h-[300px] bg-slate-950 select-none">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          aria-label={`Cena ao vivo da escola ${school.name} em ${venueProfile.fullName}`}
        />

        {/* Top Bar Overlay: Official Venue + 3D Inspect */}
        <div className="absolute inset-x-0 top-0 px-4 py-3 flex flex-wrap items-start justify-between gap-2 pointer-events-none">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300/95">
              {venueProfile.fullName} · {venueProfile.governingLeague}
            </div>
            <div className="text-xs text-slate-200/90 mt-0.5 truncate">
              {venueProfile.location} · Carnaval {year} · Setor atual:{' '}
              <span className="font-semibold text-white">{currentSector}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onInspect3DFloats}
            className="pointer-events-auto px-3 py-1.5 rounded-lg bg-slate-950/85 hover:bg-slate-900 border border-amber-500/40 text-amber-300 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
          >
            <Box className="w-3.5 h-3.5 text-amber-400" />
            <span>Ver Alegorias 3D</span>
          </button>
        </div>

        {/* Bottom Overlay: Latest Live Event + Clean Progress Checkpoints */}
        <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 space-y-2 pointer-events-none">
          {latestEventLabel && (
            <div className="text-xs text-slate-100 font-medium truncate">
              Em pista agora: <span className="text-amber-300 font-bold">{latestEventLabel}</span>
            </div>
          )}

          <div className="space-y-1">
            <div className="h-1.5 w-full bg-slate-900/90 rounded-full overflow-hidden border border-slate-700/60">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 transition-all duration-300"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-300/85 gap-2">
              {checkpoints.map((cp) => (
                <span key={cp} className="truncate">
                  {cp}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Real-Time Immersion & Economic/Morale Telemetry Strip */}
      <div className="p-3.5 sm:p-4 bg-slate-900/95 border-t border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        {/* Two Interactive Immersion Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isFinished || crowdCooldown}
            onClick={handleCrowdClick}
            className="px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 disabled:opacity-45 disabled:cursor-not-allowed border border-amber-500/40 text-left transition flex items-center gap-2 cursor-pointer"
          >
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <div className="text-xs font-bold text-amber-200 leading-tight">
                {venueProfile.liveCrowdActionLabel}
              </div>
              <div className="text-[10px] text-slate-400 leading-tight">
                {venueProfile.liveCrowdActionSubtext}
              </div>
            </div>
          </button>

          <button
            type="button"
            disabled={isFinished || sponsorCooldown}
            onClick={handleSponsorClick}
            className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-45 disabled:cursor-not-allowed border border-slate-700 text-left transition flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <div className="text-xs font-bold text-slate-100 leading-tight">
                {venueProfile.liveSponsorActionLabel}
              </div>
              <div className="text-[10px] text-slate-400 leading-tight">
                {venueProfile.liveSponsorActionSubtext}
              </div>
            </div>
          </button>
        </div>

        {/* Real-Time Projected Venue Impact (Finances, Sponsorship & Quadra Morale) */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5 border-t lg:border-t-0 lg:border-l border-slate-800 pt-2.5 lg:pt-0 lg:pl-4 text-xs">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Users className="w-3 h-3 text-amber-400" />
              <span>Energia</span>
            </div>
            <div className="font-mono font-bold text-white tabular-nums mt-0.5">
              {crowdEnergy}%
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <span>Retorno Caixa</span>
            </div>
            <div className="font-mono font-bold text-emerald-400 tabular-nums mt-0.5">
              +R$ {(projectedImpact.financialBonus / 1000).toFixed(0)}k
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400">
              Moral Quadra
            </div>
            <div className="font-mono font-bold text-amber-300 tabular-nums mt-0.5">
              {projectedImpact.moraleDelta >= 0 ? `+${projectedImpact.moraleDelta}%` : `${projectedImpact.moraleDelta}%`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
