// PlateView Three.js WebGL2 PBR Spatial Culinary Engine
// Bundled locally with Three.js r147 + OrbitControls + RoomEnvironment (100% offline-ready)
(function () {
  function makeCanvasTexture(size, drawFn, repeat) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    drawFn(ctx, size);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    if (repeat) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat[0], repeat[1]);
    }
    return tex;
  }

  function makeBumpTexture(size, drawFn, repeat) {
    const tex = makeCanvasTexture(size, drawFn, repeat);
    tex.encoding = THREE.LinearEncoding;
    return tex;
  }

  function createSharedTextures() {
    // Hammered copper dimple bump map
    const copperBump = makeBumpTexture(256, (ctx, s) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 420; i++) {
        const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * s;
        const y = (Math.sin(i * 78.233) * 19341.23 % 1 + 1) % 1 * s;
        const r = 4 + (i % 7);
        const g = ctx.createRadialGradient(x, y, 0.5, x, y, r);
        g.addColorStop(0, "rgba(25,25,25,0.65)");
        g.addColorStop(0.7, "rgba(180,180,180,0.45)");
        g.addColorStop(1, "rgba(128,128,128,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }, [3, 2]);

    // Matte SLAM Coaster geometric weave texture
    const coasterTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = "#1E242B";
      ctx.fillRect(0, 0, s, s);
      // Subtle woven linen grid
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let i = 0; i < s; i += 8) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i); ctx.stroke();
      }
      // Precision SLAM optical anchor rings
      const cx = s / 2, cy = s / 2;
      [236, 224, 198].forEach((r, idx) => {
        ctx.strokeStyle = idx === 1 ? "rgba(212,180,120,0.55)" : "rgba(255,255,255,0.22)";
        ctx.lineWidth = idx === 1 ? 2.5 : 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      });
      // Corner registration ticks for ARKit / ARCore SLAM lock
      ctx.strokeStyle = "rgba(212,180,120,0.75)";
      ctx.lineWidth = 2.5;
      for (let a = 0; a < 24; a++) {
        const ang = (a / 24) * Math.PI * 2;
        const r1 = a % 3 === 0 ? 204 : 212;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * 222, cy + Math.sin(ang) * 222);
        ctx.stroke();
      }
    });

    // Creamy makhani curry with swirl & spice flecks
    const makhaniTex = makeCanvasTexture(512, (ctx, s) => {
      const g = ctx.createRadialGradient(s * 0.48, s * 0.48, 12, s / 2, s / 2, s * 0.52);
      g.addColorStop(0, "#D95622");
      g.addColorStop(0.55, "#C24118");
      g.addColorStop(1, "#8D280C");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
      // Cream swirl spiral
      ctx.strokeStyle = "rgba(253, 246, 232, 0.85)";
      ctx.lineCap = "round";
      ctx.lineWidth = 10;
      ctx.beginPath();
      for (let t = 0.6; t < 11.2; t += 0.08) {
        const r = 16 + t * 13.5;
        const x = s / 2 + Math.cos(t) * r;
        const y = s / 2 + Math.sin(t) * r;
        if (t === 0.6) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      // Kasuri methi & spice flecks
      for (let i = 0; i < 160; i++) {
        const x = ((Math.sin(i * 41.3) * 9812) % 1 + 1) % 1 * s;
        const y = ((Math.cos(i * 19.7) * 7621) % 1 + 1) % 1 * s;
        ctx.fillStyle = i % 3 === 0 ? "rgba(42, 84, 34, 0.72)" : "rgba(120, 22, 8, 0.45)";
        ctx.fillRect(x, y, 3, 2);
      }
    });

    // Blistered tandoori naan
    const naanTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = "#E6C792";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 42; i++) {
        const x = ((Math.sin(i * 31.7) * 4321) % 1 + 1) % 1 * s;
        const y = ((Math.cos(i * 57.1) * 8765) % 1 + 1) % 1 * s;
        const r = 5 + (i % 14);
        const g = ctx.createRadialGradient(x, y, 1, x, y, r);
        g.addColorStop(0, i % 4 === 0 ? "rgba(62, 34, 14, 0.82)" : "rgba(182, 126, 58, 0.55)");
        g.addColorStop(1, "rgba(230, 199, 146, 0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      // Chopped garlic & herbs
      for (let i = 0; i < 55; i++) {
        const x = ((Math.sin(i * 91.1) * 1923) % 1 + 1) % 1 * s;
        const y = ((Math.cos(i * 13.7) * 5391) % 1 + 1) % 1 * s;
        ctx.fillStyle = i % 2 === 0 ? "#2D6A2E" : "#FFF6DF";
        ctx.fillRect(x, y, 3, 2);
      }
    });

    // Stoneware porcelain subtle speckle
    const porcelainTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = "#F5F2EB";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 240; i++) {
        const x = ((Math.sin(i * 17.3) * 5131) % 1 + 1) % 1 * s;
        const y = ((Math.cos(i * 29.1) * 2971) % 1 + 1) % 1 * s;
        ctx.fillStyle = "rgba(150,140,128,0.16)";
        ctx.fillRect(x, y, 2, 2);
      }
    }, [2, 2]);

    // Creamy risotto grain texture
    const risottoTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = "#EFE4C8";
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 420; i++) {
        const x = ((Math.sin(i * 13.7) * 7711) % 1 + 1) % 1 * s;
        const y = ((Math.cos(i * 43.3) * 3917) % 1 + 1) % 1 * s;
        ctx.fillStyle = i % 3 === 0 ? "#DFCFA8" : "#FAF3E1";
        ctx.beginPath();
        ctx.ellipse(x, y, 4.5, 2.2, (i % 6) * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }, [2, 2]);

    // Carrara veined marble
    const marbleTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = "#F3F1EC";
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = "rgba(130, 134, 142, 0.24)";
      for (let v = 0; v < 14; v++) {
        ctx.lineWidth = 1 + (v % 3);
        ctx.beginPath();
        let y = (v / 14) * s;
        ctx.moveTo(0, y);
        for (let x = 0; x <= s; x += 24) {
          y += Math.sin(x * 0.02 + v) * 8;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    });

    // Soft radial steam wisp sprite
    const steamTex = makeCanvasTexture(128, (ctx, s) => {
      const g = ctx.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
      g.addColorStop(0, "rgba(255,255,255,0.42)");
      g.addColorStop(0.45, "rgba(245,248,252,0.16)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
    });

    return { copperBump, coasterTex, makhaniTex, naanTex, porcelainTex, risottoTex, marbleTex, steamTex };
  }

  function createRenderer(canvas) {
    if (!window.THREE) return null;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 2.55, 4.35);

    // Studio PMREM reflections for genuine metal & glaze sheen
    const pmrem = new THREE.PMREMGenerator(renderer);
    if (THREE.RoomEnvironment) {
      scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
    }

    // OrbitControls with smooth damping
    const controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.0;
    controls.maxDistance = 7.2;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minPolarAngle = 0.22;
    controls.target.set(0, 0.26, 0);

    // Studio 3-point lighting rig (dynamically switched per lighting preset)
    const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0x2c3340, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.35);
    keyLight.position.set(3.4, 5.6, 3.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    const d = 2.6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0008;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbe8ff, 0.55);
    fillLight.position.set(-4.0, 2.8, -2.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffcb8c, 0.65, 12);
    rimLight.position.set(-1.8, 1.9, -3.2);
    scene.add(rimLight);

    const candleLight = new THREE.PointLight(0xff9b42, 0.0, 9);
    candleLight.position.set(1.6, 0.9, 1.4);
    scene.add(candleLight);

    // Subtle matte studio shadow receiver floor
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.38 });
    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.26;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Subtle tabletop plinth ring visible in non-AR studio mode
    const tableDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.5, 0.05, 64),
      new THREE.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.85, metalness: 0.08 })
    );
    tableDisc.position.y = -0.285;
    tableDisc.receiveShadow = true;
    scene.add(tableDisc);

    const tex = createSharedTextures();

    // Precision 1:1 Scale Caliper Ring (26 cm diameter indicator)
    const rulerGroup = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(1.48, 1.505, 96);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd, side: THREE.DoubleSide, transparent: true, opacity: 0.82 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = -0.22;
    rulerGroup.add(ringMesh);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const major = i % 3 === 0;
      const tick = new THREE.Mesh(
        new THREE.BoxGeometry(major ? 0.12 : 0.06, 0.006, 0.012),
        new THREE.MeshBasicMaterial({ color: major ? 0xfbbf24 : 0x93c5fd })
      );
      const r = 1.54 + (major ? 0.03 : 0);
      tick.position.set(Math.cos(a) * r, -0.215, Math.sin(a) * r);
      tick.rotation.y = -a;
      rulerGroup.add(tick);
    }
    rulerGroup.visible = false;
    scene.add(rulerGroup);

    // Root container for active dish & steam
    const dishRoot = new THREE.Group();
    scene.add(dishRoot);

    let layers = [];
    let steamSprites = [];
    let currentHotspots = [];
    let hotspotCallback = null;
    let spinOn = true;
    let explodeTarget = 0;
    let explodeCurrent = 0;
    let steamEnabled = true;
    let lightMode = "pass";
    let camLerp = null;
    let flickerLights = [];

    function enableShadow(obj) {
      obj.traverse((c) => {
        if (c.isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      return obj;
    }

    function buildPlateAndCoaster(plateColor, rimColor, plateRoughness) {
      const g = new THREE.Group();
      // Matte SLAM coaster anchor
      const coaster = new THREE.Mesh(
        new THREE.CylinderGeometry(1.44, 1.46, 0.045, 64),
        [
          new THREE.MeshStandardMaterial({ color: 0x1e242b, roughness: 0.9 }),
          new THREE.MeshStandardMaterial({ map: tex.coasterTex, roughness: 0.92, metalness: 0.05 }),
          new THREE.MeshStandardMaterial({ color: 0x161a20, roughness: 0.95 })
        ]
      );
      coaster.position.y = -0.235;
      g.add(coaster);

      // Ceramic / stoneware plate via LatheGeometry
      const pts = [
        new THREE.Vector2(0.0, -0.20),
        new THREE.Vector2(0.76, -0.20),
        new THREE.Vector2(1.18, -0.06),
        new THREE.Vector2(1.30, 0.025),
        new THREE.Vector2(1.27, 0.052),
        new THREE.Vector2(1.16, 0.02),
        new THREE.Vector2(0.78, -0.105),
        new THREE.Vector2(0.0, -0.105)
      ];
      const plateMat = new THREE.MeshPhysicalMaterial({
        color: plateColor,
        map: plateColor === 0xf5f2eb ? tex.porcelainTex : null,
        roughness: plateRoughness ?? 0.22,
        metalness: 0.04,
        clearcoat: 0.65,
        clearcoatRoughness: 0.16
      });
      const plate = new THREE.Mesh(new THREE.LatheGeometry(pts, 72), plateMat);
      g.add(plate);

      // Metallic rim accent ring
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(1.285, 0.015, 12, 72),
        new THREE.MeshStandardMaterial({ color: rimColor, metalness: 0.85, roughness: 0.24 })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.038;
      g.add(rim);

      return enableShadow(g);
    }

    function addSteam(origins) {
      steamSprites = [];
      origins.forEach((orig) => {
        for (let i = 0; i < 6; i++) {
          const mat = new THREE.SpriteMaterial({
            map: tex.steamTex,
            transparent: true,
            opacity: 0.0,
            depthWrite: false
          });
          const sp = new THREE.Sprite(mat);
          sp.userData = {
            ox: orig[0], oy: orig[1], oz: orig[2],
            phase: (i / 6) * Math.PI * 2 + Math.random(),
            speed: 0.26 + Math.random() * 0.16,
            drift: (Math.random() - 0.5) * 0.18
          };
          sp.scale.set(0.45, 0.45, 1);
          dishRoot.add(sp);
          steamSprites.push(sp);
        }
      });
    }

    function buildModel(key) {
      while (dishRoot.children.length > 0) dishRoot.remove(dishRoot.children[0]);
      layers = [];
      steamSprites = [];
      flickerLights = [];

      if (key === "copper-handi") {
        // Layer 0: Base Plate & Matte Coaster
        const l0 = buildPlateAndCoaster(0xf5f2eb, 0xc89b4b, 0.2);

        // Layer 1: Hammered Copper Handi with Brass Handles
        const l1 = new THREE.Group();
        const handiPts = [
          new THREE.Vector2(0.0, -0.095),
          new THREE.Vector2(0.48, -0.095),
          new THREE.Vector2(0.74, 0.08),
          new THREE.Vector2(0.76, 0.28),
          new THREE.Vector2(0.66, 0.48),
          new THREE.Vector2(0.71, 0.53),
          new THREE.Vector2(0.63, 0.53),
          new THREE.Vector2(0.60, 0.36),
          new THREE.Vector2(0.0, 0.36)
        ];
        const copperMat = new THREE.MeshStandardMaterial({
          color: 0xc96836,
          metalness: 0.86,
          roughness: 0.28,
          bumpMap: tex.copperBump,
          bumpScale: 0.022
        });
        l1.add(new THREE.Mesh(new THREE.LatheGeometry(handiPts, 64), copperMat));
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a84e, metalness: 0.9, roughness: 0.22 });
        [-1, 1].forEach((side) => {
          const handle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 12, 24, Math.PI), brassMat);
          handle.position.set(side * 0.72, 0.38, 0);
          handle.rotation.z = side * -Math.PI * 0.45;
          l1.add(handle);
        });
        enableShadow(l1);

        // Layer 2: Glossy Makhani Gravy & Charred Tikka Pieces
        const l2 = new THREE.Group();
        const gravy = new THREE.Mesh(
          new THREE.SphereGeometry(0.61, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.45),
          new THREE.MeshPhysicalMaterial({
            map: tex.makhaniTex,
            roughness: 0.22,
            metalness: 0.02,
            clearcoat: 0.88,
            clearcoatRoughness: 0.14
          })
        );
        gravy.scale.set(1, 0.34, 1);
        gravy.position.y = 0.35;
        l2.add(gravy);

        const tikkaMat = new THREE.MeshPhysicalMaterial({
          color: 0x9c2e12, roughness: 0.38, clearcoat: 0.65, clearcoatRoughness: 0.25
        });
        [[-0.22, 0.50, 0.14], [0.21, 0.49, -0.15], [0.05, 0.52, 0.24], [-0.15, 0.49, -0.22]].forEach((p, idx) => {
          const piece = new THREE.Mesh(new THREE.DodecahedronGeometry(0.095, 1), tikkaMat);
          piece.scale.set(1.2, 0.65, 0.95);
          piece.position.set(p[0], p[1], p[2]);
          piece.rotation.set(idx * 0.6, idx * 1.1, 0.2);
          l2.add(piece);
        });
        enableShadow(l2);

        // Layer 3: Butter Pat, Coriander Garnish & Garlic Naan Wedges
        const l3 = new THREE.Group();
        const butter = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.065, 0.14),
          new THREE.MeshPhysicalMaterial({ color: 0xfbe078, roughness: 0.2, clearcoat: 0.85 })
        );
        butter.position.set(0, 0.555, 0);
        butter.rotation.y = 0.45;
        l3.add(butter);

        const herbMat = new THREE.MeshStandardMaterial({ color: 0x2a7a34, roughness: 0.55 });
        [[0.15, 0.55, 0.08, 0.3], [-0.12, 0.54, -0.09, 1.4], [0.06, 0.56, -0.14, 2.2]].forEach((h) => {
          const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), herbMat);
          leaf.scale.set(1.3, 0.22, 0.75);
          leaf.position.set(h[0], h[1], h[2]);
          leaf.rotation.y = h[3];
          l3.add(leaf);
        });

        // Curved Garlic Naan Wedges resting on charger plate
        const naanMat = new THREE.MeshStandardMaterial({
          map: tex.naanTex, roughness: 0.75, bumpMap: tex.naanTex, bumpScale: 0.015
        });
        [[0.94, 0.08, 0.26, -0.25, 0.35], [0.90, 0.11, -0.20, 0.20, -0.40]].forEach((n) => {
          const naan = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.045, 24), naanMat);
          naan.scale.set(0.85, 1, 1.35);
          naan.position.set(n[0], n[1], n[2]);
          naan.rotation.set(n[3], n[4], -0.22);
          l3.add(naan);
        });
        enableShadow(l3);

        layers = [
          { group: l0, baseY: 0, explodeY: 0 },
          { group: l1, baseY: 0, explodeY: 0.38 },
          { group: l2, baseY: 0, explodeY: 0.76 },
          { group: l3, baseY: 0, explodeY: 1.12 }
        ];
        layers.forEach((l) => dishRoot.add(l.group));
        addSteam([[0, 0.62, 0]]);
      } else if (key === "truffle-risotto") {
        const l0 = buildPlateAndCoaster(0xf5f2eb, 0xd4cfc5, 0.16);

        const l1 = new THREE.Group();
        const mound = new THREE.Mesh(
          new THREE.SphereGeometry(0.76, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5),
          new THREE.MeshPhysicalMaterial({
            map: tex.risottoTex,
            bumpMap: tex.risottoTex,
            bumpScale: 0.025,
            roughness: 0.32,
            clearcoat: 0.45,
            clearcoatRoughness: 0.28
          })
        );
        mound.scale.set(1, 0.36, 1);
        mound.position.y = -0.07;
        l1.add(mound);
        enableShadow(l1);

        const l2 = new THREE.Group();
        const capMat = new THREE.MeshStandardMaterial({ color: 0x5c3c28, roughness: 0.55 });
        const stemMat = new THREE.MeshStandardMaterial({ color: 0xd8c7aa, roughness: 0.7 });
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * Math.PI * 2 + 0.25;
          const r = 0.28 + (i % 2) * 0.14;
          const mush = new THREE.Group();
          const cap = new THREE.Mesh(new THREE.SphereGeometry(0.105, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat);
          cap.scale.set(1.15, 0.78, 0.95);
          cap.position.y = 0.04;
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.09, 12), stemMat);
          mush.add(cap, stem);
          mush.position.set(Math.cos(a) * r, 0.16, Math.sin(a) * r);
          mush.rotation.set((i % 3 - 1) * 0.25, a, 0.18);
          l2.add(mush);
        }
        enableShadow(l2);

        const l3 = new THREE.Group();
        // Shaved black truffle slices
        const trufMat = new THREE.MeshStandardMaterial({ color: 0x1c1816, roughness: 0.42 });
        [[0.04, 0.24, -0.04, 0.2], [-0.14, 0.23, 0.10, -0.35], [0.18, 0.21, 0.11, 0.4]].forEach((t) => {
          const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.11, 0.012, 18), trufMat);
          sl.scale.set(1.1, 1, 0.85);
          sl.position.set(t[0], t[1], t[2]);
          sl.rotation.set(t[3], t[0] * 4, 0.22);
          l3.add(sl);
        });
        // Crispy Parmesan tuile
        const tuile = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.24, 0.015, 24, 1, false, 0, Math.PI * 1.15),
          new THREE.MeshStandardMaterial({ color: 0xdfb14d, roughness: 0.48 })
        );
        tuile.position.set(-0.08, 0.30, -0.05);
        tuile.rotation.set(0.45, 0.7, 0.55);
        l3.add(tuile);
        // Emerald herb oil drops
        const oilMat = new THREE.MeshPhysicalMaterial({ color: 0x267032, roughness: 0.08, clearcoat: 1.0 });
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05;
          const drop = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 8), oilMat);
          drop.scale.set(1, 0.35, 1);
          drop.position.set(Math.cos(a) * 0.72, -0.06, Math.sin(a) * 0.72);
          l3.add(drop);
        }
        enableShadow(l3);

        layers = [
          { group: l0, baseY: 0, explodeY: 0 },
          { group: l1, baseY: 0, explodeY: 0.34 },
          { group: l2, baseY: 0, explodeY: 0.68 },
          { group: l3, baseY: 0, explodeY: 1.02 }
        ];
        layers.forEach((l) => dishRoot.add(l.group));
        addSteam([[0, 0.32, 0]]);
      } else if (key === "gold-chocolate-dome") {
        const l0 = buildPlateAndCoaster(0x1f2126, 0xc9a14a, 0.45);

        // Layer 1: Hazelnut Praline Soil & Mirror-Glaze Dark Chocolate Sphere
        const l1 = new THREE.Group();
        const soilMat = new THREE.MeshStandardMaterial({ color: 0x8f6942, roughness: 0.85 });
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          const r = 0.25 + (i % 4) * 0.12;
          const crumb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.042 + (i % 3) * 0.012, 0), soilMat);
          crumb.position.set(Math.cos(a) * r, -0.075, Math.sin(a) * r);
          l1.add(crumb);
        }
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.45, 56, 40),
          new THREE.MeshPhysicalMaterial({
            color: 0x26130d,
            roughness: 0.08,
            metalness: 0.05,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05
          })
        );
        dome.position.y = 0.34;
        l1.add(dome);
        enableShadow(l1);

        // Layer 2: Tempered Chocolate Collar Ring
        const l2 = new THREE.Group();
        const collar = new THREE.Mesh(
          new THREE.TorusGeometry(0.50, 0.026, 16, 64),
          new THREE.MeshPhysicalMaterial({ color: 0x3b1e14, roughness: 0.15, clearcoat: 0.85 })
        );
        collar.rotation.set(Math.PI * 0.42, 0.2, 0.15);
        collar.position.y = 0.34;
        l2.add(collar);
        enableShadow(l2);

        // Layer 3: 24K Gold Leaf Crown & Raspberry Coulis Pearls
        const l3 = new THREE.Group();
        const goldMat = new THREE.MeshStandardMaterial({
          color: 0xffd154,
          metalness: 1.0,
          roughness: 0.16,
          bumpMap: tex.copperBump,
          bumpScale: 0.015
        });
        const goldLeaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 1), goldMat);
        goldLeaf.scale.set(1.15, 0.45, 0.9);
        goldLeaf.position.set(0.05, 0.78, 0.04);
        goldLeaf.rotation.set(0.2, 0.6, -0.18);
        l3.add(goldLeaf);

        const coulisMat = new THREE.MeshPhysicalMaterial({ color: 0xa6122c, roughness: 0.08, clearcoat: 1.0 });
        for (let i = 0; i < 6; i++) {
          const a = i * 0.95 + 0.3;
          const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.068, 18, 12), coulisMat);
          pearl.scale.set(1, 0.42, 1);
          pearl.position.set(Math.cos(a) * 0.78, -0.075, Math.sin(a) * 0.78);
          l3.add(pearl);
        }
        enableShadow(l3);

        layers = [
          { group: l0, baseY: 0, explodeY: 0 },
          { group: l1, baseY: 0, explodeY: 0.34 },
          { group: l2, baseY: 0, explodeY: 0.72 },
          { group: l3, baseY: 0, explodeY: 1.08 }
        ];
        layers.forEach((l) => dishRoot.add(l.group));
      } else if (key === "saffron-lobster") {
        const l0 = buildPlateAndCoaster(0xf5f2eb, 0x1f3864, 0.16);

        // Layer 1: Saffron Beurre Blanc Sauce Pool
        const l1 = new THREE.Group();
        const pool = new THREE.Mesh(
          new THREE.CylinderGeometry(0.76, 0.78, 0.025, 48),
          new THREE.MeshPhysicalMaterial({ color: 0xf0b22a, roughness: 0.12, clearcoat: 0.92, clearcoatRoughness: 0.08 })
        );
        pool.scale.set(1.05, 1, 0.78);
        pool.position.y = -0.085;
        l1.add(pool);
        enableShadow(l1);

        // Layer 2: Butter-Poached Lobster Tail Medallions
        const l2 = new THREE.Group();
        const lobMat = new THREE.MeshPhysicalMaterial({ color: 0xf4ece4, roughness: 0.26, clearcoat: 0.72 });
        const coralMat = new THREE.MeshPhysicalMaterial({ color: 0xd94b32, roughness: 0.28, clearcoat: 0.75 });
        for (let i = -2; i <= 2; i++) {
          const sc = 1 - Math.abs(i) * 0.11;
          const med = new THREE.Group();
          const flesh = new THREE.Mesh(new THREE.SphereGeometry(0.17 * sc, 24, 16), lobMat);
          flesh.scale.set(0.95, 0.78, 1.32);
          const glaze = new THREE.Mesh(new THREE.SphereGeometry(0.175 * sc, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.38), coralMat);
          glaze.scale.set(0.95, 0.78, 1.32);
          med.add(flesh, glaze);
          med.position.set(i * 0.24, 0.07, Math.sin(i * 0.55) * 0.12);
          med.rotation.y = -i * 0.16;
          l2.add(med);
        }
        enableShadow(l2);

        // Layer 3: Charred Meyer Lemon & Pepper Oil Pearls
        const l3 = new THREE.Group();
        const lemon = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
          new THREE.MeshStandardMaterial({ color: 0xf2cf32, roughness: 0.45 })
        );
        lemon.rotation.x = Math.PI;
        lemon.position.set(-0.68, 0.04, 0.36);
        l3.add(lemon);
        const charTop = new THREE.Mesh(
          new THREE.CircleGeometry(0.175, 24),
          new THREE.MeshStandardMaterial({ color: 0xdba832, roughness: 0.55 })
        );
        charTop.rotation.x = -Math.PI / 2;
        charTop.position.set(-0.68, 0.045, 0.36);
        l3.add(charTop);

        const herbOil = new THREE.MeshPhysicalMaterial({ color: 0x206834, roughness: 0.08, clearcoat: 1.0 });
        [[0.55, -0.06, -0.40], [0.68, -0.06, -0.26], [-0.42, -0.06, -0.44]].forEach((p) => {
          const dMesh = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), herbOil);
          dMesh.scale.set(1, 0.35, 1);
          dMesh.position.set(p[0], p[1], p[2]);
          l3.add(dMesh);
        });
        enableShadow(l3);

        layers = [
          { group: l0, baseY: 0, explodeY: 0 },
          { group: l1, baseY: 0, explodeY: 0.32 },
          { group: l2, baseY: 0, explodeY: 0.68 },
          { group: l3, baseY: 0, explodeY: 1.02 }
        ];
        layers.forEach((l) => dishRoot.add(l.group));
        addSteam([[0, 0.24, 0]]);
      } else {
        // Royal Mewar Wedding Banquet Live Spread
        const l0 = new THREE.Group();
        const woodBase = new THREE.Mesh(
          new THREE.BoxGeometry(2.7, 0.16, 1.55),
          new THREE.MeshStandardMaterial({ color: 0x3b261b, roughness: 0.65 })
        );
        woodBase.position.y = -0.18;
        const marbleTop = new THREE.Mesh(
          new THREE.BoxGeometry(2.6, 0.08, 1.46),
          new THREE.MeshPhysicalMaterial({ map: tex.marbleTex, roughness: 0.16, clearcoat: 0.65 })
        );
        marbleTop.position.y = -0.06;
        l0.add(woodBase, marbleTop);
        enableShadow(l0);

        // Layer 1: Three Hammered Copper & Brass Royal Chafing Stations
        const l1 = new THREE.Group();
        const copperMat = new THREE.MeshStandardMaterial({
          color: 0xc96836, metalness: 0.88, roughness: 0.26, bumpMap: tex.copperBump, bumpScale: 0.02
        });
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xdcb04c, metalness: 0.92, roughness: 0.2 });
        [-0.82, 0, 0.82].forEach((x) => {
          const ch = new THREE.Group();
          const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.12, 24), brassMat);
          stand.position.y = 0.04;
          const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.25, 0.19, 32), copperMat);
          pot.position.y = 0.19;
          const lid = new THREE.Mesh(new THREE.SphereGeometry(0.30, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), brassMat);
          lid.scale.set(1, 0.62, 1);
          lid.position.y = 0.28;
          const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), brassMat);
          knob.position.y = 0.49;
          ch.add(stand, pot, lid, knob);
          ch.position.set(x, 0, -0.18);
          l1.add(ch);
        });
        enableShadow(l1);

        // Layer 2: Welcome Brass Tasting Platters & Warm Diyas
        const l2 = new THREE.Group();
        [-0.70, 0, 0.70].forEach((x, idx) => {
          const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.025, 28), brassMat);
          platter.position.set(x, 0.0, 0.42);
          const food = new THREE.Mesh(
            new THREE.SphereGeometry(0.12, 16, 10),
            new THREE.MeshStandardMaterial({ color: idx === 1 ? 0xd97706 : 0xb45309, roughness: 0.45 })
          );
          food.scale.set(1.2, 0.45, 1.1);
          food.position.set(x, 0.04, 0.42);
          l2.add(platter, food);
        });
        // Glowing ceremonial brass diyas
        [-1.12, 1.12].forEach((x) => {
          const flame = new THREE.Mesh(
            new THREE.ConeGeometry(0.032, 0.09, 12),
            new THREE.MeshBasicMaterial({ color: 0xffd166 })
          );
          flame.position.set(x, 0.07, 0.48);
          l2.add(flame);
          const pl = new THREE.PointLight(0xffa73b, 0.5, 3.0);
          pl.position.set(x, 0.14, 0.48);
          l2.add(pl);
          flickerLights.push(pl);
        });
        enableShadow(l2);

        // Layer 3: Floral Marigold & Rose Centerpiece Arch
        const l3 = new THREE.Group();
        const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.07, 0.34, 24), brassMat);
        vase.position.set(0, 0.15, -0.58);
        l3.add(vase);
        const floralColors = [0xf59e0b, 0xea580c, 0xbe123c, 0xfbbf24];
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const bloom = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.075, 0),
            new THREE.MeshStandardMaterial({ color: floralColors[i % floralColors.length], roughness: 0.72 })
          );
          bloom.position.set(Math.cos(a) * 0.15, 0.38 + (i % 2) * 0.07, -0.58 + Math.sin(a) * 0.14);
          l3.add(bloom);
        }
        enableShadow(l3);

        layers = [
          { group: l0, baseY: 0, explodeY: 0 },
          { group: l1, baseY: 0, explodeY: 0.36 },
          { group: l2, baseY: 0, explodeY: 0.70 },
          { group: l3, baseY: 0, explodeY: 1.05 }
        ];
        layers.forEach((l) => dishRoot.add(l.group));
        addSteam([[-0.82, 0.42, -0.18], [0, 0.42, -0.18], [0.82, 0.42, -0.18]]);
      }
    }

    function applyLighting(mode) {
      lightMode = mode;
      if (mode === "pass") {
        renderer.toneMappingExposure = 1.10;
        hemiLight.color.setHex(0xfffcf8); hemiLight.intensity = 0.75;
        keyLight.color.setHex(0xffffff); keyLight.intensity = 1.45; keyLight.position.set(3.4, 5.6, 3.8);
        fillLight.intensity = 0.65;
        rimLight.intensity = 0.55;
        candleLight.intensity = 0.0;
      } else if (mode === "candle") {
        renderer.toneMappingExposure = 0.88;
        hemiLight.color.setHex(0xffe1b8); hemiLight.intensity = 0.28;
        keyLight.color.setHex(0xffb56b); keyLight.intensity = 0.75; keyLight.position.set(2.4, 3.2, 2.2);
        fillLight.intensity = 0.18;
        rimLight.intensity = 0.75;
        candleLight.intensity = 1.45;
      } else {
        // Daylight terrace / website pre-booking
        renderer.toneMappingExposure = 1.18;
        hemiLight.color.setHex(0xf0f7ff); hemiLight.intensity = 0.92;
        keyLight.color.setHex(0xfff9ec); keyLight.intensity = 1.55; keyLight.position.set(4.5, 6.2, 2.5);
        fillLight.intensity = 0.75;
        rimLight.intensity = 0.35;
        candleLight.intensity = 0.0;
      }
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(rect.width, 320);
      const h = Math.max(rect.height, 280);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", resize);
    resize();

    const clock = new THREE.Clock();
    const tmpVec = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (spinOn && !camLerp) {
        dishRoot.rotation.y += dt * 0.38;
      }

      // Smooth explode SOP animation
      explodeCurrent += (explodeTarget - explodeCurrent) * Math.min(1, dt * 8);
      layers.forEach((l) => {
        l.group.position.y = l.baseY + l.explodeY * explodeCurrent;
      });

      // Soft volumetric steam animation
      steamSprites.forEach((sp) => {
        sp.visible = steamEnabled && explodeCurrent < 0.35;
        if (!sp.visible) return;
        const cycle = ((t * sp.userData.speed + sp.userData.phase) % 1 + 1) % 1;
        sp.position.set(
          sp.userData.ox + Math.sin(t * 1.4 + sp.userData.phase) * 0.09 + sp.userData.drift * cycle,
          sp.userData.oy + cycle * 0.75,
          sp.userData.oz + Math.cos(t * 1.1 + sp.userData.phase) * 0.08
        );
        const s = 0.28 + cycle * 0.48;
        sp.scale.set(s, s, 1);
        sp.material.opacity = Math.sin(cycle * Math.PI) * 0.36;
      });

      // Warm candle flicker
      if (lightMode === "candle") {
        candleLight.intensity = 1.35 + Math.sin(t * 8.5) * 0.14 + Math.cos(t * 13.2) * 0.08;
      }
      flickerLights.forEach((fl, idx) => {
        fl.intensity = 0.48 + Math.sin(t * 9 + idx * 2) * 0.12;
      });

      // Smooth camera glide when user clicks a 3D hotspot
      if (camLerp) {
        camLerp.p = Math.min(1, camLerp.p + dt * 2.4);
        const ease = 1 - Math.pow(1 - camLerp.p, 3);
        camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, ease);
        controls.target.lerpVectors(camLerp.fromTgt, camLerp.toTgt, ease);
        if (camLerp.p >= 1) camLerp = null;
      }

      controls.update();
      renderer.render(scene, camera);

      // Project 3D hotspot anchors into 2D viewport coordinates
      if (hotspotCallback && currentHotspots.length > 0) {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const projected = currentHotspots.map((hs) => {
          const layerOffset = layers[hs.layer] ? layers[hs.layer].group.position.y : 0;
          tmpVec.set(hs.pos[0], hs.pos[1] + layerOffset, hs.pos[2]);
          tmpVec.applyMatrix4(dishRoot.matrixWorld);
          tmpVec.project(camera);
          return {
            x: (tmpVec.x * 0.5 + 0.5) * w,
            y: (-tmpVec.y * 0.5 + 0.5) * h,
            visible: tmpVec.z < 1
          };
        });
        hotspotCallback(projected);
      }
    }

    buildModel("copper-handi");
    applyLighting("pass");
    animate();

    return {
      loadModel(key, hotspots) {
        currentHotspots = hotspots || [];
        buildModel(key);
        dishRoot.rotation.y = 0.35;
        camLerp = null;
      },
      setSpin(on) { spinOn = !!on; },
      setLighting(mode) { applyLighting(mode); },
      setExplode(val) { explodeTarget = Math.max(0, Math.min(1, val)); },
      setRuler(on) { rulerGroup.visible = !!on; },
      setSteam(on) { steamEnabled = !!on; },
      setARTransparent(on) {
        tableDisc.visible = !on;
        floorMat.opacity = on ? 0.25 : 0.38;
      },
      zoom(delta) {
        const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
        const nextLen = Math.max(controls.minDistance, Math.min(controls.maxDistance, dir.length() + delta));
        dir.setLength(nextLen);
        camera.position.copy(controls.target).add(dir);
      },
      reset() {
        camLerp = {
          p: 0,
          fromPos: camera.position.clone(),
          toPos: new THREE.Vector3(0, 2.55, 4.35),
          fromTgt: controls.target.clone(),
          toTgt: new THREE.Vector3(0, 0.26, 0)
        };
      },
      focusHotspot(index) {
        const hs = currentHotspots[index];
        if (!hs) return;
        spinOn = false;
        const layerOffset = layers[hs.layer] ? layers[hs.layer].group.position.y : 0;
        const worldPt = new THREE.Vector3(hs.pos[0], hs.pos[1] + layerOffset, hs.pos[2]).applyMatrix4(dishRoot.matrixWorld);
        const offset = new THREE.Vector3(0.95, 1.15, 1.85);
        camLerp = {
          p: 0,
          fromPos: camera.position.clone(),
          toPos: worldPt.clone().add(offset),
          fromTgt: controls.target.clone(),
          toTgt: worldPt
        };
      },
      onHotspotProject(cb) { hotspotCallback = cb; }
    };
  }

  window.PlateView3D = { createRenderer };
})();
