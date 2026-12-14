import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// World coords: x/y on the ground, z up. Three coords: (x, z, y).
const P = (x, y, z) => new THREE.Vector3(x, z, y);

const COLORS = {
  grass: "#7BC47F", grass2: "#6DB873", dirt: "#9C6B43", sand: "#EBD9A6",
  slab: "#E9EEF3", roof: "#6B7785", gray: "#9AA3AE", red: "#E8543A",
  leaf: "#3E9B57", leaf2: "#58B56E", screen: "#3CE0FF", coffee: "#5A3A22",
  lit: "#FFE08A", white: "#F7F9FC",
};

const box = new THREE.BoxGeometry(1, 1, 1);

function voxMesh(list, material) {
  const mesh = new THREE.InstancedMesh(box, material, list.length);
  const o = new THREE.Object3D();
  const c = new THREE.Color();
  list.forEach((v, i) => {
    o.position.set(v.x, v.z, v.y);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
    mesh.setColorAt(i, c.set(v.c));
  });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function buildVoxels() {
  const b = {};
  const put = (bucket, x, y, z, c) => (b[bucket] ||= []).push({ x, y, z, c });
  const land = new Set();

  for (let x = -15; x <= 15; x++) {
    for (let y = -15; y <= 15; y++) {
      const r = Math.hypot(x, y);
      const a = Math.atan2(y, x);
      const R = 13.5 + 1.2 * Math.sin(3 * a) + 0.8 * Math.cos(5 * a + 1);
      if (r >= R) continue;
      land.add(`${x},${y}`);
      put("ground", x, y, -1, COLORS.dirt);
      if (r > R - 1.8) put("ground", x, y, 0, COLORS.sand);
      else {
        put("ground", x, y, 0, COLORS.dirt);
        put("ground", x, y, 1, (x + y) & 1 ? COLORS.grass : COLORS.grass2);
      }
    }
  }

  // Sistemas: modern glass towers
  const tower = (x0, y0, wx, wy, h, glass, frame, slab) => {
    for (let dx = 0; dx < wx; dx++) {
      for (let dy = 0; dy < wy; dy++) {
        for (let z = 2; z <= h + 1; z++) {
          const corner = (dx === 0 || dx === wx - 1) && (dy === 0 || dy === wy - 1);
          if (corner) put("sis", x0 + dx, y0 + dy, z, frame);
          else if ((z - 1) % slab === 0) put("sis", x0 + dx, y0 + dy, z, COLORS.slab);
          else put("sisGlass", x0 + dx, y0 + dy, z, glass);
        }
        put("sis", x0 + dx, y0 + dy, h + 2, COLORS.roof);
      }
    }
  };
  tower(-6, -7, 3, 3, 12, "#8FC3EA", "#34495E", 3);
  put("sis", -5, -6, 15, COLORS.gray);
  put("sis", -5, -6, 16, COLORS.gray);
  put("sisTip", -5, -6, 17, COLORS.red);
  tower(-2, -8, 3, 2, 8, "#4A7FB5", "#22303F", 2);
  put("sis", -1, -8, 11, "#C9CED6");
  put("sis", 0, -8, 11, "#C9CED6");
  tower(-8, -4, 2, 3, 5, "#9AD1BE", "#3B5249", 2);
  put("sis", -8, -3, 8, COLORS.leaf2);
  put("sis", -7, -2, 8, COLORS.leaf);
  put("sis", -7, -4, 8, COLORS.leaf2);

  // IA: friendly robot
  const RB = "#E8ECF2", RH = "#F5F7FA", RA = "#8B79B3", RD = "#4A5060";
  [3, 5].forEach((x) => {
    put("ia", x, -6, 2, RD);
    put("ia", x, -6, 3, RD);
    put("ia", x, -5, 2, RD);
  });
  for (let x = 2; x <= 6; x++) {
    for (let y = -7; y <= -5; y++) {
      for (let z = 4; z <= 7; z++) {
        const chest = y === -5 && x >= 3 && x <= 5 && (z === 5 || z === 6);
        put(chest ? "iaScreen" : "ia", x, y, z, chest ? COLORS.screen : z === 4 ? RA : RB);
      }
      for (let z = 9; z <= 11; z++) {
        const eye = y === -5 && z === 10 && (x === 3 || x === 5);
        if (eye) put("iaEyes", x, y, 0, COLORS.screen);
        else put("ia", x, y, z, y === -5 && z === 9 && x === 4 ? RD : RH);
      }
    }
  }
  put("ia", 4, -6, 8, RD);
  put("ia", 1, -6, 10, RA);
  put("ia", 7, -6, 10, RA);
  put("ia", 4, -6, 12, RD);
  put("iaTip", 4, -6, 13, COLORS.red);
  put("ia", 1, -6, 7, RB);
  put("ia", 1, -6, 6, RB);
  put("ia", 1, -6, 5, RD);
  // right arm, relative to the shoulder pivot (7, -6, 7.5)
  put("iaArm", 0, 0, -0.5, RB);
  put("iaArm", 0, 0, -1.5, RB);
  put("iaArm", 0, 0, -2.5, RD);

  // Jogos: classic controller + console
  const CG = "#B8BCC6", CD = "#7E838E";
  for (let x = -6; x <= -4; x++) {
    for (let y = 0; y <= 8; y++) {
      if ((x === -6 || x === -4) && (y === 0 || y === 8)) continue;
      put("jog", x, y, 2, CD);
      put("jog", x, y, 3, CG);
    }
  }
  [[-6, 6, "#3D7BE0"], [-4, 6, "#E8543A"], [-5, 5, "#3FB06A"], [-5, 7, "#F2C94C"]].forEach(([x, y, c]) => put("jogBtn", x, y, 4, c));
  put("jog", -5, 4, 4, "#4A4E57");
  [[-6, 2], [-4, 2], [-5, 1], [-5, 3], [-5, 2]].forEach(([x, y]) => put("jog", x, y, 4, "#2A2C31"));
  put("jog", -3, 7, 2, "#2A2C31");
  put("jogPlug", 0, 0, 0, "#4A4E57");
  for (let x = -1; x <= 0; x++) {
    for (let y = 6; y <= 8; y++) {
      put("jog", x, y, 2, "#C5C9D1");
      if (!(x === 0 && y === 8)) put("jog", x, y, 3, "#D9DCE2");
    }
  }

  // Café: mug with thin walls, handle and saucer
  for (let x = -3; x <= 3; x++) {
    for (let y = -3; y <= 3; y++) {
      if (!(Math.abs(x) === 3 && Math.abs(y) === 3)) put("cafe", x, y, 2, "#E9E6E0");
    }
  }
  for (let x = -2; x <= 2; x++) {
    for (let y = -2; y <= 2; y++) {
      const wall = Math.abs(x) === 2 || Math.abs(y) === 2;
      for (let z = 3; z <= 7; z++) {
        if (wall) put("cafe", x, y, z, z === 5 ? "#C06C84" : "#FFFFFF");
        else if (z <= 6) put("cafe", x, y, z, z === 6 && x === 0 && y === 0 ? "#C99A6B" : COLORS.coffee);
      }
    }
  }
  [[3, 6], [4, 6], [4, 5], [4, 4], [3, 4]].forEach(([x, z]) => put("cafe", x, 0, z, "#FFFFFF"));

  // Educação: schoolhouse, bell, books with an apple
  for (let x = 5; x <= 9; x++) {
    for (let y = 1; y <= 3; y++) {
      for (let z = 2; z <= 4; z++) {
        const door = y === 3 && x === 7 && z <= 3;
        const win = (y === 3 && z === 3 && x !== 7) || (x === 9 && y === 2 && z === 3);
        if (win) put("eduWin", x, y, z, "#7FB8E6");
        else put("edu", x, y, z, door ? "#8A5A35" : "#F3E3C3");
      }
      put("edu", x, y, 5, "#B8412E");
    }
    put("edu", x, 2, 6, "#B8412E");
  }
  put("edu", 7, 2, 7, "#FFFFFF");
  put("eduBell", 0, 0, -0.5, "#F2C46D"); // relative to pivot (7, 2, 8.5)
  put("edu", 7, 2, 9, "#B8412E");
  [["#3D7BE0", 2], ["#E8543A", 3], ["#3FB06A", 4]].forEach(([c, z]) => {
    for (let x = 3; x <= 4; x++) for (let y = 6; y <= 7; y++) put("edu", x, y, z, c);
  });
  put("eduApple", 0, 0, 0, "#E8543A");
  put("eduApple", 0, 0, 1, COLORS.leaf2);

  // Valise: hot-air balloon carrying a suitcase (relative to the balloon centre)
  for (let dx = -2; dx <= 2; dx++) {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dz = -2; dz <= 3; dz++) {
        const rr = dx * dx + dy * dy + (dz > 0 ? dz * dz * 0.6 : dz * dz * 1.2);
        if (rr <= 5.2) put("valise", dx, dy, dz, (dx + 10) % 2 ? "#C06C84" : "#F6E3D4");
      }
    }
  }
  put("valise", 0, 0, -3, "#C99A6B");
  [[-1, 0], [0, 0], [1, 0]].forEach(([dx]) => {
    put("valise", dx, 0, -6, "#8A5A35");
    put("valise", dx, 0, -7, "#8A5A35");
  });
  put("valise", 0, 0, -5.4, "#3A2A1C");

  return { b, land };
}

