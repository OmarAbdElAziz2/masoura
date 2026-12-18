/* مصورة — the lens. A three.js aperture that opens as you scroll.
   Poster first: this file only loads when the stage comes into view, renders
   only while it is visible, caps pixel ratio, and never runs on a device that
   asked for reduced motion or has too little memory. */
(function (root, doc) {
  'use strict';

  var stage = doc.querySelector('[data-lens-stage]');
  if (!stage) return;
  var force = /[?&]lens=force/.test(root.location.search);
  if (!force && root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var memory = navigator.deviceMemory || 4;
  var cores = navigator.hardwareConcurrency || 4;
  if (!force && (memory < 2 || cores < 2)) return;

  var canvas = stage.querySelector('[data-lens-canvas]');
  var poster = stage.querySelector('[data-lens-poster]');
  if (!canvas) return;

  var started = false;
  var visible = false;
  var THREE = null;
  var renderer, scene, camera, lens, blades = [], glass, glow;
  var pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 };
  var open = 0.05;
  var clock = null;
  var raf = 0;

  function dpr() {
    var isPhone = root.innerWidth < 700;
    return Math.min(root.devicePixelRatio || 1, isPhone ? 1.5 : 1.75);
  }

  function environmentTexture() {
    var c = doc.createElement('canvas');
    c.width = 256; c.height = 128;
    var ctx = c.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, '#fff8f0');
    grad.addColorStop(0.42, '#e9cfb6');
    grad.addColorStop(0.56, '#7d4630');
    grad.addColorStop(1, '#1d110b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
    [[64, 30, 52], [196, 22, 34], [120, 62, 46], [230, 74, 26]].forEach(function (spot) {
      var g = ctx.createRadialGradient(spot[0], spot[1], 0, spot[0], spot[1], spot[2]);
      g.addColorStop(0, 'rgba(255,250,242,0.98)');
      g.addColorStop(1, 'rgba(255,250,242,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(spot[0], spot[1], spot[2], 0, Math.PI * 2);
      ctx.fill();
    });
    var tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /* One iris blade, drawn in its own pivot space: the pivot sits on the rim,
     the plate reaches past the centre, and the leading edge is a shallow arc
     so the opening is a polygon rather than a circle. */
  function bladeShape() {
    var s = new THREE.Shape();
    s.moveTo(0.06, -0.52);
    s.quadraticCurveTo(0.70, -0.62, 1.30, -0.30);          // trailing edge
    s.quadraticCurveTo(1.52, -0.12, 1.50, 0.10);            // outer tip
    s.quadraticCurveTo(1.18, 0.02, 0.92, 0.14);             // leading edge, curved
    s.quadraticCurveTo(0.52, 0.30, 0.10, 0.34);
    s.quadraticCurveTo(0.00, 0.00, 0.06, -0.52);
    s.closePath();
    return s;
  }

  function build() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(0, 0, 8.3);

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: dpr() < 1.8,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(dpr());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    var envTexture = environmentTexture();
    var pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    scene.environment = pmrem.fromEquirectangular(envTexture).texture;
    envTexture.dispose();
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xfff2e4, 0x24120a, 0.9));

    var key = new THREE.DirectionalLight(0xffe8d2, 3.4);
    key.position.set(3.0, 4.0, 4.6);
    scene.add(key);

    var rim = new THREE.DirectionalLight(0xff9257, 1.9);
    rim.position.set(-3.6, -1.2, 2.2);
    scene.add(rim);

    var kicker = new THREE.PointLight(0xfff3e2, 14, 12, 2);
    kicker.position.set(-1.4, 1.6, 3.2);
    scene.add(kicker);

    lens = new THREE.Group();
    scene.add(lens);

    var ceramic = new THREE.MeshStandardMaterial({ color: 0xf2e3d1, roughness: 0.44, metalness: 0.05, envMapIntensity: 0.8 });
    var terra = new THREE.MeshStandardMaterial({ color: 0xbe5030, roughness: 0.36, metalness: 0.42, envMapIntensity: 1.0 });
    var steel = new THREE.MeshStandardMaterial({ color: 0xa89684, roughness: 0.24, metalness: 1, envMapIntensity: 1.35 });
    var bladeMat = new THREE.MeshStandardMaterial({
      color: 0x9c7a5e, roughness: 0.18, metalness: 1, envMapIntensity: 1.7
    });

    /* barrel: thin walls, a chamfer front and back, nothing moulded-plastic thick */
    var barrel = new THREE.Mesh(new THREE.CylinderGeometry(1.56, 1.60, 0.30, 80, 1, true), ceramic);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = -0.02;
    lens.add(barrel);

    var frontLip = new THREE.Mesh(new THREE.TorusGeometry(1.555, 0.055, 18, 96), steel);
    frontLip.position.z = 0.14;
    lens.add(frontLip);

    var face = new THREE.Mesh(new THREE.RingGeometry(1.40, 1.545, 80), terra);
    face.position.z = 0.135;
    lens.add(face);

    var innerWall = new THREE.Mesh(new THREE.CylinderGeometry(1.40, 1.36, 0.22, 80, 1, true), new THREE.MeshStandardMaterial({ color: 0x231711, roughness: 0.55, metalness: 0.6 }));
    innerWall.rotation.x = Math.PI / 2;
    innerWall.position.z = 0.02;
    lens.add(innerWall);

    var backRing = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.045, 14, 80), steel);
    backRing.position.z = -0.17;
    lens.add(backRing);

    var backPlate = new THREE.Mesh(new THREE.CircleGeometry(1.42, 64), new THREE.MeshStandardMaterial({ color: 0x120a06, roughness: 0.65, metalness: 0.45 }));
    backPlate.position.z = -0.20;
    lens.add(backPlate);

    /* the iris: nine overlapping plates, each one above the last */
    var shape = bladeShape();
    var geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.022, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.005, bevelSegments: 1, curveSegments: 26
    });

    for (var i = 0; i < 9; i += 1) {
      var angle = (i / 9) * Math.PI * 2;
      var pivot = new THREE.Group();
      pivot.position.set(Math.cos(angle) * 1.18, Math.sin(angle) * 1.18, -0.05 + i * 0.011);
      pivot.rotation.z = angle + Math.PI;
      var blade = new THREE.Mesh(geometry, bladeMat);
      pivot.add(blade);
      lens.add(pivot);
      blades.push({ pivot: pivot, base: pivot.rotation.z, phase: i * 0.4 });
    }

    glass = new THREE.Mesh(
      new THREE.CircleGeometry(0.30, 48),
      new THREE.MeshStandardMaterial({ color: 0x1b0d07, roughness: 0.05, metalness: 1, envMapIntensity: 1.8 })
    );
    glass.position.z = 0.10;
    lens.add(glass);

    var sheenCanvas = doc.createElement('canvas');
    sheenCanvas.width = 128; sheenCanvas.height = 64;
    var sctx = sheenCanvas.getContext('2d');
    var sg = sctx.createRadialGradient(64, 32, 2, 64, 32, 62);
    sg.addColorStop(0, 'rgba(255,244,232,0.85)');
    sg.addColorStop(0.45, 'rgba(255,226,200,0.30)');
    sg.addColorStop(1, 'rgba(255,226,200,0)');
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 128, 64);
    var sheenTexture = new THREE.CanvasTexture(sheenCanvas);
    sheenTexture.colorSpace = THREE.SRGBColorSpace;

    glow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 0.26),
      new THREE.MeshBasicMaterial({
        map: sheenTexture, transparent: true, opacity: 0.30,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    glow.position.set(-0.04, 0.03, 0.125);
    glow.rotation.z = -0.38;
    lens.add(glow);

    clock = new THREE.Clock();
    resize();
  }

  function resize() {
    if (!renderer) return;
    var box = stage.getBoundingClientRect();
    var w = Math.max(box.width, 1);
    var h = Math.max(box.height, 1);
    renderer.setPixelRatio(dpr());
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 1 ? 9.6 : 8.3;
    camera.updateProjectionMatrix();
  }

  function progress() {
    var box = stage.getBoundingClientRect();
    var total = box.height + root.innerHeight;
    var passed = root.innerHeight - box.top;
    return Math.min(Math.max(passed / total, 0), 1);
  }

  function frame() {
    raf = 0;
    if (!renderer) return;
    var t = clock.getElapsedTime();
    watchFrame(clock.getDelta() * 1000 || 16);
    // rest at roughly f/8: blades heavily overlapped, a small polygon of light
    var wanted = 0.05 + progress() * 0.58;

    open += (wanted - open) * 0.07;
    pointer.x += (target.x - pointer.x) * 0.06;
    pointer.y += (target.y - pointer.y) * 0.06;

    blades.forEach(function (blade) {
      // each plate swings around its rim pivot, so the opening grows from the centre out
      blade.pivot.rotation.z = blade.base + open * 0.86;
    });

    lens.rotation.z = t * 0.05;
    lens.rotation.x = pointer.y * 0.18;
    lens.rotation.y = pointer.x * 0.24;
    lens.position.y = Math.sin(t * 0.55) * 0.035;

    glass.scale.setScalar(0.85 + open * 0.9);
    glow.material.opacity = 0.16 + open * 0.26;

    renderer.render(scene, camera);
    if (visible && !doc.hidden) raf = requestAnimationFrame(frame);
  }

  var frameSamples = 0;
  var frameTotal = 0;
  var dprDropped = false;

  function start() { raf = requestAnimationFrame(frame); }

  function watchFrame(dt) {
    if (dprDropped || !renderer) return;
    frameSamples += 1;
    frameTotal += dt;
    if (frameSamples < 90) return;
    var average = frameTotal / frameSamples;
    frameSamples = 0;
    frameTotal = 0;
    if (average > 21 && renderer.getPixelRatio() > 1) {
      dprDropped = true;
      renderer.setPixelRatio(1);
      resize();
    }
  }

  function boot() {
    import('../vendor/three.module.min.js').then(function (mod) {
      THREE = mod;
      build();
      started = true;
      canvas.classList.add('is-ready');
      if (poster) poster.classList.add('is-hidden');
      if (visible) start();
      stage.classList.add('has-lens');
    }).catch(function (err) {
      stage.classList.remove('is-loading');
      if (root.console) console.warn('[lens] not started:', err && err.message);
    });
  }

  if ('IntersectionObserver' in root) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) {
          if (!started) {
            stage.classList.add('is-loading');
            var kick = function () { if (!started) boot(); };
            if ('requestIdleCallback' in root) root.requestIdleCallback(kick, { timeout: 1200 });
            else setTimeout(kick, 260);
          } else if (!raf) {
            start();
          }
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      });
    }, { threshold: 0.01, rootMargin: '120px' }).observe(stage);
  } else {
    visible = true;
    boot();
  }

  doc.addEventListener('visibilitychange', function () {
    if (doc.hidden && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (!doc.hidden && visible && started && !raf) {
      start();
    }
  });

  root.addEventListener('resize', function () { if (started) resize(); }, { passive: true });

  stage.addEventListener('pointermove', function (event) {
    var box = stage.getBoundingClientRect();
    target.x = ((event.clientX - box.left) / box.width - 0.5) * 2;
    target.y = ((event.clientY - box.top) / box.height - 0.5) * 2;
  }, { passive: true });

  stage.addEventListener('pointerleave', function () {
    target.x = 0;
    target.y = 0;
  });
})(window, document);
