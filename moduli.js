/* Radice 2.0 · Moduli C3 – Suolo preciso, Acqua piovana, Compost, Lombricompostaggio,
   Rotazioni multi-anno, Consociazione LER, Costo opportunità, Modalità «sperimenta»,
   Costi reali vs previsti (+ Export/Import JSON) e Vista d'insieme dei flussi.
   Script classico (compatibile con file:// e PWA, zero framework, zero build step).
   Regola d'oro: legge SOLO voci con verificato !== null da FONTI (fonti.js). Nessun numero agronomico fisso nel codice. */
window.RADICE_MODULI = (function () {
  "use strict";

  var STORE_KEY = "radice2-moduli-v1";
  var MAIN_KEY = "radice2-bozza-v1";
  var MN = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];

  /* ---------- utilità base ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function nf(x, d) {
    var dec = d == null ? 0 : d;
    return (Number.isFinite(+x) ? +x : 0).toLocaleString("it-IT", {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }

  function eur(x) {
    return "€ " + nf(Math.round(+x || 0), 0);
  }

  function clamp(x, a, b) {
    return Math.max(a, Math.min(b, x));
  }

  function sum(arr) {
    var t = 0;
    for (var i = 0; i < arr.length; i++) t += (+arr[i] || 0);
    return t;
  }

  function mid(v) {
    if (Array.isArray(v) && v.length >= 2) return ((+v[0] || 0) + (+v[1] || 0)) / 2;
    return Number.isFinite(+v) ? +v : null;
  }

  function uid() {
    return "m" + Math.random().toString(36).slice(2, 9);
  }

  function getSP() { return typeof SP === "object" && SP ? SP : {}; }
  function getCLIM() { return typeof CLIM === "object" && CLIM ? CLIM : {}; }
  function getFAMS() {
    return typeof FAMS !== "undefined" && Array.isArray(FAMS)
      ? FAMS
      : ["Solanaceae", "Fabaceae", "Brassicaceae", "Apiaceae", "Amaryllidaceae", "Asteraceae", "Cucurbitaceae", "Poaceae", "Lamiaceae", "Rosaceae", "Amaranthaceae", "Asparagaceae", "Polygonaceae", "Iridaceae"];
  }

  /* ---------- accesso rigoroso alle sole voci verificate di FONTI ---------- */
  function fe(key) {
    if (typeof FONTI !== "object" || !FONTI) return null;
    var f = FONTI[key];
    return f && f.verificato ? f : null;
  }

  function fv(key) {
    var f = fe(key);
    if (!f || f.valore === undefined || f.valore === null) return null;
    return f.valore;
  }

  function frange(key) {
    var f = fe(key);
    if (!f || !Array.isArray(f.range) || f.range.length < 2) return null;
    var lo = +f.range[0], hi = +f.range[1];
    return (Number.isFinite(lo) && Number.isFinite(hi) && lo <= hi) ? [lo, hi] : null;
  }

  function badge(key, fallbackLv, fallbackTip) {
    var f = fe(key);
    if (!f) {
      var k = fallbackLv || "seg";
      var label = k === "tuo" ? "Tuo dato" : k === "ipotesi" ? "Ipotesi" : k === "calc" ? "Calcolato" : "Segnaposto";
      var tip = label + (fallbackTip ? " · " + fallbackTip : " · dato non ancora verificato in FONTI");
      return '<i class="lv lv-' + k + '" title="' + esc(tip) + '" role="img" aria-label="' + esc(label) + '"></i>';
    }
    var lvKey = (f.lv === "fonte" || f.lv === "calc") ? f.lv : "fonte";
    var lvName = lvKey === "fonte" ? "Da fonte" : "Calcolato";
    var t = [lvName, f.ref, f.punto, "verificato il " + f.verificato].filter(Boolean).join(" · ");
    return '<i class="lv lv-' + lvKey + '" title="' + esc(t) + '" role="img" aria-label="' + esc(lvName) + '"></i>';
  }

  function tuoBadge(tip) {
    return '<i class="lv lv-tuo" title="' + esc("Tuo dato" + (tip ? " · " + tip : "")) + '" role="img" aria-label="Tuo dato"></i>';
  }

  function calcBadge(tip) {
    return '<i class="lv lv-calc" title="' + esc("Calcolato" + (tip ? " · " + tip : "")) + '" role="img" aria-label="Calcolato"></i>';
  }

  /* ---------- persistenza locale per i moduli C3 ---------- */
  function defaultFieldData() {
    return {
      scen: "medio",
      suolo: { rootCm: 30, percMmH: "", targetPh: "", schedaSp: "" },
      pioggia: { roofM2: 40, eventsMonth: 4, userLossPerc: 0 },
      compost: { scarti: 10, sfalci: 5, foglie: 8, paglia: 4, cippato: 2, volL: 200 },
      lombrico: { wormKg: 0.5, areaM2: 0.4, scrapsKgWeek: 1.5 },
      rotazioni: {},
      ler: { spA: "pomodoro", yA: 5, spB: "fagiolo", yB: 1, pureA: "", pureB: "" },
      oppPrices: {},
      sperimenta: [],
      costiReali: []
    };
  }

  var MSTATE = null;

  function loadStore() {
    if (MSTATE) return MSTATE;
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.v === 1 && parsed.byField && typeof parsed.byField === "object") {
          MSTATE = parsed;
          return MSTATE;
        }
      }
    } catch (e) {}
    MSTATE = { v: 1, byField: {} };
    return MSTATE;
  }

  function saveStore() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(loadStore()));
    } catch (e) {}
  }

  function fieldData(fid) {
    var st = loadStore();
    var id = fid || "_default";
    if (!st.byField[id] || typeof st.byField[id] !== "object") {
      st.byField[id] = defaultFieldData();
    }
    var d = st.byField[id];
    var def = defaultFieldData();
    if (!d.scen) d.scen = def.scen;
    if (!d.suolo) d.suolo = def.suolo;
    if (!d.pioggia) d.pioggia = def.pioggia;
    if (!d.compost) d.compost = def.compost;
    if (!d.lombrico) d.lombrico = def.lombrico;
    if (!d.rotazioni) d.rotazioni = {};
    if (!d.ler) d.ler = def.ler;
    if (!d.oppPrices) d.oppPrices = {};
    if (!Array.isArray(d.sperimenta)) d.sperimenta = [];
    if (!Array.isArray(d.costiReali)) d.costiReali = [];
    return d;
  }

  /* =========================================================================
     1 · SUOLO PRECISO (16 chiavi verificate suolo.*)
     ========================================================================= */
  function texKeyForAwc(sand, silt, clay) {
    if (clay >= 35) return "argilloso";
    if (sand >= 70 && clay < 15) return "sabbioso";
    if (sand >= 52 && clay < 20) return "franco_sabbioso";
    return "franco";
  }

  function soilEstAwcRange(F) {
    var s = F && F.soil;
    if (!s || s.lv !== "stima" || !s.est || !Array.isArray(s.est.sand) || !Array.isArray(s.est.clay)) return null;
    var sLo = +s.est.sand[0], sHi = +s.est.sand[1], cLo = +s.est.clay[0], cHi = +s.est.clay[1];
    if (!Number.isFinite(sLo) || !Number.isFinite(sHi) || !Number.isFinite(cLo) || !Number.isFinite(cHi)) return null;
    if (sLo < 0 || sHi > 100 || sLo > sHi || cLo < 0 || cHi > 100 || cLo > cHi || sLo + cLo > 100) return null;
    var keys = {};
    keys[texKeyForAwc(s.sand, s.silt, s.clay)] = true;
    if (cHi >= 35 && sLo + Math.max(cLo, 35) <= 100) keys.argilloso = true;
    if (sHi >= 70 && cLo < 15 && Math.max(sLo, 70) + cLo <= 100) keys.sabbioso = true;
    if ((sHi >= 52 && sLo < 70 && cLo < 20 && Math.max(sLo, 52) + cLo <= 100) ||
        (sHi >= 70 && cHi >= 15 && cLo < 20 && Math.max(sLo, 70) + Math.max(cLo, 15) <= 100)) keys.franco_sabbioso = true;
    if ((sLo < 52 && cLo < 35 && sLo + cLo <= 100) ||
        (sHi >= 52 && cHi >= 20 && cLo < 35 && Math.max(sLo, 52) + Math.max(cLo, 20) <= 100)) keys.franco = true;
    var lo = Infinity, hi = -Infinity, found = [];
    Object.keys(keys).forEach(function (k) {
      var r = fv("suolo.awc_" + k + "_mm_m");
      if (Array.isArray(r) && r.length >= 2) {
        lo = Math.min(lo, +r[0]);
        hi = Math.max(hi, +r[1]);
        found.push(k);
      }
    });
    return found.length && Number.isFinite(lo) && Number.isFinite(hi) ? { range: [lo, hi], keys: found } : null;
  }

  function soilEstPh(s) {
    if (!s || s.lv !== "stima" || !s.est || !Array.isArray(s.est.ph) || s.est.ph.length < 2) return null;
    var a = +s.est.ph[0], b = +s.est.ph[1];
    return Number.isFinite(a) && Number.isFinite(b) && a < b ? [a, b] : null;
  }

  function texKeyForAmend(sand, silt, clay) {
    if (clay >= 35) return "argilloso";
    if (sand >= 52 && clay < 20) return "sabbioso";
    return "franco";
  }

  function calcSuolo(F, opts) {
    var s = (F && F.soil) || { sand: 40, silt: 40, clay: 20, ph: 6.8, so: 2, depth: 50 };
    var o = opts || {};
    var rootCm = clamp(Number.isFinite(+o.rootCm) && +o.rootCm > 0 ? +o.rootCm : Math.min(s.depth || 30, 30), 5, 150);
    var rootM = rootCm / 100;

    var awcTex = texKeyForAwc(s.sand, s.silt, s.clay);
    var awcKey = "suolo.awc_" + awcTex + "_mm_m";
    var awcRange = fv(awcKey);
    var awcMm = Array.isArray(awcRange)
      ? [awcRange[0] * rootM, awcRange[1] * rootM]
      : null;
    var awcEst = soilEstAwcRange(F);
    var awcEstMm = awcEst ? [awcEst.range[0] * rootM, awcEst.range[1] * rootM] : null;
    var awcEstWidened = !!(awcEstMm && awcMm && (awcEstMm[0] < awcMm[0] - 0.5 || awcEstMm[1] > awcMm[1] + 0.5));
    var estPh = soilEstPh(s);

    var phOpt = fv("suolo.ph_orto_ottimale");
    var targetPh = Number.isFinite(+o.targetPh) && +o.targetPh >= 4 && +o.targetPh <= 8.5
      ? +o.targetPh
      : (Array.isArray(phOpt) ? phOpt[0] : null);

    var amendTex = texKeyForAmend(s.sand, s.silt, s.clay);
    var bedArea = F && Array.isArray(F.beds) ? sum(F.beds.map(function (b) { return (b.w || 0) * (b.l || 0); })) : 0;

    /* Calce (suoli acidi: fonte CSU dà dose per salto 5.5 -> 6.0 = 0.5 unità pH) */
    var calceKey = "suolo.calce_" + amendTex + "_55_60_g_m2";
    var calceBase = fv(calceKey);
    var somBoostPerc = fv("suolo.calce_som_maggiorazione_perc");
    var calce = null;
    if (calceBase != null && targetPh != null && s.ph < targetPh) {
      var deltaUp = targetPh - s.ph;
      var somBoost = (somBoostPerc != null && s.so >= 4) ? (1 + somBoostPerc / 100) : 1;
      var gM2Up = calceBase * (deltaUp / 0.5) * somBoost;
      calce = {
        key: calceKey,
        gM2: gM2Up,
        kgTot: (gM2Up * bedArea) / 1000,
        somBoostApplied: somBoost > 1,
        somBoostPerc: somBoostPerc,
        targetPh: targetPh
      };
    }

    /* Zolfo elementare (suoli alcalini > 7,5 senza calcare libero: fonte Clemson dà dose per salto 7.5 -> 6.5 = 1.0 unità pH) */
    var zolfoKey = "suolo.zolfo_" + amendTex + "_75_65_g_m2";
    var zolfoBase = fv(zolfoKey);
    var hasUserTarget = Number.isFinite(+o.targetPh) && +o.targetPh >= 4 && +o.targetPh <= 8.5;
    var zolfoTarget = hasUserTarget ? +o.targetPh : (Array.isArray(phOpt) ? phOpt[1] : null);
    var zolfo = null;
    if (zolfoBase != null && zolfoTarget != null && ((hasUserTarget && s.ph > zolfoTarget + 0.3) || (!hasUserTarget && s.ph > 7.5))) {
      var deltaDn = s.ph - zolfoTarget;
      var gM2Dn = zolfoBase * deltaDn;
      zolfo = {
        key: zolfoKey,
        gM2: gM2Dn,
        kgTot: (gM2Dn * bedArea) / 1000,
        targetPh: zolfoTarget
      };
    }

    /* Drenaggio da prova buca (mm/h) */
    var dScarso = fv("suolo.drenaggio_scarso_mm_h");
    var dOtt = fv("suolo.drenaggio_ottimale_mm_h");
    var dRap = fv("suolo.drenaggio_rapido_mm_h");
    var percVal = (o.percMmH !== "" && o.percMmH != null && Number.isFinite(+o.percMmH) && +o.percMmH >= 0) ? +o.percMmH : null;
    var drenaggio = null;
    if (percVal != null && dScarso != null && Array.isArray(dOtt) && dRap != null) {
      if (percVal < dScarso) {
        drenaggio = { stato: "Scarso (< " + nf(dScarso, 1) + " mm/h)", tag: "bad", key: "suolo.drenaggio_scarso_mm_h", consiglio: "Rischio ristagno: preferisci baulatura, bancali o scoline di drenaggio." };
      } else if (percVal <= dOtt[1]) {
        drenaggio = { stato: "Ottimale (" + nf(dOtt[0], 1) + "–" + nf(dOtt[1], 1) + " mm/h)", tag: "good", key: "suolo.drenaggio_ottimale_mm_h", consiglio: "Drenaggio adatto alla maggior parte di ortaggi e fruttiferi." };
      } else if (percVal <= dRap) {
        drenaggio = { stato: "Veloce (" + nf(dOtt[1], 1) + "–" + nf(dRap, 1) + " mm/h)", tag: "mid", key: "suolo.drenaggio_rapido_mm_h", consiglio: "Asciuga in fretta: usa pacciamatura e compost per trattenere umidità." };
      } else {
        drenaggio = { stato: "Molto rapido (> " + nf(dRap, 1) + " mm/h)", tag: "mid", key: "suolo.drenaggio_rapido_mm_h", consiglio: "Suolo molto sciolto: apporta sostanza organica e scegli colture tolleranti al secco." };
      }
    }

    /* Sostanza organica */
    var somMax = fv("suolo.som_max_perc");
    var somSogliaResa = fv("suolo.som_soglia_resa_perc");
    var somSabBuono = fv("suolo.som_sabbioso_buono_perc");

    /* Compatibilità pH delle specie attive nel progetto (solo da *.ph verificate o marcate seg) */
    var act = (F && F.act) || {};
    var phEff = s.ph + (act.calce ? 0.5 : 0) - (act.zolfo ? 0.3 : 0);
    var spChecks = [];
    var seenSp = {};
    if (F && typeof SP === "object" && SP) {
      var listSp = [];
      (F.beds || []).forEach(function (b) { (b.crops || []).forEach(function (c) { listSp.push(c.sp); }); });
      (F.trees || []).forEach(function (t) { listSp.push(t.sp); });
      listSp.forEach(function (id) {
        if (!id || seenSp[id] || !SP[id]) return;
        seenSp[id] = true;
        var phKey = id + ".ph";
        var vPh = fv(phKey);
        var rng = Array.isArray(vPh) ? vPh : (SP[id].par && SP[id].par.ph);
        if (!Array.isArray(rng)) return;
        var ok = phEff >= rng[0] && phEff <= rng[1];
        var tol = !ok && phEff >= rng[0] - 0.3 && phEff <= rng[1] + 0.3;
        var estOut = !!(ok && estPh && (estPh[0] < rng[0] - 0.3 || estPh[1] > rng[1] + 0.3));
        spChecks.push({
          id: id,
          name: SP[id].n,
          phKey: phKey,
          verified: Array.isArray(vPh),
          range: rng,
          status: estOut ? "mid" : (ok ? "good" : (tol ? "mid" : "bad")),
          label: estOut ? "Incerto (stima)" : (ok ? "Ottimale" : (tol ? "Al limite" : "Fuori fascia"))
        });
      });
    }

    return {
      rootCm: rootCm,
      awcTex: awcTex,
      awcKey: awcKey,
      awcRange: awcRange,
      awcMm: awcMm,
      awcEstMm: awcEstMm,
      awcEstWidened: awcEstWidened,
      estPh: estPh,
      phEff: phEff,
      phOpt: phOpt,
      amendTex: amendTex,
      bedArea: bedArea,
      calce: calce,
      zolfo: zolfo,
      drenaggio: drenaggio,
      percVal: percVal,
      dScarso: dScarso,
      dOtt: dOtt,
      dRap: dRap,
      somMax: somMax,
      somOverMax: somMax != null && s.so > somMax,
      somIntermediatePending: somSogliaResa == null || somSabBuono == null,
      spChecks: spChecks
    };
  }

  /* =========================================================================
     2 · RACCOLTA ACQUA PIOVANA E CISTERNA (pioggia.* verificate + scenari)
     ========================================================================= */
  function calcPioggia(F, baseRainMonthly, irrMonthlyM3, scenId, opts) {
    var o = opts || {};
    var roofM2 = Math.max(0, Number.isFinite(+o.roofM2) ? +o.roofM2 : 40);
    var eventsMonth = clamp(Number.isFinite(+o.eventsMonth) ? +o.eventsMonth : 4, 0, 31);
    var userLossPerc = clamp(Number.isFinite(+o.userLossPerc) ? +o.userLossPerc : 0, 0, 80);

    var ffLM2 = fv("pioggia.first_flush_l_m2");
    var cistSogliaL = fv("pioggia.cisterna_soglia_litri");
    var rcVerified = fv("pioggia.coeff_deflusso_tetto");
    var effCoeff = rcVerified != null ? rcVerified : (1 - userLossPerc / 100);

    var sc = window.RADICE_SCENARI
      ? window.RADICE_SCENARI.getScenario(F ? F.terr : null, scenId || "medio")
      : { id: "medio", label: "Anno medio", rainFactor: 1, dT: 0 };
    var rainSeries = window.RADICE_SCENARI
      ? window.RADICE_SCENARI.applyToRainSeries(baseRainMonthly || [], sc)
      : (baseRainMonthly || []).slice();

    var cisternCapL = 0;
    if (F && Array.isArray(F.structs)) {
      F.structs.forEach(function (st) {
        if (st.type === "cisterna") cisternCapL += (+st.vol || 1) * 1000;
      });
    }

    var captureM3 = [];
    var storageL = cisternCapL * 0.5;
    var usedFromCisternM3 = 0;
    var deficitM3 = 0;
    var overflowM3 = 0;
    var firstFlushTotalL = 0;

    for (var m = 0; m < 12; m++) {
      var mm = +rainSeries[m] || 0;
      /* 1 mm di pioggia = 1 L/m² (definizione metrica SI) */
      var grossL = roofM2 * mm * effCoeff;
      var ffL = (mm > 0 && ffLM2 != null) ? (eventsMonth * roofM2 * ffLM2) : 0;
      firstFlushTotalL += Math.min(grossL, ffL);
      var netL = Math.max(0, grossL - ffL);
      captureM3.push(netL / 1000);

      var needL = (+(irrMonthlyM3 && irrMonthlyM3[m]) || 0) * 1000;
      if (cisternCapL > 0) {
        storageL += netL;
        if (storageL > cisternCapL) {
          overflowM3 += (storageL - cisternCapL) / 1000;
          storageL = cisternCapL;
        }
        var draw = Math.min(storageL, needL);
        storageL -= draw;
        usedFromCisternM3 += draw / 1000;
        deficitM3 += Math.max(0, needL - draw) / 1000;
      } else {
        var direct = Math.min(netL, needL);
        usedFromCisternM3 += direct / 1000;
        deficitM3 += Math.max(0, needL - direct) / 1000;
      }
    }

    var captureTotM3 = sum(captureM3);
    var irrTotM3 = sum(irrMonthlyM3 || []);
    var coverPerc = irrTotM3 > 0 ? clamp((usedFromCisternM3 / irrTotM3) * 100, 0, 100) : (captureTotM3 > 0 ? 100 : 0);
    var isCistern = cistSogliaL != null ? cisternCapL > cistSogliaL : cisternCapL > 0;

    return {
      scenario: sc,
      roofM2: roofM2,
      eventsMonth: eventsMonth,
      userLossPerc: userLossPerc,
      rcVerified: rcVerified,
      effCoeff: effCoeff,
      ffLM2: ffLM2,
      cistSogliaL: cistSogliaL,
      cisternCapL: cisternCapL,
      isCistern: isCistern,
      captureM3: captureM3,
      captureTotM3: captureTotM3,
      firstFlushTotalL: firstFlushTotalL,
      irrTotM3: irrTotM3,
      usedFromCisternM3: usedFromCisternM3,
      deficitM3: deficitM3,
      overflowM3: overflowM3,
      coverPerc: coverPerc
    };
  }

  /* =========================================================================
     3 · COMPOST (13 chiavi verificate compost.*)
     ========================================================================= */
  function calcCompost(opts) {
    var o = opts || {};
    var items = [
      { id: "scarti", label: "Scarti vegetali (verde)", key: "compost.cn_scarti_veg", kg: Math.max(0, +o.scarti || 0) },
      { id: "sfalci", label: "Sfalci d'erba (verde)", key: "compost.cn_sfalci", kg: Math.max(0, +o.sfalci || 0) },
      { id: "foglie", label: "Foglie secche (marrone)", key: "compost.cn_foglie", kg: Math.max(0, +o.foglie || 0) },
      { id: "paglia", label: "Paglia (marrone)", key: "compost.cn_paglia", kg: Math.max(0, +o.paglia || 0) },
      { id: "cippato", label: "Cippato / segatura (marrone)", key: "compost.cn_cippato_segatura", kg: Math.max(0, +o.cippato || 0) }
    ];

    var kgTot = 0;
    var wMid = 0;
    var wLo = 0;
    var wHi = 0;
    items.forEach(function (it) {
      var r = fv(it.key);
      it.range = Array.isArray(r) ? r : null;
      it.mid = mid(r);
      if (it.kg > 0 && it.range) {
        kgTot += it.kg;
        wMid += it.kg * it.mid;
        wLo += it.kg * it.range[0];
        wHi += it.kg * it.range[1];
      }
    });

    var cnTarget = fv("compost.cn_iniziale");
    var cnMix = kgTot > 0 ? wMid / kgTot : null;
    var cnRange = kgTot > 0 ? [wLo / kgTot, wHi / kgTot] : null;
    var volL = Math.max(0, Number.isFinite(+o.volL) ? +o.volL : 0);
    var volMin = fv("compost.volume_min_litri");

    var verdict = { tag: "mid", text: "Inserisci almeno un materiale per calcolare il rapporto C:N." };
    if (cnMix != null && cnTarget != null) {
      if (cnMix < cnTarget * 0.85) {
        verdict = { tag: "mid", text: "Troppo azoto («verde»): rischio odori. Aggiungi foglie secche, paglia o cippato." };
      } else if (cnMix > cnTarget * 1.25) {
        verdict = { tag: "mid", text: "Troppo carbonio («marrone»): decomposizione lenta. Aggiungi scarti vegetali o sfalci." };
      } else {
        verdict = { tag: "good", text: "Miscela vicina al target " + nf(cnTarget) + ":1." };
      }
    }

    return {
      items: items,
      kgTot: kgTot,
      cnTarget: cnTarget,
      cnMix: cnMix,
      cnRange: cnRange,
      verdict: verdict,
      volL: volL,
      volMin: volMin,
      volOk: volMin != null ? volL >= volMin : null,
      cnMaturo: fv("compost.cn_maturo"),
      umidita: fv("compost.umidita_perc"),
      ossigenoMin: fv("compost.ossigeno_min_perc"),
      tempTermo: fv("compost.temp_termofila_c"),
      tempEpa: fv("compost.igienizzazione_epa_c"),
      ph: fv("compost.ph")
    };
  }

  /* =========================================================================
     4 · LOMBRICOMPOSTAGGIO (6 chiavi verificate lombrico.*)
     ========================================================================= */
  function calcLombrico(F, scenId, opts) {
    var o = opts || {};
    var wormKg = Math.max(0, Number.isFinite(+o.wormKg) ? +o.wormKg : 0.5);
    var areaM2 = Math.max(0, Number.isFinite(+o.areaM2) ? +o.areaM2 : 0.4);
    var scraps = Math.max(0, Number.isFinite(+o.scrapsKgWeek) ? +o.scrapsKgWeek : 1.5);

    var ratio = fv("lombrico.rapporto_cibo_peso_sett");
    var loadArea = fv("lombrico.carico_kg_m2_sett");
    var capByWorms = ratio != null ? wormKg * ratio : null;
    var capByArea = loadArea != null ? areaM2 * loadArea : null;
    var capMax = (capByWorms != null && capByArea != null)
      ? Math.min(capByWorms, capByArea)
      : (capByWorms != null ? capByWorms : capByArea);

    var tempRange = fv("lombrico.temp_c");
    var activeMonths = [];
    var coldMonths = [];
    var hotMonths = [];
    var dT = 0;
    if (window.RADICE_SCENARI && F) {
      dT = window.RADICE_SCENARI.getScenario(F.terr, scenId || "medio").dT || 0;
    }
    var climMap = getCLIM();
    if (F && climMap[F.terr] && Array.isArray(tempRange)) {
      var zFn = typeof zOff === "function" ? zOff : (typeof window.zOff === "function" ? window.zOff : null);
      var kq = (climMap[F.terr].corr ? climMap[F.terr].corr.dT : 0) + (zFn ? zFn(F.terr, F.e) : 0); /* correzione di quota (come climateOf in index.html) */
      climMap[F.terr].t.forEach(function (t0, m) {
        var t = t0 + dT + kq;
        if (t < tempRange[0]) coldMonths.push(MN[m]);
        else if (t > tempRange[1]) hotMonths.push(MN[m]);
        else activeMonths.push(MN[m]);
      });
    }

    return {
      wormKg: wormKg,
      areaM2: areaM2,
      scrapsKgWeek: scraps,
      ratio: ratio,
      loadArea: loadArea,
      capByWorms: capByWorms,
      capByArea: capByArea,
      capMax: capMax,
      limiting: (capByWorms != null && capByArea != null) ? (capByWorms <= capByArea ? "peso lombrichi" : "superficie lettiera") : null,
      overloaded: capMax != null && scraps > capMax,
      annualPotentialKg: capMax != null ? capMax * 52 : null,
      cnIniziale: fv("lombrico.cn_iniziale"),
      umidita: fv("lombrico.umidita_perc"),
      tempRange: tempRange,
      ph: fv("lombrico.ph"),
      activeMonths: activeMonths,
      coldMonths: coldMonths,
      hotMonths: hotMonths
    };
  }

  /* =========================================================================
     5 · ROTAZIONI MULTI-ANNO (2 chiavi verificate rotazione.*)
     ========================================================================= */
  function calcRotazioni(F, historyByBed) {
    var anniMin = fv("rotazione.anni_min");
    var anniOpt = fv("rotazione.anni_ottimali");
    var optLo = Array.isArray(anniOpt) ? anniOpt[0] : anniMin;
    var hist = historyByBed || {};
    var rows = [];

    if (!F || !Array.isArray(F.beds)) return { anniMin: anniMin, anniOpt: anniOpt, rows: rows };

    F.beds.forEach(function (b, idx) {
      var curFams = [];
      (b.crops || []).forEach(function (c) {
        var fam = (typeof SP === "object" && SP && SP[c.sp]) ? SP[c.sp].fam : null;
        if (fam && curFams.indexOf(fam) < 0) curFams.push(fam);
      });
      var saved = Array.isArray(hist[b.id]) ? hist[b.id].slice(0, 4) : [];
      /* Anno -1 prende come default b.prev se l'utente non ha ancora impostato la cronologia */
      var y1 = saved[0] !== undefined ? saved[0] : (b.prev || "");
      var y2 = saved[1] || "";
      var y3 = saved[2] || "";
      var y4 = saved[3] || "";
      var past = [y1, y2, y3, y4];

      var minGap = null;
      var conflictFam = null;
      for (var i = 0; i < past.length; i++) {
        if (past[i] && curFams.indexOf(past[i]) >= 0) {
          minGap = i + 1;
          conflictFam = past[i];
          break;
        }
      }

      var status = "good";
      var msg = "Nessuna ripetizione nei 4 anni registrati.";
      if (!curFams.length) {
        status = "mid";
        msg = "Aiuola vuota.";
      } else if (minGap != null && anniMin != null && minGap < anniMin) {
        status = "bad";
        msg = conflictFam + " ripetuta dopo " + minGap + (minGap === 1 ? " anno" : " anni") + " (minimo " + nf(anniMin) + " anni).";
      } else if (minGap != null && optLo != null && minGap < optLo) {
        status = "mid";
        msg = conflictFam + " ripetuta dopo " + minGap + " anni: rispetta il minimo (" + nf(anniMin) + "), sotto l'ottimale (" + nf(optLo) + "–" + nf(anniOpt[1]) + ").";
      }

      rows.push({
        bedId: b.id,
        bedName: "Aiuola " + (idx + 1),
        curFams: curFams,
        past: past,
        minGap: minGap,
        status: status,
        msg: msg
      });
    });

    return { anniMin: anniMin, anniOpt: anniOpt, rows: rows };
  }

  /* =========================================================================
     6 · CONSOCIAZIONE LER (1 chiave verificata ler.soglia_vantaggio)
     ========================================================================= */
  function calcLER(opts) {
    var o = opts || {};
    var soglia = fv("ler.soglia_vantaggio");
    var spA = o.spA || "pomodoro";
    var spB = o.spB || "fagiolo";

    function pureYield(spId, overrideVal) {
      if (overrideVal !== "" && overrideVal != null && Number.isFinite(+overrideVal) && +overrideVal > 0) {
        return { v: +overrideVal, lv: "tuo", key: null };
      }
      var yKey = spId + ".y";
      var yVer = fv(yKey);
      if (Number.isFinite(+yVer) && +yVer > 0) return { v: +yVer, lv: fe(yKey).lv, key: yKey };
      var yCat = (typeof SP === "object" && SP && SP[spId] && SP[spId].par) ? SP[spId].par.y : null;
      return { v: Number.isFinite(+yCat) && +yCat > 0 ? +yCat : null, lv: "seg", key: yKey };
    }

    var pA = pureYield(spA, o.pureA);
    var pB = pureYield(spB, o.pureB);
    var yA = Math.max(0, Number.isFinite(+o.yA) ? +o.yA : 0);
    var yB = Math.max(0, Number.isFinite(+o.yB) ? +o.yB : 0);
    var rA = (pA.v && pA.v > 0) ? yA / pA.v : null;
    var rB = (pB.v && pB.v > 0) ? yB / pB.v : null;
    var ler = (rA != null && rB != null) ? (rA + rB) : null;
    var advantage = (ler != null && soglia != null) ? (ler > soglia) : null;

    return {
      spA: spA,
      spB: spB,
      pureA: pA,
      pureB: pB,
      yA: yA,
      yB: yB,
      rA: rA,
      rB: rB,
      ler: ler,
      soglia: soglia,
      advantage: advantage
    };
  }

  /* =========================================================================
     7 · COSTO OPPORTUNITÀ (confronto tra colture sullo stesso terreno)
     ========================================================================= */
  function calcOpportunita(F, forecastRes, pricesBySp) {
    var prices = pricesBySp || {};
    var rows = [];
    if (!F || typeof SP !== "object" || !SP) return { rows: rows, bestKgM2: null, bestEurM2: null };

    var activeIds = {};
    (F.beds || []).forEach(function (b) { (b.crops || []).forEach(function (c) { activeIds[c.sp] = true; }); });
    var act = (F && F.act) || {};
    var phEff = F.soil.ph + (act.calce ? 0.5 : 0) - (act.zolfo ? 0.3 : 0);
    var estPh = soilEstPh(F.soil);
    var cfFn = typeof climFit === "function" ? climFit : (typeof window.climFit === "function" ? window.climFit : null);
    var yrFn = typeof yieldRangeOf === "function" ? yieldRangeOf : (typeof window.yieldRangeOf === "function" ? window.yieldRangeOf : null);

    Object.keys(SP).forEach(function (id) {
      var s = SP[id];
      if (s.dove !== "aiuola") return;
      var yKey = id + ".y";
      var yVer = fv(yKey);
      var yVal = yVer != null ? +yVer : (s.par && s.par.y);
      var hrVal = s.par && s.par.hr;
      if (!Number.isFinite(yVal) || !Number.isFinite(hrVal) || hrVal <= 0) return;

      var yr = yrFn ? yrFn(id, false, yVal, yVal) : { lo: yVal * 0.7, hi: yVal * 1.2, rngLv: "ipotesi" };
      var userPrice = (prices[id] !== "" && prices[id] != null && Number.isFinite(+prices[id]) && +prices[id] > 0) ? +prices[id] : null;
      var phKey = id + ".ph";
      var phVer = fv(phKey);
      var phRng = Array.isArray(phVer) ? phVer : s.par.ph;
      var phOk = !Array.isArray(phRng) || (phEff >= phRng[0] - 0.3 && phEff <= phRng[1] + 0.3);
      var phUncertain = phOk && !!(estPh && Array.isArray(phRng) && (estPh[0] < phRng[0] - 0.3 || estPh[1] > phRng[1] + 0.3));
      var cf = cfFn ? cfFn(id, F.terr, F.e) : { f: "ok", why: "" };

      rows.push({
        id: id,
        name: s.n,
        active: !!activeIds[id],
        yVal: yVal,
        yLo: yr.lo,
        yHi: yr.hi,
        rngLv: yr.rngLv || "ipotesi",
        yVerified: yVer != null,
        yKey: yKey,
        hrVal: hrVal,
        kgPerHour: yVal / hrVal,
        kgPerHourLo: yr.lo / hrVal,
        kgPerHourHi: yr.hi / hrVal,
        userPrice: userPrice,
        eurM2: userPrice != null ? yVal * userPrice : null,
        eurM2Lo: userPrice != null ? yr.lo * userPrice : null,
        eurM2Hi: userPrice != null ? yr.hi * userPrice : null,
        eurHour: userPrice != null ? (yVal * userPrice) / hrVal : null,
        phOk: phOk,
        phUncertain: phUncertain,
        climFit: cf.f,
        climWhy: cf.why
      });
    });

    rows.sort(function (a, b) {
      if (a.eurM2 != null && b.eurM2 != null) return b.eurM2 - a.eurM2;
      if (a.eurM2 != null) return -1;
      if (b.eurM2 != null) return 1;
      return b.kgPerHour - a.kgPerHour;
    });

    return {
      rows: rows,
      bestKgM2: rows.reduce(function (best, r) { return (!best || r.yVal > best.yVal) ? r : best; }, null),
      bestKgHour: rows.reduce(function (best, r) { return (!best || r.kgPerHour > best.kgPerHour) ? r : best; }, null)
    };
  }

  /* =========================================================================
     8 · COSTI REALI VS PREVISTI & EXPORT/IMPORT JSON
     ========================================================================= */
  function calcCostiReali(plannedInv, plannedAnn, entries) {
    var list = Array.isArray(entries) ? entries : [];
    var realInv = 0;
    var realAnn = 0;
    list.forEach(function (e) {
      var imp = Math.max(0, +e.importo || 0);
      if (e.tipo === "inv") realInv += imp;
      else realAnn += imp;
    });
    return {
      plannedInv: +plannedInv || 0,
      plannedAnn: +plannedAnn || 0,
      realInv: realInv,
      realAnn: realAnn,
      realTot: realInv + realAnn,
      plannedTot: (+plannedInv || 0) + (+plannedAnn || 0),
      deltaInv: realInv - (+plannedInv || 0),
      deltaAnn: realAnn - (+plannedAnn || 0),
      count: list.length
    };
  }

  function validateBackupPayload(obj) {
    if (!obj || typeof obj !== "object") return "Il file non contiene un oggetto JSON valido.";
    if (obj.app !== "radice-2.0") return "Backup non riconosciuto (campo app diverso da radice-2.0).";
    if (obj.stato != null) {
      if (typeof obj.stato !== "object" || obj.stato.v !== 1 || !Array.isArray(obj.stato.fields) || obj.stato.fields.length > 100) {
        return "Campo stato non valido (attesi v=1 e lista fields ≤ 100).";
      }
      for (var i = 0; i < obj.stato.fields.length; i++) {
        var f = obj.stato.fields[i];
        if (!f || typeof f !== "object" || typeof f.id !== "string" || typeof f.terr !== "string") {
          return "Terreno #" + (i + 1) + " non valido nel backup.";
        }
      }
    }
    if (obj.moduli != null) {
      if (typeof obj.moduli !== "object" || obj.moduli.v !== 1 || typeof obj.moduli.byField !== "object") {
        return "Campo moduli non valido (attesi v=1 e oggetto byField).";
      }
    }
    return null;
  }

  function exportAllJSON() {
    var mainRaw = null;
    try { mainRaw = JSON.parse(localStorage.getItem(MAIN_KEY) || "null"); } catch (e) {}
    return JSON.stringify({
      app: "radice-2.0",
      esportato: new Date().toISOString(),
      stato: mainRaw,
      moduli: loadStore()
    }, null, 2);
  }

  function importAllJSON(text) {
    var obj;
    try {
      obj = JSON.parse(text);
    } catch (e) {
      return { ok: false, error: "JSON non leggibile: " + e.message };
    }
    var err = validateBackupPayload(obj);
    if (err) return { ok: false, error: err };
    try {
      if (obj.stato) localStorage.setItem(MAIN_KEY, JSON.stringify(obj.stato));
      if (obj.moduli) {
        MSTATE = obj.moduli;
        localStorage.setItem(STORE_KEY, JSON.stringify(obj.moduli));
      }
    } catch (e) {
      return { ok: false, error: "Impossibile salvare nel browser: " + e.message };
    }
    return { ok: true };
  }

  /* =========================================================================
     8B · METODO M1 – SCHEDA TERRENO IDEALE E INTERVALLI DI PLAUSIBILITÀ/CONFIDENZA
     ========================================================================= */
  var T_CRIT_95 = {
    1: 12.706, 2: 4.303, 3: 3.182, 4: 2.776, 5: 2.571,
    6: 2.447, 7: 2.365, 8: 2.306, 9: 2.262, 10: 2.228,
    11: 2.201, 12: 2.179, 13: 2.160, 14: 2.145, 15: 2.131,
    16: 2.120, 17: 2.110, 18: 2.101, 19: 2.093, 20: 2.086,
    21: 2.080, 22: 2.074, 23: 2.069, 24: 2.064, 25: 2.060,
    26: 2.056, 27: 2.052, 28: 2.048, 29: 2.045, 30: 2.042
  };

  function tCrit95(df) {
    if (df <= 0) return null;
    if (df <= 30) return T_CRIT_95[df];
    return 1.96;
  }

  /* Shrinkage empirico (base quant, riusabile anche per Investimenti):
     w = n / (n + k) con k = 3 dichiarato; semi-ampiezza scalata di 1 / sqrt(1 + n/k). */
  function shrinkageEstimate(muFonte, rangeFonte, obsArray, kOpt) {
    var k = Number.isFinite(+kOpt) && +kOpt > 0 ? +kOpt : 3;
    var obs = Array.isArray(obsArray)
      ? obsArray.map(function (x) { return +x; }).filter(function (x) { return Number.isFinite(x) && x >= 0; })
      : [];
    var n = obs.length;
    var hasRange = Array.isArray(rangeFonte) && rangeFonte.length >= 2 &&
      Number.isFinite(+rangeFonte[0]) && Number.isFinite(+rangeFonte[1]);
    var mu0 = Number.isFinite(+muFonte) ? +muFonte : (hasRange ? (+rangeFonte[0] + +rangeFonte[1]) / 2 : null);

    if (n === 0) {
      return {
        n: 0,
        k: k,
        w: 0,
        mu: mu0,
        range: hasRange ? [+rangeFonte[0], +rangeFonte[1]] : null,
        ci95: null,
        meanObs: null,
        label: "Intervallo di plausibilità (da fonti/scenari)"
      };
    }

    var meanObs = sum(obs) / n;
    var w = n / (n + k);
    var muPost = mu0 != null ? (1 - w) * mu0 + w * meanObs : meanObs;

    var postRange = null;
    if (hasRange) {
      var half = Math.max(0, (+rangeFonte[1] - +rangeFonte[0]) / 2);
      var scaledHalf = half / Math.sqrt(1 + n / k);
      postRange = [Math.max(0, muPost - scaledHalf), muPost + scaledHalf];
    }

    var ci95 = null;
    if (n >= 3) {
      var sq = 0;
      for (var i = 0; i < n; i++) {
        var d = obs[i] - meanObs;
        sq += d * d;
      }
      var sd = Math.sqrt(sq / (n - 1));
      var se = sd / Math.sqrt(n);
      var t = tCrit95(n - 1);
      if (t != null) {
        ci95 = [Math.max(0, meanObs - t * se), meanObs + t * se];
      }
    }

    return {
      n: n,
      k: k,
      w: w,
      mu: muPost,
      range: postRange,
      ci95: ci95,
      meanObs: meanObs,
      label: "Stima aggiornata con i tuoi raccolti (shrinkage n=" + n + ", k=" + k + ")"
    };
  }

  function medianOf(arr) {
    var s = arr.slice().sort(function (a, b) { return a - b; });
    var n = s.length;
    if (!n) return null;
    var m = Math.floor(n / 2);
    return n % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  function calcSchedaTerreno(F, spId, opts) {
    var spMap = getSP();
    var sp = spId && spMap[spId] ? spMap[spId] : null;
    var s = (F && F.soil) || { sand: 40, silt: 40, clay: 20, ph: 6.8, so: 2, drain: "medio", depth: 50 };
    var act = (F && F.act) || {};
    var fd = F ? fieldData(F.id) : defaultFieldData();
    var o = Object.assign({}, fd.suolo || {}, opts || {});
    var phEff = s.ph + (act.calce ? 0.5 : 0) - (act.zolfo ? 0.3 : 0);

    /* 1. pH */
    var phKey = sp ? sp.id + ".ph" : "suolo.ph_orto_ottimale";
    var phVer = fv(phKey);
    var phRefGen = fv("suolo.ph_orto_ottimale");
    var phRange = Array.isArray(phVer)
      ? phVer
      : (sp && sp.par && Array.isArray(sp.par.ph) ? sp.par.ph : phRefGen);
    var phIsVer = Array.isArray(phVer);
    var phStatus = "mid", phLabel = "Da verificare", phAction = "Verifica il pH con un'analisi del suolo.";
    var estPh = soilEstPh(s);
    if (Array.isArray(phRange)) {
      var suoloMid = calcSuolo(F, Object.assign({}, o, { targetPh: (phRange[0] + phRange[1]) / 2 }));
      if (phEff >= phRange[0] && phEff <= phRange[1]) {
        if (estPh && (estPh[0] < phRange[0] - 0.3 || estPh[1] > phRange[1] + 0.3)) {
          phStatus = "mid"; phLabel = "Incerto (stima)";
          phAction = "Il pH centrale è in fascia, ma la stima SoilGrids (" + nf(estPh[0], 1) + "–" + nf(estPh[1], 1) + ") è molto larga: fai un'analisi prima di decidere.";
        } else {
          phStatus = "good"; phLabel = "OK";
          phAction = "Nessuna correzione necessaria.";
        }
      } else if (phEff >= phRange[0] - 0.3 && phEff <= phRange[1] + 0.3) {
        phStatus = "mid"; phLabel = "Al limite";
        phAction = phEff < phRange[0]
          ? (suoloMid.calce ? "Valuta calce (~" + nf(suoloMid.calce.gM2, 0) + " g/m²) o compost maturo." : "Leggermente acido: monitora con analisi.")
          : (suoloMid.zolfo ? "Valuta zolfo (~" + nf(suoloMid.zolfo.gM2, 0) + " g/m²) o bancale con terriccio." : "Leggermente basico: compost aiuta il tampone.");
      } else {
        phStatus = "bad"; phLabel = "Fuori fascia";
        phAction = phEff < phRange[0]
          ? (suoloMid.calce ? "Calce agricola stimata ~" + nf(suoloMid.calce.gM2, 0) + " g/m² (target " + nf(suoloMid.calce.targetPh, 1) + ")." : "Terreno troppo acido: serve correzione con calce.")
          : (suoloMid.zolfo ? "Zolfo stimato ~" + nf(suoloMid.zolfo.gM2, 0) + " g/m² (lento su calcare) oppure bancale rialzato." : "Terreno troppo basico: valuta bancale o altra coltura.");
      }
    }

    /* 2. Drenaggio */
    var suoloBase = calcSuolo(F, o);
    var drSpecKey = sp ? sp.id + ".drenaggio" : null;
    var drSpec = drSpecKey ? fv(drSpecKey) : null;
    var drOtt = fv("suolo.drenaggio_ottimale_mm_h");
    var effDrain = (act.argilla || act.drenaggio)
      ? (s.drain === "scarso" ? "medio" : "buono")
      : (s.drain || "medio");
    var drIdealTxt = drSpec != null
      ? String(drSpec) + badge(drSpecKey)
      : (Array.isArray(drOtt)
          ? nf(drOtt[0], 0) + "–" + nf(drOtt[1], 0) + " mm/h" + badge("suolo.drenaggio_ottimale_mm_h") + ' <span class="dim">(rif. generale)</span>'
          : '<span class="dim">Non ancora verificato</span>');
    var drCurTxt = suoloBase.percVal != null
      ? nf(suoloBase.percVal, 0) + " mm/h" + tuoBadge("prova buca")
      : esc(effDrain[0].toUpperCase() + effDrain.slice(1)) + (act.drenaggio || act.argilla ? ' <span class="dim">(corretto)</span>' : "");
    var drStatus = "good", drLabel = "OK", drAction = "Drenaggio adeguato.";
    if (suoloBase.drenaggio) {
      drStatus = suoloBase.drenaggio.tag;
      drLabel = drStatus === "good" ? "OK" : (drStatus === "mid" ? "Al limite" : "Fuori fascia");
      drAction = suoloBase.drenaggio.consiglio;
    } else if (effDrain === "scarso") {
      drStatus = "bad"; drLabel = "Fuori fascia";
      drAction = "Rischio ristagno: usa bancali rialzati, baulatura o scoline di drenaggio.";
    } else if (effDrain === "medio") {
      drStatus = "mid"; drLabel = "Al limite";
      drAction = "Fai la prova in buca (mm/h) in Terreno; compost aiuta la struttura.";
    }

    /* 3. Sostanza organica */
    var somSpecKey = sp ? sp.id + ".som_min" : null;
    var somSpec = somSpecKey ? fv(somSpecKey) : null;
    var somMax = fv("suolo.som_max_perc");
    var somIdealTxt = somSpec != null
      ? "≥ " + nf(somSpec, 1) + "%" + badge(somSpecKey) + (somMax != null ? " (≤ " + nf(somMax, 0) + "%" + badge("suolo.som_max_perc") + ")" : "")
      : (somMax != null
          ? "≤ " + nf(somMax, 0) + "%" + badge("suolo.som_max_perc") + ' <span class="dim">(soglia min. coltura non verificata)</span>'
          : '<span class="dim">Non ancora verificato</span>');
    var estSo = s.lv === "stima" && s.est && Array.isArray(s.est.so) && s.est.so.length >= 2 && Number.isFinite(+s.est.so[0]) && Number.isFinite(+s.est.so[1]) ? [+s.est.so[0], +s.est.so[1]] : null;
    var somCurTxt = nf(s.so, 1) + "%" + (s.lv === "tuo" ? tuoBadge() : "") + (estSo ? ' <span class="dim">(fascia ' + nf(estSo[0], 1) + "–" + nf(estSo[1], 1) + "%)</span>" : "");
    var somStatus = "good", somLabel = "OK", somAction = "Mantieni con compost o pacciamatura organica.";
    if (somMax != null && s.so > somMax) {
      somStatus = "bad"; somLabel = "Fuori fascia";
      somAction = "Oltre il tetto del " + nf(somMax, 0) + "%: sospendi ammendanti organici concentrati.";
    } else if (somSpec != null && s.so < somSpec) {
      somStatus = "bad"; somLabel = "Fuori fascia";
      somAction = "Apporta compost maturo o sovescio per alzare la sostanza organica.";
    } else if (s.so < 2) {
      somStatus = "mid"; somLabel = "Al limite";
      somAction = "Sostanza organica bassa: aggiungi compost o sovescio (indicazione generale).";
    }

    /* 4. Profondità */
    var depSpecKey = sp ? sp.id + ".profondita_cm" : null;
    var depSpec = depSpecKey ? fv(depSpecKey) : null;
    var depIdealTxt = depSpec != null
      ? "≥ " + nf(depSpec, 0) + " cm" + badge(depSpecKey)
      : '<span class="dim">Non ancora verificato</span>';
    var depCurTxt = nf(s.depth, 0) + " cm" + (suoloBase.awcMm ? ' <span class="dim">(AWC ' + nf(suoloBase.awcMm[0], 0) + "–" + nf(suoloBase.awcMm[1], 0) + " mm" + (suoloBase.awcEstWidened ? "; stima SoilGrids " + nf(suoloBase.awcEstMm[0], 0) + "–" + nf(suoloBase.awcEstMm[1], 0) + " mm" : "") + ")</span>" : "");
    var depStatus = "mid", depLabel = "Non verificato", depAction = "Dato specifico coltura non ancora verificato in fonte.";
    if (depSpec != null) {
      if (s.depth >= depSpec) { depStatus = "good"; depLabel = "OK"; depAction = "Profondità sufficiente per le radici."; }
      else if (s.depth >= depSpec * 0.75) { depStatus = "mid"; depLabel = "Al limite"; depAction = "Valuta aiuola baulata o bancale per aumentare lo strato utile (soglia «Al limite» = indicazione generale)."; }
      else { depStatus = "bad"; depLabel = "Fuori fascia"; depAction = "Terreno poco profondo: usa bancali rialzati o scegli colture a radice superficiale."; }
    } else if (s.depth < 30) {
      depStatus = "mid"; depLabel = "Attenzione";
      depAction = "Strato utile sotto 30 cm: valuta bancale rialzato (dato specifico coltura da verificare).";
    }

    return {
      spId: sp ? sp.id : null,
      spName: sp ? sp.n : "Orto generale",
      rows: [
        {
          param: "pH",
          ideal: Array.isArray(phRange)
            ? nf(phRange[0], 1) + "–" + nf(phRange[1], 1) + (phIsVer ? badge(phKey) : badge(phKey, "seg", "valore segnaposto"))
            : '<span class="dim">Non ancora verificato</span>',
          current: nf(phEff, 1) + (Math.abs(phEff - s.ph) > 0.01 ? ' <span class="dim">(da ' + nf(s.ph, 1) + ")</span>" : "") + (estPh ? ' <span class="dim">(stima ' + nf(estPh[0], 1) + "–" + nf(estPh[1], 1) + ")</span>" : ""),
          status: phStatus,
          label: phLabel,
          action: phAction
        },
        { param: "Drenaggio", ideal: drIdealTxt, current: drCurTxt, status: drStatus, label: drLabel, action: drAction },
        { param: "Sostanza organica", ideal: somIdealTxt, current: somCurTxt, status: somStatus, label: somLabel, action: somAction },
        { param: "Profondità", ideal: depIdealTxt, current: depCurTxt, status: depStatus, label: depLabel, action: depAction }
      ]
    };
  }

  function renderSchedaTerrenoHTML(F, spId, opts) {
    if (!F) return "";
    var sh = calcSchedaTerreno(F, spId, opts);
    var compact = opts && opts.compact;
    return '<div class="tbl-wrap" style="margin-top:8px">' +
      (compact ? "" : '<p class="eyebrow" style="margin:0 0 6px">Come deve essere il terreno · ' + esc(sh.spName) + " vs " + esc(F.name) + "</p>") +
      '<table class="tbl"><thead><tr><th>Parametro</th><th>Ideale coltura</th><th>Terreno</th><th>Esito e azione</th></tr></thead><tbody>' +
      sh.rows.map(function (r) {
        return "<tr><td><b>" + esc(r.param) + "</b></td><td>" + r.ideal + "</td><td>" + r.current +
          '</td><td><span class="tag ' + r.status + '">' + esc(r.label) + "</span>" +
          (r.action ? '<br><span class="dim">' + esc(r.action) + "</span>" : "") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function calcPlausibilita(F, R, fd, opt) {
    var trials = (fd && Array.isArray(fd.sperimenta)) ? fd.sperimenta : [];
    var obsBySp = {};
    trials.forEach(function (tr) {
      if (!tr.refSp || !(tr.area > 0) || tr.kgObs === "" || tr.kgObs == null) return;
      var kg = +tr.kgObs;
      if (!Number.isFinite(kg) || kg < 0) return;
      if (!obsBySp[tr.refSp]) obsBySp[tr.refSp] = [];
      obsBySp[tr.refSp].push(kg / tr.area);
    });

    var rows = (R && Array.isArray(R.rows) ? R.rows : []).map(function (r) {
      var id = r.sp || (r.t ? r.t.sp : null);
      if (!id && r.k === "bed" && r.bed && r.bed.crops) {
        var found = r.bed.crops.find(function (c) {
          var s = getSP()[c.sp];
          return s && (r.label === s.n || r.label.indexOf(s.n + " · ") === 0);
        });
        id = found ? found.sp : null;
      }
      var yKey = id ? id + (r.k === "tree" ? ".yt" : ".y") : null;
      var yVer = yKey ? fv(yKey) : null;
      var yFe = yKey ? fe(yKey) : null;
      var rawRng = yKey ? frange(yKey) : null;
      var spObj = id ? getSP()[id] : null;
      var baseY = yVer != null ? yVer : (spObj && spObj.par ? (r.k === "tree" ? spObj.par.yt : spObj.par.y) : null);
      var isPartial = !!(rawRng && ((yFe && yFe.range_tipo === "parziale") || (baseY > 0 && (rawRng[1] <= baseY * 1.02 || rawRng[0] >= baseY * 0.98))));
      var yRng = isPartial ? null : rawRng;
      var scale = (baseY > 0 && r.kg >= 0) ? (r.kg / baseY) : 0;
      var obs = (id && r.k === "bed" && obsBySp[id]) ? obsBySp[id] : [];
      var sh = shrinkageEstimate(baseY, yRng, obs, 3);
      var kgEst = (sh.mu != null && scale > 0) ? sh.mu * scale : r.kg;
      var kgRange = (sh.range && scale > 0) ? [sh.range[0] * scale, sh.range[1] * scale] : null;
      var kgCi95 = (sh.ci95 && scale > 0) ? [sh.ci95[0] * scale, sh.ci95[1] * scale] : null;
      return {
        label: r.label,
        where: r.where,
        spId: id,
        yKey: yKey,
        verified: yVer != null,
        hasRange: !!kgRange,
        partialRange: isPartial,
        nObs: sh.n,
        wShrink: sh.w,
        kgBase: r.kg,
        kgEst: kgEst,
        kgRange: kgRange,
        kgCi95: kgCi95,
        modeLabel: sh.label
      };
    });

    /* Acqua irrigua: inviluppo [umido, medio, secco] da scenari verificati RADICE_SCENARI.
       Quando forecast0 è disponibile ricalcola esattamente Hargreaves + FAO-56 + efficienza irrigua
       con pioggia e temperatura ARPA/ARPAL (rispettando coperture e colture non irrigate, zero irrigazione fantasma). */
    var waterEnv = null;
    if (F && R && Array.isArray(R.water) && Array.isArray(R.rain) && window.RADICE_SCENARI) {
      var scs = ["umido", "medio", "secco"].map(function (id) {
        return window.RADICE_SCENARI.getScenario(F.terr, id);
      });
      var fc0 = typeof forecast0 === "function" ? forecast0 : (typeof window.forecast0 === "function" ? window.forecast0 : null);
      var baseO = opt || (typeof S === "object" && S && S.opt ? S.opt : {});
      var yr0 = Number.isFinite(+baseO.year) ? +baseO.year : 5;
      var dt0 = Number.isFinite(+baseO.dT) ? +baseO.dT : 0;
      var bySc = {};
      scs.forEach(function (sc) {
        var fRain = Number.isFinite(sc.rainFactor) ? sc.rainFactor : 1;
        var totIrr = 0;
        if (fc0) {
          totIrr = sc.available
            ? fc0(F, { annata: "media", dT: dt0 + (sc.dT || 0), rMul: fRain, year: yr0, _nb: 1 }).waterTot
            : (+R.waterTot || 0);
        } else {
          for (var m = 0; m < 12; m++) {
            var baseIrr = +R.water[m] || 0;
            var baseRain = +R.rain[m] || 0;
            var etNeed = baseIrr + baseRain;
            var rainSc = baseRain * fRain;
            totIrr += Math.max(0, etNeed - rainSc);
          }
        }
        bySc[sc.id] = { id: sc.id, label: sc.shortLabel, m3: totIrr, available: sc.available };
      });
      var vals = [bySc.umido.m3, bySc.medio.m3, bySc.secco.m3];
      var allAvailable = !!(bySc.umido.available && bySc.secco.available);
      waterEnv = {
        minM3: Math.min.apply(null, vals),
        midM3: bySc.medio.m3,
        maxM3: Math.max.apply(null, vals),
        bySc: bySc,
        allAvailable: allAvailable
      };
    }

    /* Raccolta pioggia tetto con range verificato di pioggia.coeff_deflusso_tetto */
    var roofRange = null;
    var rcRng = frange("pioggia.coeff_deflusso_tetto");
    var climMap = getCLIM();
    var baseP = F && climMap[F.terr] ? climMap[F.terr].p : null;
    if (rcRng && baseP && fd && fd.pioggia && fd.pioggia.roofM2 > 0) {
      var pTotMm = sum(baseP);
      var ffLM2 = fv("pioggia.first_flush_l_m2") || 0;
      var ffTotL = 12 * (fd.pioggia.eventsMonth || 0) * fd.pioggia.roofM2 * ffLM2;
      var loM3 = Math.max(0, fd.pioggia.roofM2 * pTotMm * rcRng[0] - ffTotL) / 1000;
      var hiM3 = Math.max(0, fd.pioggia.roofM2 * pTotMm * rcRng[1] - ffTotL) / 1000;
      roofRange = { loM3: loM3, hiM3: hiM3, rcRange: rcRng };
    }

    var withRangeCount = rows.filter(function (x) { return x.hasRange; }).length;
    var withObsCount = rows.filter(function (x) { return x.nObs > 0; }).length;

    return {
      rows: rows,
      withRangeCount: withRangeCount,
      withObsCount: withObsCount,
      waterEnv: waterEnv,
      roofRange: roofRange,
      titleLabel: withObsCount > 0
        ? "Stime aggiornate con i tuoi raccolti (shrinkage k=3) e intervalli di plausibilità"
        : "Intervallo di plausibilità (da fonti/scenari)"
    };
  }

  function renderPlausibilitaHTML(F, R, fd) {
    var P = calcPlausibilita(F, R, fd);
    var waterTxt = P.waterEnv
      ? (P.waterEnv.allAvailable
          ? nf(P.waterEnv.minM3, 1) + " – " + nf(P.waterEnv.midM3, 1) + " – " + nf(P.waterEnv.maxM3, 1) + " m³" + calcBadge("inviluppo approssimato scenari umido / medio / secco ARPA/ARPAL")
          : nf(P.waterEnv.midM3, 1) + ' m³ <span class="dim">(solo medio: scenari secco/umido non verificati per questo territorio)</span>')
      : "—";
    var roofTxt = P.roofRange
      ? nf(P.roofRange.loM3, 1) + " – " + nf(P.roofRange.hiM3, 1) + " m³/anno" + badge("pioggia.coeff_deflusso_tetto")
      : "—";

    var rowsHtml = P.rows.length
      ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Coltura</th><th class="n">Stima puntuale</th><th class="n">Intervallo di plausibilità / confidenza</th><th>Origine</th></tr></thead><tbody>' +
        P.rows.map(function (r) {
          var rngCell = r.kgRange
            ? "<b>" + nf(r.kgRange[0], r.kgRange[0] < 10 ? 1 : 0) + " – " + nf(r.kgRange[1], r.kgRange[1] < 10 ? 1 : 0) + " kg</b>" +
              (r.kgCi95 ? '<br><span class="dim">IC 95% (t) tuoi dati: ' + nf(r.kgCi95[0], 1) + "–" + nf(r.kgCi95[1], 1) + " kg</span>" : "")
            : (r.kgCi95
                ? "<b>" + nf(r.kgCi95[0], 1) + " – " + nf(r.kgCi95[1], 1) + ' kg</b> <span class="dim">(IC 95% tuoi dati)</span>'
                : '<span class="dim">Intervallo non presente nella fonte</span>');
          var origCell = r.nObs > 0
            ? '<span class="tag good">Shrinkage n=' + r.nObs + " (w=" + nf(r.wShrink * 100, 0) + "%)</span>"
            : (r.hasRange
                ? '<span class="tag good">Range da fonte</span>' + badge(r.yKey)
                : (r.partialRange
                    ? '<span class="dim">Range fonte parziale</span>' + badge(r.yKey)
                    : (r.verified ? '<span class="dim">Solo valore medio</span>' + badge(r.yKey) : '<span class="dim">Segnaposto</span>')));
          return "<tr><td><b>" + esc(r.label) + '</b><br><span class="dim">' + esc(r.where) + "</span></td>" +
            '<td class="n">' + nf(r.kgEst, r.kgEst < 10 ? 1 : 0) + " kg</td>" +
            '<td class="n">' + rngCell + "</td>" +
            "<td>" + origCell + "</td></tr>";
        }).join("") + "</tbody></table></div>"
      : '<p class="note">Nessuna coltura nel progetto.</p>';

    return '<div class="card full" data-c3-card="plausibilita">' +
      '<p class="eyebrow">Metodo M1 · ' + esc(P.titleLabel) + "</p>" +
      '<h3>Stime con intervallo di plausibilità e aggiornamento dai tuoi raccolti</h3>' +
      '<p class="sub">Zero forchette inventate: gli intervalli appaiono solo dove la fonte dichiara un range, dagli scenari climatici verificati ARPA/ARPAL o dai tuoi raccolti registrati in «sperimenta» (shrinkage w = n / (n + 3)).</p>' +
      '<div class="kv" style="margin-bottom:10px">' +
        '<div><span>Acqua irrigua (umido · medio · secco)</span><b>' + waterTxt + "</b></div>" +
        '<div><span>Pioggia da tetto (RC ' + (P.roofRange ? nf(P.roofRange.rcRange[0], 1) + "–" + nf(P.roofRange.rcRange[1], 1) : "—") + ")</span><b>" + roofTxt + "</b></div>" +
        '<div><span>Colture con range da fonte</span><b>' + P.withRangeCount + " / " + P.rows.length + "</b></div>" +
        '<div><span>Colture aggiornate con «sperimenta»</span><b>' + P.withObsCount + "</b></div>" +
      "</div>" +
      rowsHtml +
      '<p class="note">Nota acqua irrigua: l\'inviluppo umido/medio/secco ricalcola il bilancio idrico (Hargreaves + FAO-56 + efficienza irrigua) con le variazioni verificate ARPA/ARPAL di pioggia e temperatura, rispettando coperture e colture non irrigate.</p>' +
    "</div>";
  }

  /* =========================================================================
     9 · RENDERING UI & EVENT BINDING
     ========================================================================= */
  function renderSuoloHTML(F, fd) {
    var r = calcSuolo(F, fd.suolo);
    var awcTxt = r.awcMm
      ? nf(r.awcMm[0], 0) + "–" + nf(r.awcMm[1], 0) + " mm (" + nf(r.awcMm[0], 0) + "–" + nf(r.awcMm[1], 0) + " L/m²)" + badge(r.awcKey) +
        (r.awcEstWidened ? '<br><small class="dim">con fascia SoilGrids: ' + nf(r.awcEstMm[0], 0) + "–" + nf(r.awcEstMm[1], 0) + " mm</small>" : "")
      : "—";
    var phOptTxt = Array.isArray(r.phOpt)
      ? nf(r.phOpt[0], 1) + "–" + nf(r.phOpt[1], 1) + badge("suolo.ph_orto_ottimale")
      : "—";

    var amendBlock = "";
    if (r.calce) {
      amendBlock = '<div class="chk medio"><i></i><div><b>Calce agricola stimata (pH → ' + nf(r.calce.targetPh, 1) + '):</b> ' +
        nf(r.calce.gM2, 0) + " g/m²" + badge(r.calce.key) +
        (r.bedArea > 0 ? " · circa <b>" + nf(r.calce.kgTot, 1) + " kg</b> sulle tue " + nf(r.bedArea, 1) + " m² di aiuole" : "") +
        '<small>Suolo ' + esc(r.amendTex) + (r.calce.somBoostApplied ? " · inclusa maggiorazione +" + nf(r.calce.somBoostPerc) + "% per sostanza organica ≥ 4%" + badge("suolo.calce_som_maggiorazione_perc") : "") + ".</small></div></div>";
    } else if (r.zolfo) {
      amendBlock = '<div class="chk medio"><i></i><div><b>Zolfo elementare stimato (pH → ' + nf(r.zolfo.targetPh, 1) + '):</b> ' +
        nf(r.zolfo.gM2, 0) + " g/m²" + badge(r.zolfo.key) +
        (r.bedArea > 0 ? " · circa <b>" + nf(r.zolfo.kgTot, 1) + " kg</b> sulle tue " + nf(r.bedArea, 1) + " m² di aiuole" : "") +
        '<small>Vale solo su suoli privi di calcare libero; su terreni calcarei l\'abbassamento è lento e spesso conviene adattare le colture.</small></div></div>';
    } else {
      amendBlock = '<div class="chk ' + (r.estPh ? "medio" : "ok") + '"><i></i><div><b>' + (r.estPh ? "pH centrale in fascia, ma stima larga" : "Correzione pH non necessaria") + '</b><small>pH attuale ' + nf(F.soil.ph, 1) + " rispetto al riferimento orto " + (Array.isArray(r.phOpt) ? nf(r.phOpt[0], 1) + "–" + nf(r.phOpt[1], 1) : "") + (r.estPh ? " · fascia SoilGrids " + nf(r.estPh[0], 1) + "–" + nf(r.estPh[1], 1) + ": fai un'analisi prima di escludere correzioni" : "") + ".</small></div></div>";
    }

    var drenBlock = r.drenaggio
      ? '<div class="chk ' + (r.drenaggio.tag === "bad" ? "alto" : r.drenaggio.tag === "mid" ? "medio" : "ok") + '"><i></i><div><b>Prova drenaggio (' + nf(r.percVal, 1) + ' mm/h):</b> ' + esc(r.drenaggio.stato) + badge(r.drenaggio.key) + "<small>" + esc(r.drenaggio.consiglio) + "</small></div></div>"
      : '<p class="note" style="margin:0">Fai una buca profonda 30 cm, riempila d\'acqua e misura di quanti mm scende in 1 ora: ' +
        (r.dScarso != null ? "scarso < " + nf(r.dScarso, 1) + " mm/h" + badge("suolo.drenaggio_scarso_mm_h") : "") +
        (Array.isArray(r.dOtt) ? ", ottimale " + nf(r.dOtt[0], 1) + "–" + nf(r.dOtt[1], 1) + " mm/h" + badge("suolo.drenaggio_ottimale_mm_h") : "") +
        (r.dRap != null ? ", rapido > " + nf(r.dRap, 1) + " mm/h" + badge("suolo.drenaggio_rapido_mm_h") : "") + ".</p>";

    var somAlert = r.somOverMax
      ? '<div class="chk medio"><i></i><div><b>Sostanza organica oltre il massimo consigliato (' + nf(r.somMax) + '%)' + badge("suolo.som_max_perc") + '</b><small>Valori troppo alti possono favorire ristagni o rendere il suolo idrofobico d\'estate.</small></div></div>'
      : "";

    var spRows = r.spChecks.length
      ? '<div class="tbl-wrap" style="margin-top:8px"><table class="tbl"><thead><tr><th>Specie nel progetto</th><th>pH adatto</th><th>Esito sul tuo pH (' + nf(r.phEff, 1) + (r.estPh ? " · stima " + nf(r.estPh[0], 1) + "–" + nf(r.estPh[1], 1) : "") + ')</th></tr></thead><tbody>' +
        r.spChecks.map(function (c) {
          return "<tr><td>" + esc(c.name) + "</td><td class=\"mono\">" + nf(c.range[0], 1) + "–" + nf(c.range[1], 1) + badge(c.phKey) + '</td><td><span class="tag ' + c.status + '">' + esc(c.label) + "</span></td></tr>";
        }).join("") + "</tbody></table></div>"
      : '<p class="note">Aggiungi colture in Progetta per vedere il semaforo di compatibilità pH.</p>';

    var spMapAll = getSP();
    var spKeysAll = Object.keys(spMapAll);
    var activeSpId = fd.suolo.schedaSp && spMapAll[fd.suolo.schedaSp]
      ? fd.suolo.schedaSp
      : (r.spChecks.length ? r.spChecks[0].id : (spMapAll.pomodoro ? "pomodoro" : (spKeysAll[0] || "")));
    var schedaSelector = spKeysAll.length
      ? '<div style="margin-top:12px;border-top:1px solid var(--rule);padding-top:10px">' +
          '<div class="row2" style="align-items:end;margin-bottom:6px">' +
            '<p class="eyebrow" style="margin:0">Come deve essere il terreno (M1)</p>' +
            '<label class="fl">Coltura da confrontare<select data-c3="suolo.schedaSp">' +
              spKeysAll.map(function (k) {
                return '<option value="' + esc(k) + '"' + (k === activeSpId ? " selected" : "") + ">" + esc(spMapAll[k].n) + "</option>";
              }).join("") +
            "</select></label>" +
          "</div>" +
          renderSchedaTerrenoHTML(F, activeSpId, { compact: true }) +
        "</div>"
      : "";

    return '<div class="card full" data-c3-card="suolo">' +
      '<p class="eyebrow">Suolo preciso · calcoli da fonti verificate</p>' +
      '<h3>Riserva idrica, drenaggio e correzione pH</h3>' +
      '<p class="sub">Usa tessitura, pH e sostanza organica impostati sopra per stimare quanta acqua trattiene il terreno e quali dosi servono.</p>' +
      '<div class="row2" style="margin-bottom:10px">' +
        '<label class="fl">Profondità radici (cm)<input type="number" min="5" max="150" step="5" data-c3="suolo.rootCm" value="' + esc(r.rootCm) + '"></label>' +
        '<label class="fl">Prova drenaggio in buca (mm/h, facoltativa)<input type="number" min="0" max="300" step="1" placeholder="es. 40" data-c3="suolo.percMmH" value="' + esc(fd.suolo.percMmH) + '"></label>' +
      "</div>" +
      '<div class="kv" style="margin-bottom:10px">' +
        "<div><span>Acqua disponibile (AWC, " + esc(r.awcTex.replace("_", "-")) + ")</span><b>" + awcTxt + "</b></div>" +
        "<div><span>pH ottimale generale orto</span><b>" + phOptTxt + "</b></div>" +
      "</div>" +
      '<div class="checks">' + amendBlock + somAlert + "</div>" +
      '<div style="margin-top:8px">' + drenBlock + "</div>" +
      (r.somIntermediatePending ? '<p class="note">Soglie intermedie di sostanza organica per resa/sabbia in attesa di verifica (non applicate); verificato il tetto massimo ' + (r.somMax != null ? nf(r.somMax) + "%" + badge("suolo.som_max_perc") : "") + ".</p>" : "") +
      schedaSelector +
      '<details style="margin-top:10px"><summary class="note" style="cursor:pointer;color:var(--ink)">Compatibilità pH delle specie nel progetto (' + r.spChecks.length + ")</summary>" + spRows + "</details>" +
    "</div>";
  }

  function renderInsiemeHTML(F, R, piog, comp, lomb, costiR) {
    var waterTag = piog.irrTotM3 <= 0
      ? "Nessuna irrigazione prevista"
      : nf(piog.coverPerc, 0) + "% coperto da pioggia/cisterna";
    var compTag = comp.cnMix != null
      ? "C:N " + nf(comp.cnMix, 0) + ":1" + (comp.volOk === false ? " · volume basso" : "")
      : "Non configurato";
    var lombTag = lomb.capMax != null
      ? "fino a " + nf(lomb.capMax, 1) + " kg/sett"
      : "—";
    var workTag = R.over > 0
      ? R.over + " settimane sopra le " + F.hoursWeek + " h"
      : "Dentro le tue " + F.hoursWeek + " h/sett";

    return '<div class="card full" data-c3-card="insieme">' +
      '<p class="eyebrow">Vista d\'insieme · flussi del sistema circolare</p>' +
      '<h3>Acqua, sostanza organica, lavoro e costi in un colpo d\'occhio</h3>' +
      '<p class="sub">Collega pioggia raccolta, compostaggio, ore settimanali e spesa reale del terreno <b>' + esc(F.name) + "</b>.</p>" +
      '<div class="kpis" style="margin-bottom:6px">' +
        '<div class="kpi"><span>Flusso acqua (' + esc(piog.scenario.shortLabel) + ')</span><b>' + nf(piog.captureTotM3, 1) + ' m³</b><small>raccolti su ' + nf(piog.irrTotM3, 1) + " m³ richiesti · " + esc(waterTag) + "</small></div>" +
        '<div class="kpi"><span>Flusso organico</span><b>' + esc(compTag) + '</b><small>Lombricompost: ' + esc(lombTag) + " · SOM " + nf(F.soil.so, 1) + "%</small></div>" +
        '<div class="kpi' + (R.over > 0 ? " alert" : "") + '"><span>Flusso lavoro</span><b>' + nf(R.hours, 0) + ' h/anno</b><small>' + esc(workTag) + "</small></div>" +
        '<div class="kpi"><span>Flusso costi</span><b>' + eur(costiR.realTot) + '</b><small>spesi reali su ' + eur(costiR.plannedTot) + " previsti (avvio + anno)</small></div>" +
      "</div>" +
    "</div>";
  }

  function renderPioggiaHTML(piog, fd) {
    var coeffNote = piog.rcVerified != null
      ? "Coefficiente deflusso tetto " + nf(piog.rcVerified * 100, 0) + "%" + badge("pioggia.coeff_deflusso_tetto") + "."
      : "Coefficiente di deflusso tetto in attesa di verifica (non applicato di default): calcolo su raccolta geometrica (1 mm = 1 L/m²) meno prima pioggia verificata" +
        (piog.userLossPerc > 0 ? " e tua stima perdite −" + nf(piog.userLossPerc, 0) + "%" + tuoBadge("perdite tetto inserite da te") : "") + ".";

    var storStatus = piog.cisternCapL <= 0
      ? "Nessuna cisterna inserita in Progetta (aggiungila da Strutture per stimare l'autonomia)."
      : (piog.isCistern
          ? "Capacità " + nf(piog.cisternCapL, 0) + " L: cisterna (> " + nf(piog.cistSogliaL, 1) + " L" + badge("pioggia.cisterna_soglia_litri") + ")."
          : "Capacità " + nf(piog.cisternCapL, 0) + " L: fascia bidone (≤ " + nf(piog.cistSogliaL, 1) + " L" + badge("pioggia.cisterna_soglia_litri") + ").");

    return '<div class="card" data-c3-card="pioggia">' +
      '<p class="eyebrow">Raccolta acqua piovana · ' + esc(piog.scenario.label) + "</p>" +
      '<h3>Quanta acqua puoi raccogliere dal tetto</h3>' +
      '<p class="sub">Confronta la pioggia captata con il fabbisogno irriguo mensile del progetto nello scenario climatico attivo.</p>' +
      '<div class="row2" style="margin-bottom:8px">' +
        '<label class="fl">Superficie tetto (m²)<input type="number" min="0" max="2000" step="5" data-c3="pioggia.roofM2" value="' + esc(fd.pioggia.roofM2) + '"></label>' +
        '<label class="fl">Eventi pioggia/mese<input type="number" min="0" max="31" step="1" data-c3="pioggia.eventsMonth" value="' + esc(fd.pioggia.eventsMonth) + '"></label>' +
      "</div>" +
      (piog.rcVerified == null
        ? '<label class="fl" style="margin-bottom:8px">Perdite tetto stimate da te (% · facoltativo)' + tuoBadge() + '<input type="number" min="0" max="80" step="5" data-c3="pioggia.userLossPerc" value="' + esc(fd.pioggia.userLossPerc) + '"></label>'
        : "") +
      '<div class="kv">' +
        "<div><span>Raccolta annua netta</span><b>" + nf(piog.captureTotM3, 1) + " m³" + calcBadge("pioggia × tetto − prima pioggia") + "</b></div>" +
        "<div><span>Copertura irrigazione</span><b>" + nf(piog.coverPerc, 0) + "%</b></div>" +
        "<div><span>Prima pioggia deviata</span><b>" + nf(piog.firstFlushTotalL / 1000, 2) + " m³" + badge("pioggia.first_flush_l_m2") + "</b></div>" +
        "<div><span>Deficit irriguo residuo</span><b>" + nf(piog.deficitM3, 1) + " m³</b></div>" +
      "</div>" +
      '<p class="note">' + storStatus + " " + coeffNote + "</p>" +
    "</div>";
  }

  function renderCompostHTML(comp, fd) {
    var volMsg = comp.volOk === false
      ? '<span class="tag mid">Sotto il minimo di ' + nf(comp.volMin, 1) + " L per autoriscaldamento" + badge("compost.volume_min_litri") + "</span>"
      : (comp.volOk === true ? '<span class="tag good">Volume ≥ ' + nf(comp.volMin, 1) + " L" + badge("compost.volume_min_litri") + "</span>" : "");

    return '<div class="card" data-c3-card="compost">' +
      '<p class="eyebrow">Compostaggio circolare · 13 parametri verificati</p>' +
      '<h3>Bilancia la miscela verde / marrone (C:N)</h3>' +
      '<p class="sub">Inserisci i kg indicativi dei materiali disponibili: Radice calcola il rapporto Carbonio/Azoto.</p>' +
      '<div class="form">' +
        '<div class="row2">' +
          '<label class="fl">Scarti vegetali (kg)' + badge("compost.cn_scarti_veg") + '<input type="number" min="0" max="5000" step="1" data-c3="compost.scarti" value="' + esc(fd.compost.scarti) + '"></label>' +
          '<label class="fl">Sfalci d\'erba (kg)' + badge("compost.cn_sfalci") + '<input type="number" min="0" max="5000" step="1" data-c3="compost.sfalci" value="' + esc(fd.compost.sfalci) + '"></label>' +
        "</div>" +
        '<div class="row2">' +
          '<label class="fl">Foglie secche (kg)' + badge("compost.cn_foglie") + '<input type="number" min="0" max="5000" step="1" data-c3="compost.foglie" value="' + esc(fd.compost.foglie) + '"></label>' +
          '<label class="fl">Paglia (kg)' + badge("compost.cn_paglia") + '<input type="number" min="0" max="5000" step="1" data-c3="compost.paglia" value="' + esc(fd.compost.paglia) + '"></label>' +
        "</div>" +
        '<div class="row2">' +
          '<label class="fl">Cippato/segatura (kg)' + badge("compost.cn_cippato_segatura") + '<input type="number" min="0" max="5000" step="1" data-c3="compost.cippato" value="' + esc(fd.compost.cippato) + '"></label>' +
          '<label class="fl">Volume cumulo (L)<input type="number" min="0" max="50000" step="10" data-c3="compost.volL" value="' + esc(fd.compost.volL) + '"></label>' +
        "</div>" +
      "</div>" +
      '<div class="kv" style="margin-top:10px">' +
        "<div><span>C:N stimato (fascia)</span><b>" + (comp.cnMix != null ? nf(comp.cnMix, 1) + ":1" + (comp.cnRange ? " (" + nf(comp.cnRange[0], 0) + "–" + nf(comp.cnRange[1], 0) + ")" : "") : "—") + "</b></div>" +
        "<div><span>Target iniziale</span><b>" + (comp.cnTarget != null ? nf(comp.cnTarget) + ":1" + badge("compost.cn_iniziale") : "—") + "</b></div>" +
      "</div>" +
      '<p style="margin:8px 0 4px"><span class="tag ' + comp.verdict.tag + '">' + esc(comp.verdict.text) + "</span> " + volMsg + "</p>" +
      '<details><summary class="note" style="cursor:pointer;color:var(--ink)">Parametri operativi verificati (Cornell)</summary>' +
        '<p class="note">' +
          [
            Array.isArray(comp.umidita) ? "Umidità " + nf(comp.umidita[0]) + "–" + nf(comp.umidita[1]) + "%" + badge("compost.umidita_perc") : "",
            comp.ossigenoMin != null ? "Ossigeno > " + nf(comp.ossigenoMin) + "%" + badge("compost.ossigeno_min_perc") : "",
            Array.isArray(comp.tempTermo) ? "Fase termofila " + nf(comp.tempTermo[0]) + "–" + nf(comp.tempTermo[1]) + " °C" + badge("compost.temp_termofila_c") : "",
            comp.tempEpa != null ? "Igienizzazione EPA ≥ " + nf(comp.tempEpa) + " °C" + badge("compost.igienizzazione_epa_c") : "",
            Array.isArray(comp.ph) ? "pH " + nf(comp.ph[0], 1) + "–" + nf(comp.ph[1], 1) + badge("compost.ph") : "",
            Array.isArray(comp.cnMaturo) ? "C:N maturo " + nf(comp.cnMaturo[0]) + "–" + nf(comp.cnMaturo[1]) + ":1" + badge("compost.cn_maturo") : ""
          ].filter(Boolean).join(" · ") +
        "</p></details>" +
    "</div>";
  }

  function renderLombricoHTML(lomb, fd) {
    var climateMsg = lomb.activeMonths.length
      ? "All'aperto in fascia attiva (" + nf(lomb.tempRange[0], 1) + "–" + nf(lomb.tempRange[1], 1) + " °C" + badge("lombrico.temp_c") + ") per " + lomb.activeMonths.length + " mesi (" + lomb.activeMonths.join(", ") + ")." +
        (lomb.coldMonths.length ? " Riparo invernale consigliato in: " + lomb.coldMonths.join(", ") + "." : "") +
        (lomb.hotMonths.length ? " Ombra estiva in: " + lomb.hotMonths.join(", ") + "." : "")
      : "Verifica la temperatura del locale di ricovero.";

    return '<div class="card" data-c3-card="lombrico">' +
      '<p class="eyebrow">Lombricompostaggio · 6 parametri verificati</p>' +
      '<h3>Quanto scarto smaltisce la tua lombricompostiera</h3>' +
      '<p class="sub">Calcola il carico massimo settimanale per evitare ristagni e odori (Eisenia fetida).</p>' +
      '<div class="row2" style="margin-bottom:8px">' +
        '<label class="fl">Peso lombrichi (kg)<input type="number" min="0" max="50" step="0.1" data-c3="lombrico.wormKg" value="' + esc(fd.lombrico.wormKg) + '"></label>' +
        '<label class="fl">Superficie lettiera (m²)<input type="number" min="0" max="20" step="0.05" data-c3="lombrico.areaM2" value="' + esc(fd.lombrico.areaM2) + '"></label>' +
      "</div>" +
      '<label class="fl" style="margin-bottom:8px">Scarti organici che vuoi dare (kg/settimana)<input type="number" min="0" max="200" step="0.5" data-c3="lombrico.scrapsKgWeek" value="' + esc(fd.lombrico.scrapsKgWeek) + '"></label>' +
      '<div class="kv">' +
        "<div><span>Capacità max settimanale</span><b>" + (lomb.capMax != null ? nf(lomb.capMax, 1) + " kg/sett" + badge("lombrico.carico_kg_m2_sett") + badge("lombrico.rapporto_cibo_peso_sett") : "—") + "</b></div>" +
        "<div><span>Potenziale annuo</span><b>" + (lomb.annualPotentialKg != null ? nf(lomb.annualPotentialKg, 0) + " kg/anno" : "—") + "</b></div>" +
      "</div>" +
      '<p style="margin:8px 0 4px">' +
        (lomb.overloaded
          ? '<span class="tag bad">Sovraccarico: riduci a ≤ ' + nf(lomb.capMax, 1) + " kg/sett (limite: " + esc(lomb.limiting) + ")</span>"
          : '<span class="tag good">Carico sostenibile (limite: ' + esc(lomb.limiting || "—") + ")</span>") +
      "</p>" +
      '<p class="note">' + climateMsg + " " +
        [
          lomb.cnIniziale != null ? "C:N ~" + nf(lomb.cnIniziale) + ":1" + badge("lombrico.cn_iniziale") : "",
          Array.isArray(lomb.umidita) ? "umidità " + nf(lomb.umidita[0]) + "–" + nf(lomb.umidita[1]) + "%" + badge("lombrico.umidita_perc") : "",
          lomb.ph != null ? "pH ~" + nf(lomb.ph, 0) + badge("lombrico.ph") : ""
        ].filter(Boolean).join(" · ") +
      "</p>" +
    "</div>";
  }

  function renderRotazioniHTML(F, fd) {
    var rot = calcRotazioni(F, fd.rotazioni);
    var famsList = getFAMS();

    function famSel(bedId, yrIdx, curVal) {
      return '<select data-c3-rot="' + esc(bedId) + "|" + yrIdx + '" aria-label="Famiglia anno -' + (yrIdx + 1) + '">' +
        '<option value="">—</option>' +
        famsList.map(function (f) {
          return '<option value="' + esc(f) + '"' + (curVal === f ? " selected" : "") + ">" + esc(f) + "</option>";
        }).join("") + "</select>";
    }

    var body = rot.rows.length
      ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Aiuola</th><th>Quest\'anno</th><th>Anno −1</th><th>Anno −2</th><th>Anno −3</th><th>Anno −4</th><th>Esito</th></tr></thead><tbody>' +
        rot.rows.map(function (r) {
          return "<tr><td><b>" + esc(r.bedName) + "</b></td>" +
            "<td>" + esc(r.curFams.join(", ") || "vuota") + "</td>" +
            "<td>" + famSel(r.bedId, 0, r.past[0]) + "</td>" +
            "<td>" + famSel(r.bedId, 1, r.past[1]) + "</td>" +
            "<td>" + famSel(r.bedId, 2, r.past[2]) + "</td>" +
            "<td>" + famSel(r.bedId, 3, r.past[3]) + "</td>" +
            '<td><span class="tag ' + r.status + '">' + esc(r.msg) + "</span></td></tr>";
        }).join("") + "</tbody></table></div>"
      : '<p class="note">Nessuna aiuola nel progetto.</p>';

    return '<div class="card full" data-c3-card="rotazioni">' +
      '<p class="eyebrow">Rotazioni multi-anno · controllo famiglie botaniche</p>' +
      '<h3>Evita di ripetere la stessa famiglia nella stessa aiuola</h3>' +
      '<p class="sub">Regola verificata (Clemson HGIC 1330): minimo ' +
        (rot.anniMin != null ? "<b>" + nf(rot.anniMin) + " anni</b>" + badge("rotazione.anni_min") : "—") +
        ", ottimale " +
        (Array.isArray(rot.anniOpt) ? "<b>" + nf(rot.anniOpt[0]) + "–" + nf(rot.anniOpt[1]) + " anni</b>" + badge("rotazione.anni_ottimali") : "—") + ".</p>" +
      body +
    "</div>";
  }

  function renderLerHTML(fd) {
    var r = calcLER(fd.ler);
    var spMap = getSP();
    var spOpts = Object.keys(spMap).filter(function (k) { return spMap[k].dove === "aiuola"; });

    function selSp(field, cur) {
      return '<select data-c3="ler.' + field + '">' + spOpts.map(function (k) {
        return '<option value="' + esc(k) + '"' + (k === cur ? " selected" : "") + ">" + esc(spMap[k].n) + "</option>";
      }).join("") + "</select>";
    }

    return '<div class="card" data-c3-card="ler">' +
      '<p class="eyebrow">Consociazione · indice LER</p>' +
      '<h3>Due colture insieme rendono di più che separate?</h3>' +
      '<p class="sub">Confronta le rese consociate con le rese pure: vantaggio reale oltre ' +
        (r.soglia != null ? "<b>LER &gt; " + nf(r.soglia, 1) + "</b>" + badge("ler.soglia_vantaggio") : "—") + ".</p>" +
      '<div class="form">' +
        '<div class="row2">' +
          '<label class="fl">Coltura A' + selSp("spA", r.spA) + "</label>" +
          '<label class="fl">Resa A in consociazione (kg/m²)<input type="number" min="0" max="30" step="0.1" data-c3="ler.yA" value="' + esc(fd.ler.yA) + '"></label>' +
        "</div>" +
        '<div class="row2">' +
          '<label class="fl">Coltura B' + selSp("spB", r.spB) + "</label>" +
          '<label class="fl">Resa B in consociazione (kg/m²)<input type="number" min="0" max="30" step="0.1" data-c3="ler.yB" value="' + esc(fd.ler.yB) + '"></label>' +
        "</div>" +
      "</div>" +
      '<div class="kv" style="margin-top:10px">' +
        "<div><span>LER calcolato</span><b>" + (r.ler != null ? nf(r.ler, 2) + calcBadge("(yA/yA_pura) + (yB/yB_pura)") : "—") + "</b></div>" +
        "<div><span>Esito</span><b>" + (r.advantage === true ? '<span class="tag good">Vantaggio (+' + nf((r.ler - r.soglia) * 100, 0) + "%)</span>" : (r.advantage === false ? '<span class="tag mid">Nessun vantaggio</span>' : "—")) + "</b></div>" +
      "</div>" +
      '<p class="note">Rese pure usate: ' +
        esc((spMap[r.spA] && spMap[r.spA].n) || r.spA) + " " + (r.pureA.v != null ? nf(r.pureA.v, 2) + " kg/m²" + badge(r.pureA.key, r.pureA.lv) : "—") + " · " +
        esc((spMap[r.spB] && spMap[r.spB].n) || r.spB) + " " + (r.pureB.v != null ? nf(r.pureB.v, 2) + " kg/m²" + badge(r.pureB.key, r.pureB.lv) : "—") + ".</p>" +
    "</div>";
  }

  function renderOpportunitaHTML(F, R, fd) {
    var opp = calcOpportunita(F, R, fd.oppPrices);
    var shown = opp.rows.slice(0, 10);
    var shownIds = {};
    shown.forEach(function (r) { shownIds[r.id] = true; });
    opp.rows.forEach(function (r) { if (r.active && !shownIds[r.id]) shown.push(r); });
    return '<div class="card full" data-c3-card="opportunita">' +
      '<p class="eyebrow">Costo opportunità · scelta colture</p>' +
      '<h3>Cosa rende di più per m² e per ora del tuo tempo</h3>' +
      '<p class="sub">Confronta le colture nel progetto con le alternative da aiuola, tenendo conto di clima e pH del terreno. Inserisci il tuo prezzo (€/kg) se vuoi vedere anche €/m² con fascia.</p>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Coltura</th><th class="n">kg/m²</th><th class="n">kg/ora</th><th class="n">Tuo €/kg</th><th class="n">€/m²</th></tr></thead><tbody>' +
      shown.map(function (r) {
        var dY = r.yVal < 0.01 ? 4 : 2;
        var tags = (r.active ? ' <span class="tag good">in progetto</span>' : "") +
          (r.climFit === "no" ? ' <span class="tag bad" title="' + esc(r.climWhy) + '">clima no</span>' : (r.climFit === "risk" ? ' <span class="tag mid" title="' + esc(r.climWhy) + '">clima</span>' : "")) +
          (!r.phOk ? ' <span class="tag mid">pH</span>' : (r.phUncertain ? ' <span class="tag mid">pH incerto</span>' : ""));
        var rngTip = r.rngLv === "fonte" ? "intervallo da fonte" : "forchetta ipotetica";
        var eurCell = r.eurM2 != null
          ? eur(r.eurM2) + tuoBadge() + '<br><span class="dim">' + eur(r.eurM2Lo) + "–" + eur(r.eurM2Hi) + "</span>"
          : "—";
        return "<tr><td><b>" + esc(r.name) + "</b>" + tags + "</td>" +
          '<td class="n">' + nf(r.yVal, dY) + badge(r.yKey) + '<br><span class="dim">' + nf(r.yLo, dY) + "–" + nf(r.yHi, dY) + badge(r.rngLv === "fonte" ? r.yKey : "__ip__", r.rngLv, rngTip) + "</span></td>" +
          '<td class="n">' + nf(r.kgPerHour, 1) + '<br><span class="dim">' + nf(r.kgPerHourLo, 1) + "–" + nf(r.kgPerHourHi, 1) + "</span></td>" +
          '<td class="n"><input type="number" min="0" max="200" step="0.5" placeholder="—" data-c3-opp="' + esc(r.id) + '" value="' + esc(fd.oppPrices[r.id] != null ? fd.oppPrices[r.id] : "") + '"></td>' +
          '<td class="n">' + eurCell + "</td></tr>";
      }).join("") + "</tbody></table></div>" +
      '<p class="note">Le fasce su kg/m², kg/ora e €/m² usano l\'intervallo della fonte dove verificato e non parziale, altrimenti una forchetta ipotetica (−30%/+20%). Nessun prezzo di mercato inventato: €/m² appare solo sui prezzi inseriti da te. Le ore/m² sono ancora segnaposto.</p>' +
    "</div>";
  }

  function renderSperimentaHTML(F, fd) {
    var spMap = getSP();
    var spList = Object.keys(spMap);
    var trials = fd.sperimenta || [];
    var rows = trials.length
      ? '<div class="tbl-wrap" style="margin-top:8px"><table class="tbl"><thead><tr><th>Coltura prova</th><th>Riferimento</th><th class="n">Area (m²)</th><th class="n">Resa oss. (kg/m²)</th><th>Note</th><th></th></tr></thead><tbody>' +
        trials.map(function (tr) {
          var refY = tr.refSp ? (fv(tr.refSp + ".y") || (spMap[tr.refSp] && spMap[tr.refSp].par && spMap[tr.refSp].par.y)) : null;
          var obsKgM2 = tr.area > 0 && tr.kgObs !== "" && Number.isFinite(+tr.kgObs) ? (+tr.kgObs / tr.area) : null;
          var cmp = (obsKgM2 != null && refY > 0)
            ? ' <span class="tag ' + (obsKgM2 >= refY ? "good" : "mid") + '">' + (obsKgM2 >= refY ? "+" : "") + nf((obsKgM2 / refY - 1) * 100, 0) + "% vs rif.</span>"
            : "";
          return "<tr><td><b>" + esc(tr.coltura) + "</b>" + tuoBadge() + "</td>" +
            "<td>" + esc((spMap[tr.refSp] && spMap[tr.refSp].n) || "—") + "</td>" +
            '<td class="n">' + nf(tr.area, 1) + "</td>" +
            '<td class="n">' + (obsKgM2 != null ? nf(obsKgM2, 2) + cmp : "in corso") + "</td>" +
            "<td>" + esc(tr.note || "") + "</td>" +
            '<td><button class="btn sm warn" type="button" data-c3-rmtrial="' + esc(tr.id) + '">×</button></td></tr>';
        }).join("") + "</tbody></table></div>"
      : '<p class="note">Nessuna parcella di prova ancora registrata.</p>';

    return '<div class="card full" data-c3-card="sperimenta">' +
      '<p class="eyebrow">Modalità «sperimenta» · parcelle prova</p>' +
      '<h3>Prova una coltura nuova su una piccola quota prima di estenderla</h3>' +
      '<p class="sub">Registra una parcella sperimentale, inserisci il raccolto reale e confrontalo con una coltura di riferimento del tuo terreno.</p>' +
      '<form class="form" data-c3-form="trial">' +
        '<div class="row2">' +
          '<label class="fl">Coltura o varietà da provare<input type="text" name="coltura" required placeholder="es. Patata viola / Topinambur"></label>' +
          '<label class="fl">Coltura di riferimento<select name="refSp"><option value="">Nessuna</option>' + spList.map(function (k) { return '<option value="' + esc(k) + '">' + esc(spMap[k].n) + "</option>"; }).join("") + "</select></label>" +
        "</div>" +
        '<div class="row2">' +
          '<label class="fl">Superficie parcella (m²)<input type="number" name="area" min="0.2" max="500" step="0.5" value="2" required></label>' +
          '<label class="fl">Raccolto osservato (kg, opzionale)<input type="number" name="kgObs" min="0" max="5000" step="0.1" placeholder="es. 6.5"></label>' +
        "</div>" +
        '<div class="row2">' +
          '<label class="fl">Nota (terreno, clima, esito)<input type="text" name="note" placeholder="es. Resiste bene al freddo di maggio"></label>' +
          '<div style="display:flex;align-items:end"><button class="btn pri" type="submit">Aggiungi prova</button></div>' +
        "</div>" +
      "</form>" +
      rows +
    "</div>";
  }

  function renderCostiRealiHTML(F, plannedInv, plannedAnn, fd) {
    var cr = calcCostiReali(plannedInv, plannedAnn, fd.costiReali);
    var list = fd.costiReali || [];
    var valsAll = list.map(function (e) { return +e.importo; }).filter(function (v) { return Number.isFinite(v) && v >= 0; });
    var empBlock = valsAll.length >= 2
      ? '<p class="note" style="margin:0 0 10px"><b>Intervallo empirico spese reali (M1, n=' + valsAll.length + '):</b> min ' +
          eur(Math.min.apply(null, valsAll)) + " · mediana " + eur(medianOf(valsAll)) + " · max " + eur(Math.max.apply(null, valsAll)) + tuoBadge("distribuzione reale delle voci registrate") + "</p>"
      : '<p class="note" style="margin:0 0 10px">Sui prezzi segnaposto sopra vale solo il margine prudenziale scelto da te; registra almeno 2 spese reali qui sotto per vedere l\'intervallo empirico [min, mediana, max] delle tue spese.</p>';
    var rows = list.length
      ? '<div class="tbl-wrap" style="margin-top:8px"><table class="tbl"><thead><tr><th>Data</th><th>Tipo</th><th>Descrizione</th><th class="n">Speso</th><th></th></tr></thead><tbody>' +
        list.map(function (e) {
          return "<tr><td class=\"mono\">" + esc(e.data) + "</td><td>" + (e.tipo === "inv" ? "Investimento" : "Annuale") + "</td><td>" + esc(e.desc) + tuoBadge() + '</td><td class="n">' + eur(e.importo) + '</td><td><button class="btn sm warn" type="button" data-c3-rmcost="' + esc(e.id) + '">×</button></td></tr>';
        }).join("") + "</tbody></table></div>"
      : '<p class="note">Nessuna spesa reale ancora registrata per questo terreno.</p>';

    return '<div class="card full" data-c3-card="costi-reali">' +
      '<p class="eyebrow">Costi reali vs previsti · salvataggio e backup</p>' +
      '<h3>Registra le spese vere e porta i tuoi dati con te</h3>' +
      '<p class="sub">Tutto resta salvato sul tuo dispositivo. Puoi esportare o importare un file JSON di backup in qualsiasi momento.</p>' +
      '<div class="kpis" style="margin-bottom:10px">' +
        '<div class="kpi"><span>Investimenti reali' + tuoBadge() + '</span><b>' + eur(cr.realInv) + '</b><small>previsti ' + eur(cr.plannedInv) + " (" + (cr.deltaInv >= 0 ? "+" : "") + eur(cr.deltaInv) + ")</small></div>" +
        '<div class="kpi"><span>Spese annue reali' + tuoBadge() + '</span><b>' + eur(cr.realAnn) + '</b><small>previste ' + eur(cr.plannedAnn) + " (" + (cr.deltaAnn >= 0 ? "+" : "") + eur(cr.deltaAnn) + ")</small></div>" +
        '<div class="kpi"><span>Totale reale</span><b>' + eur(cr.realTot) + '</b><small>' + cr.count + " voci registrate</small></div>" +
        '<div class="kpi"><span>Scostamento totale</span><b>' + (cr.realTot - cr.plannedTot >= 0 ? "+" : "") + eur(cr.realTot - cr.plannedTot) + '</b><small>reale − previsto</small></div>' +
      "</div>" +
      empBlock +
      '<form class="form" data-c3-form="cost">' +
        '<div class="row2">' +
          '<label class="fl">Data<input type="date" name="data" value="' + esc(new Date().toISOString().slice(0, 10)) + '" required></label>' +
          '<label class="fl">Categoria<select name="tipo"><option value="ann">Spesa annuale (semi, compost, acqua…)</option><option value="inv">Investimento (bancali, impianto, piante…)</option></select></label>' +
        "</div>" +
        '<div class="row2">' +
          '<label class="fl">Descrizione<input type="text" name="desc" required placeholder="es. Piantine pomodoro e tubi goccia"></label>' +
          '<label class="fl">Importo (€)<input type="number" name="importo" min="0" max="100000" step="0.5" required placeholder="es. 45"></label>' +
        "</div>" +
        '<div class="btnrow">' +
          '<button class="btn pri" type="submit">Registra spesa</button>' +
          '<button class="btn" type="button" data-c3-act="export">Esporta backup JSON</button>' +
          '<label class="btn" style="cursor:pointer">Importa JSON<input type="file" accept="application/json,.json" data-c3-act="import" hidden></label>' +
          '<button class="btn" type="button" data-c3-act="print">Stampa scheda</button>' +
        "</div>" +
        '<p class="note" data-c3-io-msg style="margin:4px 0 0"></p>' +
      "</form>" +
      rows +
    "</div>";
  }

  /* ---------- binding eventi su contenitore ---------- */
  function setNested(obj, path, val) {
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      if (!cur[parts[i]] || typeof cur[parts[i]] !== "object") cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = val;
  }

  function bindContainer(el, getCtx, rerender) {
    if (!el || el.dataset.c3Bound === "1") return;
    el.dataset.c3Bound = "1";

    el.addEventListener("change", function (ev) {
      var ctx = getCtx();
      if (!ctx || !ctx.F) return;
      var fd = fieldData(ctx.F.id);
      var t = ev.target;

      if (t.dataset.c3Act === "import" && t.files && t.files[0]) {
        var reader = new FileReader();
        reader.onload = function () {
          var res = importAllJSON(String(reader.result || ""));
          var msgEl = el.querySelector("[data-c3-io-msg]");
          if (res.ok) {
            if (msgEl) msgEl.textContent = "Backup importato: ricarico la pagina…";
            setTimeout(function () { location.reload(); }, 400);
          } else if (msgEl) {
            msgEl.textContent = "Errore importazione: " + res.error;
          }
        };
        reader.readAsText(t.files[0]);
        return;
      }

      if (t.dataset.c3) {
        var v = t.type === "number" ? (t.value === "" ? "" : parseFloat(t.value)) : t.value;
        if (t.type === "number" && v !== "" && !Number.isFinite(v)) return;
        setNested(fd, t.dataset.c3, v);
        saveStore();
        rerender();
        return;
      }

      if (t.dataset.c3Rot) {
        var p = t.dataset.c3Rot.split("|");
        var bid = p[0];
        var yi = parseInt(p[1], 10);
        if (!Array.isArray(fd.rotazioni[bid])) {
          var bedRef = (ctx.F.beds || []).find(function (b) { return b.id === bid; });
          fd.rotazioni[bid] = [bedRef && bedRef.prev ? bedRef.prev : "", "", "", ""];
        }
        fd.rotazioni[bid][yi] = t.value;
        saveStore();
        rerender();
        return;
      }

      if (t.dataset.c3Opp) {
        var pv = t.value === "" ? "" : parseFloat(t.value);
        if (pv !== "" && (!Number.isFinite(pv) || pv < 0)) return;
        if (pv === "") delete fd.oppPrices[t.dataset.c3Opp];
        else fd.oppPrices[t.dataset.c3Opp] = pv;
        saveStore();
        rerender();
      }
    });

    el.addEventListener("click", function (ev) {
      var ctx = getCtx();
      if (!ctx || !ctx.F) return;
      var fd = fieldData(ctx.F.id);
      var btn = ev.target.closest("button");
      if (!btn) return;

      if (btn.dataset.c3Scen) {
        fd.scen = btn.dataset.c3Scen;
        saveStore();
        if (typeof ctx.onScenarioChange === "function") {
          var sc = window.RADICE_SCENARI ? window.RADICE_SCENARI.getScenario(ctx.F.terr, fd.scen) : null;
          ctx.onScenarioChange(fd.scen, sc);
        }
        if (el.isConnected) rerender();
        return;
      }

      if (btn.dataset.c3Rmtrial) {
        fd.sperimenta = fd.sperimenta.filter(function (x) { return x.id !== btn.dataset.c3Rmtrial; });
        saveStore();
        rerender();
        return;
      }

      if (btn.dataset.c3Rmcost) {
        fd.costiReali = fd.costiReali.filter(function (x) { return x.id !== btn.dataset.c3Rmcost; });
        saveStore();
        rerender();
        return;
      }

      if (btn.dataset.c3Act === "export") {
        var json = exportAllJSON();
        var blob = new Blob([json], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "radice-backup-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        var msgEl = el.querySelector("[data-c3-io-msg]");
        if (msgEl) msgEl.textContent = "Backup esportato (" + a.download + ").";
        return;
      }

      if (btn.dataset.c3Act === "print") {
        window.print();
      }
    });

    el.addEventListener("submit", function (ev) {
      var form = ev.target;
      if (!form || !form.dataset.c3Form) return;
      ev.preventDefault();
      var ctx = getCtx();
      if (!ctx || !ctx.F) return;
      var fd = fieldData(ctx.F.id);

      if (form.dataset.c3Form === "trial") {
        var col = (form.elements.coltura.value || "").trim();
        var area = parseFloat(form.elements.area.value);
        var kgRaw = form.elements.kgObs.value;
        if (!col || !Number.isFinite(area) || area <= 0) return;
        fd.sperimenta.unshift({
          id: uid(),
          coltura: col,
          refSp: form.elements.refSp.value || "",
          area: area,
          kgObs: kgRaw === "" ? "" : Math.max(0, parseFloat(kgRaw) || 0),
          note: (form.elements.note.value || "").trim()
        });
        saveStore();
        rerender();
        return;
      }

      if (form.dataset.c3Form === "cost") {
        var desc = (form.elements.desc.value || "").trim();
        var imp = parseFloat(form.elements.importo.value);
        if (!desc || !Number.isFinite(imp) || imp < 0) return;
        fd.costiReali.unshift({
          id: uid(),
          data: form.elements.data.value || new Date().toISOString().slice(0, 10),
          tipo: form.elements.tipo.value === "inv" ? "inv" : "ann",
          desc: desc,
          importo: imp
        });
        saveStore();
        rerender();
      }
    });
  }

  /* ---------- punti di aggancio pubblici per index.html ---------- */
  function mountSuolo(el, ctx) {
    if (!el || !ctx || !ctx.F) return;
    el._c3Ctx = ctx;
    function draw() {
      var c = el._c3Ctx;
      if (!c || !c.F) return;
      el.innerHTML = renderSuoloHTML(c.F, fieldData(c.F.id));
    }
    bindContainer(el, function () { return el._c3Ctx; }, draw);
    draw();
  }

  function mountCircolari(el, ctx) {
    if (!el || !ctx || !ctx.F) return;
    el._c3Ctx = ctx;
    function draw() {
      var c = el._c3Ctx;
      if (!c || !c.F) return;
      var F = c.F;
      var fd = fieldData(F.id);
      var R = c.R || { water: [], waterTot: 0, hours: 0, over: 0 };
      var climMap = getCLIM();
      var baseP = climMap[F.terr] ? climMap[F.terr].p : [];
      var piog = calcPioggia(F, baseP, R.water, fd.scen, fd.pioggia);
      var comp = calcCompost(fd.compost);
      var lomb = calcLombrico(F, fd.scen, fd.lombrico);
      var costiR = calcCostiReali(c.plannedInv || 0, c.plannedAnn || 0, fd.costiReali);
      var scenHtml = window.RADICE_SCENARI
        ? window.RADICE_SCENARI.renderCard(F.terr, fd.scen, baseP)
        : "";

      el.innerHTML =
        renderInsiemeHTML(F, R, piog, comp, lomb, costiR) +
        renderPlausibilitaHTML(F, R, fd) +
        scenHtml +
        '<div class="grid2">' + renderPioggiaHTML(piog, fd) + renderCompostHTML(comp, fd) + "</div>" +
        '<div class="grid2">' + renderLombricoHTML(lomb, fd) + renderLerHTML(fd) + "</div>" +
        renderRotazioniHTML(F, fd) +
        renderOpportunitaHTML(F, R, fd) +
        renderSperimentaHTML(F, fd);
    }
    bindContainer(el, function () { return el._c3Ctx; }, draw);
    draw();
  }

  function mountCostiReali(el, ctx) {
    if (!el || !ctx || !ctx.F) return;
    el._c3Ctx = ctx;
    function draw() {
      var c = el._c3Ctx;
      if (!c || !c.F) return;
      el.innerHTML = renderCostiRealiHTML(c.F, c.plannedInv || 0, c.plannedAnn || 0, fieldData(c.F.id));
    }
    bindContainer(el, function () { return el._c3Ctx; }, draw);
    draw();
  }

  function setScenario(fid, scenId) {
    if (scenId !== "secco" && scenId !== "medio" && scenId !== "umido") return;
    var fd = fieldData(fid);
    if (fd.scen !== scenId) {
      fd.scen = scenId;
      saveStore();
    }
  }

  return {
    fe: fe,
    fv: fv,
    frange: frange,
    fieldData: fieldData,
    setScenario: setScenario,
    shrinkageEstimate: shrinkageEstimate,
    calcSchedaTerreno: calcSchedaTerreno,
    renderSchedaTerrenoHTML: renderSchedaTerrenoHTML,
    calcPlausibilita: calcPlausibilita,
    calcSuolo: calcSuolo,
    calcPioggia: calcPioggia,
    calcCompost: calcCompost,
    calcLombrico: calcLombrico,
    calcRotazioni: calcRotazioni,
    calcLER: calcLER,
    calcOpportunita: calcOpportunita,
    calcCostiReali: calcCostiReali,
    exportAllJSON: exportAllJSON,
    importAllJSON: importAllJSON,
    mountSuolo: mountSuolo,
    mountCircolari: mountCircolari,
    mountCostiReali: mountCostiReali
  };
})();