export function createIsland(container, opts = {}) {
  const { labels = {}, bubbles = {}, onPick = () => {}, onHover = () => {}, onReady = () => {} } = opts;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.touchAction = "pan-y";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400);
  camera.position.set(60, 52, 60);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 4, 0);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minZoom = 0.8;
  controls.maxZoom = 2.4;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.2;
  controls.autoRotate = !reduceMotion;
  controls.autoRotateSpeed = 0.5;
  controls.enableZoom = false; // keep page scroll; zoom via buttons
  let idleTimer = null;
  controls.addEventListener("start", () => {
    controls.autoRotate = false;
    clearTimeout(idleTimer);
  });
  controls.addEventListener("end", () => {
    clearTimeout(idleTimer);
    if (!reduceMotion) idleTimer = setTimeout(() => (controls.autoRotate = true), 8000);
  });

  const hemi = new THREE.HemisphereLight("#ffffff", "#9fb89a", 1.7);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight("#ffffff", 2.4);
  sun.position.set(14, 30, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 80 });
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  const { b, land } = buildVoxels();
  const disposables = [];
  const lambert = () => {
    const m = new THREE.MeshLambertMaterial({ color: "#ffffff" });
    disposables.push(m);
    return m;
  };
  const basic = (color) => {
    const m = new THREE.MeshBasicMaterial({ color });
    disposables.push(m);
    return m;
  };

  scene.add(voxMesh(b.ground, lambert()));

  const placeGroups = {};
  const placeMats = {};
  const pickables = [];
  const group = (id) => {
    if (!placeGroups[id]) {
      placeGroups[id] = new THREE.Group();
      placeMats[id] = lambert();
      scene.add(placeGroups[id]);
    }
    return placeGroups[id];
  };
  const addMesh = (id, mesh, parent) => {
    mesh.traverse((o) => (o.userData.place = id));
    (parent || group(id)).add(mesh);
    pickables.push(mesh);
    return mesh;
  };

  // Static parts
  ["sis", "ia", "jog", "cafe", "edu"].forEach((id) => addMesh(id, voxMesh(b[id], (group(id), placeMats[id]))));

  // Sistemas: glass (colors animated), blinking tip
  const glass = addMesh("sis", voxMesh(b.sisGlass, placeMats.sis));
  const glassBase = b.sisGlass.map((v) => ({ z: v.z, c: new THREE.Color(v.c), rnd: Math.random() }));
  const tipMat = basic(COLORS.red);
  addMesh("sis", voxMesh(b.sisTip, tipMat));

  // IA: chest screen, eyes (blink by squashing), arm (waves), tip
  const screen = addMesh("ia", voxMesh(b.iaScreen, basic("#ffffff")));
  const eyes = new THREE.Group();
  eyes.position.set(0, 10, 0);
  group("ia").add(eyes);
  addMesh("ia", voxMesh(b.iaEyes, basic("#ffffff")), eyes);
  const arm = new THREE.Group();
  arm.position.copy(P(7, -6, 7.5));
  group("ia").add(arm);
  addMesh("ia", voxMesh(b.iaArm, placeMats.ia), arm);
  addMesh("ia", voxMesh(b.iaTip, tipMat));

  // Jogos: buttons, plug, LED
  const btns = addMesh("jog", voxMesh(b.jogBtn, placeMats.jog));
  const plug = new THREE.Group();
  plug.position.copy(P(-2, 7, 2));
  group("jog").add(plug);
  addMesh("jog", voxMesh(b.jogPlug, placeMats.jog), plug);
  const ledMat = basic(COLORS.red);
  const led = new THREE.Mesh(box, ledMat);
  led.position.copy(P(0, 8, 3));
  addMesh("jog", led);

  // Educação: windows, bell, apple
  const eduWinMat = lambert();
  const eduWin = addMesh("edu", voxMesh(b.eduWin, eduWinMat));
  const bell = new THREE.Group();
  bell.position.copy(P(7, 2, 8.5));
  group("edu").add(bell);
  addMesh("edu", voxMesh(b.eduBell, placeMats.edu), bell);
  const apple = new THREE.Group();
  apple.position.copy(P(4, 7, 5));
  group("edu").add(apple);
  addMesh("edu", voxMesh(b.eduApple, placeMats.edu), apple);

  // Café: steam + coin
  const steamMat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.8 });
  disposables.push(steamMat);
  const steam = Array.from({ length: 6 }, () => {
    const m = new THREE.Mesh(box, steamMat);
    m.scale.setScalar(0.25);
    scene.add(m);
    return m;
  });
  const coinGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.14, 28);
  const coinMat = new THREE.MeshLambertMaterial({ color: "#F2C46D", emissive: "#5a3d00", transparent: true });
  disposables.push(coinGeo, coinMat);
  const coin = new THREE.Mesh(coinGeo, coinMat);
  coin.rotation.order = "YXZ";
  coin.visible = false;
  scene.add(coin);

  // Valise: balloon that circles the island
  const balloon = new THREE.Group();
  group("valise").add(balloon);
  addMesh("valise", voxMesh(b.valise, placeMats.valise || (group("valise"), placeMats.valise)), balloon);
  const flameMat = basic("#FFB23F");
  const flame = new THREE.Mesh(box, flameMat);
  flame.position.set(0, -4.4, 0);
  flame.scale.set(0.5, 0.7, 0.5);
  balloon.add(flame);
  const ropeGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-1.5, -2.2, 0), new THREE.Vector3(-1.4, -5.6, 0),
    new THREE.Vector3(1.5, -2.2, 0), new THREE.Vector3(1.4, -5.6, 0),
    new THREE.Vector3(0, -2.2, -1.5), new THREE.Vector3(0, -5.6, -0.4),
    new THREE.Vector3(0, -2.2, 1.5), new THREE.Vector3(0, -5.6, 0.4),
  ]);
  const ropeMat = new THREE.LineBasicMaterial({ color: "#5a4632" });
  disposables.push(ropeGeo, ropeMat);
  balloon.add(new THREE.LineSegments(ropeGeo, ropeMat));
  const flameLight = new THREE.PointLight("#FFB23F", 0, 8);
  flameLight.position.set(0, -4, 0);
  balloon.add(flameLight);

  // Water: low-poly animated plane
  const waterGeo = new THREE.PlaneGeometry(48, 48, 48, 48);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshLambertMaterial({ color: "#6AA8D2", flatShading: true, transparent: true, opacity: 0.92 });
  disposables.push(waterGeo, waterMat);
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.y = 0.15;
  water.receiveShadow = true;
  scene.add(water);
  const wPos = waterGeo.attributes.position;
  const wBase = Float32Array.from(wPos.array);

  // Clouds
  const cloudMat = new THREE.MeshLambertMaterial({ color: "#ffffff", transparent: true, opacity: 0.95 });
  disposables.push(cloudMat);
  const cloudShape = [[0, 0], [1, 0], [2, 0], [1, 1], [-1, 0], [0, 1], [1, -1], [2, 1]];
  const clouds = [[-10, 6, 0], [6, -12, 14], [-14, -6, 27]].map(([x, y, off]) => {
    const g = new THREE.Group();
    cloudShape.forEach(([dx, dy]) => {
      const m = new THREE.Mesh(box, cloudMat);
      m.position.set(dx, 0, dy);
      g.add(m);
    });
    g.position.copy(P(x, y, 19));
    g.userData = { y, off };
    scene.add(g);
    return g;
  });

  // Bubbles (ON / oi! / ding!)
  const bubbleAnchors = { jog: P(-0.5, 7, 5.5), ia: P(8.5, -6, 12), edu: P(9.5, 2, 10) };
  const bubbleEls = {};
  Object.entries(bubbles).forEach(([id, text]) => {
    const el = document.createElement("div");
    el.className = "hub-bubble";
    el.dataset.place = id;
    el.textContent = text;
    el.style.cssText = "position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .15s";
    container.appendChild(el);
    bubbleEls[id] = el;
  });

  // Label anchors (three coords); valise follows the balloon
  const anchors = {
    sis: P(-5, -6, 18), ia: P(4, -6, 15.5), jog: P(-5, 4, 6.5),
    edu: P(7, 2, 11), cafe: P(2.5, 2.5, 8.5), valise: new THREE.Vector3(),
  };

  // State
  let active = null;
  let hover = null;
  let night = false;
  let activeSince = 0;
  let lastActive = null;
  let glassDirty = true;
  let width = 1, height = 1;
  const clock = new THREE.Clock();
  const tmp = new THREE.Vector3();
  const o = new THREE.Object3D();
  const col = new THREE.Color();
  const lit = new THREE.Color(COLORS.lit);
  const screenA = new THREE.Color(COLORS.screen), screenB = new THREE.Color("#1FA8C9");
  let balloonAngle = 0.6;
  let balloonLift = 0;
  let balloonSpin = 0;

  function resize() {
    width = container.clientWidth || 1;
    height = container.clientHeight || 1;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = width + "px";
    renderer.domElement.style.height = height + "px";
    const aspect = width / height;
    // The page can make room for text over the island: --island-scale (>1 shows
    // more around the island) and --island-shift (fraction of the width to move it right)
    const css = getComputedStyle(container);
    const scale = parseFloat(css.getPropertyValue("--island-scale")) || 1;
    const shift = parseFloat(css.getPropertyValue("--island-shift")) || 0;
    const view = (aspect < 1 ? 34 / aspect : Math.max(40, 46 / aspect)) * scale;
    camera.left = (-view * aspect) / 2 - shift * view * aspect;
    camera.right = (view * aspect) / 2 - shift * view * aspect;
    camera.top = view / 2;
    camera.bottom = -view / 2;
    camera.updateProjectionMatrix();
  }

  function toScreen(v) {
    tmp.copy(v).project(camera);
    return [((tmp.x + 1) / 2) * width, ((1 - tmp.y) / 2) * height, tmp.z];
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function pick(e) {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(pickables, false)[0];
    return hit ? hit.object.userData.place : null;
  }
  let downAt = null;
  const onMove = (e) => {
    if (e.pointerType === "touch") return;
    const id = pick(e);
    if (id !== hover) {
      hover = id;
      renderer.domElement.style.cursor = id ? "pointer" : "grab";
      onHover(id);
    }
  };
  const onDown = (e) => (downAt = [e.clientX, e.clientY]);
  const onUp = (e) => {
    if (!downAt) return;
    const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
    downAt = null;
    if (moved < 6) {
      const id = pick(e);
      if (id) onPick(id);
    }
  };
  const onLeave = () => {
    hover = null;
    onHover(null);
  };
  renderer.domElement.addEventListener("pointermove", onMove);
  renderer.domElement.addEventListener("pointerdown", onDown);
  renderer.domElement.addEventListener("pointerup", onUp);
  renderer.domElement.addEventListener("pointerleave", onLeave);

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) clock.getDelta();
  });
  io.observe(container);

  let readyFired = false;

  function tick() {
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const cur = hover || active;
    if (cur !== lastActive) {
      lastActive = cur;
      activeSince = t;
      glassDirty = true;
    }
    const p = cur ? Math.min(1, (t - activeSince) / 0.45) : 0;

    Object.entries(placeMats).forEach(([id, m]) => m.emissive.setScalar(id === cur ? 0.07 : 0));

    // Water
    for (let i = 0; i < wPos.count; i++) {
      const x = wBase[i * 3], z = wBase[i * 3 + 2];
      wPos.array[i * 3 + 1] = 0.12 * Math.sin(x * 0.5 + t * 1.4) + 0.1 * Math.cos(z * 0.6 + t * 1.1);
    }
    wPos.needsUpdate = true;

    // Blinking tips
    tipMat.color.set(Math.sin(t * 5) > 0 ? COLORS.red : "#6E2418");

    // Glass: night lights + rising light wave when active
    if (glassDirty || cur === "sis") {
      glassBase.forEach((g, i) => {
        let on = night && g.rnd > 0.45;
        if (cur === "sis" && (((g.z - t * 10) % 14) + 14) % 14 < 3) on = true;
        glass.setColorAt(i, on ? lit : g.c);
      });
      glass.instanceColor.needsUpdate = true;
      glassDirty = cur === "sis";
    }

    // Robot
    const blink = t % 3.2 < 0.14 || (cur === "ia" && t % 0.9 < 0.1);
    eyes.scale.y = blink ? 0.15 : 1;
    if (cur === "ia") {
      b.iaScreen.forEach((v, i) => screen.setColorAt(i, (Math.floor(t * 8) + v.x + v.z) & 1 ? screenA : screenB));
      screen.instanceColor.needsUpdate = true;
    }
    const armTarget = cur === "ia" ? 2.3 + 0.45 * Math.sin(t * 9) : 0;
    arm.rotation.z += (armTarget - arm.rotation.z) * Math.min(1, dt * 10);

    // Controller: plug slides in, LED goes green, buttons press
    plug.position.x = -2 + (cur === "jog" ? 0.75 * p : 0);
    ledMat.color.set(cur === "jog" && p > 0.8 ? "#3BE36B" : COLORS.red);
    b.jogBtn.forEach((v, i) => {
      const press = cur === "jog" && (Math.floor(t * 5) + v.x + v.y) & 1 ? -0.25 : 0;
      o.position.set(v.x, v.z + press, v.y);
      o.updateMatrix();
      btns.setMatrixAt(i, o.matrix);
    });
    btns.instanceMatrix.needsUpdate = true;

    // School
    bell.rotation.z = cur === "edu" ? Math.sin(t * 12) * 0.5 : 0;
    apple.position.y = 5 + (cur === "edu" ? Math.abs(Math.sin(t * 6)) * 0.5 : 0);
    eduWinMat.emissive.set(night || cur === "edu" ? "#C9A040" : "#000000");

    // Steam + coin
    steam.forEach((m, i) => {
      const ph = (t * 0.5 + i / steam.length) % 1;
      m.position.copy(P(Math.sin(i * 2 + t) * 0.5, 0, 7.6 + ph * 4));
      m.scale.setScalar(0.28 * (1 - ph * 0.5));
    });
    steamMat.opacity = 0.75;
    coin.visible = cur === "cafe";
    if (coin.visible) {
      const ph = ((t - activeSince) * 0.75) % 1;
      coin.position.copy(P(0, 0, 8 + ph * 6));
      coin.rotation.set(Math.PI / 2, t * 6, 0);
      coinMat.opacity = 1 - ph * 0.6;
    }

    // Balloon: slow orbit, flame flicker; on focus it pauses, flares and climbs
    // It always floats behind the island (relative to the camera), drifting side to side,
    // so it never covers the buildings. On focus it pauses, flares and does a slow spin.
    const focus = cur === "valise";
    if (!focus && !reduceMotion) balloonAngle += dt * 0.1;
    balloonLift += ((focus ? 1.5 : 0) - balloonLift) * Math.min(1, dt * 3);
    balloonSpin += focus ? dt * 1.6 : 0;
    const az = controls.getAzimuthalAngle();
    const phi = az + Math.PI + 1.3 + Math.sin(balloonAngle) * 0.3;
    const R = 13;
    balloon.position.set(Math.sin(phi) * R, 11 + Math.sin(t * 0.9) * 0.4 + balloonLift, Math.cos(phi) * R);
    balloon.rotation.y = az + balloonSpin;
    balloon.rotation.z = Math.sin(t * 0.7) * 0.05;
    const flick = 0.75 + Math.sin(t * 23) * 0.15 + Math.sin(t * 37) * 0.1;
    const flare = focus ? 1.9 : 1;
    flame.scale.set(0.5 * flare, 0.7 * flare * flick, 0.5 * flare);
    flameLight.intensity = (focus ? 30 : 6) * flick;
    anchors.valise.copy(balloon.position).add(tmp.set(0, 4.2, 0));

    // Clouds drift
    clouds.forEach((g) => {
      const x = ((t * 0.5 + g.userData.off) % 44) - 22;
      g.position.x = x;
    });

    controls.update();
    renderer.render(scene, camera);

    // Labels and bubbles follow their anchors
    Object.entries(labels).forEach(([id, el]) => {
      if (!el || !anchors[id]) return;
      const [x, y] = toScreen(anchors[id]);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    });
    Object.entries(bubbleEls).forEach(([id, el]) => {
      const show = cur === id && p >= 1 && (id !== "edu" || Math.sin(t * 12) > -0.3);
      el.style.opacity = show ? "1" : "0";
      if (show) {
        const [x, y] = toScreen(bubbleAnchors[id]);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }
    });

    if (!readyFired) {
      readyFired = true;
      onReady();
    }
  }
  renderer.setAnimationLoop(tick);

  return {
    setActive(id) {
      active = id;
    },
    setNight(v) {
      night = !!v;
      hemi.intensity = night ? 0.85 : 1.7;
      sun.intensity = night ? 0.8 : 2.4;
      sun.color.set(night ? "#9fb4ff" : "#ffffff");
      waterMat.color.set(night ? "#2B4766" : "#6AA8D2");
      glassDirty = true;
    },
    zoom(factor) {
      camera.zoom = THREE.MathUtils.clamp(camera.zoom * factor, controls.minZoom, controls.maxZoom);
      camera.updateProjectionMatrix();
    },
    dispose() {
      renderer.setAnimationLoop(null);
      clearTimeout(idleTimer);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("pointerleave", onLeave);
      scene.traverse((obj) => {
        if (obj.isInstancedMesh) obj.dispose();
      });
      disposables.forEach((d) => d.dispose());
      Object.values(bubbleEls).forEach((el) => el.remove());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
