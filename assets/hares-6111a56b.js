// © 2026 Marios S. Kyriakou. All rights reserved.
// Hares among the trees: few, one or two in some parts of the wood, away from houses and roads. They graze, hop, sit up to look, and run from who comes near.
// On foot one can catch one: it tires when it is chased; then it is held in the arms until it is let go.
// Metres of the map: x to the east, z to the south. The animal looks to -z.
const LINES = { got: ['Σε έπιασα!', 'Μη φοβάσαι, δεν θα σε πειράξω.', 'Τι μαλακός που είσαι!'], bye: ['Άντε, τρέχα πίσω στο δάσος!', 'Στο καλό, μικρέ μου!'] }; // spoken: .build/voice.py reads them from here, their English is in .build/quiz.py
const NEAR = 3.2, REACH = 7, STAY = 1.2; // the button shows from so near, and stays for so many seconds, as the hare runs on; till then it still counts
const MOST = 40, CELL = 45, SEE = 135, TAU = Math.PI * 2;
const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); }, turn = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const bob = (sp, ph) => sp > 6 ? -.05 * Math.abs(Math.cos(ph)) : sp > .3 ? .05 * Math.sin(ph) ** 2 : 0; // as the body does
function shape(arms) {
  const P = [], N = [], K = [], I = [];
  // rings [along, x, across, half width, half height]; up: along y, else along z. kind: 0 fur, 1 ear, 2 eye, 3 tail. limb: 0 body, 1 head, 2 ears, 3 front legs, 4 hind legs
  const loft = (rings, kind, limb, sides = 12, up = false) => {
    const o = P.length / 3, R = rings.length;
    rings.forEach(([l, x, c, a, b], i) => {
      const u = rings[Math.max(0, i - 1)], v = rings[Math.min(R - 1, i + 1)], s = -((v[3] + v[4]) - (u[3] + u[4])) / 2 / ((v[0] - u[0]) || 1e-4);
      for (let j = 0; j < sides; j++) { const q = j / sides * TAU, cs = Math.cos(q), sn = Math.sin(q); let nx = cs / (a + 1e-4), nc = sn / (b + 1e-4); const m = Math.hypot(nx, nc), w = Math.hypot(1, s); nx /= m * w; nc /= m * w; if (up) { P.push(x + cs * a, l, c + sn * b); N.push(nx, s / w, nc); } else { P.push(x + cs * a, c + sn * b, l); N.push(nx, nc, s / w); } K.push(kind, limb); }
    });
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < sides; j++) { const e = (j + 1) % sides, a = o + i * sides; I.push(a + j, a + sides + j, a + sides + e, a + j, a + sides + e, a + e); }
  };
  const ball = (x, y, z, a, b, c, kind, limb, n = 10) => loft(Array.from({ length: 8 }, (_, i) => { const q = i / 7 * Math.PI, s = Math.max(.02, Math.sin(q)); return [z - Math.cos(q) * c, x, y, a * s, b * s]; }), kind, limb, n);
  if (arms) { // one's own, seen from the eyes: under the animal, palms up. kind 5 sleeve, 6 skin
    for (const s of [-1, 1]) {
      loft([[-.10, s * .10, -.012, .036, .030], [-.06, s * .125, -.016, .040, .034], [.10, s * .21, -.075, .050, .046], [.32, s * .30, -.20, .060, .058], [.80, s * .42, -.52, .066, .064]], 5, 9, 14);
      loft([[-.215, s * .035, .012, .030, .010], [-.19, s * .042, .006, .040, .015], [-.15, s * .066, -.002, .041, .018], [-.11, s * .092, -.010, .029, .022], [-.05, s * .125, -.016, .027, .024]], 6, 9, 14);
      for (let f = 0; f < 4; f++) { const x = s * (.066 - f * .021), z = -.20 - [.0, .012, .010, -.006][f]; loft([[z - .072, x - s * .012, .042, .004, .004], [z - .062, x - s * .011, .036, .0088, .0088], [z - .03, x - s * .006, .018, .0098, .0098], [z + .02, x, .006, .0105, .0105]], 6, 9, 8); }
      loft([[-.225, s * .108, .042, .004, .004], [-.215, s * .108, .036, .010, .010], [-.18, s * .102, .018, .0115, .0115], [-.14, s * .088, .0, .014, .013]], 6, 9, 8);
    }
    for (let i = 0; i < P.length; i += 3) P[i] += Math.sign(P[i]) * .055;
    return { P, N, K, I };
  }
  loft([[-.185, 0, .158, .006, .008], [-.17, 0, .153, .034, .04], [-.13, 0, .137, .047, .056], [-.07, 0, .124, .06, .073], [0, 0, .124, .071, .089], [.07, 0, .127, .079, .098], [.14, 0, .118, .073, .087], [.185, 0, .106, .048, .054], [.205, 0, .1, .008, .01]], 0, 0, 16);
  loft([[-.277, 0, .166, .003, .003], [-.27, 0, .168, .015, .015], [-.25, 0, .175, .024, .026], [-.22, 0, .186, .034, .037], [-.185, 0, .19, .038, .042], [-.155, 0, .182, .034, .038], [-.125, 0, .168, .02, .024]], 0, 1, 14);
  for (const s of [-1, 1]) {
    ball(s * .0325, .196, -.215, .007, .0095, .0095, 2, 1, 8);
    loft([[.21, s * .014, -.172, .007, .009], [.235, s * .02, -.163, .016, .0075], [.27, s * .026, -.15, .0195, .0065], [.305, s * .03, -.137, .016, .0055], [.332, s * .032, -.127, .009, .004], [.342, s * .033, -.123, .002, .002]], 1, 2, 10, true);
    loft([[0, s * .027, -.145, .01, .022], [.012, s * .027, -.143, .012, .022], [.03, s * .027, -.134, .0105, .012], [.075, s * .028, -.126, .0125, .015], [.12, s * .03, -.115, .02, .026], [.15, s * .026, -.105, .012, .018]], 0, 3, 8, true);
    ball(s * .057, .088, .095, .034, .076, .088, 0, 4, 12);
    loft([[-.035, s * .066, .01, .006, .007], [-.015, s * .066, .014, .013, .013], [.05, s * .066, .017, .0135, .015], [.11, s * .064, .024, .015, .02], [.135, s * .062, .03, .006, .01]], 0, 4, 8);
  }
  ball(0, .128, .212, .021, .029, .026, 3, 0, 8);
  return { P, N, K, I };
}

