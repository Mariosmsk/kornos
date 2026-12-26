// © 2026 Marios S. Kyriakou. All rights reserved.
// Hares among the trees: one to three in some parts of the wood, away from houses and roads. They graze, hop, sit up to look, and run from who comes near.
// Metres of the map: x to the east, z to the south. The animal looks to -z.
const MOST = 40, CELL = 45, SEE = 135, TAU = Math.PI * 2;
const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); }, turn = a => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function shape() {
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
const FRAG = `varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vP; varying float vS;
void main(){ int k=int(vP.x+.5), l=int(vP.y+.5); vec3 N=normalize(vN), p=vL; if(dot(N,cameraPosition-vW)<0.) N=-N;
  vec3 fur=mix(vec3(.150,.092,.048),vec3(.185,.130,.080),fract(vS*13.)), pale=vec3(.50,.44,.36), a=fur*(.62+.76*noise(vec2(p.z*7.+p.x*5.,p.y*16.)+vS*20.))*mix(.9,1.15,smoothstep(.2,.1,p.y));
  if(l==0) a=mix(a,pale,smoothstep(.078,.05,p.y)); if(l==1){ a=mix(a,pale,.8*smoothstep(.166,.152,p.y)); a=mix(a,pale,.55*smoothstep(.017,.012,length(p.yz-vec2(.196,-.215)))); if(p.z<-.271) a=vec3(.12,.07,.06); }
  if(l==3||l==4) a=mix(a,mix(fur,pale,.35),smoothstep(.05,.02,p.y)); if(k==1){ if(p.z<-.163+(p.y-.235)*.37&&vN.y<9.) a=mix(a,vec3(.50,.33,.26),.6*smoothstep(.016,.008,abs(abs(p.x)-.026))); a=mix(a,vec3(.02),smoothstep(.312,.322,p.y)); }
  if(k==2) a=vec3(.018,.011,.008); if(k==3) a=mix(vec3(.80),vec3(.05,.04,.035),smoothstep(.134,.145,p.y));
  gl_FragColor=vec4(fog(lit(a,N,vW,mix(.55,1.,smoothstep(0.,.12,p.y)))+(k==2?.25*pow(max(0.,N.y),8.):0.),vW,cameraPosition),1.); }`;

export class Hares {
  // en, U, md, pd, Mesh, Geo (of many), Attr, Many (its attribute), Mat, shut and road (x, z), on ()
  constructor(o) {
    Object.assign(this, o); this.homes = new Map; this.last = 0; this.from = null; this.count = 0;
    const s = shape(), geo = new this.Geo; geo.setAttribute('position', new this.Attr(s.P, 3)); geo.setAttribute('normal', new this.Attr(s.N, 3)); geo.setAttribute('part', new this.Attr(s.K, 2)); geo.setIndex(s.I);
    [this.at, this.act] = ['at', 'act'].map(n => { const a = new this.Many(new Float32Array(MOST * 4), 4); a.setUsage(35048); geo.setAttribute(n, a); return a; }); geo.instanceCount = 0;
    const mat = (frag, extra) => new this.Mat({ uniforms: { ...this.U }, vertexShader: this.md + VERT, fragmentShader: frag, side: 2, ...extra });
    this.mesh = new this.Mesh(geo, mat(this.pd + FRAG)); this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = 8; this.mesh.userData.depth = mat('void main(){}', { colorWrite: false });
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
      if (this.homes.has(k) || trees.length < 7) continue; const [a, b] = k.split(',').map(Number); if (hash(a, b) > .42) continue;
      const c = trees[Math.floor(hash(b, a) * trees.length)], list = [];
      if ([10, 20].some(r => [0, 1, 2, 3, 4, 5, 6, 7].some(i => this.shut(c[0] + Math.cos(i * .785) * r, c[1] + Math.sin(i * .785) * r)))) { this.homes.set(k, { x: c[0], z: c[1], list }); continue; }
      const many = 1 + Math.floor(hash(a + 5, b) * 3);
      for (let i = 0; i < many; i++) for (let n = 0; n < 6; n++) {
        const q = hash(a + i, b + n) * TAU, r = 1.6 + hash(a - n, b + i) * 5, x = c[0] + Math.cos(q) * r, z = c[1] + Math.sin(q) * r; if (this.bad(x, z)) continue;
        list.push({ x, z, yaw: q, seed: hash(a * 3 + i, b * 7), pose: 0, want: 0, left: hash(i, a) * 6, go: 0, g: 0, run: 0, fast: false, aim: q }); break;
      }
      this.homes.set(k, { x: c[0], z: c[1], list });
    }
  }
  live(h, home, dt, me, reach) {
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
      const v = h.fast ? 7.5 : 1.25, sx = Math.sin(h.yaw), sz = -Math.cos(h.yaw);
      if (this.bad(h.x + sx * 1.2, h.z + sz * 1.2)) h.aim = h.yaw + (h.seed < .5 ? 2 : -2);
      h.yaw += clamp(turn(h.aim - h.yaw), -dt * (h.fast ? 7 : 5), dt * (h.fast ? 7 : 5)); h.g = (h.g + dt * (h.fast ? 3.4 : 2.38)) % 1;
      // slow hops: it goes only while it is in the air
      const step = v * dt * (h.fast ? 1 : 2 * Math.max(0, Math.cos((h.g - .08) * TAU))), x = h.x + Math.sin(h.yaw) * step, z = h.z - Math.cos(h.yaw) * step; if (!this.shut(x, z)) { h.x = x; h.z = z; }
      if (h.go <= 0) { h.want = h.fast ? 1 : 0; h.left = h.fast ? 4 : 1 + Math.random() * 3; h.fast = false; }
    }
    const run = h.go > 0 ? h.fast ? 1 : .55 : 0; h.run += clamp(run - h.run, -dt * 5, dt * 8); h.pose += clamp(h.want - h.pose, -dt * 3, dt * 3);
  }
  frame() {
    const now = performance.now() / 1e3, dt = Math.min(.1, now - (this.last || now)), rig = this.en.rig, w = rig.walk, me = w ? w.car ? rig.cam.position : w : rig.focus; this.last = now;
    const on = this.on() && !this.en.only && (w || rig.pose.dist < 260); let n = 0;
    if (on) {
      if (now - (this.seen ?? 0) > 1) { this.seen = now; this.look(me); }
      for (const home of this.homes.values()) for (const h of home.list) {
        this.live(h, home, dt, w ? me : null, w?.car ? 20 : 7.5); if (n >= MOST) continue;
        this.at.setXYZW(n, h.x, this.en.city.height(h.x, h.z) + .02, h.z, h.yaw); this.act.setXYZW(n, h.pose, h.g, h.run, h.seed); n++;
      }
    }
    this.count = this.mesh.geometry.instanceCount = n; this.mesh.visible = n > 0; if (n) this.at.needsUpdate = this.act.needsUpdate = true;
  }
}
