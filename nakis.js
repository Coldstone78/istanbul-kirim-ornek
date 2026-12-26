/* Nakış motoru: her motif, tek tek atılan ipliklerden (dikişlerden) oluşur.
   Motif anlamları: UNESCO Örnek kaydı, no 01601. */
const Nakis = (() => {
  const ISIK = -0.9; // ışığın geldiği açı
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const ton = (h, k) => { const c = hex(h); return 'rgb(' + c.map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))).join() + ')'; };
  let tohum = 7; const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;

  // Noktalardan geçen yumuşak eğri
  function egri(p) {
    const n = p.length - 1;
    const f = t => {
      const u = Math.min(Math.max(t, 0), 1) * n, i = Math.min(Math.floor(u), n - 1), s = u - i;
      const a = p[Math.max(i - 1, 0)], b = p[i], c = p[i + 1], d = p[Math.min(i + 2, n)];
      return [0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * s + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * s * s + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * s * s * s));
    };
    f.yon = t => { const a = f(t - .004), b = f(t + .004), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    f.boy = (() => { let l = 0, o = f(0); for (let i = 1; i <= 40; i++) { const q = f(i / 40); l += Math.hypot(q[0] - o[0], q[1] - o[1]); o = q; } return l; })();
    return f;
  }

  class Kumas {
    constructor() { this.P = []; this.c = null; this.z = 0; this.m = [1, 0, 0, 1, 0, 0]; this.k = 1; this.ara = 1.5; }
    zaman(t, f) { const e = this.z; this.z = t; f(this); this.z = e; return this; } // bu bölümün açmaya başladığı an (ms)
    // Parça: dibinden (x,y) büyüyüp açılan yaprak. kx, ky: tomurcukken eni ve boyu; don: tomurcukken kapanma açısı
    parca({ x = 0, y = 0, kx = .3, ky = .6, don = 0, g = 0, s = 1700, cizgi = false }, f) {
      if (this.c) { f(this); return this; }
      const m = this.m; this.c = { d: [], x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5], a: Math.atan2(m[1], m[0]), kx, ky, don: don * Math.PI / 180, t: this.z + g, s, cizgi, grup: this.grup };
      f(this); this.P.push(this.c); this.c = null; return this;
    }
    // yerel çizim alanı: x,y konumu, a derece dönüş, s ölçek
    koy(x, y, a, s, f) {
      const e = this.m, k = this.k, r = a * Math.PI / 180, c = Math.cos(r) * s, z = Math.sin(r) * s;
      this.m = [e[0] * c + e[2] * z, e[1] * c + e[3] * z, -e[0] * z + e[2] * c, -e[1] * z + e[3] * c, e[0] * x + e[2] * y + e[4], e[1] * x + e[3] * y + e[5]];
      this.k = k * s; f(this); this.m = e; this.k = k; return this;
    }
    dik(x1, y1, x2, y2, c, w = 1) {
      if (!this.c) return this.parca({ kx: 1, ky: 1, s: 500 }, k => k.dik(x1, y1, x2, y2, c, w));
      const m = this.m;
      this.c.d.push([m[0] * x1 + m[2] * y1 + m[4], m[1] * x1 + m[3] * y1 + m[5], m[0] * x2 + m[2] * y2 + m[4], m[1] * x2 + m[3] * y2 + m[5], c, w, rnd()]);
    }
    adim(boy) { return Math.max(3, Math.round(boy * this.k / this.ara)); }

    // Sarma: omurga boyunca dolgu. ikiye=true ise ortadan damarlı yaprak
    sarma(p, w, c, { pr = t => Math.pow(Math.sin(Math.PI * t), .75), egim = .45, ikiye = false, c2 = c, kontur } = {}) {
      const f = egri(p), n = this.adim(f.boy);
      for (let i = 0; i <= n; i++) {
        const t = i / n, h = w * pr(t) * (1 + (rnd() - .5) * .07); if (h * this.k < .6) continue;
        const [x, y] = f(t), [a, b] = f.yon(t), e = egim * h;
        const L = [x + b * h + a * e, y - a * h + b * e], R = [x - b * h + a * e * (ikiye ? 1 : -1), y + a * h + b * e * (ikiye ? 1 : -1)];
        if (ikiye) { this.dik(x - a * e * .5, y - b * e * .5, ...L, c); this.dik(x - a * e * .5, y - b * e * .5, ...R, c2); }
        else this.dik(...L, ...R, c);
      }
      if (kontur) for (const yan of [1, -1]) {
        const q = Math.max(6, Math.round(f.boy * this.k / 7)); let o;
        for (let i = 0; i <= q; i++) {
          const t = i / q, [x, y] = f(t), [a, b] = f.yon(t), h = w * pr(t) + 1.2 / this.k;
          const e = egim * h * (ikiye ? 1 : yan), z = [x + b * h * yan + a * e, y - a * h * yan + b * e]; if (o) this.dik(...o, ...z, kontur, 1.35); o = z;
        }
      }
      return this;
    }
    // Sap: ip gibi burgulu
    sap(p, w, c) {
      if (!this.c) return this.parca({ cizgi: true, s: 260 + egri(p).boy * 2 }, k => k.sap(p, w, c));
      const f = egri(p), n = Math.round(this.adim(f.boy) / 1.7), g = w * 2.6 / f.boy;
      for (let i = 0; i <= n; i++) {
        const t = i / n, [x, y] = f(t), [a, b] = f.yon(t), [x2, y2] = f(Math.min(t + g, 1));
        this.dik(x + b * w, y - a * w, x2 - b * w, y2 + a * w, c, 1.15);
      }
      return this;
    }
    // Yelpaze: merkezden dışa ışınsal dikiş (gül ve karanfil yaprakları)
    yelpaze(r0, r1, a0, a1, c) {
      const R = r1(0.123), n = this.adim(R * (a1 - a0));
      for (let i = 0; i <= n; i++) {
        const t = i / n, a = a0 + (a1 - a0) * t, d = r1(t) * (1 + (rnd() - .5) * .03), z = r0 * (1 + (rnd() - .5) * .22);
        this.dik(Math.cos(a) * z, Math.sin(a) * z, Math.cos(a) * d, Math.sin(a) * d, c);
      }
      return this;
    }
    halka(r, c, w = 1.35) {
      const n = Math.max(24, Math.round(r(0) * 6.28 * this.k / 6)); let o;
      for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, d = r(i / n), z = [Math.cos(a) * d, Math.sin(a) * d]; if (o) this.dik(...o, ...z, c, w); o = z; }
      return this;
    }
    top(x, y, r, c, a = .7) {
      const n = this.adim(2 * r), s = Math.sin(a), k = Math.cos(a);
      for (let i = 0; i <= n; i++) { const u = -r + 2 * r * i / n, h = Math.sqrt(Math.max(r * r - u * u, 0)); this.dik(x + k * u - s * h, y + s * u + k * h, x + k * u + s * h, y + s * u - k * h, c); }
      return this;
    }

    /* ---- Motifler ---- */
    yaprak(x, y, a, s, c, c2) { return this.koy(x, y, a, s, k => k.parca({ kx: .15, ky: .5, don: 38, s: 1100 }, k => k.sarma([[0, 0], [14, -40], [4, -84], [-22, -120]], 25, c, { ikiye: true, c2, egim: .8, pr: t => Math.pow(Math.sin(Math.PI * Math.pow(t, .8)), .9) }))); }
    lale(r) { // genç erkek
      const pr = t => Math.pow(Math.sin(Math.PI * Math.pow(t, .62)), .8);
      this.parca({ kx: .5, ky: .86, don: 30, s: 2100 }, k => k.sarma([[-4, 2], [-40, -34], [-44, -92], [-76, -150]], 25, r[0], { pr, kontur: r[3] }));
      this.parca({ kx: .5, ky: .86, don: -30, s: 2100 }, k => k.sarma([[4, 2], [40, -34], [44, -92], [76, -150]], 25, r[0], { pr, egim: -.45, kontur: r[3] }));
      this.parca({ kx: .5, ky: .8, s: 1900 }, k => k.sarma([[0, 6], [0, -60], [0, -152]], 38, r[1], { pr, ikiye: true, c2: r[1], egim: .7, kontur: r[3] }));
      this.parca({ y: -10, kx: .05, ky: .4, g: 700, s: 1400 }, k => k.sarma([[0, -14], [0, -56], [0, -112]], 17, r[2], { pr, ikiye: true, egim: .7 }));
      return this.parca({ kx: .6, ky: 1, s: 1200 }, k => k.sarma([[-26, 0], [0, 12], [26, 0]], 9, r[4]));
    }
    karanfil(r) { // yaşlı, bilge kişi
      const d = (R, k, h) => t => R - h * Math.abs(((t * k) % 1) * 2 - 1), a0 = -Math.PI / 2 - 1.22, a1 = -Math.PI / 2 + 1.22;
      const kat = (g, kx, ky, f) => this.parca({ y: -52, kx, ky, g, s: 2000 }, k => k.koy(0, -48, 0, 1, f));
      kat(350, .12, .7, k => k.yelpaze(52, d(122, 15, 17), a0, a1, r[0]));
      kat(180, .14, .8, k => k.yelpaze(30, d(84, 11, 14), a0 + .1, a1 - .1, r[1]));
      kat(0, .2, .9, k => k.yelpaze(6, d(50, 7, 11), a0 + .22, a1 - .22, r[2]));
      return this.parca({ y: 6, kx: .7, ky: .9, s: 1100 }, k => k.sarma([[0, 6], [0, -24], [0, -66]], 19, r[4], { ikiye: true, c2: r[5], pr: t => Math.pow(Math.sin(Math.PI * (.12 + t * .8)), .8) })
        .sarma([[-20, -58], [-34, -66], [-44, -82]], 7, r[4]).sarma([[20, -58], [34, -66], [44, -82]], 7, r[5]));
    }
    gul(r, ic = true) { // evli kadın
      const d = (R, n, h, f) => t => R - h * Math.pow(Math.abs(Math.cos(Math.PI * (t * n + f))), 5), T = Math.PI * 2;
      this.parca({ kx: .3, ky: .3, don: -75, g: 620, s: 2300 }, k => k.yelpaze(66, d(112, 9, 17, 0), 0, T, r[0]).halka(d(113, 9, 17, 0), r[3]));
      this.parca({ kx: .34, ky: .34, don: 60, g: 320, s: 2100 }, k => k.yelpaze(38, d(77, 7, 13, .3), 0, T, r[1]).halka(d(78, 7, 13, .3), r[3]));
      if (!ic) return this;
      return this.parca({ kx: .42, ky: .42, don: -45, s: 1900 }, k => k.yelpaze(14, d(46, 5, 9, .1), 0, T, r[2]).halka(d(47, 5, 9, .1), r[3]))
        .parca({ kx: .5, ky: .5, g: 100, s: 1300 }, k => k.top(0, 0, 15, r[4]));
    }
    badem(r) { // genç kız
      const pr = t => Math.pow(Math.sin(Math.PI * Math.pow(t, .56)), .8), o = [[0, 4], [-10, -44], [0, -98], [34, -142]];
      this.parca({ y: 4, kx: .25, ky: .75, don: -14, s: 1900 }, k => k.sarma(o, 45, r[0], { pr, egim: 0, kontur: r[3] }));
      this.parca({ y: -12, kx: .1, ky: .5, g: 420, s: 1500 }, k => k.sarma([[-3, -14], [-9, -46], [-3, -84], [16, -112]], 28, r[1], { pr, egim: .25 }));
      this.parca({ x: -6, y: -26, kx: .1, ky: .4, g: 760, s: 1300 }, k => k.sarma([[-6, -28], [-8, -48], [-4, -70], [4, -86]], 13, r[2], { pr, egim: 0 }));
      const f = egri(o); for (let i = 1; i < 8; i++) for (const y of [1, -1]) { const t = i / 9, [x, z] = f(t), [a, b] = f.yon(t), h = 45 * pr(t) + 12, X = x + b * h * y, Y = z - a * h * y; this.parca({ x: X, y: Y, kx: 1, ky: 1, g: 1150 + i * 90, s: 500 }, k => k.top(X, Y, 4.4, r[4])); }
      return this;
    }
    selvi(r) { // yetişkin erkek
      const pr = t => Math.pow(Math.sin(Math.PI * Math.pow(t, .6)), .9);
      this.sap([[0, 34], [0, 0]], 5, r[3]);
      this.sarma([[0, 6], [0, -120], [0, -290]], 42, r[0], { pr, ikiye: true, c2: r[1], egim: 1.1, kontur: r[3] });
      for (let i = 0; i < 6; i++) { const y = -34 - i * 34, w = 27 * pr((40 + i * 34) / 290); this.sarma([[-w, y - 14], [0, y + 6], [w, y - 14]], 5, r[2]); }
      return this;
    }
    dalcik(x, y, a, s, c, m) { // meyveli ince dal
      return this.koy(x, y, a, s, k => k.parca({ kx: .3, ky: .7, don: -25, s: 1300 }, k => { k.sap([[0, 0], [10, -40], [-4, -86], [12, -124]], 2, c); [[12, -130, 9], [26, -92, 7], [-22, -74, 7], [28, -46, 7], [-12, -32, 6]].forEach(([p, q, r]) => k.top(p, q, r, m)); }));
    }

    /* ---- Çizim ----
       Her parça bir kez küçük bir tuvale işlenir, sonra yalnızca döndürülüp büyütülür. */
    ciz(cv, { ac = false, golge = '#000' } = {}) {
      const o = window.devicePixelRatio > 1 ? 2 : 1, W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
      cv.width = W * o; cv.height = H * o;
      const yeni = (w, h) => { const c = document.createElement('canvas'); c.width = w * o; c.height = h * o; const g = c.getContext('2d'); g.scale(o, o); g.lineCap = 'round'; return [c, g]; };
      const cizgi = (c, x1, y1, x2, y2, renk, w) => { c.strokeStyle = renk; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
      const dik = (p, n) => { for (; p.i < n; p.i++) {
        const [x1, y1, x2, y2, c, w, q] = p.d[p.i], aci = Math.atan2(y2 - y1, x2 - x1), k = Math.cos(2 * (aci - ISIK)) * .17 + (q - .5) * .12;
        cizgi(p.A, x1, y1, x2, y2, golge, w * 2.6);
        cizgi(p.U, x1, y1, x2, y2, ton(c, k - .2), w * 1.95);
        const dx = (x2 - x1) * .1, dy = (y2 - y1) * .1; cizgi(p.U, x1 + dx - .25, y1 + dy - .35, x2 - dx - .25, y2 - dy - .35, ton(c, k + .06), w * 1.05);
      } };
      const P = this.P.filter(p => p.d.length).map(p => {
        let a = 1e9, b = 1e9, c = -1e9, e = -1e9; for (const q of p.d) { a = Math.min(a, q[0], q[2]); b = Math.min(b, q[1], q[3]); c = Math.max(c, q[0], q[2]); e = Math.max(e, q[1], q[3]); }
        p = { ...p, i: 0, l: Math.floor(a) - 4, u: Math.floor(b) - 4 }; p.w = Math.ceil(c) + 4 - p.l; p.h = Math.ceil(e) + 4 - p.u;
        [p.ust, p.U] = yeni(p.w, p.h); [p.alt, p.A] = yeni(p.w, p.h); p.U.translate(-p.l, -p.u); p.A.translate(-p.l, -p.u);
        if (!p.cizgi || !ac) dik(p, p.d.length); return p;
      });
      const g = cv.getContext('2d'), [altT, altG] = yeni(W, H), son = Math.max(...P.map(p => p.t + p.s)), no = cv._no = (cv._no || 0) + 1;
      const bas = F => {
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); altG.setTransform(o, 0, 0, o, 0, 0); altG.clearRect(0, 0, W, H);
        const acik = [];
        for (const p of P) {
          const u = Math.min((F(p) - p.t) / p.s, 1); if (u <= 0) continue;
          if (p.cizgi) { if (p.i < p.d.length) dik(p, Math.ceil(p.d.length * u)); acik.push([p, 0, 1, 1]); continue; }
          const b = 1 - Math.pow(1 - Math.min(u / .42, 1), 3), v = Math.min(Math.max((u - .26) / .74, 0), 1), y = 1 + 2.1 * Math.pow(v - 1, 3) + 1.1 * Math.pow(v - 1, 2);
          acik.push([p, p.don * (1 - y), b * (p.kx + (1 - p.kx) * y), b * (p.ky + (1 - p.ky) * y)]);
        }
        const koy = (c, p, r, ex, ey, kx, ky, im) => {
          c.setTransform(o, 0, 0, o, 0, 0); c.translate(p.x + kx, p.y + ky); c.rotate(p.a + r); c.scale(ex, ey); c.rotate(-p.a); c.translate(-p.x, -p.y); c.drawImage(im, p.l, p.u, p.w, p.h);
        };
        for (const q of acik) koy(altG, ...q, 2.5, 3.5, q[0].alt);
        g.globalAlpha = .28; g.drawImage(altT, 0, 0); g.globalAlpha = 1;
        for (const q of acik) koy(g, ...q, 0, 0, q[0].ust);
      };
      const n = P.reduce((a, p) => a + p.d.length, 0);
      // Tek tek kapanıp açılma: her grubun (çiçeğin) kendi saati var
      const TOMURCUK = 640, G = {}; for (const p of P) if (p.grup != null) { const q = G[p.grup] ??= { bas: 1e9, son: 0 }; q.bas = Math.min(q.bas, p.t); q.son = Math.max(q.son, p.t + p.s); }
      for (const q of Object.values(G)) { q.son -= q.bas; q.an = q.son; }
      const oynat = (liste, hedef, sure) => {
        const sira = cv._no = (cv._no || 0) + 1, basla = liste.map(q => [q, q.an]); let z0;
        const kare = z => { if (cv._no !== sira) return; z0 ??= z; const u = Math.min((z - z0) / sure, 1); for (const [q, a] of basla) q.an = a + (hedef(q) - a) * u;
          bas(p => p.grup == null ? 1e9 : G[p.grup].bas + G[p.grup].an); if (u < 1) requestAnimationFrame(kare); };
        requestAnimationFrame(kare);
      };
      const el = { n,
        kapat() { oynat(Object.values(G), () => TOMURCUK, 1100); },
        // öncekiler yarım kaldıysa onları da tamamlar
        cicek(i) { oynat(Object.entries(G).filter(([k, q]) => k <= i && q.an < q.son).map(e => e[1]), q => q.son, 2300); } };
      if (!ac) { bas(() => 1e9); return el; }
      let t0; const kare = z => { if (cv._no !== no) return; t0 ??= z; bas(() => z - t0); if (z - t0 < son) requestAnimationFrame(kare); };
      requestAnimationFrame(kare); return el;
    }
  }
  return { Kumas, tohumla: n => { tohum = n; } };
})();
