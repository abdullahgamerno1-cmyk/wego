  /*ALROOM*/
  /* أعلى لو أقل 1 ضد 1: نفس السؤال للاثنين معاً، والسيرفر يحسب الوقت والأسرع، ولا ينشر اختيار أحد قبل الكشف */
  alClear() { if (this.al) clearTimeout(this.al.tm); }
  alReset() { this.alClear(); this.al = null; if (this.s) delete this.s.room.al; }

  alStart() {
    const S = this.s, p = [S.host, Object.keys(S.players).find((i) => i !== S.host)];
    this.alClear();
    this.al = { id: (Math.random() * 4294967296) >>> 0, p, sc: [0, 0], n: 0, q: null, seen: [], pk: [null, null], first: -1, ph: 'q', res: null, win: null, tm: null, end: 0 };
    S.room.status = 'play'; S.room.phase = 'al';
    this.alAsk(2500);   // مهلة قصيرة قبل السؤال الأول
  }

  alAsk(more) {
    const d = this.al, l = d.q; clearTimeout(d.tm);
    d.q = alGen(d.n, l && l.b, d.seen, l && l.t, Math.random); d.seen.push(d.q.a, d.q.b);
    d.pk = [null, null]; d.first = -1; d.res = null; d.ph = 'q'; d.end = Date.now() + AL_W + (more || 0);
    d.tm = setTimeout(() => { if (this.al === d && d.ph === 'q') this.alShow(); }, d.end - Date.now() + 400);   // جواب في الطريق
    this.alPub();
  }

  alShow() {
    const d = this.al; clearTimeout(d.tm);
    const pt = alPts(d.q, d.pk, d.first);
    d.sc[0] += pt[0]; d.sc[1] += pt[1]; d.n++; d.ph = 'r'; d.res = { win: alWin(d.q), pk: d.pk, pt };
    const over = d.n >= AL_X || (d.n >= AL_N && d.sc[0] !== d.sc[1]);
    d.tm = setTimeout(() => { if (this.al === d && d.ph === 'r') over ? this.alEnd() : this.alAsk(); }, 2800);
    this.alPub();
  }

  alEnd(forced) {
    const d = this.al, S = this.s, [x, y] = d.sc; clearTimeout(d.tm);
    d.win = forced || (x === y ? null : d.p[x > y ? 0 : 1]); d.ph = 'end';
    if (d.win && S.players[d.win]) S.players[d.win].sc = (S.players[d.win].sc || 0) + 1;
    this.alPub();
  }

  alPub() {
    const d = this.al;
    this.s.room.al = { id: d.id, p: d.p, sc: d.sc, n: d.n, q: d.q, dn: d.pk.map((x) => x !== null), ph: d.ph, res: d.res, end: d.end, sv: Date.now(), win: d.win };
    this.bc();
  }
  /*ENDALROOM*/

