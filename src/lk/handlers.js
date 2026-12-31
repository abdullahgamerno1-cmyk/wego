      /*LKHAND*/
      } else if (m.e === 'lstart') {          // سلسلة اللاعبين: المضيف يبدأ
        if (!S || id !== S.host || S.room.game !== 'lk' || Object.keys(S.players).length < 2) return;
        if (S.room.status !== 'lobby' && !(this.lk && this.lk.ph === 'end')) return;
        this.lkStart();

      } else if (m.e === 'lmove') {           // سلسلة اللاعبين: الحلقة التالية هي اللاعب k
        const x = this.lk;
        if (!S || !x || x.ph !== 'play') return ack({ ok: 0, why: 'انتهت المباراة' });
        const k = Number(d.k), w = x.p.indexOf(id);
        if (!Number.isInteger(k) || w < 0) return ack({ ok: 0 });
        const r = LK_move(x.a, w, k, Math.random); ack(r);
        if (r.ok && r.r === 'good') this.lkTurn();

      /*ENDLKHAND*/
