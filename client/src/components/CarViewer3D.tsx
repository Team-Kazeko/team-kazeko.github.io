import { Suspense, useMemo, useState, useEffect, useRef, Component, type ReactNode } from "react";
import { Canvas, useLoader, useFrame, useThree } from "@react-three/fiber";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";
import * as THREE from "three";
import { RotateCcw, Box, Pause, Play, ZoomIn, ZoomOut } from "lucide-react";

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl") ??
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    return !!ctx;
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CarModel({
  objUrl,
  mtlUrl,
  isPausedRef,
}: {
  objUrl: string;
  mtlUrl: string;
  isPausedRef: React.RefObject<boolean>;
}) {
  const spinRef = useRef<THREE.Group>(null);
  const materials = useLoader(MTLLoader, mtlUrl);
  const obj = useLoader(OBJLoader, objUrl, (loader: any) => {
    materials.preload();
    loader.setMaterials(materials);
  });

  const { offsetPos, scale } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(obj);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const s = 10 / maxDim;
    return {
      // Center the model at the world origin so the spin pivot is truly centered
      offsetPos: [-center.x * s, -center.y * s, -center.z * s] as [number, number, number],
      scale: s,
    };
  }, [obj]);

  useFrame((_, delta) => {
    if (!isPausedRef.current && spinRef.current) {
      spinRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={spinRef}>
      <group rotation={[-Math.PI / 2, 0, Math.PI]}>
        <primitive object={obj} position={offsetPos} scale={scale} />
      </group>
    </group>
  );
}

function CameraController({ zoomLevel }: { zoomLevel: number }) {
  const { camera } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(0, 3, 14 - zoomLevel * 2);
    cam.lookAt(0, 0, 0);
    cam.updateProjectionMatrix();
  }, [zoomLevel, camera]);
  return null;
}

function LoadingBar({ progress }: { progress: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-5 px-10">
      <div className="flex items-center gap-2.5">
        <div className="w-5 h-5 border-2 border-[#17dfd4]/30 border-t-[#17dfd4] rounded-full animate-spin" />
        <p className="text-[#17dfd4] font-tech text-xs uppercase tracking-[0.2em]">
          Loading 3D Model
        </p>
      </div>
      <div className="w-full max-w-xs">
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#01796f] to-[#17dfd4] rounded-full shadow-[0_0_10px_rgba(23,223,212,0.6)]"
            style={{ width: `${progress}%`, transition: "width 0.2s linear" }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-gray-600 font-tech text-[10px] uppercase tracking-widest">
            Initializing geometry
          </span>
          <span className="text-[#17dfd4]/70 font-tech text-[10px] tabular-nums">
            {Math.round(progress)}%
          </span>
        </div>
      </div>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
      <div className="w-10 h-10 border-2 border-[#17dfd4]/30 border-t-[#17dfd4] rounded-full animate-spin" />
      <p className="text-[#17dfd4]/50 font-tech text-xs uppercase tracking-widest animate-pulse">
        Loading 3D Model...
      </p>
    </div>
  );
}

function NoWebGLFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="w-20 h-20 rounded-full border border-[#17dfd4]/15 flex items-center justify-center">
        <Box className="w-9 h-9 text-[#17dfd4]/30" />
      </div>
      <div>
        <p className="text-white/70 font-tech font-bold text-sm uppercase tracking-widest mb-2">
          Hayate 11 — 3D Model
        </p>
        <p className="text-gray-600 font-tech text-xs leading-relaxed max-w-xs">
          3D rendering isn't available in this browser or device.
        </p>
      </div>
    </div>
  );
}

interface CarViewer3DProps {
  objUrl?: string;
  mtlUrl?: string;
}

