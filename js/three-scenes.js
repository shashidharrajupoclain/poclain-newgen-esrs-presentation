/* ============================================================
   NEW!GEN 2030 × CSR — Three.js Interactive Scenes (Offline)
   Ambient background + 5 slide-specific 3D visualizations
   ============================================================ */
(function() {
  'use strict';

  // Check WebGL availability
  var canvas = document.createElement('canvas');
  var gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) {
    document.body.classList.add('no-webgl');
    return;
  }

  var THREE = window.THREE;
  if (!THREE) {
    document.body.classList.add('no-webgl');
    return;
  }

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mouseX = 0, mouseY = 0;
  var isHidden = false;

  // Design system color palette
  var C = {
    navyDark: 0x0B1830,
    navy: 0x142B4D,
    gold: 0xC99A1B,
    green: 0x2E8B57,
    orange: 0xE07B28,
    purple: 0x6A3D9A,
    blue: 0x3A7BD5,
    grey: 0x8899AA,
    red: 0xC0392B,
    white: 0xFFFFFF
  };

  // Helper to create offline dynamic text sprite labels
  function makeTextSprite(text, color, fontSize, bgColor) {
    var c = document.createElement('canvas');
    var ctx = c.getContext('2d');
    c.width = 512;
    c.height = 128;
    ctx.clearRect(0, 0, c.width, c.height);

    if (bgColor) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(16, 16, c.width - 32, c.height - 32, 16) : ctx.rect(16, 16, c.width - 32, c.height - 32);
      ctx.fill();
    }

    ctx.font = 'bold ' + (fontSize || 42) + 'px "Inter", -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = color || '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, c.width / 2, c.height / 2);

    var texture = new THREE.CanvasTexture(c);
    texture.minFilter = THREE.LinearFilter;
    var mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
    var sprite = new THREE.Sprite(mat);
    sprite.scale.set(1.4, 0.35, 1);
    return sprite;
  }

  // ============================================================
  // AMBIENT BACKGROUND SCENE (Icosphere network + particles)
  // ============================================================
  var bgScene, bgCamera, bgRenderer, bgIcosphere, bgParticles;
  var bgAnimId = null;

  function initBackground() {
    var container = document.getElementById('three-bg');
    if (!container) return;

    bgScene = new THREE.Scene();
    bgCamera = new THREE.PerspectiveCamera(60, 1920 / 1080, 0.1, 1000);
    bgCamera.position.z = 5.5;

    bgRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    bgRenderer.setSize(1920, 1080);
    bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    bgRenderer.setClearColor(0x000000, 0);
    container.appendChild(bgRenderer.domElement);

    // Wireframe icosphere network
    var icoGeo = new THREE.IcosahedronGeometry(3.2, 2);
    var wireGeo = new THREE.WireframeGeometry(icoGeo);
    var wireMat = new THREE.LineBasicMaterial({
      color: C.gold,
      transparent: true,
      opacity: 0.08
    });
    bgIcosphere = new THREE.LineSegments(wireGeo, wireMat);
    bgScene.add(bgIcosphere);

    // Subtle inner navy wireframe icosphere
    var innerGeo = new THREE.IcosahedronGeometry(2.4, 1);
    var innerWire = new THREE.WireframeGeometry(innerGeo);
    var innerMat = new THREE.LineBasicMaterial({
      color: C.blue,
      transparent: true,
      opacity: 0.05
    });
    var innerIco = new THREE.LineSegments(innerWire, innerMat);
    bgIcosphere.add(innerIco);

    // Floating particles
    var pCount = 240;
    var pGeo = new THREE.BufferGeometry();
    var positions = new Float32Array(pCount * 3);
    for (var i = 0; i < pCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var pMat = new THREE.PointsMaterial({
      color: C.gold,
      size: 0.025,
      transparent: true,
      opacity: 0.35
    });
    bgParticles = new THREE.Points(pGeo, pMat);
    bgScene.add(bgParticles);

    animateBackground();
  }

  function animateBackground() {
    if (isHidden) {
      bgAnimId = requestAnimationFrame(animateBackground);
      return;
    }

    var t = Date.now() * 0.0001;
    if (bgIcosphere) {
      var speed = reducedMotion ? 0.02 : 0.12;
      bgIcosphere.rotation.y = t * speed;
      bgIcosphere.rotation.x = Math.sin(t * 0.4) * 0.08;
      // Mouse parallax
      bgIcosphere.position.x = mouseX * 0.25;
      bgIcosphere.position.y = mouseY * 0.15;
    }
    if (bgParticles) {
      bgParticles.rotation.y = -t * 0.04;
    }

    bgRenderer.render(bgScene, bgCamera);
    bgAnimId = requestAnimationFrame(animateBackground);
  }

  // ============================================================
  // SLIDE 1 (Screen 2): REAL 3D EARTH GLOBE WITH REAL MAPS & 8 SITES
  // ============================================================
  function createGlobeScene() {
    var container = document.getElementById("three-slide-1");
    if (!container) return null;

    var w = container.clientWidth || 680;
    var h = container.clientHeight || 390;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 1000);
    camera.position.set(0, 0.35, 4.3);

    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Spherical ambient and directional lighting
    var ambLight = new THREE.AmbientLight(0xFFFFFF, 0.9);
    scene.add(ambLight);

    var dirLight = new THREE.DirectionalLight(0xFFFFFF, 0.7);
    dirLight.position.set(4, 3, 5);
    scene.add(dirLight);

    var globeGroup = new THREE.Group();
    globeGroup.position.set(0, 0.24, 0);
    globeGroup.rotation.y = 0.55;
    globeGroup.rotation.x = 0.15;

    // 1. Real Earth Textured Sphere using high-resolution offline NASA Blue Marble map
    var earthRadius = 1.38;
    var earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);
    
    // Load offline Base64 texture
    var earthTex = new THREE.TextureLoader().load(window.POCLAIN_EARTH_BLUE || window.POCLAIN_EARTH_DARK);
    earthTex.anisotropy = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4;

    var earthMat = new THREE.MeshPhongMaterial({
      map: earthTex,
      shininess: 22,
      specular: 0x1A3555
    });
    var earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // 2. Delicate Atmospheric Glow Rim
    var atmoGeo = new THREE.SphereGeometry(earthRadius + 0.035, 36, 36);
    var atmoMat = new THREE.MeshBasicMaterial({
      color: 0x00A3FF,
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide
    });
    var atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    globeGroup.add(atmoMesh);

    // 3. Latitude/Longitude Graticule Lines (Real Maps Grid)
    var gridMat = new THREE.LineBasicMaterial({ color: 0x3A7BD5, transparent: true, opacity: 0.22 });
    var graticuleGroup = new THREE.Group();
    [-60, -30, 0, 30, 60].forEach(function(lat) {
      var latRad = lat * (Math.PI / 180);
      var r = earthRadius * Math.cos(latRad) * 1.002;
      var y = earthRadius * Math.sin(latRad) * 1.002;
      var pts = [];
      for (var seg = 0; seg <= 64; seg++) {
        var a = (seg / 64) * Math.PI * 2;
        pts.push(new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)));
      }
      var lGeo = new THREE.BufferGeometry().setFromPoints(pts);
      graticuleGroup.add(new THREE.Line(lGeo, gridMat));
    });
    globeGroup.add(graticuleGroup);

    // Helper: Convert Lat/Lon to exact 3D Cartesian coordinates matching equirectangular texture
    function latLonToVec3(lat, lon, r) {
      var phi = (90 - lat) * (Math.PI / 180);
      var theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -r * Math.cos(theta) * Math.sin(phi),
        r * Math.cos(phi),
        r * Math.sin(theta) * Math.sin(phi)
      );
    }

    // 4. Eight Named Poclain Sites pinned on Real Geographic Coordinates
    var sites = [
      { name: "Verberie (HQ)", lat: 49.33, lon: 2.73, isHQ: true, showBadge: true },
      { name: "Marnaz", lat: 46.07, lon: 6.53, isHQ: false, showBadge: false },
      { name: "Brno", lat: 49.20, lon: 16.61, isHQ: false, showBadge: false },
      { name: "Žiri", lat: 46.05, lon: 14.11, isHQ: false, showBadge: false },
      { name: "Spilamberto", lat: 44.53, lon: 11.03, isHQ: false, showBadge: false },
      { name: "Yorkville (USA)", lat: 41.64, lon: -88.45, isHQ: false, showBadge: true },
      { name: "Pondichéry (IN)", lat: 11.94, lon: 79.83, isHQ: false, showBadge: true },
      { name: "Shanghai (CN)", lat: 31.23, lon: 121.47, isHQ: false, showBadge: true }
    ];

    var sitePinsGroup = new THREE.Group();
    var pulseRings = [];

    sites.forEach(function(s) {
      var v = latLonToVec3(s.lat, s.lon, earthRadius);
      var vNorm = v.clone().normalize();

      // Pin base cylinder
      var cylGeo = new THREE.CylinderGeometry(0.015, 0.008, 0.09, 8);
      var cylMat = new THREE.MeshBasicMaterial({ color: s.isHQ ? C.gold : C.cyan });
      var cyl = new THREE.Mesh(cylGeo, cylMat);
      cyl.position.copy(v.clone().add(vNorm.clone().multiplyScalar(0.045)));
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vNorm);
      sitePinsGroup.add(cyl);

      // Glowing Beacon Head
      var pinGeo = new THREE.SphereGeometry(s.isHQ ? 0.046 : 0.034, 12, 12);
      var pinMat = new THREE.MeshBasicMaterial({ color: s.isHQ ? C.goldLight : C.white });
      var pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(v.clone().add(vNorm.clone().multiplyScalar(0.09)));
      sitePinsGroup.add(pin);

      // Animated Pulse Ring
      var pRingGeo = new THREE.RingGeometry(0.038, 0.052, 20);
      var pRingMat = new THREE.MeshBasicMaterial({
        color: s.isHQ ? C.gold : C.cyan,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
      });
      var pRing = new THREE.Mesh(pRingGeo, pRingMat);
      pRing.position.copy(v.clone().add(vNorm.clone().multiplyScalar(0.01)));
      pRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), vNorm);
      sitePinsGroup.add(pRing);
      pulseRings.push({ mesh: pRing, baseScale: 1 });

      // Clean sprite badge for major hubs
      if (s.showBadge) {
        var label = makeTextSprite(s.name, s.isHQ ? "#C99A1B" : "#FFFFFF", 30, "rgba(11,24,48,0.85)");
        var offset = s.isHQ ? 0.22 : 0.17;
        label.position.copy(v.clone().add(vNorm.clone().multiplyScalar(offset)));
        label.scale.set(0.72, 0.18, 1);
        sitePinsGroup.add(label);
      }
    });
    globeGroup.add(sitePinsGroup);

    // 5. Glowing Inter-Continental Flight / Supply Chain Arcs
    var arcBeacons = [];
    function createSupplyArc(s1, s2) {
      var v1 = latLonToVec3(s1.lat, s1.lon, earthRadius);
      var v2 = latLonToVec3(s2.lat, s2.lon, earthRadius);
      var distance = v1.distanceTo(v2);

      var mid = v1.clone().add(v2).multiplyScalar(0.5);
      var lift = 1.0 + distance * 0.16;
      mid.normalize().multiplyScalar(earthRadius * lift);

      var curve = new THREE.QuadraticBezierCurve3(v1, mid, v2);
      var pts = curve.getPoints(40);
      var lGeo = new THREE.BufferGeometry().setFromPoints(pts);
      var lMat = new THREE.LineBasicMaterial({ color: C.gold, transparent: true, opacity: 0.45 });
      globeGroup.add(new THREE.Line(lGeo, lMat));

      var bGeo = new THREE.SphereGeometry(0.024, 8, 8);
      var bMat = new THREE.MeshBasicMaterial({ color: C.goldLight });
      var bMesh = new THREE.Mesh(bGeo, bMat);
      globeGroup.add(bMesh);
      arcBeacons.push({ mesh: bMesh, curve: curve, speed: 0.15 + Math.random() * 0.1, offset: Math.random() });
    }

    createSupplyArc(sites[0], sites[5]); // Verberie -> Yorkville
    createSupplyArc(sites[0], sites[6]); // Verberie -> Pondichery
    createSupplyArc(sites[0], sites[7]); // Verberie -> Shanghai
    createSupplyArc(sites[0], sites[2]); // Verberie -> Brno
    createSupplyArc(sites[5], sites[7]); // Yorkville -> Shanghai

    // 6. Value Chain Orbital Ring (Upstream -> Own Operations -> Downstream)
    var ringRadius = 1.58;
    var ringGeo = new THREE.TorusGeometry(ringRadius, 0.015, 16, 90);
    var ringMat = new THREE.MeshBasicMaterial({ color: C.gold, transparent: true, opacity: 0.45 });
    var ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3.0;
    ringMesh.rotation.y = -Math.PI / 10;
    globeGroup.add(ringMesh);

    var vcStages = [
      { text: "Upstream", angle: 0, color: "#3A7BD5" },
      { text: "Own Operations", angle: (2 * Math.PI) / 3, color: "#C99A1B" },
      { text: "Downstream", angle: (4 * Math.PI) / 3, color: "#2E8B57" }
    ];

    var vcGroup = new THREE.Group();
    ringMesh.add(vcGroup);

    vcStages.forEach(function(st) {
      var sx = ringRadius * Math.cos(st.angle);
      var sy = ringRadius * Math.sin(st.angle);

      var smGeo = new THREE.SphereGeometry(0.044, 12, 12);
      var smMat = new THREE.MeshBasicMaterial({ color: st.color === "#C99A1B" ? C.gold : (st.color === "#2E8B57" ? C.green : C.blue) });
      var sm = new THREE.Mesh(smGeo, smMat);
      sm.position.set(sx, sy, 0);
      vcGroup.add(sm);

      var sl = makeTextSprite(st.text, st.color, 30, "rgba(11,24,48,0.85)");
      sl.position.set(sx * 1.12, sy * 1.12, 0.05);
      sl.scale.set(0.75, 0.18, 1);
      vcGroup.add(sl);
    });

    scene.add(globeGroup);

    // Mouse drag-to-rotate interaction
    var isDragging = false;
    var prevMouseX = 0, prevMouseY = 0;

    function onPointerDown(e) {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    }
    function onPointerUp() { isDragging = false; }
    function onPointerMove(e) {
      if (!isDragging) return;
      var dx = e.clientX - prevMouseX;
      var dy = e.clientY - prevMouseY;
      globeGroup.rotation.y += dx * 0.006;
      globeGroup.rotation.x += dy * 0.004;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    }

    container.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mouseup", onPointerUp);
    window.addEventListener("mousemove", onPointerMove);

    return {
      scene: scene, camera: camera, renderer: renderer, container: container,
      update: function(t) {
        if (!isDragging) {
          globeGroup.rotation.y += reducedMotion ? 0.0004 : 0.0018;
        }

        // Pulse rings animation
        var pulse = 1 + Math.sin(t * 3.5) * 0.22;
        pulseRings.forEach(function(p) {
          p.mesh.scale.set(pulse, pulse, 1);
        });

        // Supply chain beacons
        arcBeacons.forEach(function(b) {
          var progress = (t * b.speed + b.offset) % 1;
          var pt = b.curve.getPoint(progress);
          b.mesh.position.copy(pt);
        });
      },
      dispose: function() {
        container.removeEventListener("mousedown", onPointerDown);
        window.removeEventListener("mouseup", onPointerUp);
        window.removeEventListener("mousemove", onPointerMove);
        renderer.dispose();
        container.innerHTML = "";
      }
    };
  }

  // ============================================================
  // SLIDE 2 (Screen 3): CREATIVE 6-AXIS 3D NEW!GEN 2030 ECOSYSTEM
  // ============================================================
  function createHubScene() {
    var container = document.getElementById('three-slide-2');
    if (!container) return null;

    var w = container.clientWidth || 860;
    var h = container.clientHeight || 640;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 1000);
    camera.position.set(0, 1.45, 5.85);
    camera.lookAt(0, 0.38, 0);

    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    var hubGroup = new THREE.Group();

    // 1. Central Gyroscopic NEW!GEN 2030 Core (elevated cleanly above Axis 2)
    var coreY = 1.42;
    var centralGeo = new THREE.IcosahedronGeometry(0.28, 0);
    var centralMat = new THREE.MeshBasicMaterial({ color: C.gold, transparent: true, opacity: 0.92 });
    var central = new THREE.Mesh(centralGeo, centralMat);
    central.position.y = coreY;
    hubGroup.add(central);

    var centralWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(centralGeo),
      new THREE.LineBasicMaterial({ color: C.goldLight, transparent: true, opacity: 0.95 })
    );
    centralWire.position.y = coreY;
    hubGroup.add(centralWire);

    var centralGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 20, 20),
      new THREE.MeshBasicMaterial({ color: C.gold, transparent: true, opacity: 0.16 })
    );
    centralGlow.position.y = coreY;
    hubGroup.add(centralGlow);

    var gyroRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.50, 0.013, 12, 56),
      new THREE.MeshBasicMaterial({ color: C.goldLight, transparent: true, opacity: 0.55 })
    );
    gyroRing1.position.y = coreY;
    gyroRing1.rotation.x = Math.PI / 3;
    hubGroup.add(gyroRing1);

    var gyroRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.011, 12, 56),
      new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: 0.35 })
    );
    gyroRing2.position.y = coreY;
    gyroRing2.rotation.y = Math.PI / 3;
    hubGroup.add(gyroRing2);

    var hubCoreLabel = makeTextSprite('NEW!GEN 2030', '#C99A1B', 32, 'rgba(11,24,48,0.88)');
    hubCoreLabel.position.set(0, coreY + 0.56, 0);
    hubCoreLabel.scale.set(1.05, 0.25, 1);
    hubGroup.add(hubCoreLabel);

    // 2. Three Sculpted Business-Axis Hexagonal Pillars (Clickable)
    var axesData = [
      { id: 1, name: 'Axis 1 · Volumes', value: 'Core Growth', esrs: 'E1 · S1 · S2 · G1', h: 1.48, color: C.gold, hex: '#C99A1B', x: -1.55, z: 0.15 },
      { id: 2, name: 'Axis 2 · Value', value: 'Value Upgrade', esrs: 'E1 · E5 · E2 · S4', h: 0.88, color: C.green, hex: '#2E8B57', x: 0.0, z: -0.58 },
      { id: 3, name: 'Axis 3 · Diversif.', value: 'New Horizons', esrs: 'S1 · G1 · NON-ESRS', h: 1.22, color: C.blue, hex: '#3A7BD5', x: 1.55, z: 0.15 }
    ];

    var towerMeshes = [];
    var floatingCaps = [];
    var bridgePulses = [];
    var baseY = -0.10;

    axesData.forEach(function(axis, idx) {
      // Hexagonal Monument
      var towerGeo = new THREE.CylinderGeometry(0.24, 0.28, axis.h, 6);
      var towerMat = new THREE.MeshBasicMaterial({
        color: axis.color,
        transparent: true,
        opacity: 0.72
      });
      var tower = new THREE.Mesh(towerGeo, towerMat);
      tower.position.set(axis.x, baseY + axis.h / 2, axis.z);
      tower.userData = { axisId: axis.id, axisName: axis.name, axisVal: axis.value };
      hubGroup.add(tower);
      towerMeshes.push(tower);

      var wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(towerGeo),
        new THREE.LineBasicMaterial({ color: axis.color, transparent: true, opacity: 0.98 })
      );
      wire.position.copy(tower.position);
      hubGroup.add(wire);

      // Base glowing halo ring
      var baseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.37, 24),
        new THREE.MeshBasicMaterial({ color: axis.color, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
      );
      baseRing.position.set(axis.x, baseY + 0.01, axis.z);
      baseRing.rotation.x = -Math.PI / 2;
      hubGroup.add(baseRing);

      // Floating diamond crystal cap above tower
      var capY = baseY + axis.h + 0.22;
      var cap = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshBasicMaterial({ color: axis.color, transparent: true, opacity: 0.95 })
      );
      cap.position.set(axis.x, capY, axis.z);
      hubGroup.add(cap);
      floatingCaps.push({ mesh: cap, baseY: capY, offset: idx * 1.4 });

      // Labels (Value + Axis Name)
      var valY = (axis.id === 2) ? (baseY + axis.h * 0.55) : (capY + 0.28);
      var valLabel = makeTextSprite(axis.value, axis.hex, 34, 'rgba(11,24,48,0.90)');
      valLabel.position.set(axis.x, valY, axis.z + 0.25);
      valLabel.scale.set(0.95, 0.22, 1);
      hubGroup.add(valLabel);

      var nameLabel = makeTextSprite(axis.name, '#FFFFFF', 28, 'rgba(11,24,48,0.82)');
      nameLabel.position.set(axis.x, baseY - 0.16, axis.z + 0.22);
      nameLabel.scale.set(0.92, 0.21, 1);
      hubGroup.add(nameLabel);

      // Curved Energy Conduit to Central NEW!GEN Core
      var startPt = new THREE.Vector3(axis.x, capY, axis.z);
      var endPt = new THREE.Vector3(0, coreY, 0);
      var midPt = startPt.clone().add(endPt).multiplyScalar(0.5);
      midPt.y += 0.35;
      var curve = new THREE.QuadraticBezierCurve3(startPt, midPt, endPt);
      var cGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      var cMat = new THREE.LineBasicMaterial({ color: axis.color, transparent: true, opacity: 0.45 });
      hubGroup.add(new THREE.Line(cGeo, cMat));

      // Animated energy pulse flowing along bridge
      var pMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 10, 10),
        new THREE.MeshBasicMaterial({ color: axis.color })
      );
      hubGroup.add(pMesh);
      bridgePulses.push({ mesh: pMesh, curve: curve, speed: 0.35 + idx * 0.08, offset: idx * 0.33 });
    });

    // 3. Three Labeled Transformation-Axis Orbital Rings Beneath (A, B, C Enablers)
    var transRings = [
      { name: 'A · Mindset (S1, G1)', color: C.orange, hex: '#FB923C', r: 0.85, y: -0.44, angle: -0.45, speed: 0.35, lx: -0.95, lz: 0.92 },
      { name: 'B · Competitiveness (E1, E5, S1)', color: C.purple, hex: '#C084FC', r: 1.32, y: -0.62, angle: 0.55, speed: -0.25, lx: 1.25, lz: 1.15 },
      { name: 'C · Anticipate Mkts (E5)', color: C.cyan, hex: '#60A5FA', r: 1.78, y: -0.80, angle: -0.15, speed: 0.2, lx: 0.0, lz: 1.82 }
    ];

    var transOrbiters = [];

    transRings.forEach(function(ring) {
      var rGeo = new THREE.TorusGeometry(ring.r, 0.016, 12, 72);
      var rMat = new THREE.MeshBasicMaterial({ color: ring.color, transparent: true, opacity: 0.58 });
      var rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.position.y = ring.y;
      rMesh.rotation.x = Math.PI / 2;
      hubGroup.add(rMesh);

      // Orbiting satellite node on each transformation ring
      var orbNode = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 12, 12),
        new THREE.MeshBasicMaterial({ color: ring.color })
      );
      hubGroup.add(orbNode);
      transOrbiters.push({ mesh: orbNode, r: ring.r, y: ring.y, baseAngle: ring.angle, speed: ring.speed });

      // Label positioned cleanly along front arc
      var tLabel = makeTextSprite(ring.name, ring.hex, 26, 'rgba(11,24,48,0.88)');
      tLabel.position.set(ring.lx, ring.y, ring.lz);
      tLabel.scale.set(1.18, 0.22, 1);
      hubGroup.add(tLabel);
    });

    scene.add(hubGroup);

    // Raycasting + Drag-to-Rotate interaction
    var raycaster = new THREE.Raycaster();
    var mouseVec = new THREE.Vector2();
    var hoveredTower = null;
    var isDragging = false;
    var dragMoved = false;
    var prevMouseX = 0;

    container.style.cursor = 'grab';

    function onPointerDown(e) {
      isDragging = true;
      dragMoved = false;
      prevMouseX = e.clientX;
      container.style.cursor = 'grabbing';
    }

    function onPointerUp() {
      isDragging = false;
      container.style.cursor = hoveredTower ? 'pointer' : 'grab';
    }

    function onPointerMove(e) {
      if (isDragging) {
        var dx = e.clientX - prevMouseX;
        if (Math.abs(dx) > 2) dragMoved = true;
        hubGroup.rotation.y += dx * 0.006;
        prevMouseX = e.clientX;
        return;
      }

      var rect = container.getBoundingClientRect();
      mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseVec, camera);
      var intersects = raycaster.intersectObjects(towerMeshes);

      if (intersects.length > 0) {
        var obj = intersects[0].object;
        if (hoveredTower !== obj) {
          if (hoveredTower) hoveredTower.material.opacity = 0.72;
          hoveredTower = obj;
          hoveredTower.material.opacity = 1.0;
          container.style.cursor = 'pointer';
        }
      } else {
        if (hoveredTower) {
          hoveredTower.material.opacity = 0.72;
          hoveredTower = null;
          container.style.cursor = 'grab';
        }
      }
    }

    function onPointerClick(e) {
      if (dragMoved) return;
      var rect = container.getBoundingClientRect();
      mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseVec, camera);
      var intersects = raycaster.intersectObjects(towerMeshes);

      if (intersects.length > 0) {
        var axisId = intersects[0].object.userData.axisId;
        highlightAxisCard(axisId);
      }
    }

    function highlightAxisCard(axisId) {
      var card = document.querySelector('[data-axis="' + axisId + '"]');
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        card.classList.add('pulse-highlight');
        setTimeout(function() {
          card.classList.remove('pulse-highlight');
        }, 1500);

        var chips = card.querySelectorAll('.chip');
        chips.forEach(function(c) {
          c.classList.add('highlighted');
          setTimeout(function() { c.classList.remove('highlighted'); }, 1500);
        });
      }
    }

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('mousemove', onPointerMove);
    container.addEventListener('click', onPointerClick);

    return {
      scene: scene, camera: camera, renderer: renderer,
      container: container,
      update: function(t) {
        if (!isDragging) {
          hubGroup.rotation.y = Math.sin(t * 0.25) * 0.22;
        }
        central.rotation.y = t * 0.5;
        centralWire.rotation.y = t * 0.5;
        centralGlow.scale.setScalar(1 + Math.sin(t * 2) * 0.08);
        gyroRing1.rotation.z = t * 0.45;
        gyroRing2.rotation.x = -t * 0.35;

        floatingCaps.forEach(function(fc) {
          fc.mesh.rotation.y = t * 0.8 + fc.offset;
          fc.mesh.position.y = fc.baseY + Math.sin(t * 2 + fc.offset) * 0.04;
        });

        bridgePulses.forEach(function(bp) {
          var p = (t * bp.speed + bp.offset) % 1;
          bp.mesh.position.copy(bp.curve.getPoint(p));
        });

        transOrbiters.forEach(function(orb) {
          var a = orb.baseAngle + t * orb.speed;
          orb.mesh.position.set(Math.cos(a) * orb.r, orb.y, Math.sin(a) * orb.r);
        });
      },
      dispose: function() {
        container.removeEventListener('mousedown', onPointerDown);
        window.removeEventListener('mouseup', onPointerUp);
        window.removeEventListener('mousemove', onPointerMove);
        container.removeEventListener('click', onPointerClick);
        renderer.dispose();
        container.innerHTML = '';
      }
    };
  }

  // ============================================================
  // SLIDE 3 (Screen 3): RADIAL ESRS SPINE & 3 CSR THEME CLUSTERS
  // ============================================================
  function createSpineScene() {
    var container = document.getElementById('three-slide-3');
    if (!container) return null;

    var w = container.clientWidth || 840;
    var h = container.clientHeight || 460;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
    camera.position.set(0, 0, 4.8);

    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    var spineGroup = new THREE.Group();

    // 8 Outer ESRS Standard Nodes
    var esrsNodes = [
      { id: 'E1', color: C.green, hex: '#2E8B57', angle: 0 },
      { id: 'E2', color: C.green, hex: '#2E8B57', angle: Math.PI * 0.25 },
      { id: 'E3', color: C.green, hex: '#2E8B57', angle: Math.PI * 0.5 },
      { id: 'E5', color: C.green, hex: '#2E8B57', angle: Math.PI * 0.75 },
      { id: 'S1', color: C.orange, hex: '#E07B28', angle: Math.PI },
      { id: 'S2', color: C.orange, hex: '#E07B28', angle: Math.PI * 1.25 },
      { id: 'S4', color: C.orange, hex: '#E07B28', angle: Math.PI * 1.5 },
      { id: 'G1', color: C.purple, hex: '#6A3D9A', angle: Math.PI * 1.75 }
    ];

    var outerRadius = 1.62;
    var nodePositions = {};

    esrsNodes.forEach(function(node) {
      var x = Math.cos(node.angle) * outerRadius;
      var y = Math.sin(node.angle) * outerRadius;
      nodePositions[node.id] = new THREE.Vector3(x, y, 0);

      // Node mesh
      var geo = new THREE.SphereGeometry(0.14, 16, 16);
      var mat = new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.9 });
      var mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, 0);
      spineGroup.add(mesh);

      // Glow ring
      var rGeo = new THREE.TorusGeometry(0.22, 0.012, 8, 32);
      var rMat = new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.35 });
      var ring = new THREE.Mesh(rGeo, rMat);
      ring.position.set(x, y, 0);
      spineGroup.add(ring);

      // Label sprite
      var label = makeTextSprite(node.id, node.hex, 36, 'rgba(11,24,48,0.75)');
      label.position.set(x * 1.18, y * 1.18, 0.05);
      label.scale.set(0.65, 0.16, 1);
      spineGroup.add(label);
    });

    // 3 Inner CSR Theme Clusters
    var themes = [
      { name: 'Industrial', color: C.blue, hex: '#3A7BD5', angle: Math.PI * 0.45, targets: ['E1', 'E2', 'E3', 'E5', 'S2', 'G1'] },
      { name: 'Innovation', color: C.gold, hex: '#C99A1B', angle: Math.PI * 1.15, targets: ['E1', 'E5', 'E2', 'S4'] },
      { name: 'People', color: C.orange, hex: '#E07B28', angle: Math.PI * 1.85, targets: ['S1', 'G1'] }
    ];

    var innerRadius = 0.72;
    var linkLines = [];

    themes.forEach(function(theme) {
      var tx = Math.cos(theme.angle) * innerRadius;
      var ty = Math.sin(theme.angle) * innerRadius;
      var themePos = new THREE.Vector3(tx, ty, 0);

      var geo = new THREE.OctahedronGeometry(0.22, 0);
      var mat = new THREE.MeshBasicMaterial({ color: theme.color, transparent: true, opacity: 0.85 });
      var mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(tx, ty, 0);
      spineGroup.add(mesh);

      var label = makeTextSprite(theme.name, theme.hex, 34, 'rgba(11,24,48,0.85)');
      label.position.set(tx * 1.25, ty * 1.25 + 0.1, 0.1);
      label.scale.set(0.9, 0.22, 1);
      spineGroup.add(label);

      // Links to mapped ESRS nodes
      theme.targets.forEach(function(targetId) {
        var targetPos = nodePositions[targetId];
        if (targetPos) {
          var pts = [themePos, targetPos];
          var lGeo = new THREE.BufferGeometry().setFromPoints(pts);
          var lMat = new THREE.LineBasicMaterial({
            color: theme.color,
            transparent: true,
            opacity: 0.28
          });
          var line = new THREE.Line(lGeo, lMat);
          spineGroup.add(line);
          linkLines.push({ line: line, theme: theme, targetPos: targetPos, themePos: themePos });
        }
      });
    });

    scene.add(spineGroup);

    // Interactive Drag to Rotate
    var isDragging = false;
    var prevMouseX = 0;
    container.style.cursor = 'grab';

    function onMouseDown(e) {
      isDragging = true;
      prevMouseX = e.clientX;
      container.style.cursor = 'grabbing';
    }
    function onMouseUp() {
      isDragging = false;
      container.style.cursor = 'grab';
    }
    function onMouseMove(e) {
      if (isDragging) {
        var delta = (e.clientX - prevMouseX) * 0.006;
        spineGroup.rotation.z += delta;
        prevMouseX = e.clientX;
      }
    }

    // Touch support
    function onTouchStart(e) {
      if (e.touches.length === 1) {
        isDragging = true;
        prevMouseX = e.touches[0].clientX;
      }
    }
    function onTouchEnd() { isDragging = false; }
    function onTouchMove(e) {
      if (isDragging && e.touches.length === 1) {
        var delta = (e.touches[0].clientX - prevMouseX) * 0.006;
        spineGroup.rotation.z += delta;
        prevMouseX = e.touches[0].clientX;
      }
    }

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return {
      scene: scene, camera: camera, renderer: renderer,
      container: container,
      update: function(t) {
        if (!isDragging) {
          spineGroup.rotation.z += reducedMotion ? 0.0003 : 0.0015;
        }
      },
      dispose: function() {
        container.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('mousemove', onMouseMove);
        container.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchend', onTouchEnd);
        window.removeEventListener('touchmove', onTouchMove);
        renderer.dispose();
        container.innerHTML = '';
      }
    };
  }

  // ============================================================
  // SLIDE 4 (Screen 4): ANIMATED 3D BARS (GHG) + TARGET GAUGES
  // ============================================================
  function createKPIScene() {
    var container = document.getElementById('three-slide-4');
    if (!container) return null;

    var w = container.clientWidth || 820;
    var h = container.clientHeight || 540;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 1000);
    camera.position.set(0, 1.4, 4.8);
    camera.lookAt(0, 0.4, 0);

    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    var kpiGroup = new THREE.Group();

    // Scope 1+2 GHG Data:
    // 2022: 22,703 | 2023: 21,284 | 2024: 18,278 | 2025: 17,382
    var ghgData = [
      { year: '2022', val: 22703, label: '22,703 (base)' },
      { year: '2023', val: 21284, label: '21,284' },
      { year: '2024', val: 18278, label: '18,278' },
      { year: '2025', val: 17382, label: '17,382 (−23%)', highlight: true }
    ];

    var maxGhg = 24000;
    var maxBarHeight = 2.2;
    var barMeshes = [];

    ghgData.forEach(function(d, idx) {
      var h = (d.val / maxGhg) * maxBarHeight;
      var bx = idx * 0.72 - 1.5;

      var barGeo = new THREE.BoxGeometry(0.38, h, 0.38);
      var barMat = new THREE.MeshBasicMaterial({
        color: d.highlight ? C.green : C.blue,
        transparent: true,
        opacity: d.highlight ? 0.85 : 0.65
      });
      var bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(bx, h / 2 - 0.4, 0);
      bar.scale.y = 0.001; // start at 0 for entrance animation
      bar.userData = { finalScaleY: 1, height: h, year: d.year, val: d.label };
      kpiGroup.add(bar);
      barMeshes.push(bar);

      // Wire edges
      var edgeGeo = new THREE.EdgesGeometry(barGeo);
      var edgeMat = new THREE.LineBasicMaterial({
        color: d.highlight ? C.green : C.blue,
        transparent: true,
        opacity: 0.95
      });
      var edges = new THREE.LineSegments(edgeGeo, edgeMat);
      edges.position.copy(bar.position);
      edges.scale.y = 0.001;
      kpiGroup.add(edges);
      barMeshes.push(edges);

      // Year label beneath
      var yLabel = makeTextSprite(d.year, '#FFFFFF', 32, 'rgba(11,24,48,0.7)');
      yLabel.position.set(bx, -0.6, 0.25);
      yLabel.scale.set(0.65, 0.16, 1);
      kpiGroup.add(yLabel);

      // Value label on top
      var vLabel = makeTextSprite(d.label, d.highlight ? '#2E8B57' : '#FFFFFF', 30, 'rgba(11,24,48,0.8)');
      vLabel.position.set(bx, h - 0.15, 0.25);
      vLabel.scale.set(0.85, 0.2, 1);
      kpiGroup.add(vLabel);
    });

    // Gold Target Line across at -42% by 2030 (13,168 tCO2e)
    var targetGhg = 22703 * (1 - 0.42); // 13,168
    var targetLineY = (targetGhg / maxGhg) * maxBarHeight - 0.4;
    var tlPts = [
      new THREE.Vector3(-1.8, targetLineY, 0.22),
      new THREE.Vector3(0.9, targetLineY, 0.22)
    ];
    var tlGeo = new THREE.BufferGeometry().setFromPoints(tlPts);
    var tlMat = new THREE.LineBasicMaterial({ color: C.gold, transparent: true, opacity: 0.9 });
    var targetLine = new THREE.Line(tlGeo, tlMat);
    kpiGroup.add(targetLine);

    var targetLineLabel = makeTextSprite('2030 Target: −42% (13,168 t)', '#C99A1B', 30, 'rgba(11,24,48,0.85)');
    targetLineLabel.position.set(-0.45, targetLineY + 0.15, 0.25);
    targetLineLabel.scale.set(1.1, 0.26, 1);
    kpiGroup.add(targetLineLabel);

    // 3D Target Gauges (Right side)
    // Gauge 1: Scope 1+2 progress toward -42% (achieved -23%)
    var gaugeX = 1.35;
    var g1Radius = 0.5;
    var g1BgGeo = new THREE.TorusGeometry(g1Radius, 0.035, 12, 48, Math.PI * 1.5);
    var g1BgMat = new THREE.MeshBasicMaterial({ color: 0x223344, transparent: true, opacity: 0.5 });
    var g1Bg = new THREE.Mesh(g1BgGeo, g1BgMat);
    g1Bg.position.set(gaugeX, 1.0, 0);
    g1Bg.rotation.z = Math.PI * 0.75;
    kpiGroup.add(g1Bg);

    // Active arc for -23% out of -42% (55% progress to target)
    var g1ActiveGeo = new THREE.TorusGeometry(g1Radius, 0.04, 12, 48, Math.PI * 1.5 * 0.55);
    var g1ActiveMat = new THREE.MeshBasicMaterial({ color: C.green });
    var g1Active = new THREE.Mesh(g1ActiveGeo, g1ActiveMat);
    g1Active.position.set(gaugeX, 1.0, 0.01);
    g1Active.rotation.z = Math.PI * 0.75;
    kpiGroup.add(g1Active);

    var g1Title = makeTextSprite('S1+2 Target', '#FFFFFF', 30);
    g1Title.position.set(gaugeX, 1.45, 0.05);
    g1Title.scale.set(0.85, 0.2, 1);
    kpiGroup.add(g1Title);

    var g1Val = makeTextSprite('−23% / −42%', '#2E8B57', 36, 'rgba(11,24,48,0.85)');
    g1Val.position.set(gaugeX, 1.0, 0.05);
    g1Val.scale.set(0.9, 0.22, 1);
    kpiGroup.add(g1Val);

    // Gauge 2: Scope 3 target (-25%)
    var g2Y = -0.2;
    var g2Bg = new THREE.Mesh(g1BgGeo, g1BgMat);
    g2Bg.position.set(gaugeX, g2Y, 0);
    g2Bg.rotation.z = Math.PI * 0.75;
    kpiGroup.add(g2Bg);

    // Active arc: 27,504 -> 20,844 = -24.2% out of -25% target (~96% progress)
    var g2ActiveGeo = new THREE.TorusGeometry(g1Radius, 0.04, 12, 48, Math.PI * 1.5 * 0.96);
    var g2ActiveMat = new THREE.MeshBasicMaterial({ color: C.gold });
    var g2Active = new THREE.Mesh(g2ActiveGeo, g2ActiveMat);
    g2Active.position.set(gaugeX, g2Y, 0.01);
    g2Active.rotation.z = Math.PI * 0.75;
    kpiGroup.add(g2Active);

    var g2Title = makeTextSprite('Scope 3 Target', '#FFFFFF', 30);
    g2Title.position.set(gaugeX, g2Y + 0.45, 0.05);
    g2Title.scale.set(0.85, 0.2, 1);
    kpiGroup.add(g2Title);

    var g2Val = makeTextSprite('27k → 20.8k', '#C99A1B', 36, 'rgba(11,24,48,0.85)');
    g2Val.position.set(gaugeX, g2Y, 0.05);
    g2Val.scale.set(0.9, 0.22, 1);
    kpiGroup.add(g2Val);

    scene.add(kpiGroup);

    // Trigger bar entrance growth with GSAP
    var animated = false;

    return {
      scene: scene, camera: camera, renderer: renderer,
      container: container,
      update: function(t) {
        if (!animated) {
          animated = true;
          barMeshes.forEach(function(m, i) {
            if (window.gsap) {
              window.gsap.to(m.scale, {
                y: 1,
                duration: reducedMotion ? 0.2 : 1.2,
                delay: i * 0.08,
                ease: 'power3.out'
              });
            } else {
              m.scale.y = 1;
            }
          });
        }
        kpiGroup.rotation.y = Math.sin(t * 0.25) * 0.06;
      },
      dispose: function() {
        renderer.dispose();
        container.innerHTML = '';
      }
    };
  }

  // ============================================================
  // SLIDE 5 (Screen 5): ESRS MATURITY TILES & 2026-27 TIMELINE RIBBON
  // ============================================================
  function createMaturityScene() {
    var container = document.getElementById('three-slide-5');
    if (!container) return null;

    var w = container.clientWidth || 840;
    var h = container.clientHeight || 560;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 1000);
    camera.position.set(0, 2.2, 4.4);
    camera.lookAt(0, 0.2, 0);

    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    var maturityGroup = new THREE.Group();

    // Stacked 3D tiles by maturity tier:
    // Advanced: E1 (height 1.2, green glow)
    // Consolidating: S1, G1 (height 0.75, orange/purple glow)
    // Planned: E2, E3, E5, S2, S4 (height 0.35, blue)
    var maturityTiles = [
      { id: 'E1', tier: 'Advanced', level: 3, h: 1.25, color: C.green, hex: '#2E8B57', x: -1.2, z: -0.6 },
      { id: 'S1', tier: 'Consolidating', level: 2, h: 0.8, color: C.orange, hex: '#E07B28', x: -0.4, z: -0.6 },
      { id: 'G1', tier: 'Consolidating', level: 2, h: 0.8, color: C.purple, hex: '#6A3D9A', x: 0.4, z: -0.6 },
      { id: 'E2', tier: 'Planned', level: 1, h: 0.38, color: C.blue, hex: '#3A7BD5', x: 1.2, z: -0.6 },
      { id: 'E3', tier: 'Planned', level: 1, h: 0.38, color: C.blue, hex: '#3A7BD5', x: -1.2, z: 0.5 },
      { id: 'E5', tier: 'Planned', level: 1, h: 0.38, color: C.blue, hex: '#3A7BD5', x: -0.4, z: 0.5 },
      { id: 'S2', tier: 'Planned', level: 1, h: 0.38, color: C.orange, hex: '#E07B28', x: 0.4, z: 0.5 },
      { id: 'S4', tier: 'Planned', level: 1, h: 0.38, color: C.orange, hex: '#E07B28', x: 1.2, z: 0.5 }
    ];

    maturityTiles.forEach(function(tile) {
      var boxGeo = new THREE.BoxGeometry(0.68, tile.h, 0.68);
      var boxMat = new THREE.MeshBasicMaterial({
        color: tile.color,
        transparent: true,
        opacity: tile.level === 3 ? 0.85 : (tile.level === 2 ? 0.7 : 0.45)
      });
      var box = new THREE.Mesh(boxGeo, boxMat);
      box.position.set(tile.x, tile.h / 2 - 0.5, tile.z);
      maturityGroup.add(box);

      // Wire edges
      var wireGeo = new THREE.EdgesGeometry(boxGeo);
      var wireMat = new THREE.LineBasicMaterial({
        color: tile.color,
        transparent: true,
        opacity: 0.95
      });
      var wire = new THREE.LineSegments(wireGeo, wireMat);
      wire.position.copy(box.position);
      maturityGroup.add(wire);

      // Label sprite
      var label = makeTextSprite(tile.id + ' · ' + tile.tier, tile.hex, 30, 'rgba(11,24,48,0.85)');
      label.position.set(tile.x, tile.h - 0.25, tile.z + 0.38);
      label.scale.set(0.85, 0.2, 1);
      maturityGroup.add(label);
    });

    // 2026–27 Timeline Ribbon (Flowing 3D curve winding across)
    var curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.8, -0.48, 1.2),
      new THREE.Vector3(-0.8, -0.45, 1.3),
      new THREE.Vector3(0.2, -0.55, 1.4),
      new THREE.Vector3(1.2, -0.4, 1.3),
      new THREE.Vector3(2.0, -0.5, 1.1)
    ]);

    var tubeGeo = new THREE.TubeGeometry(curve, 40, 0.035, 8, false);
    var tubeMat = new THREE.MeshBasicMaterial({ color: C.gold, transparent: true, opacity: 0.8 });
    var tube = new THREE.Mesh(tubeGeo, tubeMat);
    maturityGroup.add(tube);

    // Milestone nodes on the ribbon
    var milestones = [
      { text: 'Next 90 Days', x: -1.4, y: -0.58, z: 1.25, color: '#C99A1B' },
      { text: '2026: 42 Milestones', x: 0.0, y: -0.52, z: 1.35, color: '#3A7BD5' },
      { text: '2027: CSRD Format', x: 1.6, y: -0.45, z: 1.2, color: '#2E8B57' }
    ];

    milestones.forEach(function(m) {
      var msGeo = new THREE.SphereGeometry(0.065, 12, 12);
      var msMat = new THREE.MeshBasicMaterial({ color: m.color === '#C99A1B' ? C.gold : (m.color === '#2E8B57' ? C.green : C.blue) });
      var ms = new THREE.Mesh(msGeo, msMat);
      ms.position.set(m.x, m.y, m.z);
      maturityGroup.add(ms);

      var msLabel = makeTextSprite(m.text, m.color, 32, 'rgba(11,24,48,0.9)');
      msLabel.position.set(m.x, m.y + 0.2, m.z + 0.05);
      msLabel.scale.set(0.9, 0.22, 1);
      maturityGroup.add(msLabel);
    });

    scene.add(maturityGroup);

    return {
      scene: scene, camera: camera, renderer: renderer,
      container: container,
      update: function(t) {
        maturityGroup.rotation.y = Math.sin(t * 0.2) * 0.12;
      },
      dispose: function() {
        renderer.dispose();
        container.innerHTML = '';
      }
    };
  }

  // ============================================================
  // SCENE LIFECYCLE MANAGEMENT (1-to-1 Mapping to Slides)
  // ============================================================
  // Slide 0: Title (Ambient background only)
  // Slide 1: Poclain (Globe with 8 sites & value chain ring)
  // Slide 2: NEW!GEN 2030 (Hub with towers & raycaster)
  // Slide 3: Activities & CSR Initiatives (Spine & drag-to-rotate)
  // Slide 4: Dashboard KPI (Animated bars & gauges)
  // Slide 5: ESRS Alignment (Stacked maturity tiles & ribbon)
  // Slide 6: Closing (Ambient background only)
  var slideSceneMap = {
    1: createGlobeScene,
    2: createHubScene,
    3: createSpineScene,
    4: createKPIScene,
    5: createMaturityScene
  };

  var activeSlideScenes = {};
  var slideAnimIds = {};

  function activateSlideScene(idx) {
    if (activeSlideScenes[idx]) return;
    var factory = slideSceneMap[idx];
    if (!factory) return;
    var sc = factory();
    if (!sc) return;
    activeSlideScenes[idx] = sc;

    function animate() {
      if (isHidden) {
        slideAnimIds[idx] = requestAnimationFrame(animate);
        return;
      }
      sc.update(Date.now() * 0.001);
      sc.renderer.render(sc.scene, sc.camera);
      slideAnimIds[idx] = requestAnimationFrame(animate);
    }
    animate();
  }

  function deactivateSlideScene(idx) {
    if (slideAnimIds[idx]) {
      cancelAnimationFrame(slideAnimIds[idx]);
      delete slideAnimIds[idx];
    }
    if (activeSlideScenes[idx]) {
      activeSlideScenes[idx].dispose();
      delete activeSlideScenes[idx];
    }
  }

  // Slide navigation event hooks
  document.addEventListener('slide-enter', function(e) {
    activateSlideScene(e.detail.index);
  });

  document.addEventListener('slide-leave', function(e) {
    deactivateSlideScene(e.detail.index);
  });

  // Mouse tracking for parallax
  document.addEventListener('mousemove', function(e) {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Page visibility API: pause rendering loop when tab is hidden
  document.addEventListener('visibilitychange', function() {
    isHidden = document.hidden;
  });

  // Initialize ambient background
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBackground);
  } else {
    initBackground();
  }

})();
