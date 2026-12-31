      /*HXHAND*/
      } else if (m.e === 'cstart') {          // خلية النجوم: المضيف يبدأ
        if (!S || id !== S.host || S.room.game !== 'hx' || Object.keys(S.players).length < 2) return;
        if (S.room.status !== 'lobby' && !(this.hx && this.hx.ph === 'end')) return;
        this.hxStart();

      } else if (m.e === 'cmove') {           // خلية النجوم: اللاعب k يأخذ كل خلية تنطبق عليه
        const x = this.hx;
        if (!S || !x || x.ph !== 'play') return ack({ ok: 0, why: 'انتهت المباراة' });
        const w = x.p.indexOf(id), k = d.k;
        if (w < 0 || !Number.isInteger(k)) return ack({ ok: 0 });
        const r = HX_move(x.a, w, k); ack(r); if (!r.ok) return;
        x.last = { i: x.a.n, w, c: r.c, k, r: r.r, p: r.p };
        this.hxTurn();

      /*ENDHXHAND*/