const VERT = `attribute vec2 part; attribute vec4 at; attribute vec4 act; varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vP; varying float vS;
void bend(inout vec3 p,inout vec3 n,vec2 o,float a){ float c=cos(a),s=sin(a); vec2 q=p.yz-o; p.yz=o+vec2(q.x*c-q.y*s,q.x*s+q.y*c); n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c); }
void main(){ vec3 p=position,n=normal; vL=p; vP=part; vS=act.w; int l=int(part.y+.5); float up=max(0.,act.x), low=max(0.,-act.x), g=act.y*6.28318, run=act.z, t=uTime+act.w*80.;
  if(l==2){ bend(p,n,vec2(.21,-.168),-.75*run-.45*low+.10*sin(t*.7)+.22*pow(max(0.,sin(t*1.3+sign(p.x)*1.7)),24.)); p.x+=sign(p.x)*max(0.,p.y-.21)*.12*(1.-run); }
  if(l==1||l==2) bend(p,n,vec2(.165,-.14),-.95*low+.06*sin(t*.5)*(1.-run)+.05*sin(t*9.)*low-.62*up);
  if(l==3){ bend(p,n,vec2(.13,-.11),run*(.25+.95*cos(g))-.55*up); }
  if(l==4){ bend(p,n,vec2(.10,.10),-run*(.35+.75*cos(g))); }
  if(l<4){ bend(p,n,vec2(.07,.12),.72*up); if(l==0){ p.xy+=n.xy*.0022*sin(t*4.)*(1.-run); p.z*=1.+.10*run*cos(g); } }
  bend(p,n,vec2(.1,0.),run*.20*sin(g)); p.y+=run*.11*max(0.,cos(g-.5));
  p*=1.+.18*(fract(act.w*7.3)-.3); float c=cos(at.w),s=sin(at.w); p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z); vec4 w=vec4(at.xyz+p,1.); vW=w.xyz; vN=n; gl_Position=projectionMatrix*viewMatrix*w; }`;
