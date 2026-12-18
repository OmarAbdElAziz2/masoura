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
  var renderer, scene, camera, lens, blades = [], glass, glow, pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 };
  var open = 0.35;
  var clock = null;
  var raf = 0;
  var reduced = false;

  function dpr() {
    var isPhone = root.innerWidth < 700;
    return Math.min(root.devicePixelRatio || 1, isPhone ? 1.5 : 1.75);
  }

  function environmentTexture() {
    var c = doc.createElement('canvas');
    c.width = 256; c.height = 128;
    var ctx = c.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, '#fff6ec');
    grad.addColorStop(0.45, '#e8cdb4');
    grad.addColorStop(0.55, '#8d5136');
    grad.addColorStop(1, '#2b1810');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
    // a couple of soft highlights so the metal has something to catch
    [[70, 34, 46], [186, 26, 30], [130, 70, 60]].forEach(function (spot) {
      var g = ctx.createRadialGradient(spot[0], spot[1], 0, spot[0], spot[1], spot[2]);
      g.addColorStop(0, 'rgba(255,250,242,0.95)');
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

  function bladeShape() {
    var s = new THREE.Shape();
    s.moveTo(0, -0.10);
    s.lineTo(1.12, -0.06);
    s.quadraticCurveTo(1.34, 0.16, 1.18, 0.44);
    s.quadraticCurveTo(0.72, 0.40, 0.02, 0.26);
    s.closePath();
    return s;
  }

  function build() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(0, 0, 6.1);

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: dpr() < 1.8,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(dpr());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    var env = environmentTexture();
    scene.environment = env;

    scene.add(new THREE.HemisphereLight(0xfff1e2, 0x2a160d, 0.85));
    var key = new THREE.DirectionalLight(0xffe6cf, 2.4);
    key.position.set(3.2, 4.2, 5);
    scene.add(key);
    var rim = new THREE.DirectionalLight(0xff8a52, 1.6);
    rim.position.set(-4, -1.5, 2.5);
    scene.add(rim);

    lens = new THREE.Group();
    scene.add(lens);

    var ceramic = new THREE.MeshStandardMaterial({ color: 0xf4e6d4, roughness: 0.52, metalness: 0.06, envMapIntensity: 0.7 });
    var terra = new THREE.MeshStandardMaterial({ color: 0xc2552e, roughness: 0.42, metalness: 0.25, envMapIntensity: 0.9 });
    var darkMetal = new THREE.MeshStandardMaterial({ color: 0x2a1a12, roughness: 0.34, metalness: 0.92, envMapIntensity: 1.1, side: THREE.DoubleSide });
    var steel = new THREE.MeshStandardMaterial({ color: 0xbfae9c, roughness: 0.28, metalness: 1, envMapIntensity: 1.2 });

    var barrel = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.72, 0.62, 72, 1, true), ceramic);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = -0.12;
    lens.add(barrel);

    var frontRing = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.10, 20, 96), terra);
    frontRing.position.z = 0.19;
    lens.add(frontRing);

    var innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.30, 0.045, 16, 96), steel);
    innerRing.position.z = 0.14;
    lens.add(innerRing);

    var backPlate = new THREE.Mesh(new THREE.CircleGeometry(1.30, 64), new THREE.MeshStandardMaterial({ color: 0x150c07, roughness: 0.7, metalness: 0.4 }));
    backPlate.position.z = -0.30;
    lens.add(backPlate);

    var shape = bladeShape();
    var geo = new THREE.ShapeGeometry(shape, 24);
    for (var i = 0; i < 9; i += 1) {
      var angle = (i / 9) * Math.PI * 2;
      var pivot = new THREE.Group();
      pivot.position.set(Math.cos(angle) * 1.24, Math.sin(angle) * 1.24, 0.02 + i * 0.004);
      pivot.rotation.z = angle + Math.PI;
      var blade = new THREE.Mesh(geo, darkMetal);
      pivot.add(blade);
      lens.add(pivot);
      blades.push({ pivot: pivot, base: pivot.rotation.z, phase: i * 0.35 });
    }

    glass = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 64),
      new THREE.MeshStandardMaterial({ color: 0x2b1208, roughness: 0.06, metalness: 1, envMapIntensity: 1.6 })
    );
    glass.position.z = 0.24;
    lens.add(glass);

    glow = new THREE.Mesh(
      new THREE.CircleGeometry(0.20, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd9b8, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending })
    );
    glow.position.set(-0.22, 0.20, 0.27);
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
    // keep the lens framed on tall, narrow screens
    camera.position.z = w / h < 1 ? 7.4 : 6.1;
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
    var p = progress();
    var wanted = 0.18 + p * 0.95;

    open += (wanted - open) * 0.08;
    pointer.x += (target.x - pointer.x) * 0.06;
    pointer.y += (target.y - pointer.y) * 0.06;

    blades.forEach(function (blade, index) {
      var swing = 0.62 * (1 - open) + Math.sin(t * 0.5 + blade.phase) * 0.006;
      blade.pivot.rotation.z = blade.base - swing * 0.72;
    });

    lens.rotation.z = t * 0.06;
    lens.rotation.x = pointer.y * 0.22;
    lens.rotation.y = pointer.x * 0.28;
    lens.position.y = Math.sin(t * 0.6) * 0.045;

    glass.scale.setScalar(0.72 + open * 0.42);
    glow.material.opacity = 0.30 + open * 0.35;
    glow.position.x = -0.22 - open * 0.12;

    renderer.render(scene, camera);
    if (visible && !doc.hidden) raf = requestAnimationFrame(frame);
  }

  function start() {
    raf = requestAnimationFrame(frame);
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
      // poster stays; nothing breaks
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
