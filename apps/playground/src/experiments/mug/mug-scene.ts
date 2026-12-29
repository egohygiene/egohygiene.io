import {
  AmbientLight,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  Group,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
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
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const scene = new Scene();
  const camera = new OrthographicCamera(-2, 2, 1.5, -1.5, 0.1, 30);
  camera.position.set(0, 1.4, 7);
  camera.lookAt(0, 0, 0);
  const mug = new Group();
  const clay = new MeshStandardMaterial({ color: new Color("#f9e7d2"), roughness: 0.25 });
  const print = new MeshStandardMaterial({ map, roughness: 0.34 });
  const cup = new LatheGeometry(
    profile.map(([x, y]) => new Vector2(x, y)),
    100,
    -Math.PI,
  );
  mug.add(new Mesh(cup, clay));
  const band = new LatheGeometry(
    [new Vector2(0.913, -0.9), new Vector2(0.992, 0.88)],
    128,
    -Math.PI,
  );
  mug.add(new Mesh(band, print));
  const curve = new CatmullRomCurve3([
    new Vector3(0.93, 0.66, 0),
    new Vector3(1.29, 0.68, 0),
    new Vector3(1.56, 0.48, 0),
    new Vector3(1.56, 0.05, 0),
    new Vector3(1.29, -0.39, 0),
    new Vector3(0.9, -0.58, 0),
  ]);
  const handle = new TubeGeometry(curve, 50, 0.117, 20, false);
  mug.add(new Mesh(handle, clay));
  const key = new DirectionalLight(0xfff8ee, 2.1);
  key.position.set(-3, 4, 4);
  const rim = new DirectionalLight(0xffddbf, 2.3);
  rim.position.set(3, 2, -3);
  scene.add(mug, key, rim, new AmbientLight(0xf9f6ff, 1.36));
  function draw(degrees: number) {
    mug.rotation.y = (degrees * Math.PI) / 180;
    mug.position.x = -0.265 * Math.cos(mug.rotation.y);
    renderer.render(scene, camera);
  }
  function resize() {
    const w = Math.max(canvas.clientWidth, 1),
      h = Math.max(canvas.clientHeight, 1);
    renderer.setSize(w, h, false);
    camera.top = Math.max(1.48, (1.65 * h) / w);
    camera.bottom = -camera.top;
    camera.right = (camera.top * w) / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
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
      for (const resource of [map, cup, band, handle, clay, print, renderer]) resource.dispose();
    },
  };
}
