      /*XIHAND*/
      } else if (m.e === 'xstart') {          // تشكيلة الأحلام: المضيف يبدأ (أو يعيد) المواجهة
        if (!S || id !== S.host || S.room.game !== 'xi' || Object.keys(S.players).length < 2) return;
        if (S.room.status !== 'lobby' && !(this.xi && this.xi.ph === 'match')) return;
        this.xiStart();

      } else if (m.e === 'xform') {           // تشكيلة الأحلام: خطة اللاعب، تُستخدم عند بدء المواجهة التالية
        const f = Number(d.f);
        if (S && S.players[id] && XI_FM[f]) (this.xf = this.xf || {})[id] = f;

      } else if (m.e === 'xpick') {           // تشكيلة الأحلام: اختيار لاعب من الخيارات الأربعة
        const x = this.xi;
        if (!S || !x || x.ph !== 'draft') return ack({ ok: 0 });
        const s = x.p.indexOf(id), i = Number(d.i);
        if (s < 0 || x.n[s] >= 11 || Number(d.n) !== x.n[s] || !Number.isInteger(i) || i < 0 || i >= x.of[s].length) return ack({ ok: 0 });
        ack({ ok: 1 }); this.xiPick(s, i);

      } else if (m.e === 'xluck') {           // تشكيلة الأحلام: بطاقة الحظ تبدّل لاعباً من التشكيلة
        const x = this.xi;
        if (!S || !x || x.ph !== 'draft') return ack({ ok: 0 });
        const s = x.p.indexOf(id), sl = Number(d.sl);
        if (s < 0 || x.lk[s] || !Number.isInteger(sl) || sl < 0 || sl > 10 || x.t[s][sl] < 0) return ack({ ok: 0 });
        ack({ ok: this.xiLuck(s, sl) });

      } else if (m.e === 'astart') {          // المزاد: المضيف يبدأ (أو يعيد)
        if (!S || id !== S.host || S.room.game !== 'au' || Object.keys(S.players).length < 2) return;
        if (S.room.status !== 'lobby' && !(this.au && this.au.res)) return;
        this.auStart();

      } else if (m.e === 'abid' || m.e === 'apass') {   // المزاد: مزايدة بمبلغ v أو انسحاب من المزاد رقم n
        const x = this.au, s = x ? x.p.indexOf(id) : -1;
        if (!S || s < 0 || Number(d.n) !== x.a.n) return ack({ ok: 0 });
        const ok = m.e === 'abid' ? AU_bid(x.a, s, Number(d.v), Date.now()) : AU_pass(x.a, s, Date.now());
        ack({ ok }); if (ok) this.auPub();

      /*ENDXIHAND*/
