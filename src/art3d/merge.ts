import * as THREE from "three";
import { INK, toonGradient } from "./kit";

/**
 * Heroes and pets are made of dozens of shapes, and each one costs the phone two draws (itself and its ink outline).
 * Shapes in the same joint never move apart, so this joins them: one mesh for the colours, one for what glows, one for the ink.
 */

/** What a shape tells about its outline: its share of the ink width, and a copy to draw it from if not itself. */
export interface InkInfo {
  line: number;
  from?: THREE.BufferGeometry;
}

/** The ink: the shape's back side, pushed outwards by a fixed number of pixels (like drei's Outlines). */
function inkMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { ink: { value: 0 }, size: { value: new THREE.Vector2(1, 1) }, color: { value: new THREE.Color(INK) } },
    vertexShader: /* glsl */ `
      attribute float line;
      uniform float ink;
      uniform vec2 size;
      void main() {
        vec4 at = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec4 out4 = projectionMatrix * modelViewMatrix * vec4(normal, 0.0);
        float len = length(out4.xy);
        if (len > 1e-6) at.xy += out4.xy / len * ink * line / size * at.w * 2.0;
        gl_Position = at;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 color;
      void main() {
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

class Bucket {
  pos: number[] = [];
  normal: number[] = [];
  extra: number[] = [];
  index: number[] = [];

  /** Adds a shape as it sits in its joint. `extra` is stored for every point; `welded` smooths over hard edges. */
  add(g: THREE.BufferGeometry, m: THREE.Matrix4, extra: number[] | THREE.BufferAttribute | THREE.InterleavedBufferAttribute, welded = false) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const first = this.pos.length / 3;
    const turn = new THREE.Matrix3().getNormalMatrix(m);
    const v = new THREE.Vector3();
    const sums = new Map<string, THREE.Vector3>();
    const key = (i: number) => `${Math.round(p.getX(i) * 1e4)},${Math.round(p.getY(i) * 1e4)},${Math.round(p.getZ(i) * 1e4)}`;
    if (welded) {
      for (let i = 0; i < p.count; i++) {
        const k = key(i);
        const s = sums.get(k);
        v.fromBufferAttribute(n, i);
        if (s) s.add(v);
        else sums.set(k, v.clone());
      }
    }
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m);
      this.pos.push(v.x, v.y, v.z);
      if (welded) v.copy(sums.get(key(i))!);
      else v.fromBufferAttribute(n, i);
      v.applyMatrix3(turn).normalize();
      this.normal.push(v.x, v.y, v.z);
      if (Array.isArray(extra)) this.extra.push(...extra);
      else this.extra.push(extra.getX(i), extra.getY(i), extra.getZ(i));
    }
    // A mirrored shape is inside out: turn its triangles round.
    const [b, c] = m.determinant() < 0 ? [2, 1] : [1, 2];
    const count = g.index?.count ?? p.count;
    const at = (i: number) => first + (g.index ? g.index.getX(i) : i);
    for (let i = 0; i < count; i += 3) this.index.push(at(i), at(i + b), at(i + c));
  }

  mesh(material: THREE.Material, extra: "color" | "line"): THREE.Mesh {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.normal, 3));
    g.setAttribute(extra, new THREE.Float32BufferAttribute(this.extra, extra === "color" ? 3 : 1));
    g.setIndex(this.index);
    return new THREE.Mesh(g, material);
  }
}

export interface Merged {
  /** The ink width in pixels, and the size of the picture it is drawn in. */
  setInk: (width: number, w: number, h: number) => void;
  undo: () => void;
}

/** Joins the shapes under `root`, joint by joint. See-through shapes stay as they are. */
export function mergeShapes(root: THREE.Object3D): Merged {
  const ink = inkMaterial();
  const toon = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: toonGradient() });
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const moved: { o: THREE.Object3D; parent: THREE.Object3D }[] = [];
  const added: THREE.Mesh[] = [];

  const joint = (top: THREE.Object3D) => {
    const [body, light, lines] = [new Bucket(), new Bucket(), new Bucket()];
    const walk = (o: THREE.Object3D, m: THREE.Matrix4) => {
      for (const child of [...o.children]) {
        child.updateMatrix();
        if (child.userData.joint) {
          joint(child);
          continue;
        }
        const here = m.clone().multiply(child.matrix);
        if (child instanceof THREE.Mesh) {
          const material = child.material as THREE.MeshToonMaterial | THREE.MeshBasicMaterial;
          if (material.transparent) continue;
          const g = child.geometry as THREE.BufferGeometry;
          (material instanceof THREE.MeshToonMaterial ? body : light).add(g, here, material.vertexColors ? g.attributes.color : material.color.toArray());
          const info = child.userData.ink as InkInfo | undefined;
          if (info?.line) lines.add(info.from ?? g, here, [info.line], !info.from);
          moved.push({ o: child, parent: o });
          o.remove(child);
        } else walk(child, here);
      }
    };
    walk(top, new THREE.Matrix4());
    for (const [bucket, material, extra] of [[body, toon, "color"], [light, glow, "color"], [lines, ink, "line"]] as const) {
      if (!bucket.index.length) continue;
      const mesh = bucket.mesh(material, extra);
      added.push(mesh);
      top.add(mesh);
    }
  };
  joint(root);

  return {
    setInk: (width, w, h) => {
      ink.uniforms.ink.value = width;
      ink.uniforms.size.value.set(w, h);
    },
    undo: () => {
      for (const mesh of added) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
      }
      for (const { o, parent } of moved) parent.add(o);
      for (const m of [ink, toon, glow]) m.dispose();
    },
  };
}
