  /*HNROOM*/
  /* الحنيكة الذهبية: السيرفر هو الحكم في الدور والجواب والنقاط */
  hnClear() { if (this.hn) clearTimeout(this.hn.tm); }
  hnReset() { this.hnClear(); this.hn = null; if (this.s) delete this.s.room.hn; }

  hnStart() {
    const S = this.s, ids = Object.keys(S.players), p = [S.host, ids.find((i) => i !== S.host)];
    if (Math.random() < 0.5) p.reverse();   // الأول في القائمة يبدأ
    const g = HN_gen((Math.random() * 4294967296) >>> 0, 2);
    if (!g) return;
    this.hnClear();
    this.hn = { a: HN_new(g.seed, g), p, log: [], last: null, ph: 'play', dur: 40000, win: null, tm: null, end: 0, sk: null, no: {} };
    S.room.status = 'play'; S.room.phase = 'hn';
    this.hnTurn();
  }

  hnTurn() {
    const d = this.hn; clearTimeout(d.tm);
    d.end = Date.now() + d.dur;
    d.tm = setTimeout(() => {
      if (this.hn !== d || d.ph !== 'play') return;
      d.log.push({ w: d.p[d.a.turn], t: 1 }); d.last = null; HN_pass(d.a); this.hnNext();
    }, d.dur);
    this.hnPub();
  }

  hnNext(forced) {
    const d = this.hn, S = this.s;
    if (!d.a.end && !forced) return this.hnTurn();
    const [x, y] = HN_sum(d.a);
    d.win = forced || (x === y ? null : d.p[x > y ? 0 : 1]); d.ph = 'end'; d.sk = null; clearTimeout(d.tm);
    if (d.win && S.players[d.win]) S.players[d.win].sc = (S.players[d.win].sc || 0) + 1;
    this.hnPub();
  }

  hnPub() {
    const d = this.hn, a = d.a;
    this.s.room.hn = { seed: a.seed, p: d.p, own: a.own, used: a.used, turn: d.p[a.turn], n: a.n, ph: d.ph, end: d.end, dur: d.dur, sv: Date.now(), log: d.log.slice(-10), last: d.last, win: d.win, sk: d.sk };
    this.bc();
  }
  /*ENDHNROOM*/

