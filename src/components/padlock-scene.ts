import {
  CurvePath,
  DirectionalLight,
  Group,
  HemisphereLight,
  LineCurve3,
  Mesh,
  MeshPhysicalMaterial,
  OrthographicCamera,
  QuadraticBezierCurve3,
  Scene,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type Curve,
} from "three";
import { DOT, OPEN_ANGLE, PIVOT, STROKE, VIEW } from "@/lib/padlock-geometry";

export type PadlockScene = {
  setLocked: (locked: boolean) => void;
  dispose: () => void;
};

const RADIUS = STROKE / 2;
const OPEN = (OPEN_ANGLE * Math.PI) / 180;
// The canvas is 150% of the SVG box, so the open shackle and the tilt fit.
const OVERSCAN = 1.5;
const REST = { x: 0.16, y: -0.42 };

/** SVG point to scene point: centred, with y pointing up. */
const at = (x: number, y: number) =>
  new Vector3(x - VIEW.width / 2, VIEW.height / 2 - y, 0);

const line = (a: [number, number], b: [number, number]) =>
  new LineCurve3(at(...a), at(...b));
const quad = (a: [number, number], c: [number, number], b: [number, number]) =>
  new QuadraticBezierCurve3(at(...a), at(...c), at(...b));

function path(...curves: Curve<Vector3>[]) {
  const result = new CurvePath<Vector3>();
  curves.forEach((curve) => result.add(curve));
  return result;
}

