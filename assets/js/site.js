/* Sciographic.com — progressive enhancement: mobile navigation and the Shadow Observatory.
   No dependencies. Everything works as static content without this script. */
(function () {
  'use strict';

  var doc = document;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var DEG = Math.PI / 180;
  doc.documentElement.classList.add('js');

  function $(sel, root) { return (root || doc).querySelector(sel); }
  function fmt(n, d) { return n.toFixed(d); }
  function el(name, attrs) {
    var node = doc.createElementNS(SVGNS, name);
    for (var k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) node.setAttribute(k, attrs[k]); }
    return node;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  /* ---------- Mobile navigation ---------- */
  var toggle = $('.nav-toggle');
  var nav = $('#site-nav');
  var main = $('main');
  if (toggle && nav) {
    toggle.hidden = false;
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      doc.body.classList.toggle('nav-open', open);
      if (main) main.inert = open;
      var foot = $('.site-footer'); if (foot) foot.inert = open;
    };
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      setOpen(open);
      if (open) { var first = nav.querySelector('a'); if (first) first.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
    var mq = window.matchMedia('(min-width: 75em)');
    var onChange = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------- Experiment A — Geometry of shadow: L = h / tan(theta) ---------- */
  var A = $('#exp-a');
  if (A) {
    var aTheta = $('#a-theta', A), aHeight = $('#a-height', A);
    var aThetaOut = $('#a-theta-out', A), aHeightOut = $('#a-height-out', A);
    var aL = $('#a-length', A), aRatio = $('#a-ratio', A), aNote = $('#a-note', A);
    var aScene = $('#a-scene', A);
    $('.controls', A).hidden = false;

    var GROUND = 262, X0 = 110, SCALE = 60, RIGHT = 620;

    var drawA = function () {
      var th = +aTheta.value, h = +aHeight.value;
      var t = Math.tan(th * DEG), L = h / t;
      var top = GROUND - h * SCALE, tip = X0 + L * SCALE, clipped = tip > RIGHT, tipV = Math.min(tip, RIGHT);
      var c = Math.cos(th * DEG), s = Math.sin(th * DEG);
      clear(aScene);

      // directional light: parallel rays. Rays landing between the base and the shadow tip are blocked by the object.
      var rayFrom = function (gx) { var k = (GROUND - 12) / s; return { x1: gx - k * c, y1: 12, x2: gx, y2: GROUND }; };
      [X0 - 150, X0 - 60, tip + 60, tip + 150].forEach(function (gx) {
        if (gx > RIGHT + 40) return;
        var r = rayFrom(gx); r['class'] = 'ray ray-faint'; aScene.appendChild(el('line', r));
      });
      // the ray that grazes the top of the object defines the shadow tip
      var k1 = (top - 12) / s;
      var endX = clipped ? RIGHT : tip, endY = clipped ? top + (RIGHT - X0) * t : GROUND;
      aScene.appendChild(el('line', { x1: X0 - k1 * c, y1: 12, x2: endX, y2: endY, 'class': 'ray' }));
      var ks = Math.max(0, Math.min(k1, (X0 - 22) / c, 170));
      aScene.appendChild(el('circle', { cx: X0 - ks * c, cy: top - ks * s, r: 9, 'class': 'sun' }));

      // shadow on the ground
      aScene.appendChild(el('line', { x1: X0, y1: GROUND, x2: tipV, y2: GROUND, class: 'shadow-line' }));
      if (clipped) aScene.appendChild(el('path', { d: 'M' + (RIGHT - 10) + ' ' + (GROUND - 7) + 'L' + RIGHT + ' ' + GROUND + 'L' + (RIGHT - 10) + ' ' + (GROUND + 7), class: 'shadow-arrow' }));

      // object
      aScene.appendChild(el('line', { x1: X0, y1: GROUND, x2: X0, y2: top, class: 'object' }));

      // angle arc at the shadow tip
      if (!clipped) {
        var R = 34, ax = tip - R, ay = GROUND, bx = tip - R * c, by = GROUND - R * s;
        aScene.appendChild(el('path', { d: 'M' + ax + ' ' + ay + 'A' + R + ' ' + R + ' 0 0 1 ' + bx + ' ' + by, class: 'arc' }));
        var lt = el('text', { x: tip - R - 18, y: GROUND - 10, class: 'svg-label svg-orchid' }); lt.textContent = 'θ'; aScene.appendChild(lt);
      }

      // dimension: h
      aScene.appendChild(el('line', { x1: X0 - 26, y1: GROUND, x2: X0 - 26, y2: top, class: 'dim' }));
      var th1 = el('text', { x: X0 - 34, y: (GROUND + top) / 2 + 4, class: 'svg-label', 'text-anchor': 'end' }); th1.textContent = 'h = ' + fmt(h, 1) + ' m'; aScene.appendChild(th1);
      // dimension: L
      aScene.appendChild(el('line', { x1: X0, y1: GROUND + 22, x2: tipV, y2: GROUND + 22, class: 'dim' }));
      var tl = el('text', { x: Math.min((X0 + tipV) / 2, RIGHT - 70), y: GROUND + 38, class: 'svg-label', 'text-anchor': 'middle' });
      tl.textContent = 'L = ' + fmt(L, 2) + ' m' + (clipped ? ' (extends beyond view)' : ''); aScene.appendChild(tl);

      aThetaOut.textContent = th + '°';
      aHeightOut.textContent = fmt(h, 1) + ' m';
      aL.textContent = fmt(L, 2) + ' m';
      aRatio.textContent = fmt(1 / t, 2);
      aNote.textContent = th < 25
        ? 'Low light stretches the trace. Small differences in height become long, measurable differences in length — one reason low-sun images are valued for reading relief.'
        : th > 65
          ? 'High light compresses the trace toward the base of the object. The shadow still exists, but it carries little readable information about height.'
          : 'At intermediate elevations the shadow is a reliable record of height — provided the angle of the light is known.';
    };
    aTheta.addEventListener('input', drawA);
    aHeight.addEventListener('input', drawA);
    drawA();
  }

  /* ---------- Experiment B — Ambiguity of observation ---------- */
  // Orthographic silhouettes of a sphere, a cylinder and a cone (height = diameter = 2r) that share one vertical axis.
  // phi is the angle between the line of sight and that axis: 90° is a side view, 0° looks straight along the axis.
  function hull(pts) {
    pts.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var cross = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); };
    var lower = [], upper = [], i;
    for (i = 0; i < pts.length; i++) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], pts[i]) <= 0) lower.pop(); lower.push(pts[i]); }
    for (i = pts.length - 1; i >= 0; i--) { while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], pts[i]) <= 0) upper.pop(); upper.push(pts[i]); }
    upper.pop(); lower.pop();
    return lower.concat(upper);
  }
  function silhouettes(phiDeg, r) {
    var s = Math.sin(phiDeg * DEG), c = Math.cos(phiDeg * DEG), N = 180, cyl = [], cone = [], sph = [];
    for (var i = 0; i < N; i++) {
      var t = 2 * Math.PI * i / N, u = r * Math.cos(t), w = -r * Math.sin(t) * c;
      cyl.push([u, r * s + w], [u, -r * s + w]);
      cone.push([u, -r * s + w]);
      sph.push([r * Math.cos(t), r * Math.sin(t)]);
    }
    cone.push([0, r * s]);
    return { sphere: sph, cylinder: hull(cyl), cone: hull(cone), s: s, c: c };
  }
  function pathOf(pts, cx, cy) {
    return 'M' + pts.map(function (p) { return fmt(cx + p[0], 2) + ' ' + fmt(cy - p[1], 2); }).join('L') + 'Z';
  }

  var B = $('#exp-b');
  if (B) {
    var bPhi = $('#b-phi', B), bPhiOut = $('#b-phi-out', B), bNote = $('#b-note', B), bStruct = $('#b-structure', B);
    var bScene = $('#b-scene', B);
    $('.controls', B).hidden = false;
    var R = 56, CY = 112, CX = [100, 300, 500];

    var drawB = function () {
      var phi = +bPhi.value, g = silhouettes(phi, R);
      clear(bScene);
      var shapes = [g.sphere, g.cylinder, g.cone];
      shapes.forEach(function (pts, i) {
        bScene.appendChild(el('path', { d: pathOf(pts, CX[i], CY), class: 'silhouette' }));
      });
      if (bStruct.checked) {
        // hidden structure: the circles the eye cannot separate in the silhouette
        bScene.appendChild(el('ellipse', { cx: CX[0], cy: CY, rx: R, ry: Math.max(R * g.c, 0.01), class: 'structure' }));
        bScene.appendChild(el('ellipse', { cx: CX[1], cy: CY - R * g.s, rx: R, ry: Math.max(R * g.c, 0.01), class: 'structure' }));
        bScene.appendChild(el('ellipse', { cx: CX[1], cy: CY + R * g.s, rx: R, ry: Math.max(R * g.c, 0.01), class: 'structure' }));
        bScene.appendChild(el('ellipse', { cx: CX[2], cy: CY + R * g.s, rx: R, ry: Math.max(R * g.c, 0.01), class: 'structure' }));
        bScene.appendChild(el('circle', { cx: CX[2], cy: CY - R * g.s, r: 2.5, class: 'apex' }));
      }
      ['Sphere', 'Cylinder', 'Cone'].forEach(function (name, i) {
        var t = el('text', { x: CX[i], y: 214, class: 'svg-label', 'text-anchor': 'middle' }); t.textContent = name; bScene.appendChild(t);
      });
      bPhiOut.textContent = phi + '°';
      bNote.textContent = phi <= 2
        ? 'From this direction the three traces coincide: three circles of the same radius. The projection alone cannot distinguish a sphere from a cylinder or a cone.'
        : phi < 20
          ? 'The traces are almost identical. A small error of measurement would be enough to erase the difference between three different structures.'
          : 'The traces differ. A second viewpoint acts as a constraint: it rules out structures that a single trace could not.';
    };
    bPhi.addEventListener('input', drawB);
    bStruct.addEventListener('change', drawB);
    drawB();
  }
})();
