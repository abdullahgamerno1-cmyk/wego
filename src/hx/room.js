  /*HXROOM*/
  /* خلية النجوم: السيرفر هو الحكم في الدور والخلايا والجواب */
  hxClear() { if (this.hx) clearTimeout(this.hx.tm); }
  hxReset() { this.hxClear(); this.hx = null; if (this.s) delete this.s.room.hx; }

  hxStart() {
    const S = this.s, ids = Object.keys(S.players), p = [S.host, ids.find((i) => i !== S.host)];
    if (Math.random() < 0.5) p.reverse();   // الأول في القائمة يبدأ
    const b = HX_gen((Math.random() * 4294967296) >>> 0, 2);
    if (!b) return;
    this.hxClear();
    this.hx = { a: HX_new(b, 1), id: (Math.random() * 4294967296) >>> 0, p, ph: 'play', last: null, win: null, tm: null, end: 0 };
    S.room.status = 'play'; S.room.phase = 'hx';
    this.hxTurn();
  }

  hxTurn() {
    const d = this.hx; clearTimeout(d.tm);
    if (d.a.end) return this.hxEnd();
    d.end = Date.now() + HX_T;
    d.tm = setTimeout(() => {
      if (this.hx !== d || d.ph !== 'play') return;
      d.last = { i: d.a.n + 1, w: d.a.turn, t: 1 }; HX_next(d.a); this.hxTurn();
    }, HX_T + 500);   // نصف ثانية لجواب في الطريق
    this.hxPub();
  }

  hxEnd(forced) {
    const d = this.hx, S = this.s, [x, y] = d.a.sc; clearTimeout(d.tm);
    d.win = forced || (x === y ? null : d.p[x > y ? 0 : 1]); d.ph = 'end'; d.a.end = 1;
    if (d.win && S.players[d.win]) S.players[d.win].sc = (S.players[d.win].sc || 0) + 1;
    this.hxPub();
  }

  hxPub() {
    const d = this.hx;
    this.s.room.hx = { id: d.id, p: d.p, a: d.a, ph: d.ph, end: d.end, sv: Date.now(), last: d.last, win: d.win };
    this.bc();
  }
  /*ENDHXROOM*/

