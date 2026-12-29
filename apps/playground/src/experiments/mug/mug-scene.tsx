import { Lathe, Tube } from "@react-three/drei/core/shapes.js";
import { createRoot, extend } from "@react-three/fiber";
import {
  AmbientLight,
  CatmullRomCurve3,
  DirectionalLight,
  Group,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  SRGBColorSpace,
  TextureLoader,
  TubeGeometry,
  Vector2,
  Vector3,
} from "three";
import artwork from "./wrap.svg";

// Profile starts at the foot, follows the rolled lip, then returns down the inside.
const profile = [
  [0, -1.1],
  [0.79, -1.1],
  [0.86, -1.09],
  [0.89, -1.06],
  [0.9, -1.01],
  [0.99, 1.04],
  [0.984, 1.075],
  [0.96, 1.095],
  [0.935, 1.095],
  [0.908, 1.07],
  [0.905, 1.04],
  [0.82, -0.87],
  [0.795, -0.94],
  [0.75, -0.97],
  [0, -0.97],
] as const;
export async function createMug(canvas: HTMLCanvasElement, lost: () => void) {
  const map = await new TextureLoader().loadAsync(artwork);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!context) {
    map.dispose();
    throw new Error("WebGL 2 unavailable");
  }
  const camera = Object.assign(new OrthographicCamera(-2, 2, 1.5, -1.5, 0.1, 30), { manual: true });
  camera.position.set(0, 1.4, 7);
  camera.lookAt(0, 0, 0);
  const shell = profile.map(([x, y]) => new Vector2(x, y));
  const band = [new Vector2(0.913, -0.9), new Vector2(0.992, 0.88)];
  const curve = new CatmullRomCurve3([
    new Vector3(0.93, 0.66, 0),
    new Vector3(1.29, 0.68, 0),
    new Vector3(1.56, 0.48, 0),
    new Vector3(1.56, 0.05, 0),
    new Vector3(1.29, -0.39, 0),
    new Vector3(0.9, -0.58, 0),
  ]);

  extend({
    AmbientLight,
    DirectionalLight,
    Mesh,
    Group,
    LatheGeometry,
    TubeGeometry,
    MeshStandardMaterial,
  });
  const root = createRoot(canvas);
  const size = () => ({
    width: Math.max(canvas.clientWidth, 1),
    height: Math.max(canvas.clientHeight, 1),
    top: 0,
    left: 0,
  });
  try {
    await root.configure({
      gl: { context, antialias: true, alpha: true },
      size: size(),
      camera,
      dpr: [1, 1.5],
      flat: true,
      frameloop: "demand",
    });
  } catch (error) {
    root.unmount();
    map.dispose();
    throw error;
  }
  function draw(degrees: number) {
    const angle = (degrees * Math.PI) / 180;
    return root.render(
      <>
        <group rotation-y={angle} position-x={-0.265 * Math.cos(angle)}>
          <Lathe args={[shell, 100, -Math.PI]}>
            <meshStandardMaterial color="#f9e7d2" roughness={0.25} />
          </Lathe>
          <Lathe args={[band, 128, -Math.PI]}>
            <meshStandardMaterial map={map} roughness={0.34} />
          </Lathe>
          <Tube args={[curve, 50, 0.117, 20, false]}>
            <meshStandardMaterial color="#f9e7d2" roughness={0.25} />
          </Tube>
        </group>
        <directionalLight color="#fff8ee" intensity={2.1} position={[-3, 4, 4]} />
        <directionalLight color="#ffddbf" intensity={2.3} position={[3, 2, -3]} />
        <ambientLight color="#f9f6ff" intensity={1.36} />
      </>,
    );
  }
  const store = draw(0);
  function resize() {
    const { width: w, height: h } = size();
    camera.top = Math.max(1.48, (1.65 * h) / w);
    camera.bottom = -camera.top;
    camera.right = (camera.top * w) / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    store.getState().setSize(w, h);
    store.getState().invalidate();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener("webglcontextlost", lost);
  resize();
  return {
    draw,
    dispose() {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      root.unmount();
      map.dispose();
    },
  };
}