const FRAG = `uniform vec3 uTop; varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vP; varying float vS;
void main(){ int k=int(vP.x+.5), l=int(vP.y+.5); vec3 N=normalize(vN), p=vL; if(dot(N,cameraPosition-vW)<0.) N=-N;
  vec3 fur=mix(vec3(.150,.092,.048),vec3(.185,.130,.080),fract(vS*13.)), pale=vec3(.50,.44,.36), a=fur*(.62+.76*noise(vec2(p.z*7.+p.x*5.,p.y*16.)+vS*20.))*mix(.9,1.15,smoothstep(.2,.1,p.y));
  if(l==0) a=mix(a,pale,smoothstep(.078,.05,p.y)); if(l==1){ a=mix(a,pale,.8*smoothstep(.166,.152,p.y)); a=mix(a,pale,.55*smoothstep(.017,.012,length(p.yz-vec2(.196,-.215)))); if(p.z<-.271) a=vec3(.12,.07,.06); }
  if(l==3||l==4) a=mix(a,mix(fur,pale,.35),smoothstep(.05,.02,p.y)); if(k==1){ if(p.z<-.163+(p.y-.235)*.37&&vN.y<9.) a=mix(a,vec3(.50,.33,.26),.6*smoothstep(.016,.008,abs(abs(p.x)-.026))); a=mix(a,vec3(.02),smoothstep(.312,.322,p.y)); }
  if(k==2) a=vec3(.018,.011,.008); if(k==3) a=mix(vec3(.80),vec3(.05,.04,.035),smoothstep(.134,.145,p.y));
  if(k==5) a=uTop*(.9+.2*noise(p.xz*90.)); if(k==6) a=vec3(.52,.33,.225)*(.95+.1*noise(p.xz*60.));
  gl_FragColor=vec4(fog(lit(a,N,vW,k>4?1.:mix(.55,1.,smoothstep(0.,.12,p.y)))+(k==2?.25*pow(max(0.,N.y),8.):0.),vW,cameraPosition),1.); }`;