export function CarViewer3D({
  objUrl = "/models/hayate-11.obj",
  mtlUrl = "/models/hayate-11.mtl",
}: CarViewer3DProps) {
  const [webGLOk, setWebGLOk] = useState<boolean | null>(null);
  const [progress, setProgress] = useState(0);
  const [loadDone, setLoadDone] = useState(false);
  const [paused, setPaused] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(0);
  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    setWebGLOk(detectWebGL());
  }, []);

  useEffect(() => {
    if (!webGLOk) return;
    const duration = 3000;
    const start = performance.now();
    let raf = 0;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased * 100);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        doneTimer = setTimeout(() => setLoadDone(true), 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [webGLOk]);

  const showLoadingBar = webGLOk === true && !loadDone;

  const inner =
    webGLOk === null ? (
      <LoadingFallback />
    ) : !webGLOk ? (
      <NoWebGLFallback />
    ) : showLoadingBar ? (
      <LoadingBar progress={progress} />
    ) : (
      <WebGLErrorBoundary fallback={<NoWebGLFallback />}>
        <Suspense fallback={<LoadingFallback />}>
          <Canvas
            camera={{ position: [0, 5, 14], fov: 45 }}
            gl={{ antialias: true, alpha: true, failIfMajorPerformanceCaveat: false }}
            style={{ background: "transparent", width: "100%", height: "100%" }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 12, 8]} intensity={1.2} color="#ffffff" />
            <directionalLight position={[-8, 4, -6]} intensity={0.5} color="#17dfd4" />
            <directionalLight position={[0, -10, 0]} intensity={0.2} color="#01796f" />
            <CameraController zoomLevel={zoomLevel} />
            <CarModel objUrl={objUrl} mtlUrl={mtlUrl} isPausedRef={isPausedRef} />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    );

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden border border-[#17dfd4]/20 shadow-[0_0_60px_rgba(23,223,212,0.08)]"
      style={{
        minHeight: 480,
        background:
          "radial-gradient(ellipse at 50% 38%, #6b7a82 0%, #3c484e 55%, #232b30 100%)",
      }}
    >
      {/* Badge */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-[#17dfd4]/5 backdrop-blur-md border border-[#17dfd4]/30 rounded-full px-3 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
        <div className="w-1.5 h-1.5 rounded-full bg-[#17dfd4] animate-pulse" />
        <span className="text-[#17dfd4] font-tech text-[10px] uppercase tracking-[0.2em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
          Experienceable 3D Model
        </span>
      </div>

      {/* Controls — shown only after load */}
      {webGLOk && loadDone && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          {/* Zoom out */}
          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 1, -3))}
            className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gray-300 hover:text-[#17dfd4] hover:border-[#17dfd4]/50 hover:bg-white/15 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_20px_rgba(0,0,0,0.4)]"
            title="Zoom out"
          >
            <ZoomOut className="w-4.5 h-4.5" />
          </button>

          {/* Pause / Play */}
          <button
            onClick={() => setPaused((p) => !p)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:border-[#17dfd4]/50 hover:bg-white/15 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_20px_rgba(0,0,0,0.4)]"
            title={paused ? "Resume rotation" : "Pause rotation"}
          >
            {paused ? (
              <>
                <Play className="w-4 h-4 text-[#17dfd4]" />
                <span className="text-gray-300 font-tech text-xs uppercase tracking-widest">Resume</span>
              </>
            ) : (
              <>
                <RotateCcw
                  className="w-4 h-4 text-[#17dfd4]"
                  style={{ animation: "spin 3s linear infinite" }}
                />
                <span className="text-gray-300 font-tech text-xs uppercase tracking-widest">Pause</span>
                <Pause className="w-3.5 h-3.5 text-gray-400" />
              </>
            )}
          </button>

          {/* Zoom in */}
          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 1, 3))}
            className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gray-300 hover:text-[#17dfd4] hover:border-[#17dfd4]/50 hover:bg-white/15 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_20px_rgba(0,0,0,0.4)]"
            title="Zoom in"
          >
            <ZoomIn className="w-4.5 h-4.5" />
          </button>
        </div>
      )}

      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 100%, rgba(23,223,212,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="absolute inset-0">{inner}</div>
    </div>
  );
}