export function createPadlockScene(
  canvas: HTMLCanvasElement,
  initiallyLocked: boolean,
  onLost: () => void,
): PadlockScene {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const halfW = (VIEW.width / 2) * OVERSCAN;
  const halfH = (VIEW.height / 2) * OVERSCAN;
  const camera = new OrthographicCamera(-halfW, halfW, halfH, -halfH, 1, 400);
  camera.position.z = 200;

  scene.add(new HemisphereLight(0xffffff, 0xe5a02f, 0.9));
  const key = new DirectionalLight(0xffffff, 2.6);
  key.position.set(-60, 90, 120);
  const rim = new DirectionalLight(0xffc768, 2.2);
  rim.position.set(90, -30, 40);
  scene.add(key, rim);

  const navy = new MeshPhysicalMaterial({
    color: 0x182a52,
    roughness: 0.42,
    metalness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.18,
  });
  const cream = new MeshPhysicalMaterial({ color: 0xf0e2c4, roughness: 0.9 });
  const geometries: BufferGeometry[] = [];

  const ball = (point: Vector3, radius: number, material: MeshPhysicalMaterial) => {
    const geometry = new SphereGeometry(radius, 28, 20);
    geometries.push(geometry);
    const mesh = new Mesh(geometry, material);
    mesh.position.copy(point);
    return mesh;
  };

  /** A rounded bar that follows the curve, with ball ends. */
  const bar = (curve: CurvePath<Vector3>, segments: number) => {
    const group = new Group();
    const geometry = new TubeGeometry(curve, segments, RADIUS, 22, false);
    geometries.push(geometry);
    group.add(
      new Mesh(geometry, navy),
      ball(curve.getPoint(0), RADIUS, navy),
      ball(curve.getPoint(1), RADIUS, navy),
    );
    return group;
  };

  const body = new Group();
  for (const side of [1, -1]) {
    const x = (value: number) => (side === 1 ? value : VIEW.width - value);
    body.add(
      bar(
        path(
          line([x(38), 50], [x(33), 50]),
          quad([x(33), 50], [x(22), 50], [x(22), 61]),
          line([x(22), 61], [x(22), 68]),
          quad([x(22), 68], [x(22), 78], [x(12), 78]),
        ),
        48,
      ),
      bar(
        path(
          quad([x(12), 78], [x(22), 78], [x(22), 88]),
          line([x(22), 88], [x(22), 95]),
          quad([x(22), 95], [x(22), 106], [x(33), 106]),
          line([x(33), 106], [x(38), 106]),
        ),
        48,
      ),
    );
  }
  body.add(ball(at(DOT.x, DOT.y), DOT.r, cream));

  // The shackle turns on its left leg, so its group sits on that point.
  const pivot = at(PIVOT.x, PIVOT.y);
  const shackle = new Group();
  shackle.position.copy(pivot);
  const r = 16;
  const k = r * Math.tan(Math.PI / 8);
  const arc = r * Math.SQRT1_2;
  const [cx, cy] = [50, 32];
  const shackleBar = bar(
    path(
      line([34, 50], [34, cy]),
      quad([cx - r, cy], [cx - r, cy - k], [cx - arc, cy - arc]),
      quad([cx - arc, cy - arc], [cx - k, cy - r], [cx, cy - r]),
      quad([cx, cy - r], [cx + k, cy - r], [cx + arc, cy - arc]),
      quad([cx + arc, cy - arc], [cx + r, cy - k], [cx + r, cy]),
      line([66, cy], [66, 50]),
    ),
    96,
  );
  shackleBar.position.copy(pivot).negate();
  shackle.add(shackleBar);

  const lock = new Group();
  lock.add(body, shackle);
  scene.add(lock);

  // Animation state. The loop runs only while something is moving.
  let target = initiallyLocked ? 0 : OPEN;
  let angle = target;
  let angleSpeed = 0;
  let nudge = 0;
  let nudgeSpeed = 0;
  const tilt = { x: 0, y: 0 };
  const aim = { ...REST };
  let frame = 0;
  let last = 0;

  const draw = () => {
    shackle.rotation.z = angle;
    lock.rotation.set(tilt.x, tilt.y, 0);
    lock.position.y = nudge;
    renderer.render(scene, camera);
  };

  const step = (dt: number) => {
    angleSpeed += (-210 * (angle - target) - 17 * angleSpeed) * dt;
    angle += angleSpeed * dt;
    if (angle < 0) {
      // The shackle hits the body: a small bounce, and the lock dips.
      if (angleSpeed < -1) nudgeSpeed = -46;
      angle = 0;
      angleSpeed *= -0.22;
    }
    nudgeSpeed += (-420 * nudge - 24 * nudgeSpeed) * dt;
    nudge += nudgeSpeed * dt;
    const ease = 1 - Math.exp(-7 * dt);
    tilt.x += (aim.x - tilt.x) * ease;
    tilt.y += (aim.y - tilt.y) * ease;
  };

  const settled = () =>
    Math.abs(angle - target) < 0.0005 &&
    Math.abs(angleSpeed) < 0.005 &&
    Math.abs(nudge) < 0.01 &&
    Math.abs(nudgeSpeed) < 0.05 &&
    Math.abs(aim.x - tilt.x) < 0.0005 &&
    Math.abs(aim.y - tilt.y) < 0.0005;

  const tick = (now: number) => {
    // Fixed small steps keep the spring stable on slow frames.
    let elapsed = Math.min((now - last) / 1000, 0.05);
    last = now;
    while (elapsed > 0) {
      const dt = Math.min(elapsed, 1 / 120);
      step(dt);
      elapsed -= dt;
    }
    draw();
    frame = settled() ? 0 : requestAnimationFrame(tick);
  };

  const wake = () => {
    if (frame || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    draw();
  };

  const onPointer = (event: PointerEvent) => {
    if (window.scrollY > window.innerHeight) return;
    aim.y = REST.y + (event.clientX / window.innerWidth - 0.5) * 0.7;
    aim.x = REST.x + (event.clientY / window.innerHeight - 0.5) * 0.4;
    wake();
  };

  const onContextLost = (event: Event) => {
    event.preventDefault();
    onLost();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", wake);
  canvas.addEventListener("webglcontextlost", onContextLost);
  resize();
  wake();

  return {
    setLocked(locked) {
      target = locked ? 0 : OPEN;
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", wake);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      geometries.forEach((geometry) => geometry.dispose());
      navy.dispose();
      cream.dispose();
      renderer.dispose();
    },
  };
}