export class Hares {
  // en, U, md, pd, Mesh, Geo (of many), Attr, Many (its attribute), Mat, shut and road (x, z), on (), people, X, english, busy (), line (text), tell (text)
  constructor(o) {
    Object.assign(this, o); this.homes = new Map; this.last = 0; this.from = null; this.count = 0;
    this.top = { value: [.3, .3, .3] };
    const make = (s, most) => {
      const geo = new this.Geo, mat = (frag, extra) => new this.Mat({ uniforms: { ...this.U, uTop: this.top }, vertexShader: this.md + VERT, fragmentShader: frag, side: 2, ...extra });
      geo.setAttribute('position', new this.Attr(s.P, 3)); geo.setAttribute('normal', new this.Attr(s.N, 3)); geo.setAttribute('part', new this.Attr(s.K, 2)); geo.setIndex(s.I);
      const [at, act] = ['at', 'act'].map(n => { const a = new this.Many(new Float32Array(most * 4), 4); a.setUsage(35048); geo.setAttribute(n, a); return a; }); geo.instanceCount = 0;
      const mesh = new this.Mesh(geo, mat(this.pd + FRAG)); mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 8; mesh.userData.depth = mat('void main(){}', { colorWrite: false }); return { mesh, at, act };
    };
    Object.assign(this, make(shape(), MOST)); this.arms = make(shape(true), 1); this.en.scene.add(this.arms.mesh); this.held = null; this.freed = 0;
    this.button = this.X('button', { type: 'button', class: 'pri', title: 'F', onclick: () => { this.button.blur(); this.act2(); } });
    this.bar = this.X('div', { class: 'seatbar harebar', hidden: true }, this.button); document.getElementById('ui').append(this.bar);
    addEventListener('keydown', e => { if (e.code === 'KeyF' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !this.bar.hidden && !e.target.closest?.('input,textarea')) { e.preventDefault(); e.stopImmediatePropagation(); this.act2(); } }, true);
    this.en.scene.add(this.mesh); this.en.casters.push(this.mesh); this.en.onFrame.push(() => this.frame());
  }
  bad(x, z) { return this.shut(x, z) || this.road(x, z); }
  // where the wood is thick: the same places every time
  look(me) {
    if (this.from && Math.hypot(me.x - this.from.x, me.z - this.from.z) < 12 && this.homes.size) return;
    this.from = { x: me.x, z: me.z }; const cells = new Map;
    for (const { cx, cz, t, n } of this.en.city.nearTrees(me, 1200)) for (let i = 0; i < n; i++) {
      const x = cx + t[i * 4] / 16, z = cz + t[i * 4 + 2] / 16; if (Math.abs(x - me.x) > SEE || Math.abs(z - me.z) > SEE || Math.abs(t[i * 4 + 3]) < 25) continue;
      const k = Math.floor(x / CELL) + ',' + Math.floor(z / CELL), c = cells.get(k); c ? c.push([x, z]) : cells.set(k, [[x, z]]);
    }
    for (const [k, h] of this.homes) if (Math.hypot(h.x - me.x, h.z - me.z) > SEE + 60) this.homes.delete(k);
    for (const [k, trees] of cells) {
      if (this.homes.has(k) || trees.length < 7) continue; const [a, b] = k.split(',').map(Number); if (hash(a, b) > .11) continue;
      const c = trees[Math.floor(hash(b, a) * trees.length)], list = [];
      if ([10, 20].some(r => [0, 1, 2, 3, 4, 5, 6, 7].some(i => this.shut(c[0] + Math.cos(i * .785) * r, c[1] + Math.sin(i * .785) * r)))) { this.homes.set(k, { x: c[0], z: c[1], list }); continue; }
      const many = hash(a + 5, b) < .3 ? 2 : 1;
      for (let i = 0; i < many; i++) for (let n = 0; n < 6; n++) {
        const q = hash(a + i, b + n) * TAU, r = 1.6 + hash(a - n, b + i) * 5, x = c[0] + Math.cos(q) * r, z = c[1] + Math.sin(q) * r; if (this.bad(x, z)) continue;
        list.push({ x, z, yaw: q, seed: hash(a * 3 + i, b * 7), pose: 0, want: 0, left: hash(i, a) * 6, go: 0, g: 0, run: 0, fast: false, aim: q }); break;
      }
      this.homes.set(k, { x: c[0], z: c[1], list });
    }
  }
  // ---- in the arms
  t(el, en) { return this.english ? en : el; }
  act2() { this.held ? this.free() : this.grab(); }
  // the nearest one, not further than so
  next(most) {
    const w = this.en.rig.walk; let best = null; if (!w || w.car || w.sit || this.held || this.busy()) return null;
    for (const home of this.homes.values()) for (const h of home.list) { const d = Math.hypot(h.x - w.x, h.z - w.z); if (d < most && !(h.out > 0)) { most = d; best = { h, home }; } }
    return best;
  }
  grab(it = this.next(REACH)) {
    if (!it) return false; it.home.list.splice(it.home.list.indexOf(it.h), 1); this.held = Object.assign(it.h, { go: 0, fast: false, run: 0, since: performance.now() / 1e3 });
    this.speak(LINES.got); return true;
  }
  speak(l) { this.line(l[this.said = ((this.said ?? -1) + 1) % l.length]); }
  // down on the ground in front, and off it goes
  free(quiet) {
    const h = this.held, w = this.en.rig.walk; if (!h) return; this.held = null;
    if (w) { h.x = w.x; h.z = w.z; for (const [q, r] of [[0, .9], [.8, .9], [-.8, .9], [1.6, .8], [-1.6, .8], [3.1, .8]]) { const a = w.az * Math.PI / 180 + q, x = w.x + Math.sin(a) * r, z = w.z - Math.cos(a) * r; if (!this.shut(x, z)) { h.x = x; h.z = z; h.aim = h.yaw = a; break; } } }
    Object.assign(h, { fast: true, go: 3.5, zig: .5, tire: 0, spent: 0, out: 5, want: 0, pose: 0 }); this.homes.set('free' + this.freed++, { x: h.x, z: h.z, list: [h] }); if (!quiet) this.speak(LINES.bye);
  }
  // the pointer on one of them
  under(x, y) {
    const w = this.en.rig.walk; if (!w || w.car || !this.mesh.visible || this.busy()) return null; const cam = this.en.rig.cam, r = this.en.canvas.getBoundingClientRect(), v = this.v ??= cam.position.clone(); let best = null, near = 14;
    const on = (X, Y, Z) => { const p = v.set(X, Y, Z).project(cam), k = 1.3 * r.height / 2 / Math.tan(cam.fov * Math.PI / 360) * .26 / Math.hypot(X - cam.position.x, Z - cam.position.z, Y - cam.position.y); return p.z < 1 && Math.hypot((p.x + 1) / 2 * r.width - x, (1 - p.y) / 2 * r.height - y) < Math.max(20, k); };
    if (this.held) { const [X, Y, Z] = this.place(w); return on(X, Y + .13, Z) ? { h: this.held } : null; }
    for (const home of this.homes.values()) for (const h of home.list) { const d = Math.hypot(h.x - w.x, h.z - w.z); if (d < near && on(h.x, this.en.city.height(h.x, h.z) + .14, h.z)) { near = d; best = { h, home, d }; } }
    return best;
  }
  hover(x, y) { return !!this.under(x, y); }
  click(x, y) {
    const it = this.under(x, y); if (!it) return false; if (it.h === this.held) { this.free(); return true; }
    if (it.d <= 4.5 && !(it.h.out > 0)) this.grab(it); else this.tell(this.t('Πήγαινε πιο κοντά του για να τον πιάσεις. Αν φύγει, κυνήγα τον: κουράζεται.', 'Go nearer to catch it. If it runs, chase it: it gets tired.')); return true;
  }
  // where it lies: across the chest, on the forearms; from the eyes a little further off, so that it is seen
  place(w) {
    const m = this.people.mine, seen = m?.seen, a = w.az * Math.PI / 180, f = seen ? .27 : .70, up = seen ? 1.045 - bob(m.sp, m.ph) : 1.27 + .008 * Math.sin((m?.ph ?? 0) * 2);
    return [w.x + Math.sin(a) * f, w.eye - 1.7 + up, w.z - Math.cos(a) * f, a];
  }
  carry(w, n) {
    const h = this.held, m = this.people.mine, [x, y, z, a] = this.place(w), t = performance.now() / 1e3 - h.since, up = Math.min(1, t * 3), lift = (1 - up * up * (3 - 2 * up)) * -.7;
    h.x = w.x; h.z = w.z; h.yaw = a - 1.25; h.pose = .12 + .1 * Math.sin(t * .6); this.at.setXYZW(n, x, y + lift, z, h.yaw); this.act.setXYZW(n, h.pose, 0, 0, h.seed);
    const mine = !m?.seen; this.arms.mesh.visible = mine; this.arms.mesh.geometry.instanceCount = +mine;
    if (mine) { if (m?.top) this.top.value = m.top; this.arms.at.setXYZW(0, x - Math.sin(a) * .11, y + lift + .055, z + Math.cos(a) * .11, a); this.arms.act.setXYZW(0, 0, 0, 0, .041); this.arms.at.needsUpdate = this.arms.act.needsUpdate = true; }
  }
  // the one that another player holds; called while they are drawn (play.js), after our own frame
  give(x, floor, z, a, sp, ph, seed) {
    const n = this.mesh.geometry.instanceCount; if (n >= MOST || this.en.only) return;
    this.at.setXYZW(n, x + Math.sin(a) * .27, floor + 1.075 - bob(sp, ph), z - Math.cos(a) * .27, a - 1.25); this.act.setXYZW(n, .12, 0, 0, seed);
    this.mesh.geometry.instanceCount = n + 1; this.mesh.visible = true; this.at.needsUpdate = this.act.needsUpdate = true;
  }
  live(h, home, dt, me, reach) {
    if (h.out > 0) { h.out -= dt; } h.tire = Math.max(0, (h.tire ?? 0) + (h.fast && h.go > 0 ? dt : -.2 * dt));
    if (h.tire > 6.5) { h.tire = 2; h.spent = 6; h.go = 0; h.fast = false; h.want = -.6; h.left = 6; } // it can run no more, and lies low
    if (h.spent > 0) { h.spent -= dt; me = null; }
    const d = me ? Math.hypot(h.x - me.x, h.z - me.z) : 1e3; h.left -= dt;
    if (d < reach && !(h.fast && h.go > 1)) { h.fast = true; h.go = 2.4 + Math.random() * 1.6; h.aim = Math.atan2(h.x - me.x, -(h.z - me.z)) + (Math.random() - .5) * .9; h.zig = 0; h.want = 0; }
    else if (h.go <= 0 && d < reach * 2.1) { h.want = 1; h.left = 1.5; } // it has heard somebody
    else if (h.go <= 0 && h.left <= 0) {
      const r = Math.random();
      if (r < .5) { h.want = -1; h.left = 3 + Math.random() * 7; } else if (r < .66) { h.want = 1; h.left = 2 + Math.random() * 3; } else if (r < .76) { h.want = 0; h.left = 2 + Math.random() * 5; }
      else { const far = Math.hypot(h.x - home.x, h.z - home.z) > 12; h.fast = false; h.want = 0; h.go = .84 + Math.floor(Math.random() * 4) * .42; h.aim = far ? Math.atan2(home.x - h.x, -(home.z - h.z)) : h.yaw + (Math.random() - .5) * 2.4; h.left = 0; }
    }
    if (h.go > 0) {
      h.go -= dt; if (h.fast && (h.zig -= dt) < 0) { h.aim += (Math.random() - .5) * 1.5; h.zig = .4 + Math.random() * .5; }
      const v = h.fast ? clamp(7.5 - (h.tire - 3.5) * 2, 2.8, 7.5) : 1.25, sx = Math.sin(h.yaw), sz = -Math.cos(h.yaw);
      if (this.bad(h.x + sx * 1.2, h.z + sz * 1.2)) h.aim = h.yaw + (h.seed < .5 ? 2 : -2);
      h.yaw += clamp(turn(h.aim - h.yaw), -dt * (h.fast ? 7 : 5), dt * (h.fast ? 7 : 5)); h.g = (h.g + dt * (h.fast ? 3.4 : 2.38)) % 1;
      // slow hops: it goes only while it is in the air
      const step = v * dt * (h.fast ? 1 : 2 * Math.max(0, Math.cos((h.g - .08) * TAU))), x = h.x + Math.sin(h.yaw) * step, z = h.z - Math.cos(h.yaw) * step; if (!this.shut(x, z) || this.shut(h.x, h.z)) { h.x = x; h.z = z; }
      if (h.go <= 0) { h.want = h.fast ? 1 : 0; h.left = h.fast ? 4 : 1 + Math.random() * 3; h.fast = false; }
    }
    const run = h.go > 0 ? h.fast ? 1 : .55 : 0; h.run += clamp(run - h.run, -dt * 5, dt * 8); h.pose += clamp(h.want - h.pose, -dt * 3, dt * 3);
  }
  frame() {
    const now = performance.now() / 1e3, dt = Math.min(.1, now - (this.last || now)), rig = this.en.rig, w = rig.walk, me = w ? w.car ? rig.cam.position : w : rig.focus; this.last = now;
    const on = this.on() && !this.en.only && (w || rig.pose.dist < 260); let n = 0; this.arms.mesh.visible = false;
    if (this.held && (!on || !w || w.car || w.sit || this.busy())) this.free(true);
    if (on) {
      if (now - (this.seen ?? 0) > 1) { this.seen = now; this.look(me); }
      for (const home of this.homes.values()) for (const h of home.list) {
        this.live(h, home, dt, w ? me : null, w?.car ? 20 : 7.5); if (n >= MOST - 1) continue;
        this.at.setXYZW(n, h.x, this.en.city.height(h.x, h.z) + .02, h.z, h.yaw); this.act.setXYZW(n, h.pose, h.g, h.run, h.seed); n++;
      }
    }
    if (on && this.held) this.carry(w, n++); this.people.hug = !!this.held;
    if (this.next(NEAR)) this.close = now;
    const near = on && !!(this.held || now - (this.close ?? -9) < STAY && this.next(REACH)); if (this.bar.hidden === near) this.bar.hidden = !near;
    if (near) { const text = this.held ? this.t('Άφησε τον λαγό', 'Let the hare go') : this.t('Πιάσε τον λαγό', 'Catch the hare'); if (this.button.textContent !== text) this.button.textContent = text; }
    this.count = this.mesh.geometry.instanceCount = n; this.mesh.visible = n > 0; if (n) this.at.needsUpdate = this.act.needsUpdate = true;
  }
}
