/* ============================================================
   gallery3d.js — Galeria 3D: Sketchfab (personagens reais) + GLB + aura
   ============================================================ */
(function () {
  window.FEM = window.FEM || {};

  const MKEY = "fem.models.v1";
  window.FEM.Models = {
    all() { try { return JSON.parse(localStorage.getItem(MKEY)) || {}; } catch (e) { return {}; } },
    get(id) { return this.all()[id] || ""; },
    set(id, url) { const m = this.all(); if (url) m[id] = url; else delete m[id]; localStorage.setItem(MKEY, JSON.stringify(m)); }
  };

  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return { r: parseInt(h.substring(0, 2), 16) / 255, g: parseInt(h.substring(2, 4), 16) / 255, b: parseInt(h.substring(4, 6), 16) / 255 };
  }

  function createSketchfab(container, model, opts) {
    const W = container.clientWidth || 420;
    const H = container.clientHeight || 420;
    container.innerHTML =
      '<div class="viewer-3d sketchfab-viewer" style="width:100%;height:100%;min-height:' + H + 'px;border-radius:14px;overflow:hidden;position:relative;background:#05040a">' +
        '<iframe title="' + (model.title || "Modelo 3D") + '" width="100%" height="100%" style="border:0;min-height:' + H + 'px" ' +
          'src="' + model.embed + '" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen loading="lazy"></iframe>' +
        '<div class="sf-credit muted">3D: <a href="' + model.page + '" target="_blank" rel="noopener">' + model.author + '</a> · ' + model.license + '</div>' +
      '</div>';
    return {
      dispose() { container.innerHTML = ""; },
      setTheme() {}
    };
  }

  function createAura(container, opts) {
    opts = opts || {};
    const color = opts.color || "#8b5cf6";
    const element = opts.element || "default";
    const modelUrl = opts.modelUrl || null;

    if (typeof THREE === "undefined") {
      container.innerHTML =
        '<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;background:radial-gradient(circle at 50% 40%, ' + color + '33, #05040a 70%)">' +
        '<div><div style="font-family:\'Noto Sans JP\',sans-serif;font-size:84px;color:' + color + '">呪</div>' +
        '<div style="color:#9a93b8;font-size:12px">Three.js indisponível</div></div></div>';
      return { dispose: function () {}, setTheme: function () {} };
    }

    const W = container.clientWidth || 320;
    const H = container.clientHeight || 320;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
    camera.position.set(0, 1.4, 6.2);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x05040a, 1);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    let controls = null;
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 3.5;
      controls.maxDistance = 9;
      controls.target.set(0, 1.1, 0);
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.1;
    }

    const c = new THREE.Color(color);
    scene.add(new THREE.AmbientLight(0x404060, 0.7));
    const key = new THREE.PointLight(color, 2.2, 30); key.position.set(2.5, 3.5, 3); scene.add(key);
    const rim = new THREE.PointLight(0xffffff, 0.6, 30); rim.position.set(-3, 2, -2); scene.add(rim);

    const figure = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0c0a16, roughness: 0.5, metalness: 0.4, emissive: c, emissiveIntensity: 0.18 });
    const rimMat = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.16 });
    function limb(geo, mat, x, y, z, rotz) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z); if (rotz) m.rotation.z = rotz; return m;
    }
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.3, 1.5, 16), bodyMat);
    torso.position.y = 1.3; figure.add(torso);
    figure.add(limb(new THREE.SphereGeometry(0.32, 16, 16), bodyMat, 0, 0.55, 0));
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), bodyMat);
    head.position.y = 2.35; figure.add(head);
    figure.add(limb(new THREE.CylinderGeometry(0.12, 0.1, 1.3, 12), bodyMat, 0.55, 1.35, 0, Math.PI / 9));
    figure.add(limb(new THREE.CylinderGeometry(0.12, 0.1, 1.3, 12), bodyMat, -0.55, 1.35, 0, -Math.PI / 9));
    figure.add(limb(new THREE.CylinderGeometry(0.15, 0.12, 1.4, 12), bodyMat, 0.22, -0.1, 0));
    figure.add(limb(new THREE.CylinderGeometry(0.15, 0.12, 1.4, 12), bodyMat, -0.22, -0.1, 0));
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), rimMat);
    halo.position.copy(head.position); halo.scale.setScalar(1.25); figure.add(halo);
    scene.add(figure);

    if (modelUrl && THREE.GLTFLoader) {
      try {
        const loader = new THREE.GLTFLoader();
        loader.load(modelUrl, function (gltf) {
          if (disposed) return;
          scene.remove(figure);
          const model = gltf.scene;
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          const scale = 3.0 / (Math.max(size.x, size.y, size.z) || 1);
          model.scale.setScalar(scale);
          model.position.sub(center.multiplyScalar(scale));
          model.position.y += 1.1;
          scene.add(model);
        });
      } catch (e) {}
    }

    const ringMat = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.4, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.45, 48), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.position.y = -0.78; scene.add(ring);

    const COUNT = 800;
    const positions = new Float32Array(COUNT * 3);
    const speeds = new Float32Array(COUNT);
    const radii = new Float32Array(COUNT);
    const angles = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.6 + Math.random() * 2.0;
      angles[i] = a; radii[i] = r;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.random() * 3.4 - 0.6;
      positions[i * 3 + 2] = Math.sin(a) * r;
      speeds[i] = 0.2 + Math.random() * 0.9;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({ color: c, size: 0.06, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    const behavior = { fire: { up: 1.6, swirl: 0.4, size: 0.07 }, ice: { up: 0.15, swirl: 0.15, size: 0.05 }, lightning: { up: 0.2, swirl: 1.4, size: 0.06, jitter: 0.05 }, shadow: { up: -0.4, swirl: 0.5, size: 0.08 }, default: { up: 0.4, swirl: 0.5, size: 0.06 } };
    let bh = behavior[element] || behavior.default;
    pMat.size = bh.size;

    let raf = 0, t = 0, disposed = false;
    function animate() {
      if (disposed) return;
      raf = requestAnimationFrame(animate);
      t += 0.016;
      const pos = pGeo.attributes.position.array;
      for (let i = 0; i < COUNT; i++) {
        angles[i] += 0.004 * bh.swirl * speeds[i];
        let y = pos[i * 3 + 1] + 0.01 * bh.up * speeds[i];
        if (bh.up >= 0 && y > 2.9) y = -0.6;
        if (bh.up < 0 && y < -0.7) y = 2.9;
        const r = radii[i];
        pos[i * 3] = Math.cos(angles[i]) * r;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = Math.sin(angles[i]) * r;
      }
      pGeo.attributes.position.needsUpdate = true;
      figure.position.y = Math.sin(t * 0.8) * 0.05;
      if (controls) controls.update();
      renderer.render(scene, camera);
    }
    animate();

    function onResize() {
      const w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    return {
      dispose() {
        disposed = true; cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      },
      setTheme() {}
    };
  }

  function create(container, opts) {
    opts = opts || {};
    const mode = opts.mode || (window.FEM.Models3D && window.FEM.Models3D.getMode()) || "sketchfab";
    const customUrl = opts.modelUrl || null;

    if (customUrl) {
      return createAura(container, Object.assign({}, opts, { modelUrl: customUrl }));
    }

    const model3d = opts.sketchfabModel || (window.FEM.Models3D && window.FEM.Models3D.resolve({
      characterId: opts.characterId,
      techniqueId: opts.techniqueId,
      enemyId: opts.enemyId
    }));

    if (mode === "sketchfab" && model3d) {
      return createSketchfab(container, model3d, opts);
    }
    if (mode === "aura") {
      return createAura(container, opts);
    }
    if (model3d) {
      return createSketchfab(container, model3d, opts);
    }
    return createAura(container, opts);
  }

  window.FEM.Viz = { create, createSketchfab, createAura };

  window.FEM.views = window.FEM.views || {};
  window.FEM.views.gallery = function () {
    const chars = window.FEM.characters;
    const wrap = document.createElement("div");
    const mode = window.FEM.Models3D.getMode();

    wrap.innerHTML =
      '<h1 class="section-title">Galeria 3D dos Feiticeiros</h1>' +
      '<p class="section-sub">Personagens em <b>3D real</b> (modelos da comunidade no Sketchfab, licença CC). Arraste para girar no viewer.</p>' +
      '<div class="viewer-mode-bar">' +
        '<span class="muted" style="font-size:12px">Visualização:</span>' +
        '<button class="chip vm-btn' + (mode === "sketchfab" ? " active" : "") + '" data-vm="sketchfab">🧍 Modelo 3D real</button>' +
        '<button class="chip vm-btn' + (mode === "aura" ? " active" : "") + '" data-vm="aura">🌀 Aura de energia</button>' +
      '</div>' +
      '<div class="detail-head" style="align-items:stretch">' +
        '<div class="dh-3d gal-viewer-wrap" id="galViewer" style="width:min(480px,100%);height:420px;min-height:320px"></div>' +
        '<div class="dh-info">' +
          '<div class="tag" id="galJp" style="font-family:var(--font-jp)"></div>' +
          '<h1 id="galName"></h1>' +
          '<div id="galTags" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"></div>' +
          '<p id="galRole" class="muted"></p>' +
          '<p id="galSummary"></p>' +
          '<p id="galModelCredit" class="muted" style="font-size:12px"></p>' +
          '<button class="btn primary" id="galTech">Ver técnica completa →</button>' +
          '<div class="model-slot"><input type="text" id="galModel" placeholder="URL .glb personalizado (opcional)">' +
          '<button class="btn sm" id="galModelSave">Aplicar GLB</button></div>' +
          '<div class="muted" style="font-size:11px;margin-top:4px">GLB próprio substitui o viewer e usa o modo Aura + seu arquivo.</div>' +
        '</div>' +
      '</div>' +
      '<h2 class="lvl-section" style="margin-top:24px"><span style="font-family:var(--font-display)">Selecione um feiticeiro</span></h2>' +
      '<div class="card-grid" id="galGrid"></div>';

    let viz = null;
    let current = chars[0];

    function bindModeButtons() {
      wrap.querySelectorAll(".vm-btn").forEach(b => {
        b.onclick = () => {
          window.FEM.Models3D.setMode(b.dataset.vm);
          wrap.querySelectorAll(".vm-btn").forEach(x => x.classList.toggle("active", x.dataset.vm === b.dataset.vm));
          paint(current);
        };
      });
    }

    function paint(ch) {
      current = ch;
      const tech = window.FEM.techById(ch.techniqueId);
      const m3d = window.FEM.Models3D.resolve({ characterId: ch.id, techniqueId: ch.techniqueId });
      const customGlb = window.FEM.Models.get(ch.id);
      const vm = customGlb ? "glb" : window.FEM.Models3D.getMode();

      wrap.querySelector("#galJp").textContent = ch.jp;
      wrap.querySelector("#galName").textContent = ch.name;
      wrap.querySelector("#galRole").textContent = ch.role + " · " + ch.aff;
      wrap.querySelector("#galSummary").textContent = tech ? tech.summary : "";
      wrap.querySelector("#galTags").innerHTML =
        '<span class="tag gold">' + ch.grade + '</span>' +
        (tech ? '<span class="tag">' + tech.name + '</span>' : "") +
        (m3d && vm === "sketchfab" ? '<span class="tag gold">3D real</span>' : '<span class="tag">Aura (em breve)</span>');
      const cred = wrap.querySelector("#galModelCredit");
      if (customGlb) cred.innerHTML = 'Usando GLB personalizado.';
      else if (m3d && vm === "sketchfab") cred.innerHTML = 'Modelo 3D: <b>' + m3d.title + '</b> por <a href="' + m3d.page + '" target="_blank" rel="noopener">' + m3d.author + '</a> (fan-art · ' + m3d.license + ')';
      else cred.textContent = "Modelo 3D dedicado em breve — use o modo Aura ou cole um link GLB abaixo.";

      wrap.querySelector("#galTech").onclick = () => window.FEM.go("technique/" + ch.techniqueId);
      const modelInput = wrap.querySelector("#galModel");
      modelInput.value = customGlb;
      wrap.querySelector("#galModelSave").onclick = () => {
        window.FEM.Models.set(ch.id, modelInput.value.trim());
        window.FEM.UI.toast(modelInput.value.trim() ? "GLB aplicado!" : "GLB removido.");
        paint(ch);
      };

      if (viz) viz.dispose();
      viz = window.FEM.Viz.create(wrap.querySelector("#galViewer"), {
        color: ch.color,
        element: ch.element,
        characterId: ch.id,
        techniqueId: ch.techniqueId,
        modelUrl: customGlb || null,
        mode: customGlb ? "aura" : vm,
        sketchfabModel: m3d
      });
      window.FEM.UI.registerCleanup(() => { if (viz) viz.dispose(); });
      wrap.querySelectorAll(".tcard").forEach(el => el.classList.toggle("sel-active", el.dataset.id === ch.id));
    }

    bindModeButtons();
    const grid = wrap.querySelector("#galGrid");
    chars.forEach(ch => {
      const m3d = window.FEM.Models3D.resolve({ characterId: ch.id, techniqueId: ch.techniqueId });
      const card = document.createElement("div");
      card.className = "tcard";
      card.dataset.id = ch.id;
      card.style.minHeight = "150px";
      card.innerHTML =
        '<div class="tcard-aura" style="background:radial-gradient(circle at 50% 35%, ' + ch.color + '55, transparent 70%)"></div>' +
        '<div class="tcard-jp" style="color:' + ch.color + '">' + ch.jp.charAt(0) + '</div>' +
        '<div class="tcard-body">' +
          '<div class="tcard-char">' + ch.grade + (m3d ? ' · 3D' : '') + '</div>' +
          '<div class="tcard-name">' + ch.name + '</div>' +
          '<div class="tcard-tags"><span class="tag">' + (window.FEM.techById(ch.techniqueId) || {}).name + '</span></div>' +
        '</div>';
      card.onclick = () => { paint(ch); wrap.querySelector("#galViewer").scrollIntoView({ behavior: "smooth", block: "center" }); };
      grid.appendChild(card);
    });

    setTimeout(() => paint(current), 30);
    return wrap;
  };
})();
