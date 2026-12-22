import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// Cards copy the rendered frame to their own canvas so the grid uses one WebGL context.
let cardRenderer;
let cardCount = 0;

export async function openModel(host, url, signal, fail, projectId, card = false) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Model unavailable");
  const { scene: model } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "");
  signal.throwIfAborted();

  const scene = new THREE.Scene();
  const bounds = new THREE.Box3().setFromObject(model);
  const sphere = bounds.getBoundingSphere(new THREE.Sphere());
  const radius = sphere.radius;
  model.position.copy(sphere.center).negate();
  const group = new THREE.Group();
  group.add(model);
  group.scale.setScalar(1 / radius);
  scene.add(group, new THREE.HemisphereLight(0xeaf5ff, 0x95b0d4, .68));
  for (const [x, y, z, color] of [[3, 5, 4, 0xffffff], [-4, 1, -3, 0x89e3ff], [0, -4, 1, 0xb6cdff]]) {
    const light = new THREE.DirectionalLight(color, 1.25);
    light.position.set(x, y, z);
    scene.add(light);
  }

  // Keep the original assembled coordinates and separate components radially.
  const parts = model.children.map((mesh, i) => {
    const offset = mesh.geometry.boundingBox.getCenter(new THREE.Vector3()).sub(sphere.center);
    if (offset.length() < radius * .03) offset.set(0, i % 2 ? -1 : 1, 0);
    return { mesh, start: mesh.position.clone(), delta: offset.normalize().multiplyScalar(radius * .55) };
  });

  const camera = new THREE.PerspectiveCamera(36, 1, .01, 100);
  const renderer = (card && cardRenderer) || new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.outputEncoding = THREE.sRGBEncoding;
  const canvas = card ? document.createElement("canvas") : renderer.domElement;
  const context = card && canvas.getContext("2d");
  if (card) {
    cardRenderer = renderer;
    cardCount++;
  }
  host.append(canvas);
  renderer.domElement.addEventListener("webglcontextlost", fail);
  const controls = new OrbitControls(camera, canvas);
  if (card) {
    controls.enableZoom = false;
    controls.enablePan = false;
    canvas.style.touchAction = "pan-y";
  }
  controls.minDistance = .25;
  controls.maxDistance = 18;
  const draw = () => {
    if (card && (renderer.domElement.width !== canvas.width || renderer.domElement.height !== canvas.height)) {
      renderer.setSize(canvas.width, canvas.height, false);
    }
    renderer.render(scene, camera);
    if (card) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(renderer.domElement, 0, 0);
    }
  };
  controls.addEventListener("change", draw);

  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (card) {
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
    } else {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
      renderer.setSize(w, h);
    }
    draw();
  }
  function explode(amount) {
    parts.forEach(({ mesh, start, delta }) => mesh.position.copy(start).addScaledVector(delta, amount));
    draw();
  }
  function reset() {
    controls.target.set(0, 0, 0);
    if (projectId === "spoon") {
      camera.position.set(.45, .64, 1).setLength(Math.max(2.12, 3.9 / camera.aspect));
    } else {
      camera.position.set(1.4, .72, 1.25).setLength(4 / Math.min(camera.aspect, 1));
    }
    controls.update();
    explode(0);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  reset();
  return {
    parts: parts.length, explode, reset,
    zoom(factor) {
      camera.position.sub(controls.target).multiplyScalar(factor).add(controls.target);
      controls.update();
    },
    dispose() {
      observer.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", fail);
      controls.dispose();
      model.traverse(object => {
        object.geometry?.dispose();
        object.material?.dispose();
      });
      if (!card || --cardCount === 0) {
        renderer.dispose();
        if (card) cardRenderer = null;
      }
      canvas.remove();
    },
  };
}
