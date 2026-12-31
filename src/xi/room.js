  /*XIROOM*/
  xiClear() { if (this.xi) clearInterval(this.xi.iv); }
  xiReset() { this.xiClear(); this.xi = null; if (this.s) delete this.s.room.xi; }

  xiStart() {
    const S = this.s, ids = Object.keys(S.players), p = [S.host, ids.find((i) => i !== S.host)];
    this.xiClear();
    const d = this.xi = { seed: (Math.random() * 4294967296) >>> 0, p, f: p.map((i) => (this.xf && this.xf[i]) || 0), t: [Array(11).fill(-1), Array(11).fill(-1)], n: [0, 0], of: [null, null], end: [0, 0], ph: 'draft', res: null, t0: 0, iv: null, lk: [0, 0], lx: [null, null] };
    S.room.status = 'play'; S.room.phase = 'xi';
    this.xiOffer(0); this.xiOffer(1);
    d.iv = setInterval(() => this.xiTick(), 500);
    this.xiPub();
  }

  xiOffer(s) {             // الخيارات الأربعة للمركز التالي (لا تكرار للاعب في الفريقين)
    const d = this.xi; if (d.n[s] >= 11) { d.of[s] = null; return; }
    d.of[s] = XI_offers(XI_sd(d.seed, s, d.n[s]), d.f[s], XI_FM[d.f[s]].o[d.n[s]], d.t[0].concat(d.t[1], d.of[1 - s] || []).filter((k) => k >= 0));
    d.end[s] = Date.now() + XI_PT + 700;
  }

  xiPick(s, i) {
    const d = this.xi; d.t[s][XI_FM[d.f[s]].o[d.n[s]]] = d.of[s][i]; d.n[s]++; this.xiOffer(s);
    if (d.n[0] >= 11 && d.n[1] >= 11) this.xiMatch(); else this.xiPub();
  }

  xiLuck(s, sl) {          // بطاقة الحظ: مرة واحدة لكل لاعب، تبدّل لاعباً بآخر عشوائي لنفس المركز
    const d = this.xi, o = d.t[s][sl];
    const k = XI_luck(Math.random, d.f[s], sl, d.t[0].concat(d.t[1], d.of[0] || [], d.of[1] || []).filter((x) => x >= 0));
    if (k < 0) return 0;
    d.t[s][sl] = k; d.lk[s] = 1; d.lx[s] = { sl, o, k }; this.xiPub(); return 1;
  }

  xiTick() {               // انتهى وقت اللاعب: نختار له عشوائياً
    for (let s = 0; s < 2; s++) {
      const d = this.xi; if (!d || d.ph !== 'draft') return;
      if (d.n[s] < 11 && Date.now() > d.end[s]) this.xiPick(s, Math.floor(Math.random() * d.of[s].length));
    }
  }

  xiFill(s) { const d = this.xi; while (d.ph === 'draft' && d.n[s] < 11) this.xiPick(s, Math.floor(Math.random() * d.of[s].length)); }

  xiMatch() {
    const d = this.xi, S = this.s; clearInterval(d.iv);
    d.ph = 'match'; d.res = XI_sim(d.seed, d.t[0], d.t[1], d.f[0], d.f[1]); d.t0 = Date.now() + 6500;
    const w = S.players[d.p[d.res.w]]; if (w) w.sc = (w.sc || 0) + 1;
    this.xiPub();
  }

  xiPub() {
    const d = this.xi;
    this.s.room.xi = { seed: d.seed, p: d.p, f: d.f, t: d.t, n: d.n, of: d.of, end: d.end, ph: d.ph, res: d.res, t0: d.t0, lk: d.lk, lx: d.lx, sv: Date.now() };
    this.bc();
  }

  /* المزاد: نفس دوال AU_* المشتركة، والسيرفر هو الحكم في الوقت والمال */
  auClear() { if (this.au) clearInterval(this.au.iv); }
  auReset() { this.auClear(); this.au = null; if (this.s) delete this.s.room.au; }

  auStart() {
    const S = this.s, ids = Object.keys(S.players), p = [S.host, ids.find((i) => i !== S.host)];
    this.auClear();
    const a = AU_new((Math.random() * 4294967296) >>> 0, (this.xf && this.xf[S.host]) || 0);
    const d = this.au = { a, p, gone: [0, 0], res: null, t0: 0, iv: null };
    S.room.status = 'play'; S.room.phase = 'au';
    AU_next(a, Date.now() + 1500);
    d.iv = setInterval(() => this.auTick(), 250);
    this.auPub();
  }

  auTick() {
    const d = this.au; if (!d) return;
    const a = d.a, now = Date.now(); let ch = AU_tick(a, now);
    if (a.ph === 'bid' && now - a.st > 1500) for (let s = 0; s < 2; s++) if (d.gone[s]) ch = AU_pass(a, s, now) || ch;   // من غادر ينسحب من كل مزاد
    if (a.ph === 'done' && !d.res) {
      clearInterval(d.iv); d.res = XI_sim(a.seed, a.t[0], a.t[1], a.f, a.f); d.t0 = now + 6500;
      const w = this.s.players[d.p[d.res.w]]; if (w) w.sc = (w.sc || 0) + 1;
    }
    if (ch) this.auPub();
  }

  auPub() {
    const d = this.au, a = d.a;
    this.s.room.au = { seed: a.seed, p: d.p, f: a.f, n: a.n, lot: a.lot && a.ph === 'bid' ? [a.lot[0], a.lot[1], -1] : a.lot, pr: a.pr, hi: a.hi, end: a.end, b: a.b, t: a.t, sold: a.sold, ph: a.ph, res: d.res, t0: d.t0, sv: Date.now() };
    this.bc();
  }
  /*ENDXIROOM*/

