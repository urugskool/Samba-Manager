import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Alegoria3DBlueprint } from '../types/alegoria3d';
import { buildAlegoria3DScene, detectSoftwareWebGL } from '../services/alegoria3DBuilder';
import { X, ChevronDown, ChevronUp, Sun, Moon, ChevronLeft, ChevronRight, Box } from 'lucide-react';

interface Alegoria3DViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  blueprints: Alegoria3DBlueprint[];
  initialIndex?: number;
}

type CameraPresetId = 'avenida' | 'frontal' | 'aerea' | 'escultura';

const CAMERA_PRESETS: Record<CameraPresetId, { label: string; pos: [number, number, number]; target: [number, number, number] }> = {
  avenida: { label: 'Avenida 3/4', pos: [8.8, 5.4, 9.8], target: [0, 2.7, -0.2] },
  frontal: { label: 'Frontal', pos: [0, 4.1, 12.6], target: [0, 2.9, -0.2] },
  aerea: { label: 'Aérea Pista', pos: [7.5, 9.4, 8.8], target: [0, 2.2, -0.3] },
  escultura: { label: 'Detalhe Escultura', pos: [-4.6, 4.8, 5.8], target: [0, 3.6, -0.3] }
};

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

export const Alegoria3DViewerModal: React.FC<Alegoria3DViewerModalProps> = ({
  isOpen,
  onClose,
  blueprints,
  initialIndex = 0
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('avenida');
  const [lightingMode, setLightingMode] = useState<'sapucai' | 'barracao'>('sapucai');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const lightingSetterRef = useRef<((mode: 'sapucai' | 'barracao') => void) | null>(null);
  const presetTriggerRef = useRef<((preset: CameraPresetId) => void) | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(Math.min(initialIndex, Math.max(0, blueprints.length - 1)));
      setCameraPreset('avenida');
      setDockCollapsed(false);
    }
  }, [isOpen, initialIndex, blueprints.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'h' || e.key === 'H') setDockCollapsed((v) => !v);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeBlueprint = blueprints[activeIndex] || blueprints[0] || null;

  useEffect(() => {
    if (!isOpen || !activeBlueprint || !mountRef.current) return;

    const container = mountRef.current;
    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(320, container.clientWidth);
    const height = Math.max(240, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const built = buildAlegoria3DScene(
      activeBlueprint,
      renderer.capabilities.getMaxAnisotropy(),
      lightingMode
    );
    lightingSetterRef.current = built.setLightingPreset;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    built.scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    const initialCam = CAMERA_PRESETS.avenida;
    camera.position.set(...initialCam.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialCam.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minDistance = 4.5;
    controls.maxDistance = 24;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.65;
    controls.update();

    if (!isSoftwareGl) {
      renderer.compile(built.scene, camera);
    }

    let transitionActive = false;
    const cancelTransition = () => {
      transitionActive = false;
    };
    controls.addEventListener('start', cancelTransition);

    presetTriggerRef.current = (preset: CameraPresetId) => {
      const cfg = CAMERA_PRESETS[preset];
      _targetPos.set(...cfg.pos);
      _targetLook.set(...cfg.target);
      transitionActive = true;
    };

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(320, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Subtle living motion on float crown & orbital elements
      if (built.animatedParts.crownCrest) {
        built.animatedParts.crownCrest.rotation.y += delta * 0.45;
      }
      built.animatedParts.orbitRings.forEach((ring, idx) => {
        ring.rotation.x += delta * (0.28 + idx * 0.14);
        ring.rotation.y += delta * (0.35 - idx * 0.08);
      });
      if (built.animatedParts.sparkleCloud) {
        built.animatedParts.sparkleCloud.rotation.y = elapsed * 0.12;
      }

      if (transitionActive) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 5.5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 5.5, delta);

        if (
          camera.position.distanceTo(_targetPos) < 0.08 &&
          controls.target.distanceTo(_targetLook) < 0.08
        ) {
          camera.position.copy(_targetPos);
          controls.target.copy(_targetLook);
          transitionActive = false;
        }
      }

      controls.update();
      renderer.render(built.scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', cancelTransition);
      controls.dispose();
      envRT.dispose();
      built.dispose();
      renderer.dispose();
      lightingSetterRef.current = null;
      presetTriggerRef.current = null;
    };
  }, [isOpen, activeBlueprint]);

  useEffect(() => {
    if (lightingSetterRef.current) {
      lightingSetterRef.current(lightingMode);
    }
  }, [lightingMode]);

  const handleSelectCamera = (preset: CameraPresetId) => {
    setCameraPreset(preset);
    presetTriggerRef.current?.(preset);
  };

  if (!isOpen || !activeBlueprint) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950 flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualizador 3D da Alegoria ${activeBlueprint.name}`}
    >
      {/* Dedicated Isolated WebGL Container (100% Unobstructed Center) */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Minimal Top-Left Title Badge (Zero backdrop-blur over WebGL) */}
      <div className="absolute top-4 left-4 right-16 z-10 pointer-events-none flex items-start justify-between gap-3">
        <div className="pointer-events-auto bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-2.5 max-w-xl">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
            <Box className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="font-bold text-amber-300">{activeBlueprint.schoolName}</span>
            <span>·</span>
            <span className="font-mono tabular-nums">{activeBlueprint.year}</span>
            <span>·</span>
            <span>{activeBlueprint.sectorTitle}</span>
          </div>
          <h3 className="text-sm sm:text-base font-extrabold text-white mt-0.5 leading-tight">
            {activeBlueprint.elementType === 'abre_alas'
              ? `Abre-Alas: ${activeBlueprint.name}`
              : activeBlueprint.elementType === 'tripe'
              ? `Tripé: ${activeBlueprint.name}`
              : `${activeBlueprint.floatOrder}ª Alegoria: ${activeBlueprint.name}`}
          </h3>
          <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-1">
            {activeBlueprint.archetypeLabel} · Acabamento {activeBlueprint.finishQuality}/100 · Arraste para orbitar em 360°
          </p>
        </div>
      </div>

      {/* Top-Right Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar Visualizador 3D"
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-slate-950/90 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Collapsible Unified Bottom Control Dock (Zero Viewport Occlusion, Solid rgba Surface) */}
      <div
        className="absolute left-1/2 bottom-5 z-10 -translate-x-1/2 flex flex-col items-center transition-transform duration-300"
        style={{
          maxWidth: 'min(940px, 94vw)',
          transform: dockCollapsed ? 'translate(-50%, calc(100% - 28px))' : 'translate(-50%, 0)'
        }}
      >
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="px-3.5 py-1 rounded-t-xl bg-slate-950/95 border border-b-0 border-slate-700 text-[11px] font-bold text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
        >
          {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>{dockCollapsed ? 'Mostrar Controles (H)' : 'Ocultar Controles (H)'}</span>
        </button>

        <div className="bg-slate-950/95 border border-slate-700 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-center gap-3 shadow-2xl">
          {/* Float Navigation when multiple blueprints exist */}
          {blueprints.length > 1 && (
            <div className="flex items-center gap-1.5 pr-2 border-r border-slate-800">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + blueprints.length) % blueprints.length)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Alegoria anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-bold tabular-nums text-amber-300 px-1.5">
                {activeIndex + 1}/{blueprints.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % blueprints.length)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Próxima alegoria"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Camera Presets */}
          <div className="flex flex-wrap items-center gap-1">
            {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((presetId) => {
              const venueShort = activeBlueprint?.venueId === 'intendente' ? 'Intendente' : 'Sapucaí';
              const presetLabel =
                presetId === 'aerea' ? `Aérea ${venueShort}` : CAMERA_PRESETS[presetId].label;
              return (
                <button
                  key={presetId}
                  type="button"
                  onClick={() => handleSelectCamera(presetId)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    cameraPreset === presetId
                      ? 'bg-amber-500 text-slate-950 font-black'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                  }`}
                >
                  {presetLabel}
                </button>
              );
            })}
          </div>

          {/* Lighting Preset Switcher */}
          <div className="flex items-center gap-1 pl-2 border-l border-slate-800">
            <button
              type="button"
              onClick={() => setLightingMode('sapucai')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                lightingMode === 'sapucai'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>{activeBlueprint?.venueId === 'intendente' ? 'Intendente' : 'Sapucaí'}</span>
            </button>
            <button
              type="button"
              onClick={() => setLightingMode('barracao')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                lightingMode === 'barracao'
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Barracão</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
