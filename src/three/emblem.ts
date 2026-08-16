import * as THREE from "three";

const T = (x: number, y: number) => [(x - 256) / 205, -(y - 168) / 205] as const;

/** Classic bat silhouette as a Three shape (outline source for the wire stack). */
export function createBatShape() {
  const s = new THREE.Shape();
  const p = (x: number, y: number) => T(x, y);

  s.moveTo(...p(256, 18));
  s.bezierCurveTo(...p(256, 18), ...p(238, 78), ...p(238, 118));
  s.lineTo(...p(182, 78));
  s.lineTo(...p(202, 138));
  s.lineTo(...p(18, 158));
  s.lineTo(...p(0, 218));
  s.lineTo(...p(118, 198));
  s.lineTo(...p(158, 278));
  s.lineTo(...p(256, 218));
  s.lineTo(...p(354, 278));
  s.lineTo(...p(394, 198));
  s.lineTo(...p(512, 218));
  s.lineTo(...p(494, 158));
  s.lineTo(...p(310, 138));
  s.lineTo(...p(330, 78));
  s.lineTo(...p(274, 118));
  s.bezierCurveTo(...p(274, 78), ...p(256, 18), ...p(256, 18));
  s.closePath();
  return s;
}

export function createBatOutlineGeometry() {
  const pts = createBatShape().getPoints(140);
  if (pts.length && !pts[0].equals(pts[pts.length - 1])) {
    pts.push(pts[0].clone());
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  geo.center();
  return geo;
}

export function createEmblemShape() {
  return createBatShape();
}

export function createEmblemGeometry() {
  const geo = new THREE.ExtrudeGeometry(createBatShape(), {
    depth: 0.06,
    bevelEnabled: false,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}
