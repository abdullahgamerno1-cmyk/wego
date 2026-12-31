      /*HNHAND*/
      } else if (m.e === 'hstart') {          // الحنيكة الذهبية: المضيف يبدأ
        if (!S || id !== S.host || S.room.game !== 'hn' || Object.keys(S.players).length < 2) return;
        if (S.room.status !== 'lobby' && !(this.hn && this.hn.ph === 'end')) return;
        this.hnStart();

      } else if (m.e === 'hmove') {           // الحنيكة الذهبية: جواب k للخانة c
        const x = this.hn;
        if (!S || !x || x.ph !== 'play') return ack({ ok: 0, why: 'انتهت المباراة' });
        const c = Number(d.c), k = Number(d.k), w = x.p.indexOf(id);
        if (!Number.isInteger(c) || !Number.isInteger(k) || w < 0) return ack({ ok: 0 });
        const r = HN_move(x.a, w, c, k); ack(r); if (!r.ok) return;
        x.log.push({ w: id, k, r: r.r, v: r.v, st: r.st }); x.last = { i: x.a.n, w: id, c, k, r: r.r, v: r.v, st: r.st };
        this.hnNext();

      } else if (m.e === 'hskip') {           // الحنيكة الذهبية: تخطي الشبكة بالتراضي
        const x = this.hn;
        if (!S || !x || x.ph !== 'play' || d.seed !== x.a.seed || !x.p.includes(id)) return ack({ ok: 0 });
        if (d.a === 'ask' && !x.sk) {
          if (x.no[id] != null && x.a.n - x.no[id] < 2) return ack({ ok: 0, why: 'خصمك رفض قبل قليل، حاول بعد دورين' });
          x.sk = id; ack({ ok: 1 }); this.hnPub();
        } else if (x.sk && x.sk !== id && (d.a === 'ask' || d.a === 'yes')) { ack({ ok: 1 }); this.hnStart(); }
        else if (x.sk && x.sk !== id && d.a === 'no') { x.no[x.sk] = x.a.n; x.sk = null; ack({ ok: 1 }); this.hnPub(); }
        else if (x.sk === id && d.a === 'cancel') { x.sk = null; ack({ ok: 1 }); this.hnPub(); }
        else ack({ ok: 0 });

      /*ENDHNHAND*/
