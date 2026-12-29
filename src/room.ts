import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Bake the photographic lighting onto separate objects in the reference camera's
// coordinates. The desk, keycaps and casing retain perspective as the eye moves.
export function mount(host: HTMLElement, quality: string) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(39, 850 / 478, 0.1, 1800);
  const canvas = renderer.domElement;
  camera.position.z = 239 / Math.tan((39 * Math.PI) / 360);
  camera.updateMatrixWorld();
  const texture = new T.TextureLoader().load("/room.webp", () => {
    if (live) {
      draw();
      host.append(canvas);
      host.classList.add("rendered");
    }
  });
  texture.colorSpace = T.SRGBColorSpace;
  const material = new T.MeshStandardMaterial({
    map: texture,
    roughness: 0.83,
    metalness: 0.03,
  });
  scene.add(new T.AmbientLight(0xffffff, Math.PI));
  const lamp = new T.PointLight(0xffad65, 8000, 420);
  lamp.position.set(-236, 10, 92);
  scene.add(lamp);
  function project(
    geo: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    tilt = 0,
  ) {
    const mesh = new T.Mesh(geo, material);
    const factor = 1 - z / camera.position.z;
    mesh.position.set((x - 425) * factor, (239 - y) * factor, z);
    mesh.rotation.x = tilt;
    mesh.scale.setScalar(factor);
    mesh.updateMatrixWorld();
    const pos = geo.attributes.position,
      uv = geo.attributes.uv,
      v = new T.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i)
        .applyMatrix4(mesh.matrixWorld)
        .project(camera);
      uv.setXY(i, (v.x + 1) / 2, (v.y + 1) / 2);
    }
    scene.add(mesh);
    return mesh;
  }
  project(new T.PlaneGeometry(880, 510), 425, 239, -165);
  project(new RoundedBoxGeometry(336, 269, 105, 5, 14), 422, 221, -52.5);
  project(new RoundedBoxGeometry(293, 196, 14, 6, 14), 420, 211, 1);
  const keys: T.Mesh[] = [];
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 19; col++) {
      const x = 276 + col * 16.7 + (col - 9) * row * 0.45;
      keys.push(
        project(
          new RoundedBoxGeometry(15, 17, 7, 2, 2),
          x,
          386 + row * 14,
          75 + row * 14,
          -0.78,
        ),
      );
    }
  for (let i = 0; i < 4; i++)
    project(
      new T.CylinderGeometry(7, 8, 5, 24),
      375 + i * 24.5,
      343,
      6,
      Math.PI / 2,
    );
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, quality === "High" ? 2 : 1.25),
  );
  renderer.setSize(host.clientWidth, host.clientHeight, false);
  let live = true,
    frame = 0,
    released = 0;
  function draw() {
    renderer.render(scene, camera);
  }
  function aim(e: PointerEvent) {
    if (!live || !host.closest(".tracking") || e.pointerType !== "mouse")
      return;
    camera.position.x = (e.clientX / innerWidth - 0.5) * 12;
    camera.position.y = (0.5 - e.clientY / innerHeight) * 8;
    camera.lookAt(0, 0, 0);
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (live) draw();
      });
  }
  const update = () => {
    lamp.intensity = host.closest(".dim") ? 0 : 8000;
    draw();
  };
  const press = (e: Event) => {
    if (host.closest(".still")) return;
    const index = Math.min(
      18,
      Math.max(
        0,
        Math.round(
          ((((e as PointerEvent).clientX - host.getBoundingClientRect().left) /
            host.clientWidth) *
            850 -
            276) /
            16.7,
        ),
      ),
    );
    clearTimeout(released);
    keys.forEach((k) => (k.position.y = k.userData.y ?? k.position.y));
    keys[index].userData.y = keys[index].position.y;
    keys[index].position.y -= 4;
    draw();
    released = window.setTimeout(() => {
      keys[index].position.y += 4;
      draw();
    }, 180);
  };
  const button = host.closest("main")?.querySelector('[title="Keyboard"]');
  button?.addEventListener("pointerdown", press);
  host.addEventListener("lamp", update);
  window.addEventListener("pointermove", aim);
  return () => {
    live = false;
    cancelAnimationFrame(frame);
    clearTimeout(released);
    button?.removeEventListener("pointerdown", press);
    window.removeEventListener("pointermove", aim);
    host.removeEventListener("lamp", update);
    host.classList.remove("rendered");
    canvas.remove();
    scene.traverse((m) => {
      if (m instanceof T.Mesh) m.geometry.dispose();
    });
    texture.dispose();
    material.dispose();
    renderer.dispose();
  };
}
