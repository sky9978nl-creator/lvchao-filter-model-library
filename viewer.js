"use strict";

window.createFilterViewer = function createFilterViewer() {
  const { OrbitControls, RoomEnvironment } = window.FilterViewerAddons;
  const stage = document.querySelector("#stage");
  const axes = document.querySelector("#axes");
  const axisContext = axes.getContext("2d");
  const modeButtons = [...document.querySelectorAll("[data-mode]")];
  const viewButtons = [...document.querySelectorAll("[data-view]")];
  const modeText = {
    assembly: "完整立体装配",
    section: "沿主流道纵向剖切",
    explode: "展示零件装配关系",
  };
  const views = {
    iso: new THREE.Vector3(0.52, -1, 0.61),
    front: new THREE.Vector3(0, -1, 0.0001),
    top: new THREE.Vector3(0, -0.0001, 1),
  };
  const sectionDirection = new THREE.Vector3(0.12, -1, 0.08);
  const up = new THREE.Vector3(0, 0, 1);
  const clippingPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.18);
  const sectionParts = new THREE.Group();
  const viewBounds = { assembly: new THREE.Box3(), section: new THREE.Box3(), explode: new THREE.Box3() };
  const parts = [];
  let renderer, scene, camera, controls;
  let mode = "assembly";
  let initialDirection = views.iso;
  let currentDirection = views.iso;
  let ground;
  let hasInteracted = false;
  let dirty = true;
  let animating = false;
  let frameTime = 0;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function init() {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, stencil: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.localClippingEnabled = true;
    renderer.domElement.className = "model";
    renderer.domElement.tabIndex = 0;
    renderer.domElement.setAttribute("aria-label", "过滤器 3D 模型。鼠标拖动旋转，方向键平移，Shift 加方向键旋转，加号和减号缩放，0 键复位。");
    stage.prepend(renderer.domElement);

    scene = new THREE.Scene();
    scene.add(sectionParts);
    sectionParts.visible = false;
    camera = new THREE.PerspectiveCamera(36, 1, 2, 7500);
    camera.up.copy(up);
    camera.position.set(340, -550, 450);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !reduceMotion;
    controls.dampingFactor = 0.13;
    controls.minDistance = 45;
    controls.maxDistance = 6100;
    controls.rotateSpeed = 0.75;
    controls.zoomSpeed = 0.85;
    controls.zoomToCursor = true;
    controls.listenToKeyEvents(renderer.domElement);
    controls.addEventListener("change", () => { dirty = true; });
    controls.addEventListener("start", () => {
      hasInteracted = true;
      renderer.domElement.classList.add("dragging");
    });
    controls.addEventListener("end", () => renderer.domElement.classList.remove("dragging"));

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment(renderer);
    scene.environment = pmrem.fromScene(room, 0.03).texture;
    room.dispose();
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xe1f2ff, 0x63788a, 1.35));
    addLight(0xf2f8ff, 2.0, [-210, -350, 510]);
    addLight(0xc5e6ff, 1.15, [340, 180, 470]);
    addLight(0xffefd7, 0.65, [-295, 210, 90]);

    new ResizeObserver(resize).observe(stage);
    resize();

    modeButtons.forEach(button => button.addEventListener("click", () => setMode(button.dataset.mode)));
    viewButtons.forEach(button => button.addEventListener("click", () => fit(views[button.dataset.view])));
    document.querySelector("#zoom-in").addEventListener("click", () => zoom(1 / 1.22));
    document.querySelector("#zoom-out").addEventListener("click", () => zoom(1.22));
    document.querySelector("#reset").addEventListener("click", () => fit(defaultDirection()));
    renderer.domElement.addEventListener("keydown", event => {
      if (event.key === "+" || event.key === "=") zoom(1 / 1.22);
      else if (event.key === "-") zoom(1.22);
      else if (event.key === "0") fit(defaultDirection());
      else if (event.key.startsWith("Arrow")) hasInteracted = true;
      else return;
      event.preventDefault();
    });
    requestAnimationFrame(draw);
  }

  function addLight(color, intensity, position) {
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.fromArray(position);
    scene.add(light);
  }

  function materialFor(part) {
    const label = `${part.id || ""} ${part.name || ""}`.toLowerCase();
    const accent = /gasket|垫片|wheel|手轮|handle|手柄|mesh|网孔/.test(label);
    const textile = /mesh|网孔/.test(label);
    const color = part.color || "#a0b1bf";
    const material = new THREE.MeshStandardMaterial({
      color,
      metalness: part.metalness ?? (accent ? 0.12 : 0.64),
      roughness: part.roughness ?? (textile ? 0.54 : accent ? 0.45 : 0.32),
      envMapIntensity: accent ? 0.9 : 1.05,
      side: THREE.FrontSide,
    });
    return { material, label };
  }

  function addPart(part) {
    if (!part.vertices?.length || !part.faces?.length) return;
    const vertices = Array.isArray(part.vertices[0])
      ? flattenTriples(part.vertices, Float32Array)
      : new Float32Array(part.vertices);
    const IndexArray = vertices.length / 3 > 65535 ? Uint32Array : Uint16Array;
    const faces = Array.isArray(part.faces[0])
      ? flattenTriples(part.faces, IndexArray)
      : new IndexArray(part.faces);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    geometry.setIndex(new THREE.BufferAttribute(faces, 1));
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();

    const { material, label } = materialFor(part);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = part.name || part.id;
    const offset = new THREE.Vector3().fromArray(part.explode || [0, 0, 0]);
    const box = geometry.boundingBox;
    const sectioned = !/^(?:drain|vent)(?:_|$)/.test(part.id || "");
    const sectionBox = box.clone();
    if (sectioned) sectionBox.min.y = Math.max(sectionBox.min.y, -clippingPlane.constant);
    const onTakeoff = sectioned && sectionBox.isEmpty();
    viewBounds.assembly.union(box);
    if (!onTakeoff && !sectionBox.isEmpty()) viewBounds.section.union(sectionBox);
    viewBounds.explode.union(box.clone().translate(offset));
    scene.add(mesh);
    parts.push({ mesh, offset, box, sectionBox, label, sectioned, onTakeoff });
  }

  function flattenTriples(values, ArrayType) {
    const result = new ArrayType(values.length * 3);
    for (let index = 0; index < values.length; index += 1) result.set(values[index], index * 3);
    return result;
  }

  function addGround(bounds) {
    ground = new THREE.Group();
    const size = bounds.getSize(new THREE.Vector3());
    const span = Math.max(size.x, size.y, 100);
    const center = bounds.getCenter(new THREE.Vector3());
    const minZ = bounds.min.z;
    const grid = new THREE.GridHelper(3.8 * span, 55, 0x92a8b9, 0x7590a4);
    grid.rotation.x = Math.PI / 2;
    grid.position.set(center.x, center.y, minZ - 10);
    grid.material.transparent = true;
    grid.material.opacity = 0.15;
    grid.material.depthWrite = false;
    ground.add(grid);

    const shadowImage = document.createElement("canvas");
    shadowImage.width = shadowImage.height = 128;
    const context = shadowImage.getContext("2d");
    const gradient = context.createRadialGradient(64, 64, 9, 64, 64, 63);
    gradient.addColorStop(0, "rgba(0, 8, 17, 0.63)");
    gradient.addColorStop(0.5, "rgba(0, 8, 17, 0.22)");
    gradient.addColorStop(1, "rgba(0, 8, 17, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(span * 1.23, Math.max(size.y, size.x * 0.55) * 1.24),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(shadowImage), transparent: true, depthWrite: false,
      }),
    );
    shadow.position.set(center.x, center.y, minZ - 9);
    ground.add(shadow);
    scene.add(ground);
  }

  function prepareSection() {
    if (sectionParts.children.length) return;
    parts.forEach(({ mesh, box, label, sectioned }, index) => {
      if (!sectioned) return;
      if (box.min.y >= -clippingPlane.constant || box.max.y <= -clippingPlane.constant) return;
      const order = 10 + index * 3;
      const shadowMaterial = new THREE.MeshBasicMaterial({
        depthWrite: false,
        depthTest: false,
        colorWrite: false,
        stencilWrite: true,
        stencilFunc: THREE.AlwaysStencilFunc,
        clippingPlanes: [clippingPlane],
      });
      for (const [side, operation, renderOrder] of [
        [THREE.BackSide, THREE.IncrementWrapStencilOp, order],
        [THREE.FrontSide, THREE.DecrementWrapStencilOp, order + 1],
      ]) {
        const stencilMaterial = shadowMaterial.clone();
        stencilMaterial.side = side;
        stencilMaterial.stencilFail = operation;
        stencilMaterial.stencilZFail = operation;
        stencilMaterial.stencilZPass = operation;
        const stencilMesh = new THREE.Mesh(mesh.geometry, stencilMaterial);
        stencilMesh.renderOrder = renderOrder;
        sectionParts.add(stencilMesh);
      }
      shadowMaterial.dispose();
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const capColor = /basket|滤篮|滤网/.test(label) ? 0x77bbaf : 0xc6d8e2;
      const cap = new THREE.Mesh(
        new THREE.PlaneGeometry(size.x + 1, size.z + 1),
        new THREE.MeshBasicMaterial({
          color: capColor,
          side: THREE.DoubleSide,
          stencilWrite: true,
          stencilRef: 0,
          stencilFunc: THREE.NotEqualStencilFunc,
          stencilFail: THREE.ReplaceStencilOp,
          stencilZFail: THREE.ReplaceStencilOp,
          stencilZPass: THREE.ReplaceStencilOp,
        }),
      );
      cap.rotation.x = Math.PI / 2;
      cap.position.set(center.x, -clippingPlane.constant, center.z);
      cap.renderOrder = order + 2;
      cap.userData.ownsGeometry = true;
      cap.onAfterRender = context => context.clearStencil();
      sectionParts.add(cap);
    });
  }

  function defaultDirection() {
    return mode === "section" ? sectionDirection : initialDirection;
  }

  function setMode(next) {
    if (next === mode || !parts.length) return;
    mode = next;
    modeButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.mode === mode)));
    document.querySelector("#mode-detail").textContent = modeText[mode];

    if (next === "section") prepareSection();
    sectionParts.visible = next === "section";
    parts.forEach(({ mesh, sectioned, onTakeoff }) => {
      mesh.visible = next !== "section" || !onTakeoff;
      mesh.material.clippingPlanes = next === "section" && sectioned ? [clippingPlane] : [];
      mesh.material.needsUpdate = true;
      if (next === "section") mesh.position.set(0, 0, 0);
    });
    animating = !reduceMotion && next !== "section";
    if (!animating) placeParts(1);
    fit(defaultDirection());
  }

  function placeParts(amount) {
    let moving = false;
    for (const { mesh, offset } of parts) {
      const target = mode === "explode" ? offset : zero;
      mesh.position.lerp(target, amount);
      if (mesh.position.distanceToSquared(target) < 0.005) mesh.position.copy(target);
      else moving = true;
    }
    return moving;
  }

  const zero = new THREE.Vector3();
  function currentBounds() {
    return viewBounds[mode];
  }

  function fit(direction) {
    const bounds = currentBounds();
    if (bounds.isEmpty()) return;
    currentDirection = direction;
    hasInteracted = false;
    camera.fov = direction === views.top ? 8 : 36;
    camera.updateProjectionMatrix();
    const target = bounds.getCenter(new THREE.Vector3());
    const forward = direction.clone().normalize();
    const right = new THREE.Vector3().crossVectors(up, forward).normalize();
    const vertical = new THREE.Vector3().crossVectors(forward, right).normalize();
    const verticalLimit = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
    const horizontalLimit = verticalLimit * camera.aspect;
    let distance = 0;
    const corner = new THREE.Vector3();
    for (const { box, sectionBox, offset, onTakeoff } of parts) {
      if (mode === "section" && (onTakeoff || sectionBox.isEmpty())) continue;
      const fitBox = mode === "section" ? sectionBox : box;
      const translation = mode === "explode" ? offset : zero;
      for (const x of [fitBox.min.x, fitBox.max.x]) {
        for (const y of [fitBox.min.y, fitBox.max.y]) {
          for (const z of [fitBox.min.z, fitBox.max.z]) {
            corner.set(x, y, z).add(translation).sub(target);
            const projectedSize = Math.max(
              Math.abs(corner.dot(right)) / horizontalLimit,
              Math.abs(corner.dot(vertical)) / verticalLimit,
            );
            distance = Math.max(distance, corner.dot(forward) + 1.20 * projectedSize);
          }
        }
      }
    }
    const damping = controls.enableDamping;
    controls.enableDamping = false;
    controls.update();
    controls.target.copy(target);
    camera.position.copy(target).addScaledVector(forward, distance);
    camera.lookAt(target);
    controls.update();
    controls.enableDamping = damping;
    dirty = true;
  }

  function zoom(multiplier) {
    hasInteracted = true;
    const displacement = camera.position.clone().sub(controls.target);
    const distance = THREE.MathUtils.clamp(
      displacement.length() * multiplier,
      controls.minDistance,
      controls.maxDistance,
    );
    camera.position.copy(controls.target).add(displacement.setLength(distance));
    controls.update();
    dirty = true;
  }

  function resize() {
    const { width, height } = stage.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    if (!hasInteracted) fit(currentDirection);
    dirty = true;
  }

  const axisVectors = [
    ["X", new THREE.Vector3(1, 0, 0), "#ff9e98"],
    ["Y", new THREE.Vector3(0, 1, 0), "#94e6b3"],
    ["Z", new THREE.Vector3(0, 0, 1), "#a0d5ff"],
  ];
  function drawAxes() {
    if (!axisContext) return;
    axisContext.clearRect(0, 0, axes.width, axes.height);
    if (!parts.length) return;
    const orientation = camera.quaternion.clone().invert();
    const center = 33;
    axisContext.lineWidth = 1.7;
    axisContext.lineCap = "round";
    axisContext.font = "600 10px sans-serif";
    axisContext.textAlign = "center";
    axisContext.textBaseline = "middle";
    const ends = axisVectors.map(([name, vector, color]) => (
      { name, vector: vector.clone().applyQuaternion(orientation), color }
    ));
    ends.sort((a, b) => a.vector.z - b.vector.z);
    for (const { name, vector, color } of ends) {
      if (Math.hypot(vector.x, vector.y) < 0.17) continue;
      const x = center + vector.x * 20;
      const y = center - vector.y * 20;
      axisContext.beginPath();
      axisContext.moveTo(center, center);
      axisContext.lineTo(x, y);
      axisContext.strokeStyle = color;
      axisContext.stroke();
      axisContext.fillStyle = color;
      axisContext.fillText(name, center + vector.x * 30, center - vector.y * 30);
    }
    axisContext.beginPath();
    axisContext.arc(center, center, 2, 0, Math.PI * 2);
    axisContext.fillStyle = "#eaf1f5";
    axisContext.fill();
  }

  function draw(now) {
    controls.update();
    if (animating) {
      const elapsed = Math.min(50, now - frameTime);
      animating = placeParts(1 - Math.exp(-elapsed / 70));
      dirty = true;
    }
    if (dirty) {
      renderer.render(scene, camera);
      drawAxes();
      dirty = false;
    }
    frameTime = now;
    requestAnimationFrame(draw);
  }


  function clear() {
    for (const child of [...sectionParts.children]) {
      child.material.dispose();
      if (child.userData.ownsGeometry) child.geometry.dispose();
      child.removeFromParent();
    }
    for (const { mesh } of parts) {
      mesh.material.dispose();
      mesh.geometry.dispose();
      mesh.removeFromParent();
    }
    parts.length = 0;

    if (ground) {
      ground.children.forEach(child => {
        child.material.map?.dispose();
        child.material.dispose();
        child.geometry.dispose();
      });
      ground.removeFromParent();
      ground = undefined;
    }
    Object.values(viewBounds).forEach(bounds => bounds.makeEmpty());
    sectionParts.visible = false;
    mode = "assembly";
    modeButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.mode === mode)));
    document.querySelector("#mode-detail").textContent = modeText[mode];
    animating = false;
    dirty = true;
  }

  function load(meshParts, preferredView) {
    if (parts.length) clear();
    meshParts.forEach(addPart);
    if (viewBounds.assembly.isEmpty()) throw new Error("模型没有可显示的几何数据。");
    initialDirection = views[preferredView] || views.iso;
    const bounds = viewBounds.assembly;
    const span = bounds.getSize(new THREE.Vector3()).length();
    controls.minDistance = Math.max(10, span * 0.115);
    controls.maxDistance = Math.max(4000, span * 20);
    camera.far = controls.maxDistance * 1.5;
    addGround(bounds);
    fit(initialDirection);
  }

  init();
  return { clear, load };
};
