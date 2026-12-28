/* Radice 2.0 · Assistente (obiettivo CEO, criterio 3).
   Piccolo assistente DENTRO l'app: risponde alle domande sul terreno attivo usando solo i dati dell'app
   (terreno, clima, previsioni, fonti). Funziona offline, non invia nulla fuori dal dispositivo, non usa servizi esterni.
   Ogni numero porta con sé il suo livello di affidabilità (fonte / calcolato / segnaposto) e, dove c'è, un intervallo.
   Caricato dopo lo script principale: usa i suoi nomi globali (S, curF, forecast, risksOf, costItems, SP, FO, srcLv, ...). */
"use strict";
(function () {
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const E = s => esc(s);
  const kg = x => nf(x, x < 10 ? 1 : 0) + " kg";
  const LVT = { fonte: "da fonte", calc: "calcolato da fonte", verif: "da ricontrollare", eredit: "ereditato", ipotesi: "ipotesi", tuo: "tuo dato", stima: "stima da archivio", seg: "segnaposto" };
  const SOLID = new Set(["fonte", "calc", "tuo"]);

  /* ---------- calcoli con intervallo ---------- */
  function annate(F) {
    // stessa previsione con annata sfavorevole / media / favorevole: l'intervallo viene dal clima, non da un numero inventato
    const o = S.opt, f = k => forecast(F, Object.assign({}, o, { annata: k }));
    return { sfav: f("sfav"), media: f("media"), fav: f("fav") };
  }
  function suited(F) {
    const C = climateOf(F.terr, 0, F.e), ph = effPh(F), out = [];
    for (const s of Object.values(SP)) {
      const P = k => s.par[k], why = [];
      if (P("cyc") && !P("per")) {   // annuali; le perenni (carciofo, asparago, fragola…) passano dal gelo invernale come in climFit()
        const ms = monthsList(P("cyc")[0], P("cyc")[1]), cold = ms.filter(m => C.tn[m - 1] < P("tmin"));
        if (cold.length) why.push("troppo freddo in " + cold.map(m => MNL[m - 1]).join(", "));
      } else if (P("tmin") != null && C.absMin < P("tmin")) why.push(`inverno più freddo di ${nf(P("tmin"))} °C`);
      if (P("ch") && C.chillTot < P("ch") * .8) why.push(`poche ore di freddo (${nf(C.chillTot)} su ~${nf(P("ch"))})`);
      const r = P("ph");
      if (r && (ph < r[0] - .3 || ph > r[1] + .3)) why.push(`pH ${nf(ph, 1)} fuori da ${nf(r[0], 1)}–${nf(r[1], 1)}`);
      out.push({ s, ok: !why.length, why, solid: SOLID.has(srcLv(s.id + ".tmin")) || SOLID.has(srcLv(s.id + ".ph")) });
    }
    return out;
  }
  const chip = (lv) => `<i class="lv lv-${lv}" title="${E(LVT[lv] || lv)}"></i>`;
  const note = t => `<p class="as-n">${t}</p>`;
  const phBand = F => typeof soilBandOf === "function" ? soilBandOf(F) : null;
  const estBand = (s, k, d, u) => s && s.lv === "stima" && s.est && Array.isArray(s.est[k]) && s.est[k].length >= 2 && Number.isFinite(+s.est[k][0]) && Number.isFinite(+s.est[k][1]) ? ` (${nf(s.est[k][0], d)}–${nf(s.est[k][1], d)}${u || ""})` : "";
  const soilInfo = F => window.RADICE_MODULI ? RADICE_MODULI.calcSuolo(F, RADICE_MODULI.fieldData(F.id).suolo) : null;

  /*GUIDA-INIZIO (testato da materiali/test_assistente_guida_js.py: solo testi fissi, nessun dato del terreno)*/
  const goA = (p, n) => `<a href="#${p}" data-go="${p}">${n}</a>`;
  const pagine = () => `<p><b>Le 5 pagine, in ordine:</b></p><ul><li>${goA("dove", "Dove")}: mappa e dati del punto.</li><li>${goA("terreno", "Terreno")}: suolo e interventi.</li><li>${goA("progetta", "Progetta")}: pianta con aiuole e alberi.</li><li>${goA("prevedi", "Prevedi")}: raccolto, acqua, clima, con la fascia.</li><li>${goA("costi", "Costi")}: spese e ricavi, con la fascia.</li></ul>` + note("Dimmi cosa cerchi (es. «dove vedo i costi?») e ti indico la pagina. In cima a ogni pagina c'è «Come si legge e come si cambia».");
  function guida(t) {
    const chi = /come (si )?(legg|interpret|uso|usa|funzion)|che cos.?e\b|cosa (vuol dire|significa|sono|indica|rappresent)|che (cosa )?(vuol dire|significa|sono|indica)|spieg|dove (vedo|trovo|si vede|si trova|sono|posso vedere)|come (cambio|modifico|correggo|sposto|aggiungo|tolgo|elimino|disegno|inserisco|scelgo|imposto)|posso (cambiare|modificare|correggere|inserire)/.test(t);
    if (!chi) return "";
    if (/come (cambio|modifico|correggo|sposto|aggiungo|tolgo|elimino|disegno|inserisco|scelgo|imposto)|posso (cambiare|modificare|correggere|inserire)/.test(t))
      return `<p><b>Come cambiare i dati:</b></p><ul>`
        + `<li><b>Il punto o il terreno:</b> in ${goA("dove", "Dove")} tocca la mappa; «Aggiungi un terreno qui» lo salva, «Sposta qui» sposta quello scelto.</li>`
        + `<li><b>Il suolo:</b> in ${goA("terreno", "Terreno")} premi «Stima il suolo da questo punto», oppure tocca il triangolo della tessitura o muovi i cursori. Se hai un'analisi vera, scrivi i valori e spunta «Sono dati della mia analisi».</li>`
        + `<li><b>Le colture e gli alberi:</b> in ${goA("progetta", "Progetta")} scegli l'elemento nella lista e disegnalo sulla pianta; «Seleziona» lo sposta o lo modifica, «Gomma» lo toglie.</li>`
        + `<li><b>I prezzi:</b> in ${goA("costi", "Costi")} scrivi i tuoi nella tabella «I tuoi prezzi»: diventano «tuo dato» e il margine su quelle voci si azzera.</li>`
        + `<li><b>I raccolti, le annate e le temperature:</b> in ${goA("prevedi", "Prevedi")} scegli annata, temperature e anno; in «Sperimenta» inserisci i tuoi raccolti reali.</li></ul>`
        + note("Ogni cambio si vede subito nelle altre pagine: il progetto, i costi e le previsioni seguono il terreno.");
    if (/dove (vedo|trovo|si vede|si trova|sono|posso vedere)/.test(t)) {
      const L = [];
      if (/costo|costi|spes|prezz|euro|investiment|margine/.test(t)) L.push(`i costi e la loro fascia «da–a» sono in ${goA("costi", "Costi")}`);
      if (/raccolt|res[ae]\b|produz|acqua|irrig|clima|temperatur|gelat|annat|fascia|intervall|previsio/.test(t)) L.push(`il raccolto atteso, l'acqua e le annate (con la fascia «tra A e B») sono in ${goA("prevedi", "Prevedi")}`);
      if (/suol|\bph\b|argill|sabb|limo|tessitur|sostanza|analisi|interventi/.test(t)) L.push(`il suolo e «Cosa conviene fare» sono in ${goA("terreno", "Terreno")}`);
      if (/aiuol|alber|coltur|pianta|disegn|struttur|compost|cisterna/.test(t)) L.push(`le aiuole, gli alberi e le strutture sono in ${goA("progetta", "Progetta")}`);
      if (/mappa|quota|pendenz|esposizion|sole|punto|altezza|territorio/.test(t)) L.push(`la mappa e i dati del punto (quota, pendenza, esposizione, sole) sono in ${goA("dove", "Dove")}`);
      if (/pallin|bollin|fonte|font|segnaposto|affidab/.test(t)) L.push(`il pallino accanto a ogni numero dice quanto fidarsi; il riepilogo è in «Qualità dei dati»`);
      if (L.length) return `<p><b>Dove lo vedi:</b></p><ul>${L.map(x => `<li>${x}</li>`).join("")}</ul>` + note("Ogni pagina ha in cima il riquadro «Come si legge e come si cambia».");
      return pagine();
    }
    if (/pallin|bollin|triangol|quadrat|simbol|rombo|segnaposto|affidab|colori?\b/.test(t)) {
      const tri = /triangol/.test(t) ? `<p>Attenzione: in ${goA("terreno", "Terreno")} il «triangolo» grande è quello della tessitura del suolo (si tocca per scegliere sabbia, limo, argilla). Il triangolino giallo accanto ai numeri è un'altra cosa: un'ipotesi.</p>` : "";
      return tri + `<p><b>Il simbolo accanto a ogni numero dice quanto fidarti:</b></p><ul>`
        + `<li>${chip("fonte")} <b>da fonte</b>: preso da una fonte citata.</li>`
        + `<li>${chip("calc")} <b>calcolato</b>: da dati di fonte con un metodo dichiarato.</li>`
        + `<li>${chip("tuo")} <b>tuo dato</b>: l'hai inserito tu.</li>`
        + `<li>${chip("stima")} <b>stima da archivio</b>: stimato dal punto sulla mappa, con una fascia.</li>`
        + `<li>${chip("ipotesi")} <b>ipotesi</b> (triangolo giallo): assunzione dichiarata, da sostituire con dati.</li>`
        + `<li>${chip("seg")} <b>segnaposto</b> (quadratino giallo tratteggiato): numero provvisorio per provare l'app, non usarlo per decidere.</li>`
        + `<li>${chip("verif")} <b>da ricontrollare</b> e ${chip("eredit")} <b>ereditato</b> (la varietà usa il valore della specie).</li></ul>`
        + note("Passa il dito (o il mouse) sul simbolo per leggerne il nome.");
    }
    if (/fascia|intervall|tra .+ e |da.?a\b|stima di mezzo|numero grande|forchetta/.test(t))
      return `<p><b>Come leggere «tra A e B»:</b> il numero grande è la stima di mezzo; la fascia «tra A e B» è l'intervallo in cui è ragionevole aspettarsi il risultato, <b>non una promessa</b>. Più è larga, meno i dati sono certi.</p>`
        + `<p>La fascia unisce annata sfavorevole e favorevole, gli intervalli delle fonti e, se hai stimato il suolo dal punto, l'incertezza del suolo. Si restringe se inserisci dati tuoi: l'analisi del suolo in ${goA("terreno", "Terreno")}, i prezzi in ${goA("costi", "Costi")}, i raccolti reali in ${goA("prevedi", "Prevedi")} → Sperimenta.</p>`
        + note("Una fascia con forchetta ipotetica (triangolo giallo) vale meno di una che viene da una fonte.");
    if (/come (si )?(uso|usa|funzion)|spieg/.test(t)) return pagine();
    return "";
  }
  /*GUIDA-FINE*/

  /* ---------- risposte ---------- */
  const A = {};
  A.aiuto = () => `<p>Posso rispondere, per il terreno attivo, su: <b>cosa coltivare</b>, <b>cosa fare questo mese</b>, <b>come ottimizzare tutto</b>, <b>quanto raccolgo</b>, <b>acqua</b>, <b>costi</b>, <b>rischi</b>, <b>suolo e cosa migliorare</b>, <b>clima</b>, <b>di quali numeri fidarmi</b>, <b>come leggere la fascia e i simboli</b>, <b>come cambiare i dati</b>, <b>dove vedere</b> una cosa, oppure su una coltura (es. «pomodoro», «ciliegio»).</p>`;
  A.coltivare = F => {
    const L = suited(F), ok = L.filter(x => x.ok), no = L.filter(x => !x.ok), T = TERR[F.terr].n, sb = phBand(F);
    const nm = a => a.map(x => x.s.n.toLowerCase()).join(", ");
    const orto = ok.filter(x => !x.s.par.yt), alb = ok.filter(x => x.s.par.yt);
    return `<p>A <b>${E(T)}</b> reggono bene il clima e il pH del terreno <b>${ok.length}</b> colture su ${L.length}:</p>`
      + (orto.length ? `<p>${E(nm(orto))}.</p>` : "")
      + (alb.length ? `<p><b>Alberi e arbusti:</b> ${E(nm(alb))}.</p>` : "")
      + (no.length ? `<p><b>Da evitare o proteggere</b> (${no.length}):</p><ul>${no.slice(0, 8).map(x => `<li>${E(x.s.n)}: ${E(x.why.join("; "))}</li>`).join("")}</ul>` : "")
      + note(`Verifica fatta su temperatura minima, ore di freddo e pH.${sb ? ` Il confronto usa il pH centrale (${nf(effPh(F), 1)}); la fascia stimata da SoilGrids è ${nf(sb[0], 1)}–${nf(sb[1], 1)}, quindi un'analisi vera restringe l'incertezza.` : ""} Le soglie di molte colture sono ancora segnaposto: vedi «Di quali numeri mi fido?».`);
  };
  A.raccolto = F => {
    if (!F.beds.length && !F.trees.length) return "<p>Su questo terreno non hai ancora messo aiuole o alberi: vai in <a href='#progetta' data-go='progetta'>Progetta</a> e il raccolto si calcola da solo.</p>";
    const Y = annate(F), m = Y.media, lo = Math.min(Y.sfav.lo, m.lo, Y.fav.lo), hi = Math.max(Y.sfav.hi, m.hi, Y.fav.hi), c = m.kg;
    const rows = m.rows.map((r, i) => {
      const s = Y.sfav.rows[i] || r, f = Y.fav.rows[i] || r;
      return Object.assign({}, r, { loA: Math.min(s.lo, r.lo, f.lo), hiA: Math.max(s.hi, r.hi, f.hi) });
    });
    const top = rows.sort((a, b) => b.kg - a.kg).slice(0, 4);
    const extra = [];
    if (m.tPm) extra.push(`l'incertezza di quota (±${nf(m.tPm, 1)} °C${m.nTBand ? `, allarga ${m.nTBand} colture` : ""})`);
    if (m.sPh) extra.push(`la fascia pH del suolo stimato (${nf(m.sPh[0], 1)}–${nf(m.sPh[1], 1)}${m.nSBand ? `, allarga ${m.nSBand} colture` : ""})`);
    if (m.nCBand) extra.push(`quota e suolo insieme (+${m.nCBand})`);
    const spObs = window.RADICE_MODULI ? RADICE_MODULI.calcPlausibilita(F, m, RADICE_MODULI.fieldData(F.id), S.opt).withObsCount : 0;
    const spNote = spObs > 0
      ? `Hai già registrato raccolti reali per ${spObs} coltur${spObs === 1 ? "a" : "e"} in «Prevedi → Sperimenta»: nel blocco «Metodo M1» l'intervallo è già aggiornato con i tuoi dati.`
      : "In «Prevedi → Sperimenta», inserendo i tuoi raccolti reali l'intervallo si restringe.";
    return `<p>Raccolto stimato all'anno ${S.opt.year}: <b>${kg(c)}</b>, probabile tra <b>${kg(lo)}</b> e <b>${kg(hi)}</b>.</p>`
      + `<ul>${top.map(r => `<li>${E(r.label)}: ${kg(r.kg)} (${kg(r.loA)}–${kg(r.hiA)}) ${chip(r.yLv || "seg")}</li>`).join("")}</ul>`
      + note(`L'intervallo unisce annata sfavorevole/favorevole, intervalli delle fonti (${m.nRangeFonte}/${m.rows.length} colture con intervallo da fonte, le altre con forchetta ipotetica)${extra.length ? " e " + extra.join(", ") : ""}. ${spNote}`);
  };
  A.acqua = F => {
    const Y = annate(F), a = Y.media;
    if (!a.waterTot) return "<p>Con la progettazione attuale non risulta acqua da irrigare (o non hai colture irrigate).</p>";
    const wEnv = window.RADICE_MODULI ? RADICE_MODULI.calcPlausibilita(F, a, RADICE_MODULI.fieldData(F.id)).waterEnv : null;
    const hasEnv = !!(wEnv && wEnv.allAvailable);
    const wLo = hasEnv ? wEnv.minM3 : Math.min(Y.fav.waterTot, a.waterTot, Y.sfav.waterTot);
    const wHi = hasEnv ? wEnv.maxM3 : Math.max(Y.fav.waterTot, a.waterTot, Y.sfav.waterTot);
    const peak = a.water.indexOf(Math.max(...a.water));
    const cs = soilInfo(F), awc = cs && cs.awcMm
      ? `<p>Acqua utile trattenuta dal suolo (primi ${nf(cs.rootCm)} cm): circa <b>${nf(cs.awcMm[0])}–${nf(cs.awcMm[1])} mm</b> ${chip("calc")}${cs.awcEstWidened ? ` (con fascia SoilGrids: <b>${nf(cs.awcEstMm[0])}–${nf(cs.awcEstMm[1])} mm</b>)` : ""}.</p>`
      : "";
    return `<p>Acqua d'irrigazione: circa <b>${nf(a.waterTot, 1)} m³</b> all'anno, probabile tra <b>${nf(wLo, 1)}</b> (anno umido) e <b>${nf(wHi, 1)} m³</b> (anno secco)${hasEnv ? " " + chip("calc") : ""}.</p><p>Il mese di punta è <b>${MNL[peak]}</b> (${nf(a.water[peak], 1)} m³).</p>`
      + awc
      + (a.manoTot > 0 ? `<p>${nf(a.manoTot, 1)} m³ vanno a mano: sono ore di lavoro in più.</p>` : "")
      + note(`Calcolo da evapotraspirazione (Hargreaves), pioggia mensile e coefficienti colturali FAO-56${hasEnv ? ", con scostamenti umido–secco ARPA/ARPAL" : ""}. Le serie climatiche di partenza dei 3 terreni sono ancora da ricontrollare.`);
  };
  A.costi = F => {
    const R = forecast(F, S.opt), it = costItems(F, R), invL = it.filter(i => i.g === "inv"), annL = it.filter(i => i.g === "ann");
    const inv = sum(invL.map(i => i.tot)), invLo = sum(invL.map(i => i.totLo)), invHi = sum(invL.map(i => i.totHi));
    const ann = sum(annL.map(i => i.tot)), annLo = sum(annL.map(i => i.totLo)), annHi = sum(annL.map(i => i.totHi));
    const ver = it.filter(i => i.lv === "fonte" || i.lv === "calc").length, tuo = it.filter(i => i.lv === "tuo").length, seg = it.filter(i => i.lv === "seg").length;
    const cm = typeof costMarginVal === "function" ? costMarginVal() : 20;
    const invRng = Math.round(invLo) !== Math.round(invHi) ? ` (fascia <b>${nf(invLo)}–${nf(invHi)} €</b>)` : "";
    const annRng = Math.round(annLo) !== Math.round(annHi) ? ` (fascia <b>${nf(annLo)}–${nf(annHi)} €</b>)` : "";
    return `<p>Investimento iniziale: <b>${nf(inv)} €</b>${invRng}. Spese ricorrenti: <b>${nf(ann)} €</b>/anno${annRng}.</p><p>Dei ${it.length} prezzi usati: <b>${ver}</b> da fonte, <b>${tuo}</b> inseriti da te, <b>${seg}</b> segnaposto${seg ? " " + chip("seg") : ""}.</p>`
      + note(`Sui prezzi segnaposto è applicato un margine prudenziale di ±${cm}% (modificabile in <a href="#costi" data-go="costi">Costi</a>); sull'acqua entra anche l'intervallo umido–secco. Inserendo i tuoi preventivi i prezzi diventano «tuo dato» e il margine si azzera su quelle voci.`);
  };
  A.rischi = F => {
    const R = forecast(F, S.opt), L = risksOf(F, R, S.opt).filter(r => r.lv !== "ok");
    if (!L.length) return "<p>Con questa progettazione non vedo rischi rilevanti.</p>";
    return `<p>I rischi più importanti per <b>${E(F.name)}</b>:</p><ul>${L.slice(0, 5).map(r => `<li><b>${E(r.t)}</b> (${E(r.lv)}): ${E(r.d)}</li>`).join("")}</ul>` + note((L.length > 5 ? `Altri ${L.length - 5} in «Prevedi». ` : "") + "Molti sono ipotesi, non misure.");
  };
  A.suolo = F => {
    const s = F.soil, cl = texClass(s.sand, s.silt, s.clay), L = recs(F).filter(r => r.st === "cons"), cs = soilInfo(F);
    const texDet = s.lv === "stima" && s.est
      ? ` (sabbia ${nf(s.sand)}%${estBand(s, "sand", 0, "%")}, argilla ${nf(s.clay)}%${estBand(s, "clay", 0, "%")}, limo ${nf(s.silt)}%${estBand(s, "silt", 0, "%")})`
      : "";
    const awc = cs && cs.awcMm
      ? `<p>Acqua utile trattenuta nei primi ${nf(cs.rootCm)} cm: <b>${nf(cs.awcMm[0])}–${nf(cs.awcMm[1])} mm</b> ${chip("calc")}${cs.awcEstWidened ? ` (con fascia SoilGrids: <b>${nf(cs.awcEstMm[0])}–${nf(cs.awcEstMm[1])} mm</b>)` : ""}.</p>`
      : "";
    return `<p>Suolo di <b>${E(F.name)}</b>: ${E(TEX[cl] || cl)}${E(texDet)}, pH ${nf(s.ph, 1)}${E(estBand(s, "ph", 1))}, sostanza organica ${nf(s.so, 1)}%${E(estBand(s, "so", 1, "%"))}, profondità utile ${nf(s.depth)} cm, drenaggio ${E(s.drain)} ${chip(s.lv || "seg")}.</p>`
      + awc
      + (L.length ? `<p><b>Cosa conviene fare:</b></p><ul>${L.slice(0, 5).map(r => `<li><b>${E(ACT[r.id].n)}</b>: ${E(r.why[0])}</li>`).join("")}</ul>` : "<p>Non vedo interventi urgenti.</p>")
      + note(s.lv === "tuo" ? "Dati tuoi (modificabili in <a href='#terreno' data-go='terreno'>Terreno</a>)." : s.lv === "stima" ? "Stima dall'archivio SoilGrids (fascia 5°–95° percentile): il pH stimato entra già nell'intervallo del raccolto in «Prevedi» e sabbia/argilla allargano l'acqua trattenuta (AWC). In <a href='#terreno' data-go='terreno'>Terreno</a> puoi inserire un'analisi vera per restringere l'incertezza." : "I valori del suolo sono stimati: in <a href='#terreno' data-go='terreno'>Terreno</a> puoi inserire i risultati di un'analisi vera per restringere l'incertezza.");
  };
  A.clima = F => {
    const C = climateOf(F.terr, 0, F.e), T = TERR[F.terr].n, mt = sum(C.t) / 12, pr = sum(C.p);
    const scS = window.RADICE_SCENARI ? RADICE_SCENARI.getScenario(F.terr, "secco") : null;
    const scU = window.RADICE_SCENARI ? RADICE_SCENARI.getScenario(F.terr, "umido") : null;
    const scTxt = scS && scU && scS.available && scU.available
      ? ` (tra <b>${nf(pr * scS.rainFactor)}</b> mm in anno secco e <b>${nf(pr * scU.rainFactor)}</b> mm in anno umido${scS.dTFromSource ? `; anno secco +${nf(scS.dT, 1)} °C` : ""})`
      : "";
    return `<p><b>${E(T)}</b>: temperatura media ${nf(mt, 1)} °C, pioggia ${nf(pr)} mm all'anno${scTxt}, ore di freddo (nov–feb) ~${nf(C.chillTot)}.</p><p>Ultima gelata probabile a ${C.last >= 0 ? MNL[C.last] : "—"}, prima in ${C.first < 12 ? MNL[C.first] : "—"}.</p>`
      + (q => q ? `<p>Le temperature sono adattate alla quota del terreno${q.zF != null ? ` (${nf(q.zF)} m)` : ""}: ${nf(q.dT, 1)} °C rispetto alla serie di partenza, probabile tra ${nf(q.lo, 1)} e ${nf(q.hi, 1)} °C ${chip("calc")}. La pioggia non è corretta per la quota. Se sposti il terreno sulla mappa, il valore si ricalcola.</p>` : "")(corrOf(F))
      + note("Le serie mensili sono da ricontrollare " + chip("verif") + "; gli scostamenti secco/umido vengono da ARPA/ARPAL " + chip("calc") + "; la minima assoluta è una stima.");
  };
  A.tempo = F => {
    const R = forecast(F, S.opt);
    return `<p>Lavoro stimato: <b>${nf(R.hours)} ore</b> all'anno, probabile tra <b>${nf(R.hours * .75)}</b> e <b>${nf(R.hours * 1.25)}</b> ${chip("ipotesi")}; punta di ${nf(R.peak, 1)} ore/settimana. Tu ne hai ${nf(F.hoursWeek)} a disposizione.</p>` + (R.over ? `<p>In ${R.over} settimane servono più ore di quelle che hai.</p>` : "<p>Ci stai dentro tutte le settimane.</p>") + note("Le ore per coltura sono segnaposto: la fascia ±25% è un'ipotesi, non una misura.");
  };
  A.mese = F => {
    if (!F.beds.length && !F.trees.length) return A.raccolto(F);
    const Y = annate(F), R = Y.media, m = new Date().getMonth() + 1, mn = MNL[m - 1], C = R.C;
    const nm = a => [...new Set(a.map(r => r.label))].join(", ");
    const bed = R.rows.filter(r => r.k === "bed" && r.cyc && !r.per);
    const semina = bed.filter(r => r.cyc[0] === m), campo = bed.filter(r => r.cyc[0] !== m && inM(r.cyc, m)), racc = R.rows.filter(r => r.kg > 0 && r.hv && inM(r.hv, m));
    const w = R.water[m - 1], wLo = Math.min(Y.fav.water[m - 1], w, Y.sfav.water[m - 1]), wHi = Math.max(Y.fav.water[m - 1], w, Y.sfav.water[m - 1]), fr = C.frost[m - 1];
    const L = [];
    if (semina.length) L.push(`<li><b>Seminare o trapiantare:</b> ${E(nm(semina))}.</li>`);
    if (racc.length) L.push(`<li><b>Raccogliere:</b> ${E(nm(racc))}.</li>`);
    if (campo.length) L.push(`<li><b>Già in campo (da seguire):</b> ${E(nm(campo))}.</li>`);
    if (wHi > 0.005) L.push(`<li><b>Acqua da dare:</b> circa ${nf(w, 1)} m³, tra ${nf(wLo, 1)} e ${nf(wHi, 1)} m³ a seconda dell'annata.</li>`);
    if (fr >= .1) L.push(`<li><b>Gelo:</b> a ${E(TERR[F.terr].n)} circa il ${nf(fr * 100)}% delle notti di ${E(mn)} va sotto zero (stima): proteggi le colture sensibili.</li>`);
    return `<p>A <b>${E(mn)}</b> su <b>${E(F.name)}</b>:</p>` + (L.length ? `<ul>${L.join("")}</ul>` : "<p>Con il progetto attuale non c'è nulla di particolare da fare questo mese.</p>")
      + note("Mesi di semina e raccolta dalle schede delle colture, acqua dalla previsione di «Prevedi»: tanti di questi numeri sono ancora segnaposto " + chip("seg") + ". Alberi: la potatura e i trattamenti non sono ancora calcolati.");
  };
  const fmtR = r => r.map(x => nf(x, Math.abs(x) < 10 && x % 1 ? (Math.round(Math.abs(x) * 100) % 10 ? 2 : 1) : 0)).join("–");
  A.fiducia = () => {
    const c = levelCounts(), tot = sum(Object.values(c)), ok = c.fonte + c.calc + c.tuo, F = FO(), n = Object.keys(F).length;
    const rng = [...new Set(Object.entries(F).filter(([k, v]) => v.range && /\.(y|yt)$/.test(k)).map(([k]) => k.split(".")[0]))].map(id => SP[id] ? SP[id].n.toLowerCase() : id).sort();
    const cst = Object.keys(F).filter(k => k.startsWith("costi.")).map(k => UC[k.slice(6)] ? UC[k.slice(6)].n.toLowerCase() : k.slice(6)).sort();
    return `<p>Su ${nf(tot)} numeri del catalogo, <b>${nf(ok)}</b> (${nf(ok / tot * 100)}%) hanno una fonte o un tuo dato; <b>${nf(c.seg)}</b> sono ancora segnaposto ${chip("seg")}.</p><p>Le fonti verificate sono ${nf(n)}. Rese con intervallo di fonte (${rng.length}): ${E(rng.join(", ") || "nessuna")}.${cst.length ? ` Costi da fonte (${cst.length}): ${E(cst.join(", "))}.` : ""}</p>`
      + note("Dove vedi il pallino «segnaposto» il numero serve solo a provare l'app. Il dettaglio è in «Qualità dei dati».");
  };
  A.ottimizza = F => {
    const R = forecast(F, S.opt), pts = [];
    if (F.soil.lv !== "tuo") {
      const an = FO()["costi.analisi"], anTxt = an && an.verificato && Array.isArray(an.range) ? ` (${nf(an.range[0])}–${nf(an.range[1])} € in Piemonte)` : "";
      const stDet = F.soil.lv === "stima" && F.soil.est
        ? `oggi è una stima da archivio con fascia larga${estBand(F.soil, "ph", 1) ? `, pH${estBand(F.soil, "ph", 1)}` : ""}${estBand(F.soil, "clay", 0, "%") ? `, argilla${estBand(F.soil, "clay", 0, "%")}` : ""}`
        : "oggi il suolo è stimato";
      pts.push(`<b>Suolo:</b> fai un'analisi reale${E(anTxt)} e inseriscila in <a href="#terreno" data-go="terreno">Terreno</a> (${E(stDet)}).`);
    }
    recs(F).filter(r => r.st === "cons").slice(0, 2).forEach(r => pts.push(`<b>Suolo (${E(ACT[r.id].n)}):</b> ${E(r.why[0])}`));
    if (R.manoTot > 0) pts.push(`<b>Acqua:</b> ${nf(R.manoTot, 1)} m³ sono dati a mano; passare a goccia (efficienza 90% FAO) taglia acqua e ore di lavoro.`);
    const noMulch = F.beds.filter(b => !b.mulch || b.mulch === "none").length;
    if (noMulch > 0) pts.push(`<b>Acqua e suolo:</b> ${noMulch} aiuol${noMulch === 1 ? "a" : "e"} senza pacciamatura (coprire riduce evaporazione ed erbe).`);
    if (!F.structs.some(st => st.type === "cisterna") && R.waterTot > 0) pts.push(`<b>Acqua piovana:</b> valuta una cisterna in <a href="#progetta" data-go="progetta">Progetta</a> (calcolo in Prevedi).`);
    projectChecks(F).filter(c => c.lv === "alto" || c.lv === "medio").slice(0, 3).forEach(c => pts.push(`<b>Colture:</b> ${E(c.t)}.`));
    if (!F.structs.some(st => st.type === "compost") && (F.beds.length || F.trees.length)) pts.push(`<b>Scarti:</b> aggiungi una compostiera per chiudere il ciclo degli scarti (calcolo C:N in <a href="#prevedi" data-go="prevedi">Prevedi</a>).`);
    if (R.over > 0) pts.push(`<b>Tempo:</b> in ${R.over} settimane superi le tue ${nf(F.hoursWeek)} h/settimana (picco ${nf(R.peak, 1)} h).`);
    if (!pts.length) return `<p>Il progetto di <b>${E(F.name)}</b> non ha criticità urgenti sui controlli automatici.</p>` + note("Inserisci i tuoi prezzi reali in <a href='#costi' data-go='costi'>Costi</a> e i tuoi raccolti in <a href='#prevedi' data-go='prevedi'>Prevedi → Sperimenta</a> per restringere gli intervalli.");
    return `<p>Azioni concrete per ottimizzare <b>${E(F.name)}</b> (suolo, acqua, colture, scarti, tempo):</p><ul>${pts.slice(0, 6).map(x => `<li>${x}</li>`).join("")}</ul>`
      + note("Basato sui dati attuali del terreno e del progetto. Verifica sempre i pallini «segnaposto» prima di decidere.");
  };
  A.specie = (F, s) => {
    const P = k => s.par[k], f = k => FO()[s.id + "." + k], row = (lab, v, k) => `<li>${lab}: <b>${v}</b> ${chip(srcLv(s.id + "." + k))}${f(k) && f(k).range ? ` <span class="as-n">(${f(k).range_tipo === "parziale" ? "fonte parziale" : "fonte"}: ${E(fmtR(f(k).range))})</span>` : ""}</li>`;
    const L = [];
    if (P("cyc")) L.push(`<li>In campo: <b>${E(MNL[P("cyc")[0] - 1])} – ${E(MNL[P("cyc")[1] - 1])}</b>, raccolta ${E(MNL[P("hv")[0] - 1])} – ${E(MNL[P("hv")[1] - 1])}</li>`);
    if (P("y")) L.push(row("Resa", nf(P("y"), P("y") < 0.01 ? 4 : 2) + " kg/m²", "y"));
    if (P("yt")) L.push(row("Resa a regime", nf(P("yt"), P("yt") < 10 ? (Math.round(P("yt") * 100) % 10 ? 2 : 1) : 0) + " kg/pianta", "yt"));
    if (P("bear") && P("yt")) L.push(row("Primo raccolto", "anno " + nf(P("bear")), "bear"));
    if (P("H") && P("D")) L.push(`<li>Taglia a regime: <b>${nf(P("H"), 1)} m H × ${nf(P("D"), 1)} m chioma</b> ${chip(srcLv(s.id + ".H"))}</li>`);
    if (P("ph")) L.push(row("pH ideale", nf(P("ph")[0], 1) + "–" + nf(P("ph")[1], 1), "ph"));
    const dep = f("profondita_cm");
    if (dep && dep.valore != null) L.push(`<li>Profondità radici: <b>≥ ${nf(dep.valore)} cm</b> ${chip(dep.lv || "calc")}${dep.range ? ` <span class="as-n">(fonte: ${E(fmtR(dep.range))} cm)</span>` : ""}</li>`);
    if (P("tmin") != null) L.push(row("Temperatura minima tollerata", nf(P("tmin"), 1) + " °C", "tmin"));
    if (P("ch")) L.push(row("Ore di freddo", nf(P("ch")), "ch"));
    const fit = suited(F).find(x => x.s.id === s.id), T = TERR[F.terr].n, sb = phBand(F), rPh = P("ph");
    const phWide = sb && rPh && (sb[0] < rPh[0] - .3 || sb[1] > rPh[1] + .3)
      ? ` (attenzione: la fascia del pH stimato ${nf(sb[0], 1)}–${nf(sb[1], 1)} esce dall'ideale ${nf(rPh[0], 1)}–${nf(rPh[1], 1)}, quindi la resa in «Prevedi» ha una fascia più larga senza analisi)`
      : "";
    return `<p><b>${E(s.n)}</b> <i>${E(s.lat)}</i></p><ul>${L.join("")}</ul><p>A <b>${E(T)}</b>: ${fit.ok ? "il clima e il pH vanno bene" : "attenzione, " + E(fit.why.join("; "))}${E(phWide)}.</p>` + note("Il pallino dice quanto fidarti di ogni numero.");
  };

  function risposta(q) {
    const F = curF(), t = norm(String(q).replace(/\bper(?:ò|ò)/gi, "ma"));
    const gd = guida(t); if (gd) return gd;   // come si legge / dove si vede / come si cambia: valgono anche senza terreno
    if (!F) return "<p>Prima aggiungi un terreno in <a href='#dove' data-go='dove'>Dove</a>: poi posso rispondere.</p>";
    // nome coltura a parola intera, con plurale (pomodoro/pomodori); le parole corte restano esatte (così «mais» non scatta su «mai»)
    const rxSp = n => { const w = norm(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").split(/\s+/), l = w.pop(); return new RegExp("\\b" + w.concat(l.length >= 6 ? l.slice(0, -1) + "[aeio]" : l).join("\\s+") + "\\b") };
    const sp = Object.values(SP).filter(s => rxSp(s.n).test(t)).sort((a, b) => b.n.length - a.n.length)[0];
    if (sp) return A.specie(F, sp);
    const has = re => re.test(t);
    if (has(/fid|fonte|font|verific|segnaposto|affidab|quanto.*(sicur|preciso)|intervall/)) return A.fiducia();
    if (has(/ottimizz|miglior.*(progett|ort|camp|raccolt)|ridur.*(acqu|cost|spre)|dove interven/)) return A.ottimizza(F);
    if (has(/risch|problem|gelat|malatt|pericol|animal|cinghial/)) return A.rischi(F);
    if (has(/cost|spes|euro|prezz|invest|soldi|budget/)) return A.costi(F);
    if (has(/acqua|irrig|piogg|innaff/)) return A.acqua(F);
    if (has(/questo mese|mese corrente|adesso|in questo periodo|da fare|stagione|quando (semin|pian|met)/)) return A.mese(F);
    if (has(/rend|racc|produc|produz|kg|quanto (rende|produ)/)) return A.raccolto(F);
    if (has(/che tempo|com.?e il tempo|meteo|clima|temperatur|freddo|caldo|gelo/)) return A.clima(F);
    if (has(/\bore\b|tempo|lavor|settiman|fatic/)) return A.tempo(F);
    if (has(/terren|suol|\bph\b|argill|sabb|compost|miglior|concim|sassi/)) return A.suolo(F);
    if (has(/colt|pianta|semin|metto|adatt|conviene|cosa (posso|faccio)|consigl/)) return A.coltivare(F);
    return "<p>Non ho capito bene la domanda.</p>" + A.aiuto();
  }

  /* ---------- interfaccia ---------- */
  const SUG = ["Come ottimizzare tutto?", "Cosa posso coltivare qui?", "Cosa faccio questo mese?", "Quanto raccolgo?", "Quanta acqua serve?", "Quanto costa?", "Che clima c'è?", "Quali sono i rischi?", "Cosa migliorare nel suolo?", "Di quali numeri mi fido?", "Come leggo la fascia?", "Cosa significano i simboli?", "Come cambio i dati?", "Dove vedo i costi?"];
  const CSS = `.as-fab{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:28;min-height:48px;padding:0 18px;border:0;border-radius:24px;background:var(--forest);color:var(--on-forest);font:600 15px var(--f-d);box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}
.as-p{position:fixed;z-index:31;right:0;bottom:0;left:0;max-width:520px;margin:0 0 0 auto;height:min(78vh,640px);display:flex;flex-direction:column;background:var(--sheet);color:var(--ink);border:1px solid var(--rule);border-radius:14px 14px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.25);padding-bottom:env(safe-area-inset-bottom,0px)}
.as-p[hidden]{display:none}.as-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-bottom:1px solid var(--rule)}.as-h b{font:700 15px var(--f-d);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.as-x{min-width:44px;min-height:44px;border:0;background:none;color:var(--ink);font-size:22px;cursor:pointer;flex:none}
.as-log{flex:1;overflow-y:auto;padding:10px 14px;display:flex;flex-direction:column;gap:8px}
.as-m{max-width:92%;padding:8px 12px;border-radius:12px;font-size:14px;line-height:1.4}.as-m p{margin:0 0 6px}.as-m ul{margin:0 0 6px;padding-left:18px}.as-m a{color:var(--lake)}
.as-u{align-self:flex-end;background:var(--forest);color:var(--on-forest)}.as-b{align-self:flex-start;background:var(--sheet-2);border:1px solid var(--rule-2)}
.as-n{color:var(--ink-2);font-size:12.5px}
.as-s{display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:thin;padding:6px 14px}.as-s button{flex:none;min-height:42px;padding:0 13px;border:1px solid var(--rule);border-radius:21px;background:var(--sheet);color:var(--ink);font-size:13px;cursor:pointer}
.as-f{display:flex;gap:8px;padding:8px 14px 10px}.as-f input{flex:1;min-height:44px;padding:0 12px;border:1px solid var(--rule);border-radius:10px;background:var(--sheet);color:var(--ink);font-size:16px}.as-f button{min-height:44px;padding:0 16px;border:0;border-radius:10px;background:var(--forest);color:var(--on-forest);font-weight:600;cursor:pointer}
@media(min-width:700px){.as-p{right:14px;bottom:70px;border-radius:14px}}
@media print{.as-fab,.as-p{display:none!important}}`;

  function mount() {
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    const fab = document.createElement("button"); fab.type = "button"; fab.className = "as-fab"; fab.id = "asFab"; fab.textContent = "Chiedi a Radice"; fab.setAttribute("aria-haspopup", "dialog");
    const p = document.createElement("section"); p.className = "as-p"; p.id = "asPanel"; p.hidden = true; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Assistente Radice");
    p.innerHTML = `<div class="as-h"><b id="asSub">Assistente</b><button type="button" class="as-x" id="asX" aria-label="Chiudi">×</button></div><div class="as-log" id="asLog" aria-live="polite"></div><div class="as-s" id="asSug"></div><form class="as-f" id="asForm"><input id="asIn" type="text" autocomplete="off" placeholder="Scrivi una domanda…" aria-label="Domanda"><button type="submit">Chiedi</button></form>`;
    document.body.appendChild(fab); document.body.appendChild(p);
    const log = p.querySelector("#asLog"), inp = p.querySelector("#asIn"), sub = p.querySelector("#asSub");
    p.querySelector("#asSug").innerHTML = SUG.map(s => `<button type="button">${E(s)}</button>`).join("");
    const add = (cls, html) => { const d = document.createElement("div"); d.className = "as-m " + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight };
    const F0 = () => { const F = curF(); return F ? E(F.name) + " · " + E(TERR[F.terr].n) : "nessun terreno" };
    const syncSub = () => { const F = curF(); sub.textContent = F ? "Assistente · " + F.name : "Assistente" };
    const ask = q => { q = q.trim(); if (!q) return; syncSub(); add("as-u", E(q)); let r; try { r = risposta(q) } catch (e) { r = "<p>Non riesco a rispondere a questa domanda con i dati attuali.</p>" } add("as-b", r); };
    const open = () => { syncSub(); p.hidden = false; fab.hidden = true; if (!log.children.length) add("as-b", `<p>Ciao! Rispondo sul terreno attivo (<b>${F0()}</b>) con i dati dell'app, anche offline. Non invio nulla fuori dal dispositivo.</p>` + A.aiuto()); if (window.innerWidth >= 700) inp.focus() };
    const close = () => { p.hidden = true; fab.hidden = false; fab.focus() };
    fab.addEventListener("click", open);
    p.querySelector("#asX").addEventListener("click", close);
    p.querySelector("#asForm").addEventListener("submit", ev => { ev.preventDefault(); ask(inp.value); inp.value = "" });
    p.querySelector("#asSug").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) ask(b.textContent) });
    p.addEventListener("click", ev => { const g = ev.target.closest("[data-go]"); if (g) { ev.preventDefault(); go(g.dataset.go); if (window.innerWidth < 700) close() } });
    document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !p.hidden) close() });
    window.RadiceAssistente = { chiedi: risposta };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
