  /*LKROOM*/
  /* سلسلة اللاعبين: السيرفر هو الحكم في الدور والجواب والوقت */
  lkClear() { if (this.lk) clearTimeout(this.lk.tm); }
  lkReset() { this.lkClear(); this.lk = null; if (this.s) delete this.s.room.lk; }

  lkStart() {
    const S = this.s, ids = Object.keys(S.players), p = [S.host, ids.find((i) => i !== S.host)];
    if (Math.random() < 0.5) p.reverse();   // الأول في القائمة يبدأ
    this.lkClear();
    const a = LK_new(); LK_start(a, Math.random);
    this.lk = { a, id: (Math.random() * 4294967296) >>> 0, p, ph: 'play', tm: null, end: 0 };
    S.room.status = 'play'; S.room.phase = 'lk';
    this.lkTurn(3000);   // مهلة قصيرة ليقرأ الاثنان اسم لاعب البداية
  }

  lkTurn(more) {
    const d = this.lk; clearTimeout(d.tm);
    d.end = Date.now() + LK_T + (more || 0);
    d.tm = setTimeout(() => { if (this.lk === d && d.ph === 'play') { LK_miss(d.a); this.lkEnd(); } }, d.end - Date.now() + 500);   // نصف ثانية لجواب في الطريق
    this.lkPub();
  }

  lkEnd() {
    const d = this.lk, S = this.s, w = d.p[d.a.win]; d.ph = 'end'; clearTimeout(d.tm);
    if (S.players[w]) S.players[w].sc = (S.players[w].sc || 0) + 1;
    this.lkPub();
  }

  lkPub() {
    const d = this.lk;
    this.s.room.lk = { id: d.id, p: d.p, a: d.a, ph: d.ph, end: d.end, sv: Date.now() };
    this.bc();
  }
  /*ENDLKROOM*/

