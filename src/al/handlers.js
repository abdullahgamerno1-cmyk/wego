      /*ALHAND*/
      } else if (m.e === 'alstart') {         // أعلى لو أقل: المضيف يبدأ
        if (!S || id !== S.host || S.room.game !== 'al' || Object.keys(S.players).length < 2) return;
        if (S.room.status !== 'lobby' && !(this.al && this.al.ph === 'end')) return;
        this.alStart();

      } else if (m.e === 'alpick') {          // أعلى لو أقل: جواب السؤال رقم n
        const x = this.al, w = x ? x.p.indexOf(id) : -1;
        if (!S || !x || w < 0 || x.ph !== 'q' || d.n !== x.n || x.pk[w] !== null || (d.w !== 'a' && d.w !== 'b')) return ack({ ok: 0 });
        x.pk[w] = d.w; if (x.first < 0) x.first = w; ack({ ok: 1 });
        if (x.pk[1 - w] !== null) this.alShow(); else this.alPub();

      /*ENDALHAND*/
