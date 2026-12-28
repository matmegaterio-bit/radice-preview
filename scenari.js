/* Radice 2.0 · Modulo C3 – Scenari climatici (medio / secco / umido) ed etichette registro fonti.
   Script classico (compatibile con file:// e PWA, senza build step).
   Regola d'oro: legge SOLO voci con verificato !== null da FONTI (fonti.js). Nessun numero agronomico/climatico fisso nel codice. */
window.RADICE_SCENARI = (function () {
  "use strict";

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

  /* Accesso sicuro alle sole voci verificate di FONTI */
  function verified(key) {
    if (typeof FONTI !== "object" || !FONTI) return null;
    var f = FONTI[key];
    return f && f.verificato ? f : null;
  }

  function val(key) {
    var f = verified(key);
    if (!f || f.valore === undefined || f.valore === null) return null;
    return f.valore;
  }

  function badge(key) {
    var f = verified(key);
    if (!f) {
      return '<i class="lv lv-seg" title="Dato non ancora verificato in FONTI" role="img" aria-label="Segnaposto"></i>';
    }
    var lvKey = (f.lv === "fonte" || f.lv === "calc") ? f.lv : "fonte";
    var lvName = lvKey === "fonte" ? "Da fonte" : "Calcolato";
    var tip = [lvName, f.ref, f.punto, "verificato il " + f.verificato].filter(Boolean).join(" · ");
    return '<i class="lv lv-' + lvKey + '" title="' + esc(tip) + '" role="img" aria-label="' + esc(lvName) + '"></i>';
  }

  function regionOf(terrKey) {
    if (terrKey === "diano") return "imperia";
    if (terrKey === "entracque" || terrKey === "cambiano") return "piemonte";
    return null;
  }

  function regionLabel(reg) {
    if (reg === "imperia") return "Imperia (ARPAL Liguria, riferimento costiero)";
    if (reg === "piemonte") return "Piemonte (ARPA Piemonte, normale 1991–2020)";
    return "Territorio generico";
  }

  function getScenario(terrKey, id) {
    var reg = regionOf(terrKey);
    var sid = (id === "secco" || id === "umido") ? id : "medio";
    var keysUsed = [];
    var missingKeys = [];

    function pull(k) {
      var v = val(k);
      if (v != null) keysUsed.push(k);
      else missingKeys.push(k);
      return v;
    }

    var kRefP = reg ? "clima." + reg + "_pioggia_media_mm" : null;
    var kRefT = reg ? "clima." + reg + "_tmedia_c" : null;
    var refRainMm = kRefP ? pull(kRefP) : null;
    var refTmean = kRefT ? pull(kRefT) : null;

    if (sid === "medio") {
      return {
        id: "medio",
        label: "Anno medio",
        shortLabel: "Medio",
        region: reg,
        regionName: regionLabel(reg),
        dP_perc: 0,
        rainFactor: 1,
        dT: 0,
        dTFromSource: true,
        refRainMm: refRainMm,
        refTmean: refTmean,
        keysUsed: keysUsed,
        missingKeys: missingKeys,
        available: true,
        note: reg
          ? "Climatologia di riferimento del territorio (nessuna variazione applicata)."
          : "Climatologia locale senza variazioni."
      };
    }

    if (sid === "secco") {
      var kDpS = reg ? "clima." + reg + "_secco_pioggia_var_perc" : null;
      var kDtS = reg ? "clima." + reg + "_secco_t_anomalia_c" : null;
      var dPS = kDpS ? pull(kDpS) : null;
      var dTS = kDtS ? pull(kDtS) : null;
      var spiS = pull("clima.spi_secco_soglia");
      var decS = pull("clima.decile_secco_max_perc");
      var probS = pull("clima.pioggia_affidabile_prob");
      return {
        id: "secco",
        label: "Anno secco",
        shortLabel: "Secco",
        region: reg,
        regionName: regionLabel(reg),
        dP_perc: dPS,
        rainFactor: dPS != null ? Math.max(0, 1 + dPS / 100) : null,
        dT: dTS != null ? dTS : 0,
        dTFromSource: dTS != null,
        refRainMm: refRainMm,
        refTmean: refTmean,
        spiThreshold: spiS,
        decileMaxPerc: decS,
        dependableProb: probS,
        keyDp: kDpS,
        keyDt: kDtS,
        keysUsed: keysUsed,
        missingKeys: missingKeys,
        available: dPS != null,
        note: dPS != null
          ? "Basato sull'anno secco di riferimento 2022 (" + regionLabel(reg) + ")."
          : "Dati regionali per scenario secco non ancora verificati."
      };
    }

    /* sid === "umido" */
    var kDpU = reg ? "clima." + reg + "_umido_pioggia_var_perc" : null;
    var kDtU = reg === "piemonte" ? "clima.piemonte_umido_t_anomalia_c" : null;
    var dPU = kDpU ? pull(kDpU) : null;
    var dTU = kDtU ? pull(kDtU) : null;
    var spiU = pull("clima.spi_umido_soglia");
    return {
      id: "umido",
      label: "Anno umido",
      shortLabel: "Umido",
      region: reg,
      regionName: regionLabel(reg),
      dP_perc: dPU,
      rainFactor: dPU != null ? Math.max(0, 1 + dPU / 100) : null,
      dT: dTU != null ? dTU : 0,
      dTFromSource: dTU != null,
      refRainMm: refRainMm,
      refTmean: refTmean,
      spiThreshold: spiU,
      keyDp: kDpU,
      keyDt: kDtU,
      keysUsed: keysUsed,
      missingKeys: missingKeys,
      available: dPU != null,
      note: dPU != null
        ? (dTU != null
            ? "Basato sull'anno umido di riferimento 2024 (" + regionLabel(reg) + ")."
            : "Basato sull'anno umido 2024 (" + regionLabel(reg) + "); anomalia termica non riportata separatamente in fonte per l'umido (usato +0 °C).")
        : "Dati regionali per scenario umido non ancora verificati."
    };
  }

  function listScenarios(terrKey) {
    return [
      getScenario(terrKey, "secco"),
      getScenario(terrKey, "medio"),
      getScenario(terrKey, "umido")
    ];
  }

  function applyToRainSeries(rainMonthly, scenario) {
    if (!Array.isArray(rainMonthly)) return [];
    var f = scenario && Number.isFinite(scenario.rainFactor) ? scenario.rainFactor : 1;
    return rainMonthly.map(function (mm) { return Math.max(0, (+mm || 0) * f); });
  }

  function classifySPI(spi) {
    var lo = val("clima.spi_secco_soglia");
    var hi = val("clima.spi_umido_soglia");
    if (!Number.isFinite(+spi) || lo == null || hi == null) {
      return { classe: "non determinabile", lv: "seg", note: "Soglie SPI non disponibili." };
    }
    var x = +spi;
    if (x <= lo) return { classe: "Secco (SPI ≤ " + nf(lo, 1) + ")", lv: "fonte", tag: "bad" };
    if (x >= hi) return { classe: "Umido (SPI ≥ +" + nf(hi, 1) + ")", lv: "fonte", tag: "mid" };
    return { classe: "Nella norma (" + nf(lo, 1) + " < SPI < +" + nf(hi, 1) + ")", lv: "fonte", tag: "good" };
  }

  /* Etichette leggibili in italiano per tutte le chiavi di modulo nel registro Qualità dei dati */
  var LABELS = {
    "agrumi.ph": "Agrumi (generale): pH",
    "agrumi.tmin": "Agrumi (generale): temperatura minima tollerata (°C)",
    "clima.albedo_prato_rif": "Clima: albedo prato di riferimento (FAO-56)",
    "clima.decile_secco_max_perc": "Clima: soglia decile anno secco (%)",
    "clima.entracque_correzione_quota_c": "Clima Entracque: correzione quota (gradiente alpino, °C)",
    "clima.imperia_pioggia_media_mm": "Clima Imperia: pioggia media annua (mm)",
    "clima.imperia_secco_pioggia_var_perc": "Clima Imperia: variazione pioggia anno secco (%)",
    "clima.imperia_secco_t_anomalia_c": "Clima Imperia: anomalia termica anno secco (°C)",
    "clima.imperia_tmedia_c": "Clima Imperia: temperatura media annua (°C)",
    "clima.imperia_umido_pioggia_var_perc": "Clima Imperia: variazione pioggia anno umido (%)",
    "clima.piemonte_pioggia_media_mm": "Clima Piemonte: pioggia media annua (mm)",
    "clima.piemonte_secco_pioggia_var_perc": "Clima Piemonte: variazione pioggia anno secco (%)",
    "clima.piemonte_secco_t_anomalia_c": "Clima Piemonte: anomalia termica anno secco (°C)",
    "clima.piemonte_tmedia_c": "Clima Piemonte: temperatura media annua (°C)",
    "clima.piemonte_umido_pioggia_var_perc": "Clima Piemonte: variazione pioggia anno umido (%)",
    "clima.piemonte_umido_t_anomalia_c": "Clima Piemonte: anomalia termica anno umido (°C)",
    "clima.pioggia_affidabile_prob": "Clima: probabilità pioggia affidabile (%)",
    "clima.spi_secco_soglia": "Clima: soglia SPI anno secco",
    "clima.spi_umido_soglia": "Clima: soglia SPI anno umido",
    "compost.cn_cippato_segatura": "Compost: C:N cippato e segatura",
    "compost.cn_foglie": "Compost: C:N foglie autunnali",
    "compost.cn_iniziale": "Compost: C:N iniziale ideale",
    "compost.cn_maturo": "Compost: C:N compost maturo",
    "compost.cn_paglia": "Compost: C:N paglia",
    "compost.cn_scarti_veg": "Compost: C:N scarti vegetali",
    "compost.cn_sfalci": "Compost: C:N sfalci d'erba",
    "compost.igienizzazione_epa_c": "Compost: temperatura igienizzazione EPA (°C)",
    "compost.ossigeno_min_perc": "Compost: ossigeno minimo aerobico (%)",
    "compost.ph": "Compost: pH ottimale",
    "compost.temp_termofila_c": "Compost: fase termofila (°C)",
    "compost.umidita_perc": "Compost: umidità ottimale (%)",
    "compost.volume_min_litri": "Compost: volume minimo autoriscaldamento (L)",
    "ler.soglia_vantaggio": "Consociazione: soglia vantaggio LER",
    "lombrico.carico_kg_m2_sett": "Lombricompost: carico max per superficie (kg/m²·sett)",
    "lombrico.cn_iniziale": "Lombricompost: C:N iniziale ideale",
    "lombrico.ph": "Lombricompost: pH ideale",
    "lombrico.rapporto_cibo_peso_sett": "Lombricompost: razione su peso lombrichi (×/sett)",
    "lombrico.temp_c": "Lombricompost: temperatura attiva (°C)",
    "lombrico.umidita_perc": "Lombricompost: umidità ottimale (%)",
    "pioggia.cisterna_soglia_litri": "Pioggia: soglia bidone → cisterna (L)",
    "pioggia.coeff_deflusso_tetto": "Pioggia: coefficiente deflusso tetto",
    "pioggia.first_flush_l_m2": "Pioggia: deviatore prima pioggia (L/m²)",
    "rotazione.anni_min": "Rotazione: intervallo minimo stessa famiglia (anni)",
    "rotazione.anni_ottimali": "Rotazione: ciclo ottimale (anni)",
    "suolo.awc_argilloso_mm_m": "Suolo: riserva idrica AWC argilloso (mm/m)",
    "suolo.awc_franco_mm_m": "Suolo: riserva idrica AWC franco (mm/m)",
    "suolo.awc_franco_sabbioso_mm_m": "Suolo: riserva idrica AWC franco-sabbioso (mm/m)",
    "suolo.awc_sabbioso_mm_m": "Suolo: riserva idrica AWC sabbioso (mm/m)",
    "suolo.calce_argilloso_55_60_g_m2": "Suolo: dose calce argilloso 5,5→6,0 (g/m²)",
    "suolo.calce_franco_55_60_g_m2": "Suolo: dose calce franco 5,5→6,0 (g/m²)",
    "suolo.calce_sabbioso_55_60_g_m2": "Suolo: dose calce sabbioso 5,5→6,0 (g/m²)",
    "suolo.calce_som_maggiorazione_perc": "Suolo: maggiorazione calce con SOM 4–5% (%)",
    "suolo.drenaggio_ottimale_mm_h": "Suolo: drenaggio ottimale (mm/h)",
    "suolo.drenaggio_rapido_mm_h": "Suolo: soglia drenaggio molto rapido (mm/h)",
    "suolo.drenaggio_scarso_mm_h": "Suolo: soglia drenaggio scarso (mm/h)",
    "suolo.ph_orto_ottimale": "Suolo: pH ottimale orto",
    "suolo.som_max_perc": "Suolo: limite massimo sostanza organica (%)",
    "suolo.som_sabbioso_buono_perc": "Suolo: SOM buona in suolo sabbioso (%)",
    "suolo.som_soglia_resa_perc": "Suolo: soglia SOM beneficio resa (%)",
    "suolo.zolfo_argilloso_75_65_g_m2": "Suolo: dose zolfo argilloso 7,5→6,5 (g/m²)",
    "suolo.zolfo_franco_75_65_g_m2": "Suolo: dose zolfo franco 7,5→6,5 (g/m²)",
    "suolo.zolfo_sabbioso_75_65_g_m2": "Suolo: dose zolfo sabbioso 7,5→6,5 (g/m²)"
  };

  function labelOf(key) {
    return LABELS[key] || null;
  }

  /* Scheda UI pronta per Prevedi / Moduli */
  function renderCard(terrKey, activeId, baseRainMonthly) {
    var list = listScenarios(terrKey);
    var cur = getScenario(terrKey, activeId);
    var baseSum = Array.isArray(baseRainMonthly)
      ? baseRainMonthly.reduce(function (a, b) { return a + (+b || 0); }, 0)
      : null;
    var scenSum = (baseSum != null && cur.rainFactor != null) ? baseSum * cur.rainFactor : null;
    var albedo = val("clima.albedo_prato_rif");
    var spiS = val("clima.spi_secco_soglia");
    var spiU = val("clima.spi_umido_soglia");
    var probS = val("clima.pioggia_affidabile_prob");
    var decS = val("clima.decile_secco_max_perc");

    var btns = list.map(function (sc) {
      var dpTxt = sc.dP_perc == null ? "" : (sc.dP_perc === 0 ? "" : " (" + (sc.dP_perc > 0 ? "+" : "") + nf(sc.dP_perc) + "%)");
      return '<button type="button" data-c3-scen="' + esc(sc.id) + '" aria-pressed="' + (sc.id === cur.id) + '">' + esc(sc.shortLabel + dpTxt) + "</button>";
    }).join("");

    var dpDisplay = cur.dP_perc == null
      ? "—"
      : (cur.dP_perc > 0 ? "+" : "") + nf(cur.dP_perc) + "%" + (cur.keyDp ? badge(cur.keyDp) : "");
    var dtDisplay = (cur.dT > 0 ? "+" : "") + nf(cur.dT, 1) + " °C" + (cur.keyDt && cur.dTFromSource ? badge(cur.keyDt) : "");
    var kRefP = cur.region ? "clima." + cur.region + "_pioggia_media_mm" : null;
    var kRefT = cur.region ? "clima." + cur.region + "_tmedia_c" : null;

    return '<div class="card full" data-c3-card="scenari">' +
      '<p class="eyebrow">Scenari climatici reali · ' + esc(cur.regionName) + "</p>" +
      '<div style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;margin-bottom:10px">' +
        '<div><h3 style="margin:0">' + esc(cur.label) + '</h3><p class="sub" style="margin:2px 0 0">' + esc(cur.note) + "</p></div>" +
        '<div class="seg" role="group" aria-label="Scenario climatico">' + btns + "</div>" +
      "</div>" +
      '<div class="kv">' +
        "<div><span>Pioggia scenario</span><b>" + dpDisplay + (scenSum != null ? " · " + nf(scenSum) + " mm/anno" : "") + "</b></div>" +
        "<div><span>Anomalia termica</span><b>" + dtDisplay + "</b></div>" +
        "<div><span>Media regionale pioggia</span><b>" + (cur.refRainMm != null ? nf(cur.refRainMm, 1) + " mm" + badge(kRefP) : "—") + "</b></div>" +
        "<div><span>Media regionale T</span><b>" + (cur.refTmean != null ? nf(cur.refTmean, 1) + " °C" + badge(kRefT) : "—") + "</b></div>" +
      "</div>" +
      '<p class="note">Criteri statistici verificati: ' +
        [
          spiS != null && spiU != null ? "indice SPI secco ≤ " + nf(spiS, 1) + badge("clima.spi_secco_soglia") + ", umido ≥ +" + nf(spiU, 1) + badge("clima.spi_umido_soglia") : "",
          decS != null ? "decile secco ≤ " + nf(decS) + "° percentile" + badge("clima.decile_secco_max_perc") : "",
          probS != null ? "pioggia affidabile FAO " + nf(probS) + "%" + badge("clima.pioggia_affidabile_prob") : "",
          albedo != null ? "albedo prato rif. " + nf(albedo, 2) + badge("clima.albedo_prato_rif") : ""
        ].filter(Boolean).join(" · ") +
      "</p></div>";
  }

  return {
    verified: verified,
    val: val,
    badge: badge,
    regionOf: regionOf,
    regionLabel: regionLabel,
    getScenario: getScenario,
    listScenarios: listScenarios,
    applyToRainSeries: applyToRainSeries,
    classifySPI: classifySPI,
    LABELS: LABELS,
    labelOf: labelOf,
    renderCard: renderCard
  };
})();
