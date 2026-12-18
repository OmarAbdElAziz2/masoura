/* مصورة — the ring. The site's own course photographs, standing in a circle
   that turns as you scroll. One geometry, one atlas, one draw call, unlit.
   Poster first: nothing here loads until the section comes into view, the loop
   stops when it leaves, and a weak device keeps the poster and downloads no 3D. */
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
  var view = canvas.parentElement;
  var poster = stage.querySelector('[data-lens-poster]');
  if (!canvas) return;

  var COUNT = 6;          // sixteen prints, eight photographs, each twice around the ring
  var RADIUS = 3.0;
  var WIDTH = 2.6;
  var HEIGHT = 1.73;
  var ARC = (156 * Math.PI) / 180;   // six prints over 156 degrees: a wall, not a ring

  var started = false;
  var visible = false;
  var THREE = null;
  var renderer, scene, camera, ring, mesh, raycaster, pointerNDC;
  var highlight = null;
  var hovered = -1;
  var pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 };
  var clock = null;
  var raf = 0;
  var frameSamples = 0;
  var frameTotal = 0;
  var dprDropped = false;

  function dpr() {
    return Math.min(root.devicePixelRatio || 1, root.innerWidth < 700 ? 1.5 : 1.75);
  }

  function build() {
    scene = new THREE.Scene();
    // inside the ring, a little above print centre, looking out and slightly down
    camera = new THREE.PerspectiveCamera(66, 1, 0.1, 40);
    camera.position.set(0, 0, 1.5);
    camera.lookAt(0, 0, -3.0);

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: dpr() < 1.8,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(dpr());
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    var loader = new THREE.TextureLoader();
    var atlas = loader.load('assets/img/photos/ring-atlas.jpg', function () {
      atlas.colorSpace = THREE.SRGBColorSpace;
      atlas.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      atlas.needsUpdate = true;
    });
    atlas.colorSpace = THREE.SRGBColorSpace;

    var positions = [];
    var uvs = [];
    var indices = [];
    var shades = [];

    for (var i = 0; i < COUNT; i += 1) {
      var angle = Math.PI - ARC / 2 + (i / (COUNT - 1)) * ARC;
      var cx = Math.sin(angle) * RADIUS;
      var cz = Math.cos(angle) * RADIUS;
      var rightX = Math.cos(angle);
      var rightZ = -Math.sin(angle);
      var tile = i;
      var col = tile % 4;
      var row = Math.floor(tile / 4);

      var corners = [
        [-WIDTH / 2, HEIGHT / 2], [WIDTH / 2, HEIGHT / 2],
        [WIDTH / 2, -HEIGHT / 2], [-WIDTH / 2, -HEIGHT / 2]
      ];

      for (var c = 0; c < 4; c += 1) {
        var u = corners[c][0];
        var v = corners[c][1];
        positions.push(cx + rightX * u, v, cz + rightZ * u);
        var tu = (u / WIDTH + 0.5) * 0.25;
        var tv = (v / HEIGHT + 0.5) * 0.5;
        uvs.push(col * 0.25 + tu, 1 - (row + 1) * 0.5 + tv);
        shades.push(0);
      }

      var base = i * 4;
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }

    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setAttribute('shade', new THREE.Float32BufferAttribute(shades, 1));
    geometry.setIndex(indices);

    var material = new THREE.ShaderMaterial({
      uniforms: { map: { value: atlas } },
      vertexShader: [
        'attribute float shade;',
        'varying vec2 vUv;',
        'varying float vShade;',
        'void main() {',
        '  vUv = uv;',
        '  vShade = shade;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform sampler2D map;',
        'varying vec2 vUv;',
        'varying float vShade;',
        'void main() {',
        '  vec4 texel = texture2D(map, vUv);',
        '  gl_FragColor = vec4(texel.rgb * (1.0 + vShade * 0.22), 1.0);',
        '}'
      ].join('\n'),
      side: THREE.DoubleSide
    });

    ring = new THREE.Group();
    mesh = new THREE.Mesh(geometry, material);
    ring.add(mesh);
    scene.add(ring);

    highlight = geometry.getAttribute('shade');
    raycaster = new THREE.Raycaster();
    pointerNDC = new THREE.Vector2(-2, -2);

    clock = new THREE.Clock();
    resize();
    if (root.location.search.indexOf('debug') > -1) {
      root.__ring = { get: function () {
        return { cam: camera.position.toArray(), fov: camera.fov, aspect: camera.aspect, rot: ring.rotation.y, tiltX: ring.rotation.x, posY: ring.position.y, hovered: hovered, progress: progress(), count: COUNT, radius: RADIUS };
      } };
    }
  }

  function resize() {
    if (!renderer) return;
    var box = view.getBoundingClientRect();
    var w = Math.max(box.width, 1);
    var h = Math.max(box.height, 1);
    renderer.setPixelRatio(dprDropped ? 1 : dpr());
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 56 : 46;
    camera.updateProjectionMatrix();
  }

  function progress() {
    var box = stage.getBoundingClientRect();
    var total = box.height + root.innerHeight;
    var passed = root.innerHeight - box.top;
    return Math.min(Math.max(passed / total, 0), 1);
  }

  function setHovered(index) {
    if (!highlight || index === hovered) return;
    hovered = index;
    for (var i = 0; i < COUNT; i += 1) {
      var value = i === index ? 1 : 0;
      for (var v = 0; v < 4; v += 1) highlight.setX(i * 4 + v, value);
    }
    highlight.needsUpdate = true;
  }

  function frame() {
    raf = 0;
    if (!renderer) return;
    var dt = clock.getDelta();
    var t = clock.elapsedTime;

    pointer.x += (target.x - pointer.x) * 0.06;
    pointer.y += (target.y - pointer.y) * 0.06;

    // the wall sways rather than spins: turning a full circle would put prints behind you
    ring.rotation.y = (progress() - 0.5) * 0.42 + Math.sin(t * 0.16) * 0.035;
    ring.rotation.z = 0.0;
    ring.rotation.x = pointer.y * 0.04;
    ring.position.y = pointer.y * -0.05;

    if (raycaster && pointerNDC.x > -1.5) {
      raycaster.setFromCamera(pointerNDC, camera);
      var hits = raycaster.intersectObject(mesh, false);
      setHovered(hits.length ? Math.floor(hits[0].faceIndex / 2) : -1);
    }

    renderer.render(scene, camera);

    if (!dprDropped && renderer) {
      frameSamples += 1;
      frameTotal += dt * 1000;
      if (frameSamples >= 90) {
        if (frameTotal / frameSamples > 21 && renderer.getPixelRatio() > 1) {
          dprDropped = true;
          resize();
        }
        frameSamples = 0;
        frameTotal = 0;
      }
    }

    if (visible && !doc.hidden) raf = requestAnimationFrame(frame);
  }

  function start() { raf = requestAnimationFrame(frame); }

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
      if (root.console) console.warn('[ring] not started:', err && err.message);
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

  if ('ResizeObserver' in root) {
    new ResizeObserver(function () { if (started) resize(); }).observe(view);
  } else {
    root.addEventListener('resize', function () { if (started) resize(); }, { passive: true });
  }

  stage.addEventListener('pointermove', function (event) {
    var box = stage.getBoundingClientRect();
    var nx = (event.clientX - box.left) / box.width;
    var ny = (event.clientY - box.top) / box.height;
    pointerNDC.set(nx * 2 - 1, -(ny * 2 - 1));
    target.x = (nx - 0.5) * 2;
    target.y = (ny - 0.5) * 2;
  }, { passive: true });

  stage.addEventListener('pointerleave', function () {
    pointerNDC.set(-2, -2);
    target.x = 0;
    target.y = 0;
  });
})(window, document);
