import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const $ = (s) => document.getElementById(s),
  pi = Math.PI,
  tau = 2 * pi;
const scene = new T.Scene(),
  cam = new T.OrthographicCamera(-5, 5, 3, -3, 0.01, 80);
const r = new T.WebGLRenderer({
  canvas: $("view"),
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
});
r.setSize(1280, 720, false);
r.setClearColor(0, 0);
scene.add(new T.HemisphereLight(0xfffaff, 0xffdfcd, 1.75));
function light(x, y, z, p) {
  let l = new T.DirectionalLight(0xffffff, p);
  l.position.set(x, y, z);
  scene.add(l);
}
light(-5, 8, 4, 2.05);
light(3, 4, -5, 2.4);
const teal = 0x00a4a4,
  blue = 0x1560e7,
  ink = 0x17253c,
  rubber = 0x24283a,
  tread = 0x34394c,
  white = 0xfff9e5,
  orange = 0xff5716,
  gold = 0xffb600,
  silver = 0x9cb9ca;
function put(p, o, x, y, z) {
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
const group = (p, x = 0, y = 0, z = 0) => put(p, new T.Group(), x, y, z);
const mats = {};
function mesh(p, g, c, x, y, z) {
  return put(
    p,
    new T.Mesh(
      g,
      (mats[c] ??= new T.MeshStandardMaterial({
        color: c,
        roughness: 0.43,
        metalness: c === silver ? 0.32 : 0.03,
      })),
    ),
    x,
    y,
    z,
  );
}
const box = (p, c, x, y, z, a, b, d, s = 0.05) =>
  mesh(p, new RoundedBoxGeometry(a, b, d, 2, s), c, x, y, z);
const ball = (p, c, x, y, z, a) =>
  mesh(p, new T.SphereGeometry(a, 24, 16), c, x, y, z);
function cyl(p, c, x, y, z, a, d) {
  let o = mesh(p, new T.CylinderGeometry(a, a, d, 56), c, x, y, z);
  o.rotation.x = pi / 2;
  return o;
}
function ring(p, c, a, b, d, z = 0, bevel = 0.014) {
  let s = new T.Shape();
  s.absarc(0, 0, b, 0, tau, false);
  let h = new T.Path();
  h.absarc(0, 0, a, 0, tau, true);
  s.holes.push(h);
  return mesh(
    p,
    new T.ExtrudeGeometry(s, {
      depth: d - 2 * bevel,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 3,
      curveSegments: 48,
    }),
    c,
    0,
    0,
    z - d / 2 + bevel,
  );
}
function star(p, x, y, z, a) {
  let s = new T.Shape();
  for (let i = 0; i < 10; i++) {
    let u = (i * pi) / 5,
      b = i % 2 ? a * 0.5 : a;
    s[i ? "lineTo" : "moveTo"](b * Math.sin(u), b * Math.cos(u));
  }
  s.closePath();
  mesh(
    p,
    new T.ExtrudeGeometry(s, {
      depth: 0.009,
      bevelSize: 0.008,
      bevelThickness: 0.005,
    }),
    white,
    x,
    y,
    z,
  );
}
const truck = group(scene);
box(truck, ink, 0, 0.46, 0, 5.2, 0.42, 1.76);
box(truck, teal, 0, 1.05, 0, 5.7, 1.05, 2.25, 0.22);
box(truck, teal, 0.08, 1.92, 0, 2.65, 1.5, 2.06, 0.31);
box(truck, ink, -0.03, 2.04, 0, 2.65, 1.03, 2.12, 0.27);
box(truck, teal, 0.06, 2.61, 0, 2.87, 0.25, 2.29, 0.12);
for (let k of [-1, 1]) {
  box(truck, teal, 0.52, 2.04, k * 1.065, 0.13, 1, 0.05);
  box(truck, gold, 0, 1.375, k * 1.12, 5.26, 0.15, 0.04);
  box(truck, teal, 2.09, 1.62, k * 0.977, 1.46, 0.21, 0.29);
  box(truck, white, -2.81, 1.17, k * 0.76, 0.21, 0.4, 0.51, 0.1);
  let eye = ball(truck, white, -1.35, 2.04, k * 0.43, 0.31);
  eye.scale.x = 0.32;
  ball(truck, ink, -1.438, 2.035, k * 0.4, 0.165).scale.x = 0.42;
  ball(truck, white, -1.504, 2.11, k * 0.36, 0.047);
  for (let x of [-1.76, 1.76]) {
    box(truck, ink, x, 0.4, k * 1.05, 0.31, 0.91, 0.24);
    for (let i = 0; i < 6; i++)
      cyl(truck, gold, x, 0.15 + i * 0.12, k * 1.05, 0.19, 0.066).rotation.x =
        0;
  }
}
box(truck, ink, -2.86, 0.86, 0, 0.18, 0.34, 1.19, 0.09);
box(truck, silver, -2.92, 0.57, 0, 0.35, 0.27, 2.36, 0.09);
for (let i = -4; i <= 4; i++)
  ball(truck, white, -2.95, 0.81 + 0.008 * i * i, i * 0.09, 0.054);
for (let i = -1.5; i <= 1.5; i++)
  cyl(truck, gold, -1, 2.86, i * 0.46, 0.158, 0.17).rotation.z = pi / 2;
box(truck, ink, -1, 2.75, 0, 0.24, 0.14, 1.9);
box(truck, orange, 0, -1.46, 0, 2.6, 0.26, 1.97, 0.12);
box(truck, orange, 0, -0.81, 0, 1.42, 1.3, 1.36, 0.14);
box(truck, ink, 0, -0.13, 0, 2.18, 0.31, 1.73);
for (let i = -1; i <= 1; i++)
  box(truck, gold, i * 0.36, -0.83, 0.68, 0.16, 0.61, 0.03).rotation.z = -0.45;
let tex = document.createElement("canvas");
tex.width = tex.height = 256;
let ctx = tex.getContext("2d"),
  grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
grad.addColorStop(0, "#612603");
grad.addColorStop(1, "#61260300");
ctx.fillStyle = grad;
ctx.fillRect(0, 0, 256, 256);
function shadow(x, z, w, d, a) {
  let m = put(
    truck,
    new T.Mesh(
      new T.PlaneGeometry(w, d),
      new T.MeshBasicMaterial({
        map: new T.CanvasTexture(tex),
        transparent: true,
        opacity: a,
        depthWrite: false,
      }),
    ),
    x,
    -1.6,
    z,
  );
  m.rotation.x = -pi / 2;
}
shadow(0, 0, 11, 8, 0.29);
shadow(0, 0, 4.6, 3.8, 0.54);
let wheel;
for (let x of [-1.76, 1.76])
  for (let k of [1, -1]) {
    shadow(x, 1.72 * k, 3.15, 2.1, 0.32);
    let base = group(scene, x, 0, 1.72 * k);
    if (k < 0) base.rotation.y = pi;
    let tire = group(base),
      rim = group(base),
      bearing = group(base),
      outer = group(bearing),
      balls = group(bearing);
    if (x < 0 && k > 0) wheel = { base, tire, rim, bearing, outer, balls };
    cyl(base, blue, 0, 0, -0.52, 0.127, 2.04);
    box(base, white, 0, 0, 0.504, 0.16, 0.033, 0.011);
    ring(bearing, 0x456187, 0.137, 0.186, 0.35, 0.287, 0.006);
    ring(outer, gold, 0.324, 0.382, 0.39, 0.28, 0.008);
    for (let i = 0; i < 10; i++) {
      let a = (tau * i) / 10;
      let b = ball(
        balls,
        i === 0 ? orange : silver,
        0.255 * Math.sin(a),
        0.255 * Math.cos(a),
        0.404,
        0.063,
      );
      ball(b, white, 0, 0.035, 0.052, 0.014);
    }
    ring(rim, orange, 0.398, 0.498, 0.69, 0.065);
    ring(rim, orange, 0.694, 0.777, 0.8);
    ring(rim, gold, 0.695, 0.747, 0.046, 0.41);
    for (let i = 0; i < 6; i++) {
      let g = group(rim);
      g.rotation.z = (i * tau) / 6;
      box(g, orange, 0, 0.591, 0.152, 0.159, 0.31, 0.49, 0.046);
      cyl(g, white, 0, 0.45, 0.422, 0.028, 0.03);
    }
    ring(tire, rubber, 0.778, 1.141, 0.924, 0, 0.065);
    ring(tire, tread, 0.849, 0.876, 0.02, 0.47, 0.005);
    star(tire, 0, 1, 0.48, 0.099);
    for (let i = 0; i < 18; i++)
      for (let j of [-1, 1]) {
        let g = group(tire);
        g.rotation.z = (i * tau) / 18 + j * 0.032;
        box(
          g,
          tread,
          0,
          1.175,
          j * 0.246,
          0.263,
          0.18,
          0.577,
          0.046,
        ).rotation.y = j * 0.46;
      }
  }
const times = [0, 4, 9, 13, 17, 21, 25, 29, 33, 38],
  captions = [
    "Wheels up!",
    "The wheel spins!",
    "Let’s peek inside!",
    "The blue axle stays still.",
    "Little balls roll!",
    "The outside spins!",
    "On goes the wheel!",
    "The tire hugs the wheel!",
    "Watch the star spin!",
    "Your turn!",
  ];
const { base, tire, rim, bearing, outer, balls } = wheel;
const keys = [
  [0, 0, 0.81, 0, 0.56, 0.25, 11.6],
  [4, 0, 0.81, 0, 0.56, 0.25, 11.6],
  [7, -1.62, 0.24, 1.69, 0.24, 0.14, 6.1],
  [9, -1.62, 0.24, 1.69, 0.24, 0.14, 6.1],
  [11.9, -1.76, 0, 4.65, 1.17, 0.34, 10.25],
  [15, -1.76, 0, 4.65, 1.17, 0.34, 10.25],
  [17, -1.76, 0, 2.15, 0.48, 0.14, 2.52],
  [23.7, -1.76, 0, 2.15, 0.48, 0.14, 2.52],
  [25.5, -1.76, 0, 3.96, 1.15, 0.34, 10],
  [28, -1.76, 0, 3.96, 1.15, 0.34, 10],
  [31.8, -1.76, 0, 1.72, 0.28, 0.14, 5.95],
  [35, -1.76, 0, 1.72, 0.28, 0.14, 5.95],
  [38, 0, 0.81, 0, 0.56, 0.25, 11.6],
  [42, 0, 0.81, 0, 0.56, 0.25, 11.6],
];
function smooth(t, a, b) {
  let v = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return v * v * (3 - 2 * v);
}
function draw(t, extra = 0) {
  let i = keys.findIndex((k) => k[0] >= t);
  i = Math.max(1, i);
  let a = keys[i - 1],
    b = keys[i],
    f = smooth(t, a[0], b[0]),
    [, x, y, z, h, v, w] = a.map((n, j) => n + (b[j] - n) * f);
  cam.position.set(x - 14 * Math.sin(h), y + 14 * v, z + 14 * Math.cos(h));
  cam.lookAt(x, y, z);
  cam.left = -w / 2;
  cam.right = w / 2;
  cam.top = (w * 9) / 32;
  cam.bottom = -cam.top;
  cam.updateProjectionMatrix();
  let open = smooth(t, 9, 11.9);
  bearing.position.z = 2 * (open - smooth(t, 15, 16.9));
  rim.position.z = 4.25 * (open - smooth(t, 25.55, 28.55));
  tire.position.z = 6.6 * (open - smooth(t, 29, 31.8));
  let away = 5 * (smooth(t, 15, 17) - smooth(t, 23.7, 25.5));
  rim.position.z += away;
  tire.position.z += away;
  let angle =
    extra +
    12.566 * smooth(t, 3.6, 9) +
    10 * smooth(t, 16.8, 24.8) +
    18.85 * smooth(t, 31.8, 38.5);
  outer.rotation.z = angle;
  balls.rotation.z = angle * 0.626;
  balls.children.forEach((b) => (b.rotation.z = angle * 1.91));
  rim.rotation.z = tire.rotation.z =
    extra + 12.566 * smooth(t, 3.6, 9) + 18.85 * smooth(t, 31.8, 38.5);
  r.render(scene, cam);
  $("caption").textContent = captions[times.findLastIndex((n) => t >= n)];
}
window.draw = draw;
draw(0);
const audio = $("song"),
  seek = $("seek"),
  icon = (d) => '<svg viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
let now = 0,
  mode = "pause",
  angle = 0,
  speed = 0,
  last = performance.now(),
  drag = null;
function ui() {
  $("play").innerHTML =
    mode === "movie"
      ? icon("M8 5v14M16 5v14") + "Pause"
      : icon("M6 4l13 8-13 8z") + (now >= 41.95 ? "Replay" : "Play");
  $("sound").innerHTML = icon(
    "M3 9h4l6-5v16l-6-5H3z" +
      (audio.muted ? "M17 9l5 6m0-6-5 6" : "M17 8q4 4 0 8M20 5q6 7 0 14"),
  );
  $("sound").ariaLabel = audio.muted ? "Unmute narration" : "Mute narration";
}
function show(t) {
  now = Math.min(42, Math.max(0, t));
  draw(now, angle);
  seek.value = now;
  $("time").textContent = "0:" + String(Math.floor(now)).padStart(2, "0");
}
function set(m, t = now) {
  audio.pause();
  mode = m;
  speed = angle = 0;
  show(t);
  ui();
}
function play() {
  set("movie", now >= 41.95 ? 0 : now);
  audio.currentTime = now;
  audio.play().catch(() => {
    if (mode === "movie") set("pause");
  });
}
$("play").onclick = () => (mode === "movie" ? set("pause") : play());
$("sound").onclick = () => {
  audio.muted = !audio.muted;
  ui();
};
audio.onended = () => set("pause", 42);
let resume = false;
seek.oninput = () => {
  resume = resume || mode === "movie";
  set("pause", +seek.value);
};
seek.onchange = () => {
  if (resume) play();
  resume = false;
};
$("apart").onclick = () => set("apart", 9);
$("join").onclick = () => set("join", 13);
$("look").onclick = () => set("balls", 17);
function spin() {
  if (mode !== "spin") set("spin", 7);
  speed = 7;
}
$("spin").onclick = spin;
$("stage").onpointerdown = (e) => {
  drag = { x: e.clientX, moved: false };
  $("stage").setPointerCapture(e.pointerId);
};
$("stage").onpointermove = (e) => {
  if (!drag) return;
  let dx = e.clientX - drag.x;
  if (Math.abs(dx) < 3 && !drag.moved) return;
  drag.moved = true;
  if (mode !== "spin" && mode !== "balls") set("spin", 7);
  speed = 0;
  angle -= (dx * 8) / $("stage").clientWidth;
  drag.x = e.clientX;
  show(now);
};
$("stage").onpointerup = () => {
  if (drag && !drag.moved) {
    if (!now) play();
    else if (mode === "balls") speed = 6;
    else spin();
  }
  drag = null;
};
$("stage").onpointercancel = () => (drag = null);
function tick(ms) {
  let dt = Math.min(0.08, (ms - last) / 1000);
  last = ms;
  if (mode === "movie") {
    if (Math.abs(audio.currentTime - now) > 0.012) show(audio.currentTime);
  } else if (mode === "apart") {
    show(Math.min(13, now + dt * 1.4));
    if (now >= 13) mode = "pause";
  } else if (mode === "join") {
    show(Math.min(32, now + dt * (now >= 17 && now < 24 ? 7 : 2.1)));
    if (now >= 32) mode = "pause";
  } else if (mode === "balls" || mode === "spin") {
    if (!drag) {
      speed *= Math.exp(-dt * 0.85);
      if (speed > 0.02 || mode === "balls") {
        angle += dt * (speed + (mode === "balls" ? 1.65 : 0));
        show(now);
      }
    }
  }
  requestAnimationFrame(tick);
}
ui();
requestAnimationFrame(tick);
