/* Fonti dei dati del catalogo. Chiave: "specie.parametro", "specie.varietà.parametro" o "irr.metodo.variante.eff".
   Valore: {lv:"fonte"|"calc", ref, url, cit (frase della fonte), punto (pagina/tabella), nota, verificato (data o null)}.
   File generato e aggiornato dagli agenti: la riga dopo "const FONTI =" è JSON valido. */
const FONTI =
{
 "aglio.kc": {
  "cit": "Garlic 1.00 0.70 0.3",
  "lv": "fonte",
  "nota": "Kc mid per aglio (garlic) in condizioni standard.",
  "punto": "Tabella 12, sezione Small Vegetables",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "aglio.ph": {
  "cit": "Garlic Production ... Soils that are rich in organic matter with a pH of 6.0–6.5 are best.",
  "lv": "fonte",
  "nota": "Intervallo di pH consigliato per l'aglio (Penn State Extension; in alternativa Colorado State riporta 6.5–7.5).",
  "punto": "Sezione Site Selection and Planting (titolo pagina «Garlic Production»)",
  "ref": "Ford T.G., Fronk L., Kime L.F., Harper J.K., Bogash S.M., Orzolek M.D., Penn State Extension, Garlic Production, 2023",
  "url": "https://extension.psu.edu/garlic-production",
  "valore": [
   6.0,
   6.5
  ],
  "verificato": "2026-12-24"
 },
 "aglio.profondita_cm": {
  "cit": "Garlic 0.3-0.5",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per aglio: 0,3–0,5 m = 30–50 cm (valore conservativo 30 cm per irrigazione/suoli limitati).",
  "punto": "Chapter 8, Table 22 (Maximum Root Depth Zr)",
  "range": [
   30,
   50
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 30,
  "verificato": "2026-12-24"
 },
 "aglio.rw": {
  "cit": "Space the cloves 3–6 inches apart in rows and 9–24 inches between rows",
  "lv": "calc",
  "nota": "Punto medio dell'intervallo tra le file 9–24 in: 16,5 in × 0,0254 = 0,419 m, arrotondato a 0,42 m.",
  "punto": "Sezione Planting, spaziatura tra le file in pollici",
  "ref": "Phyllis Frederick, Erika Leviant, William Hlubik, Growing Garlic in the Home Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS1233, 2014",
  "url": "https://njaes.rutgers.edu/FS1233",
  "verificato": "2026-12-18"
 },
 "aglio.sp": {
  "cit": "Space the cloves 3–6 inches apart in rows",
  "lv": "calc",
  "nota": "Punto medio dell'intervallo sulla fila 3–6 in: 4,5 in × 0,0254 = 0,114 m, arrotondato a 0,11 m.",
  "punto": "Sezione Planting, spaziatura sulla fila in pollici",
  "ref": "Phyllis Frederick, Erika Leviant, William Hlubik, Growing Garlic in the Home Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS1233, 2014",
  "url": "https://njaes.rutgers.edu/FS1233",
  "verificato": "2026-12-18"
 },
 "aglio.tmin": {
  "cit": "Frost: Garlic shoots can tolerate air temperatures down to 20 degrees Fahrenheit without damage; temperatures below 10 degrees Fahrenheit may result in dieback and poor bulb development, so keep mulch on until temperatures are reliably warmer.",
  "lv": "calc",
  "nota": "Soglia di deperimento dei germogli di aglio esposti senza pacciamatura: (10 - 32) x 5/9 = -12,2 °C (10 °F; senza danni fino a 20 °F = -6,7 °C; i bulbilli dormienti sotto pacciamatura invernale tollerano temperature inferiori).",
  "punto": "Sezione Plant Care, voce Frost",
  "ref": "Burrows R., SDSU Extension, 2024",
  "url": "https://extension.sdstate.edu/garlic-how-grow-it",
  "valore": -12.2,
  "verificato": "2026-12-20"
 },
 "aglio.y": {
  "cit": "In most parts of West Virginia, garlic can be harvested ... Yields of 4 pounds or more per 10-foot row should be expected.",
  "lv": "calc",
  "nota": "Resa attesa minima 4 lb = 1,814 kg su fila da 10 ft (3,048 m); con interfila aglio.rw = 0,419 m (16,5 in, FS1233) -> 1,81437 / (3,048 * 0,4191) = 1,42 kg/m2.",
  "punto": "Sezione Harvesting, Curing and Storage",
  "ref": "Carpenter J., Harris N., Streets J., WVU Extension, 2021",
  "url": "https://extension.wvu.edu/lawn-gardening-pests/gardening/wv-garden-guide/growing-garlic-in-west-virginia",
  "valore": 1.42,
  "verificato": null
 },
 "agrumi.ph": {
  "cit": "Citrus prefers well-drained soil with a pH in the 6.0 to 6.5 range.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale generale per Citrus spp. (stessa citazione Clemson HGIC 1364 già verificata in chinotto.ph).",
  "punto": "Sezione Culture, voce Site Selection",
  "ref": "Snipes Z., Clemson Extension HGIC 1364, 2024",
  "url": "https://hgic.clemson.edu/factsheet/in-ground-citrus-production/",
  "valore": [
   6.0,
   6.5
  ],
  "verificato": "2026-12-25"
 },
 "agrumi.tmin": {
  "cit": "Temperatures below 25 °F, especially for extended periods, can cause significant damage to citrus trees.",
  "lv": "calc",
  "nota": "Soglia di danno severo agli agrumi: (25 - 32) × 5/9 = -3,9 °C (esposizione prolungata sotto 25 °F).",
  "punto": "Sezione Winter Care",
  "ref": "Jeffers A., Clemson Extension HGIC 1363, 2022",
  "url": "https://hgic.clemson.edu/factsheet/container-citrus-production/",
  "valore": -3.9,
  "verificato": "2026-12-24"
 },
 "albicocco.ch": {
  "cit": "Apricots are best adapted to areas with adequate chilling, which for apricots is 600 to 900 hours below 45° F.",
  "lv": "calc",
  "nota": "Punto medio di 600-900 ore di freddo (< 45 °F / 7,2 °C) = (600 + 900)/2 = 750 h; cultivar a basso freddo producono con 350 h.",
  "punto": "Sezione Site Selection, paragrafo Chilling hours",
  "ref": "UC Statewide IPM Program (UC ANR), Cultural Tips for Growing Apricot, 2026",
  "url": "https://ipm.ucanr.edu/home-and-landscape/cultural-tips-for-growing-apricot/",
  "valore": 750,
  "verificato": "2026-12-20"
 },
 "albicocco.kc": {
  "cit": "Apricots, Peaches, Stone Fruit ... no ground cover, killing frost 0.45 0.90 0.65",
  "lv": "fonte",
  "nota": "Kc mid = 0,90 per albicocco (senza copertura del suolo, con gelate invernali) in condizioni standard subumide.",
  "punto": "Table 12, sezione Fruit Trees (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "albicocco.ph": {
  "cit": "The soil pH should be 6.0-7.0 for plums, cherries and apricots.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale per albicocco (UNH Cooperative Extension, frase unica per susino, ciliegio e albicocco; sostituisce fonte MSU bloccata 403).",
  "punto": "Sezione Soil and Site",
  "ref": "UNH Cooperative Extension, Growing Fruits: Growing Plums, Cherries and Apricots in NH Home Orchards (fact sheet)",
  "url": "https://extension.unh.edu/resource/growing-fruits-growing-plums-cherries-and-apricots-nh-home-orchards-fact-sheet",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": "2026-12-24"
 },
 "albicocco.profondita_cm": {
  "cit": "Apricots, Peaches, Stone Fruit 1.0-2.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per drupacee/albicocco: 1,0–2,0 m = 100–200 cm (valore conservativo 100 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees)",
  "range": [
   100,
   200
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "albicocco.tmin": {
  "cit": "Approximate lethal temperatures for dormant fruit buds ... Apricot -25 -32",
  "lv": "fonte",
  "nota": "Temperatura letale approssimativa per gemme dormienti di albicocco in pieno inverno (-25 °F = -32 °C).",
  "punto": "Tabella Approximate lethal temperatures for dormant fruit buds (mid-winter conditions), riga Apricot",
  "ref": "Dick D., MSU Extension Fruit & Nuts, 2026",
  "url": "https://www.canr.msu.edu/news/cold-weather-is-coming-but-is-it-too-cold-for-fruit-likely-not",
  "valore": -32,
  "verificato": null
 },
 "albicocco.yt": {
  "cit": "Apricot | 13 x 20 | 3 to 6 bushels | A bushel of apricots weighs 50 pounds and yields 20 to 25 quarts.",
  "lv": "calc",
  "nota": "Resa media per albero di albicocco (≥10 anni, sesto 13×20 ft = 4,0×6,1 m): 3-6 bushel (Penn State Table 5.1) × 50 lb/bushel (Penn State Let's Preserve / NCHFP USDA) = 150-300 lb = 68-136 kg, punto medio 102 kg. (MU GH1502 riporta 48 lb/bu → 65-131 kg). L'intervallo include la variabilità di raccolta ma non le gelate tardive di fioritura né il portinnesto.",
  "punto": "Penn State Extension, Home Orchards: Table 5.1 (riga Apricot) + Penn State Extension, Let's Preserve: Peaches, Apricots, Nectarines (sezione Quantity) / NCHFP",
  "range": [
   68,
   136
  ],
  "range_cit": "Apricot | Average Yields for Trees at Least 10 Years Old: 3 to 6 bushels (50 lb/bu)",
  "range_nota": "3 bu × 50 lb × 0,4536 = 68,0 kg; 6 bu × 50 lb × 0,4536 = 136,1 kg.",
  "range_url": "https://extension.psu.edu/lets-preserve-peaches-apricots-nectarines",
  "ref": "Penn State Extension (Table 5.1, agg. 2026) & Zepp M., Hirneisen A., LaBorde L. (Penn State Extension, 2023)",
  "url": "https://extension.psu.edu/home-orchards-table-5-1-stone-fruit-spacing-and-probable-yield",
  "valore": 102,
  "verificato": "2026-12-25"
 },
 "asparago.kc": {
  "cit": "Asparagus 0.5 0.957 0.30 0.2-0.8",
  "lv": "fonte",
  "nota": "Valore di Kc mid per asparago durante la ricrescita della vegetazione successiva alla raccolta dei turioni",
  "punto": "Table 12",
  "ref": "FAO, Irrigation and Drainage Paper No. 56 - Crop evapotranspiration, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "asparago.ph": {
  "cit": "Home Garden Asparagus ... Soil pH should be between 6.5 and 7.0 for best results.",
  "lv": "fonte",
  "nota": "Intervallo di pH per asparago da orto (UGA Extension C1026; in alternativa Penn State riporta 6.2–7.0).",
  "punto": "Testo della circolare C1026 (titolo pagina «Home Garden Asparagus»)",
  "ref": "Westerfield R., Florkowska M., UGA Extension, Home Garden Asparagus (C1026), rev. 2023",
  "url": "https://fieldreport.caes.uga.edu/publications/C1026/home-garden-asparagus/",
  "valore": [
   6.5,
   7.0
  ],
  "verificato": "2026-12-24"
 },
 "asparago.profondita_cm": {
  "cit": "Asparagus 1.2-1.8",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per asparago: 1,2–1,8 m = 120–180 cm (valore conservativo 120 cm).",
  "punto": "Chapter 8, Table 22 (Maximum Root Depth Zr)",
  "range": [
   120,
   180
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 120,
  "verificato": "2026-12-24"
 },
 "asparago.rw": {
  "cit": "Asparagus 18 60 crowns Perennial 5 lb.",
  "lv": "calc",
  "nota": "Distanza tra le file 60 in × 0,0254 = 1,524 m, arrotondato a 1,52 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Asparagus",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "asparago.sp": {
  "cit": "Asparagus 18 60 crowns Perennial 5 lb.",
  "lv": "calc",
  "nota": "Spaziatura in fila 18 in × 0,0254 = 0,457 m, arrotondato a 0,46 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Asparagus",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "asparago.tmin": {
  "cit": "The Jersey varieties are popular and very high-yielding. They can be damaged at -30° F if there is not enough snow cover.",
  "lv": "calc",
  "nota": "Soglia di danno invernale alle corone dormienti di asparago senza copertura nevosa: (-30 - 32) x 5/9 = -34,4 °C (-30 °F). Nota primaverile: i turioni gia emersi subiscono danni gravi sotto 28 °F = -2,2 °C (Iowa State University Extension).",
  "punto": "Sezione Selecting plants, voce The Jersey series",
  "ref": "Tong C., Schuh M., MacKenzie J., Klodd A., UMN Extension, 2026",
  "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-asparagus",
  "valore": -34.4,
  "verificato": null
 },
 "asparago.y": {
  "cit": "Asparagus 18 60 crowns Perennial 5 lb.",
  "lv": "calc",
  "nota": "5 lb = 2,268 kg per 10 ft di fila (3,048 m) con file a 60 in (1,524 m): 2,268/(3,048×1,524) = 0,49 kg/m².",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows» e «Avg. Yield per 10 ft. of Row», riga Asparagus",
  "range": [
   0.42,
   0.56
  ],
  "range_cit": "| Asparagus | 12-18 in | 36-48 in | 10 crowns | 3-4 lbs | 5-10 | 1 | 0 |",
  "range_nota": "Intervallo da Virginia Cooperative Extension 426-331 (tabella 5): 3–4 lb per 10 ft = 1,361–1,814 kg su 3,048 m × 1,067 m (interfila VCE 36–48 in, punto medio 42 in) = 0,42–0,56 kg/m²; contiene il valore 0,49.",
  "range_url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "valore": 0.49,
  "verificato": "2026-12-18"
 },
 "carciofo.kc": {
  "cit": "Artichokes 0.5 1.00 0.95 0.7",
  "lv": "fonte",
  "nota": "Valore di Kc mid per carciofo (Artichokes) in condizioni standard / climi subumidi",
  "punto": "Table 12",
  "ref": "FAO, Irrigation and Drainage Paper No. 56 - Crop evapotranspiration, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "carciofo.ph": {
  "cit": "my globe artichoke making one more brave attempt. ... You prefer deep, fertile, well-drained soil with a pH between 6.0 and 6.5",
  "lv": "fonte",
  "nota": "Intervallo di pH preferito per carciofo (Cynara cardunculus var. scolymus) in suolo profondo e ben drenato.",
  "punto": "Articolo Artichoke Care, paragrafo sui requisiti pedologici",
  "ref": "Marlowe D., UC Master Gardener of Napa County (UC ANR), 2026",
  "url": "https://ucanr.edu/blog/napa-master-gardener-column/article/artichoke-care",
  "valore": [
   6.0,
   6.5
  ],
  "verificato": null
 },
 "carciofo.profondita_cm": {
  "cit": "Artichokes 0.6-0.9",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per carciofo (Artichokes): 0,6–0,9 m = 60–90 cm (valore conservativo 60 cm).",
  "punto": "Chapter 8, Table 22 (Maximum Root Depth Zr)",
  "range": [
   60,
   90
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 60,
  "verificato": "2026-12-24"
 },
 "carciofo.rw": {
  "cit": "Artichokes do best in moist, rich, well-drained soil and full sun. Space plants roughly 5 ft apart.",
  "lv": "calc",
  "nota": "Distanza tra le file (sesto quadrato 5 x 5 ft): 5 ft x 0,3048 = 1,524 m -> 1,52 m.",
  "punto": "Sezione Description (Planting spacing)",
  "ref": "NC State Extension Gardener Plant Toolbox, Cynara cardunculus Scolymus Group, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/cynara-cardunculus-scolymus-group/",
  "valore": 1.52,
  "verificato": "2026-12-24"
 },
 "carciofo.sp": {
  "cit": "Artichokes do best in moist, rich, well-drained soil and full sun. Space plants roughly 5 ft apart.",
  "lv": "calc",
  "nota": "Spaziatura tra le piante sulla fila: 5 ft x 0,3048 = 1,524 m -> 1,52 m.",
  "punto": "Sezione Description (Planting spacing)",
  "ref": "NC State Extension Gardener Plant Toolbox, Cynara cardunculus Scolymus Group, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/cynara-cardunculus-scolymus-group/",
  "valore": 1.52,
  "verificato": "2026-12-20"
 },
 "carciofo.tmin": {
  "cit": "my globe artichoke making one more brave attempt. ... You can tolerate light frost, although temperatures around 34ºF may still cause damage.",
  "lv": "calc",
  "nota": "Soglia di danno su capolini/piante di carciofo: (34 - 32) x 5/9 = 1,1 °C (34 °F; tollera brina leggera con protezione). Citazione letterale confermata il 27/12/2026, ma NON approvata: la pagina stessa dice che tollera la brina leggera, quindi 1,1 °C è una soglia prudenziale di danno, non la minima tollerata; cercare una fonte con la temperatura minima di sopravvivenza.",
  "punto": "Articolo Artichoke Care, paragrafo sulla tolleranza al freddo",
  "ref": "Marlowe D., UC Master Gardener of Napa County (UC ANR), 2026",
  "url": "https://ucanr.edu/blog/napa-master-gardener-column/article/artichoke-care",
  "valore": 1.1,
  "verificato": null
 },
 "carciofo.y": {
  "cit": "Table 3. Artichoke yield ranges on black plastic by cultivar ... Green Globe Improved 1.63 4.75",
  "lv": "calc",
  "nota": "Resa media commerciabile Green Globe Improved = 1,63 lb/pianta = 0,7394 kg/pianta; normalizzata al sesto carciofo.sp x carciofo.rw = 1,524 x 1,524 m (2,323 m2/pianta) -> 0,73936 / 2,32258 = 0,32 kg/m2 (a sesto fitto annuale 24 x 60 in corrisponde a 0,80 kg/m2).",
  "punto": "Table 3. Artichoke yield ranges on black plastic by cultivar, riga Green Globe Improved, colonna Average (lb/plant)",
  "range": [
   0.19,
   0.32
  ],
  "range_cit": "Green Globe Improved 1.63 4.75 ... Wonder 0.98 4.09",
  "range_nota": "Estremi delle medie per cultivar della stessa tabella (colonna Average, lb/pianta): Wonder 0,98 lb = 0,4445 kg -> 0,4445/2,3226 = 0,19 kg/m2; Green Globe Improved 1,63 lb -> 0,32 kg/m2. ATTENZIONE: prova nel Maine con carciofo coltivato come annuale da seme (pagina: «grown as annuals from seed»), piante a 24 in sulla fila; un carciofo perenne ben stabilito in Liguria può rendere di più: il valore è una stima prudente (limite basso), non una media locale.",
  "range_url": "https://extension.umaine.edu/highmoor/resources-by-crop/artichoke/northeast-2021/",
  "ref": "Ginakes P., Hutton M., Handley D., University of Maine Cooperative Extension, 2024",
  "url": "https://extension.umaine.edu/highmoor/resources-by-crop/artichoke/northeast-2021/",
  "valore": 0.32,
  "verificato": "2026-12-28"
 },
 "carota.kc": {
  "cit": "Carrots 1.05 0.95 0.3",
  "lv": "fonte",
  "nota": "Kc mid per carote coltivate in climi sub-umidi.",
  "punto": "Table 12, a. Small Vegetables",
  "ref": "FAO, Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "carota.ph": {
  "cit": "Soil pH for carrots can range from 5.8 to 6.7.",
  "lv": "fonte",
  "nota": "Intervallo di pH ammesso per la carota in orto (UGA Extension Colquitt County).",
  "punto": "Testo dell'articolo Home Garden Carrots",
  "ref": "Kichler J., UGA Extension (Colquitt County), Home Garden Carrots, 2021",
  "url": "https://site.extension.uga.edu/colquitthomeowners/2021/10/home-garden-carrots/",
  "valore": [
   5.8,
   6.7
  ],
  "verificato": "2026-12-24"
 },
 "carota.profondita_cm": {
  "cit": "Carrots 0.5-1.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per carota: 0,5–1,0 m = 50–100 cm (valore conservativo 50 cm).",
  "punto": "Chapter 8, Table 22 (Small Vegetables)",
  "range": [
   50,
   100
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 50,
  "verificato": "2026-12-24"
 },
 "carota.rw": {
  "cit": "Carrots 3 15 seed Ap,Ma,Ju,Jl 10 lb.",
  "lv": "calc",
  "nota": "Distanza tra le file 15 in × 0,0254 = 0,381 m, arrotondato a 0,38 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Carrots",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "carota.sp": {
  "cit": "Carrots 3 15 seed Ap,Ma,Ju,Jl 10 lb.",
  "lv": "calc",
  "nota": "Spaziatura in fila 3 in × 0,0254 = 0,076 m, arrotondato a 0,08 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Carrots",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "carota.tmin": {
  "cit": "Crops from more-temperate regions can withstand light freezes (28 to 32 degrees Fahrenheit): Beets Carrot",
  "lv": "calc",
  "nota": "Limite inferiore dell'intervallo 28–32 °F: (28 − 32) × 5/9 = −2,2 °C. Fonte statunitense, valore indicativo per gelate leggere.",
  "punto": "Light Frost Tolerance",
  "ref": "Rhoda Burrows, Fall Frost Tolerance of Common Vegetables, South Dakota State University Extension, 2023",
  "url": "https://extension.sdstate.edu/fall-frost-tolerance-common-vegetables",
  "verificato": "2026-12-09"
 },
 "carota.y": {
  "cit": "Carrots 3 15 seed Ap,Ma,Ju,Jl 10 lb.",
  "lv": "calc",
  "nota": "10 lb = 4,536 kg per 10 ft di fila (3,048 m) con file a 15 in (0,381 m): 4,536/(3,048×0,381) = 3,91 kg/m².",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows» e «Avg. Yield per 10 ft. of Row», riga Carrots",
  "range": [
   2.73,
   3.91
  ],
  "range_cit": "| Carrots | Thin to 1.5-2 in | 6-12 in | 1/20 oz seed | 7-10 lbs | 10-30 | 1 | 2 |",
  "range_nota": "Intervallo da Virginia Cooperative Extension 426-331 (tabella 5): 7–10 lb per 10 ft = 3,175–4,536 kg su 3,048 m × 0,381 m (interfila 15 in, la stessa del valore; la tabella dà 6–12 in) = 2,73–3,91 kg/m²; il valore 3,91 (Rutgers) coincide con il massimo.",
  "range_url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "valore": 3.91,
  "verificato": "2026-12-18"
 },
 "castagno.ph": {
  "cit": "The trees grow best in well-draining, acid loam soils and require a pH between 4.5 and 6.5.",
  "lv": "fonte",
  "nota": "pH richiesto dal castagno secondo la scheda Penn State (PlantVillage). La pagina parla di «Chestnut (Castanea spp.)» e include il castagno europeo, senza nominare C. sativa: il valore è quindi per il genere. Una pagina Michigan State (castagni non europei) dà 5,5–6,5 ma non si è potuta aprire (testo vuoto): non usata. Il valore precedente (4,5–6) era un segnaposto. La frase citata dice «The trees» e non ripete la parola «chestnut»: la coltura si ricava dal titolo della pagina (verificato da un revisore indipendente il 27/12/2026, «con riserva» accettata: valore per il genere, limite basso 4,5 estremo ma è quello della fonte).",
  "punto": "Sezione «Propagation», voce «Basic requirements»; titolo pagina «Chestnut | Diseases and Pests, Description, Uses, Propagation»; autore e anno non indicati sulla pagina",
  "ref": "Penn State University, PlantVillage, Chestnut | Diseases and Pests, Description, Uses, Propagation, pagina web (anno non indicato)",
  "url": "https://plantvillage.psu.edu/topics/chestnut/infos",
  "valore": [
   4.5,
   6.5
  ],
  "verificato": "2026-12-27"
 },
 "castagno.yt": {
  "cit": "A produção foi 27% superior nas árvores regadas (48 kg/árvore) do que em NI (38 kg/árvore)",
  "lv": "fonte",
  "nota": "Resa per albero di castagni europei (Castanea sativa) adulti in castagneti del Portogallo (articolo sui «castanheiros adultos»): 38 kg/albero senza irrigazione (NI = non irrigati, come nel titolo «soutos não regados») e 48 kg/albero con irrigazione. Si usa 38 perché Entracque è in asciutto. L'intervallo 38–48 è la differenza tra non irrigato e irrigato (non la variazione tra annate né tra siti): per Entracque (900 m, varietà Marrone di Chiusa Pesio, Garrone rosso) la resa vera può uscirne, quindi è marcato parziale. Età e densità degli alberi non sono nel riassunto della pagina. Il valore precedente (20 kg) era un segnaposto. Riconfermato in modo indipendente (Gemini, 27/12/2026).",
  "punto": "Riassunto (abstract) della pagina dell'articolo, frase sulla produzione per albero (kg/árvore); DOI 10.19084/RCA17233",
  "range": [
   38,
   48
  ],
  "range_cit": "A produção foi 27% superior nas árvores regadas (48 kg/árvore) do que em NI (38 kg/árvore)",
  "range_nota": "Estremi: 38 kg/albero non irrigato, 48 kg/albero irrigato (stessa frase). Differenza irrigazione, non incertezza statistica.",
  "range_tipo": "parziale",
  "range_url": "https://revistas.rcaap.pt/rca/article/view/16645",
  "ref": "Mota M., Pinto T., Marques T., Borges A., Caço J., Raimundo F., Gomes-Laranjo J., Estudo de rentabilidade entre dois sistemas de rega em castanheiros adultos e comparação com soutos não regados, Revista de Ciências Agrárias 41(1), 2018",
  "url": "https://revistas.rcaap.pt/rca/article/view/16645",
  "valore": 38,
  "verificato": "2026-12-27"
 },
 "cavolo.kc": {
  "cit": "Cabbage 1.05 0.95 0.4",
  "lv": "fonte",
  "nota": "Kc mid per cavolo (cabbage) in condizioni standard (clima subumido, RHmin ≈ 45%, u2 ≈ 2 m/s).",
  "punto": "Tabella 12, sezione Small Vegetables",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "cavolo.ph": {
  "cit": "alfalfa and cabbage produce optimally on soils with pH 6.5-6.7.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale per cavolo cappuccio e brassiche.",
  "punto": "Sezione Soil pH (What is soil pH?)",
  "ref": "Rutgers Cooperative Extension, Soil Management (Organic Agriculture), 2026",
  "url": "https://extension.rutgers.edu/organic/soil-management",
  "valore": [
   6.5,
   6.7
  ],
  "verificato": "2026-12-20"
 },
 "cavolo.profondita_cm": {
  "cit": "Cabbage 0.5-0.8",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per cavolo: 0,5–0,8 m = 50–80 cm (valore conservativo 50 cm).",
  "punto": "Chapter 8, Table 22 (Small Vegetables)",
  "range": [
   50,
   80
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 50,
  "verificato": "2026-12-24"
 },
 "cavolo.rw": {
  "cit": "Cabbage 18 24 transplant Ap,Jl 7 heads",
  "lv": "calc",
  "nota": "Distanza tra le file 24 in × 0,0254 = 0,610 m, arrotondato a 0,61 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Cabbage",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-09"
 },
 "cavolo.sp": {
  "cit": "Cabbage 18 24 transplant Ap,Jl 7 heads",
  "lv": "calc",
  "nota": "Spaziatura in fila 18 in × 0,0254 = 0,457 m, arrotondato a 0,46 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Cabbage",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-09"
 },
 "cavolo.tmin": {
  "cit": "Among the hardiest vegetables are cole crops, which can tolerate moderate freezes (24 to 28 degrees Fahrenheit)",
  "lv": "calc",
  "nota": "Limite basso dell'intervallo: 24 °F = −4,4 °C. Fonte statunitense, valore indicativo per le crucifere (cole crops).",
  "punto": "Frost Hardy",
  "ref": "Rhoda Burrows, Fall Frost Tolerance of Common Vegetables, South Dakota State University Extension, 2023",
  "url": "https://extension.sdstate.edu/fall-frost-tolerance-common-vegetables",
  "verificato": "2026-12-09"
 },
 "cavolo.y": {
  "cit": "Cabbage 3/4 – 3 lbs/plant 6-7 plants 24-36 12-18 — 5/1-8/1",
  "lv": "calc",
  "nota": "Calcolo con i punti medi degli intervalli: 1,875 lb/pianta × 6,5 piante per 10 ft di fila = 12,19 lb = 5,53 kg; area 10 ft × 30 in = 2,32 m²; 5,53/2,32 = 2,38 kg/m². Intervallo da fonte sulla stessa area di riferimento (2,32 m²): da 0,75 lb × 6 piante (0,88 kg/m²) a 3 lb × 7 piante (4,10 kg/m²).",
  "punto": "Tabella principale, riga Cabbage",
  "range": [
   0.88,
   4.1
  ],
  "ref": "Lois Berg Stack, Planting Chart for the Home Vegetable Garden, University of Maine Cooperative Extension, 2020",
  "url": "https://extension.umaine.edu/gardening/manual/planting-chart-home-vegetable-garden/embed",
  "valore": 2.38,
  "verificato": "2026-12-09"
 },
 "chinotto.kc": {
  "cit": "Citrus, no ground cover ... 70% canopy 0.70 0.65 0.70",
  "lv": "calc",
  "nota": "Kc mid = 0,65 da FAO-56 Citrus (70% copertura chioma, senza copertura del suolo) applicato a Citrus myrtifolia (chinotto) in clima subumido.",
  "punto": "Table 12, sezione Fruit Trees, voce Citrus, no ground cover (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "chinotto.ph": {
  "cit": "Citrus prefers well-drained soil with a pH in the 6.0 to 6.5 range.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale generale per Citrus spp. (applicato a chinotto / Citrus myrtifolia, gruppo arancio amaro, in assenza di prova extension dedicata alla cultivar).",
  "punto": "Sezione Culture, voce Site Selection",
  "ref": "Snipes Z., Clemson Extension HGIC 1364, 2024",
  "url": "https://hgic.clemson.edu/factsheet/in-ground-citrus-production/",
  "valore": [
   6.0,
   6.5
  ],
  "verificato": "2026-12-20"
 },
 "chinotto.profondita_cm": {
  "cit": "Citrus ... - 70% canopy 1.2-1.5",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 da Citrus (70% canopy) applicata a chinotto: 1,2–1,5 m = 120–150 cm (valore conservativo 120 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees - Citrus)",
  "range": [
   120,
   150
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 120,
  "verificato": "2026-12-24"
 },
 "ciliegio.ch": {
  "cit": "Cherries require between 800 and 1,200 chilling hours. ... Chilling hours are defined as the number of hours the temperature is below 45° F.",
  "lv": "calc",
  "nota": "Punto medio dell'intervallo 800–1.200 ore di freddo sotto 45 °F (7,2 °C): (800 + 1.200) / 2 = 1.000 h.",
  "punto": "Cultural tips for growing cherry – chilling hours",
  "range": [
   800,
   1200
  ],
  "ref": "UC Statewide IPM Program, Cultural tips for growing cherry",
  "url": "https://ipm.ucanr.edu/home-and-landscape/cultural-tips-for-growing-cherry/",
  "valore": 1000,
  "verificato": "2026-12-25"
 },
 "ciliegio.kc": {
  "cit": "Apples, Cherries, Pears ... no ground cover, killing frost 0.45 0.95 0.70",
  "lv": "fonte",
  "nota": "Kc mid = 0,95 per ciliegio (senza copertura del suolo, con gelate invernali) in condizioni standard subumide.",
  "punto": "Table 12, sezione Fruit Trees (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "ciliegio.ph": {
  "cit": "The soil pH should be 6.0-7.0 for plums, cherries and apricots.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale per ciliegio (UNH Cooperative Extension, frase unica per susino, ciliegio e albicocco; sostituisce fonte MSU bloccata 403).",
  "punto": "Sezione Soil and Site",
  "ref": "UNH Cooperative Extension, Growing Fruits: Growing Plums, Cherries and Apricots in NH Home Orchards (fact sheet)",
  "url": "https://extension.unh.edu/resource/growing-fruits-growing-plums-cherries-and-apricots-nh-home-orchards-fact-sheet",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": "2026-12-24"
 },
 "ciliegio.profondita_cm": {
  "cit": "Apples, Cherries, Pears 1.0-2.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per ciliegio: 1,0–2,0 m = 100–200 cm (valore conservativo 100 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees)",
  "range": [
   100,
   200
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "ciliegio.tmin": {
  "cit": "Approximate lethal temperatures for dormant fruit buds ... Sweet cherry -15 -26",
  "lv": "fonte",
  "nota": "Temperatura letale approssimativa per gemme dormienti di ciliegio dolce in pieno inverno (-15 °F = -26 °C).",
  "punto": "Tabella Approximate lethal temperatures for dormant fruit buds (mid-winter conditions), riga Sweet cherry",
  "ref": "Dick D., MSU Extension Fruit & Nuts, 2026",
  "url": "https://www.canr.msu.edu/news/cold-weather-is-coming-but-is-it-too-cold-for-fruit-likely-not",
  "valore": -26,
  "verificato": null
 },
 "ciliegio.yt": {
  "cit": "Approximate Yield Per Plant ... Cherry - sweet 25 75 qt. 5-7 20-30",
  "lv": "calc",
  "nota": "Resa per albero a piena produzione del ciliegio dolce: 75 quarti × 1,5–1,75 lb/quarto (UGA C780, ciliegie) = 112,5–131 lb = 51–60 kg, punto medio 55 kg. La fonte non distingue il portinnesto: Radice continua a scalare con il fattore di taglia (medio ×0,75, nanizzante ×0,5), ipotesi non della fonte. Dato di un orto domestico in Virginia (alberi a 7,5 m); l'intervallo copre solo la conversione quarti→kg, non sito e annata (pioggia in maturazione e uccelli possono ridurre molto la resa).",
  "punto": "VT 426-841, Table 1 «Approximate Yield Per Plant» (riga Cherry - sweet: 75 qt.); UGA C780, Table 2 (Cherries, quart 1 1/2 to 1 3/4 lb net)",
  "range": [
   51,
   60
  ],
  "range_cit": "Cherries | quart | 1 1/2 to 1 3/4 (Net Weight, lb)",
  "range_nota": "Incertezza della sola conversione: 75 qt × 1,5 lb = 51,0 kg; 75 qt × 1,75 lb = 59,5 kg (1 lb = 0,4536 kg).",
  "range_tipo": "parziale",
  "range_url": "https://fieldreport.caes.uga.edu/publications/C780/weights-and-processed-yields-of-fruits-and-vegetables/",
  "ref": "Rongcai Yuan, Tree Fruit in the Home Garden, Virginia Cooperative Extension 426-841 (SPES-259P), rev. novembre 2025",
  "url": "https://www.pubs.ext.vt.edu/426/426-841/426-841.html",
  "valore": 55,
  "verificato": "2026-12-25"
 },
 "cipolla.kc": {
  "cit": "Onions - dry 1.05 0.75 0.4",
  "lv": "fonte",
  "nota": "Kc mid per cipolla da bulbo essiccato (dry onion).",
  "punto": "Tabella 12, sezione Small Vegetables",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "cipolla.ph": {
  "cit": "Onion Production ... The soil should not be compacted, and the pH should be 5.8 to 6.6.",
  "lv": "fonte",
  "nota": "Intervallo di pH consigliato per la cipolla in suolo non compattato (Penn State Extension).",
  "punto": "Sezione Production Considerations (titolo pagina «Onion Production»)",
  "ref": "Sanchez E., Ford T., Kime L.F., Harper J.K., Orzolek M.D., Harsh R.M., Penn State Extension, Onion Production, 2020",
  "url": "https://extension.psu.edu/onion-production",
  "valore": [
   5.8,
   6.6
  ],
  "verificato": "2026-12-24"
 },
 "cipolla.profondita_cm": {
  "cit": "Onions ... - dry 0.3-0.6",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per cipolla da bulbo: 0,3–0,6 m = 30–60 cm (valore conservativo 30 cm).",
  "punto": "Chapter 8, Table 22 (Small Vegetables)",
  "range": [
   30,
   60
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 30,
  "verificato": "2026-12-24"
 },
 "cipolla.rw": {
  "cit": "Onions, dry 4 15 seed,trp.sets Ap 10 lb.",
  "lv": "calc",
  "nota": "Distanza tra le file 15 in × 0,0254 = 0,381 m, arrotondato a 0,38 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Onions, dry",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-09"
 },
 "cipolla.sp": {
  "cit": "Onions, dry 4 15 seed,trp.sets Ap 10 lb.",
  "lv": "calc",
  "nota": "Spaziatura in fila 4 in × 0,0254 = 0,10 m (valore già in uso, ora con fonte).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Onions, dry",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-09"
 },
 "cipolla.y": {
  "cit": "Onions, dry 4 15 seed,trp.sets Ap 10 lb.",
  "lv": "calc",
  "nota": "10 lb = 4,536 kg per 10 ft di fila (3,048 m) con file a 15 in (0,381 m): 4,536/(3,048×0,381) = 3,91 kg/m².",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Onions, dry",
  "range": [
   2.73,
   3.91
  ],
  "range_cit": "| Onions (bulbing) | 2-4 in | 12-18 in | 60 transplants | 7-10 lbs | 20-30 | 1 | 0 |",
  "range_nota": "Intervallo da Virginia Cooperative Extension 426-331 (tabella 5): 7–10 lb per 10 ft = 3,175–4,536 kg su 3,048 m × 0,381 m (interfila 15 in, punto medio VCE 12–18 in) = 2,73–3,91 kg/m²; il valore 3,91 è il massimo dell'intervallo.",
  "range_url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "valore": 3.91,
  "verificato": "2026-12-09"
 },
 "clima.albedo_prato_rif": {
  "cit": "For the green grass reference crop, a is assumed to have a value of 0.23.",
  "lv": "fonte",
  "nota": "Albedo standard della coltura di riferimento (prato verde) nel bilancio radiativo FAO-56.",
  "punto": "Chapter 3, sezione Radiation -> Albedo (a)",
  "ref": "Allen R.G. et al., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e07.htm",
  "valore": 0.23,
  "verificato": "2026-12-20"
 },
 "clima.decile_secco_max_perc": {
  "cit": "Deciles 1-2 ... Lowest 20% Much below normal",
  "lv": "fonte",
  "nota": "Soglia superiore (20° percentile) per classificare un anno molto sotto la norma (scenario secco).",
  "punto": "Sezione 3. Characteristics of Drought -> Table 4. Decile Classification",
  "ref": "Ponce V.M. & Shetty A.V., San Diego State University (Drought Facts), 2002",
  "url": "https://ponce.sdsu.edu/droughtdatasheet.html",
  "valore": 20,
  "verificato": "2026-12-20"
 },
 "clima.entracque_correzione_quota_c": {
  "cit": "Yearly lapse rates ranging from ?0.54° to ?0.58°C (100 m)?1 were obtained.",
  "lv": "calc",
  "nota": "STIMA, non misura. Correzione delle temperature di Entracque per la quota: -2,4 °C (intervallo -3,7…-1,1). Come: la quota del paese (895 m) è letta dal rilievo dell'app; Cambiano (253 m) fa da riferimento perché la serie CHELSA 1981–2010 è la stessa fonte (media annua 12,84 °C). Temperatura attesa a 895 m = 12,84 - 0,56 x (895-253)/100 = 9,24 °C (gradiente -0,56, metà dell'intervallo -0,54…-0,58 °C/100 m). La media annua CHELSA di Entracque nell'app era 11,675 °C, quindi correzione = 9,24 - 11,675 = -2,4 °C (a quota di partenza della serie ≈ 460 m). Incertezza ±1,3 °C: ±0,9 per la quota di partenza (non registrata dal vecchio Radice) e ±1 dichiarato dalla fonte sulla singola stazione. Quota 895 m = paese; Matteo ha confermato il 27/12/2026 che il terreno di Entracque è a circa 900 m (richiesta Q-ENT1). Dal 27/12 l'app sposta poi le temperature di ogni terreno o punto scelto sulla mappa con lo stesso gradiente (-0,56 °C/100 m, tra -0,54 e -0,58) rispetto alla quota di riferimento della serie (Entracque 895 m, Cambiano 253 m, Diano ~0 m: quota del paese dal rilievo). La pioggia non è corretta per la quota (nessuna fonte verificata). Vale come correzione uniforme su tutti i mesi: la fonte dice solo che il gradiente è maggiore d'estate, senza numeri. Gradiente e calcolo verificati in modo indipendente (Gemini, 27/12/2026).",
  "punto": "Abstract (gradiente annuo); calcolo dell'agente sulle serie CLIM di index.html",
  "ref": "Rolland C., Spatial and Seasonal Variations of Air Temperature Lapse Rates in Alpine Regions, Journal of Climate 16(7), 2003",
  "url": "https://bibbase.org/network/publication/rolland-spatialandseasonalvariationsofairtemperaturelapseratesinalpineregions",
  "valore": -2.4,
  "verificato": "2026-12-27"
 },
 "clima.imperia_pioggia_media_mm": {
  "cit": "Tabella 1 – andamento in mm di precipitazione annua cumulata e temperatura media dell'aria in °C nei quattro capoluoghi regionali. ... Imperia Osservatorio Meteo sismico",
  "lv": "calc",
  "nota": "Media 2014-2024 (11 anni) a Imperia Osservatorio Meteo sismico (riferimento costiero per Diano Marina): (1260,8 + 397,8 + 498,6 + 392,0 + 783,4 + 800,0 + 694,6 + 540,6 + 444,4 + 510,8 + 906,0) / 11 = 7229,0 / 11 = 657,2 mm/anno.",
  "punto": "Tabella 1, colonna Imperia Osservatorio Meteo sismico (mm), anni 2014-2024",
  "ref": "ARPAL Liguria, Bilancio meteo 2024 in Liguria, 2025",
  "url": "https://www.arpal.liguria.it/home-page/notizie-tematiche/item/bilancio-meteo-2024-in-liguria.html",
  "valore": 657.2,
  "verificato": "2026-12-20"
 },
 "clima.imperia_secco_pioggia_var_perc": {
  "cit": "Tabella 1 – andamento in mm di precipitazione annua cumulata e temperatura media dell'aria in °C nei quattro capoluoghi regionali. ... 536,4 18,4 581,8 17,8 709,4 17,7 444,4 17,9",
  "lv": "calc",
  "nota": "Variazione percentuale nello scenario secco 2022 a Imperia rispetto alla media 2014-2024 (657,2 mm): (444,4 - 657,2) / 657,2 x 100 = -32,4% -> -32% (anno estremo 2017 a 392,0 mm = -40%).",
  "punto": "Tabella 1, riga 2022, colonna Imperia Osservatorio Meteo sismico (mm)",
  "ref": "ARPAL Liguria, Bilancio meteo 2024 in Liguria, 2025",
  "url": "https://www.arpal.liguria.it/home-page/notizie-tematiche/item/bilancio-meteo-2024-in-liguria.html",
  "valore": -32,
  "verificato": "2026-12-20"
 },
 "clima.imperia_secco_t_anomalia_c": {
  "cit": "Tabella 1 – andamento in mm di precipitazione annua cumulata e temperatura media dell'aria in °C nei quattro capoluoghi regionali. ... 536,4 18,4 581,8 17,8 709,4 17,7 444,4 17,9",
  "lv": "calc",
  "nota": "Anomalia termica nello scenario secco-caldo 2022 a Imperia rispetto alla media 2014-2024 (17,16 °C): 17,9 - 17,16 = +0,74 °C -> +0,7 °C.",
  "punto": "Tabella 1, riga 2022, colonna Imperia Osservatorio Meteo sismico (°C)",
  "ref": "ARPAL Liguria, Bilancio meteo 2024 in Liguria, 2025",
  "url": "https://www.arpal.liguria.it/home-page/notizie-tematiche/item/bilancio-meteo-2024-in-liguria.html",
  "valore": 0.7,
  "verificato": "2026-12-20"
 },
 "clima.imperia_tmedia_c": {
  "cit": "Tabella 1 – andamento in mm di precipitazione annua cumulata e temperatura media dell'aria in °C nei quattro capoluoghi regionali. ... Imperia Osservatorio Meteo sismico",
  "lv": "calc",
  "nota": "Temperatura media annua 2014-2024 a Imperia Osservatorio Meteo sismico: (17,1 + 17,2 + 16,9 + 16,7 + 17,2 + 17,1 + 16,9 + 16,6 + 17,9 + 17,6 + 17,6) / 11 = 188,8 / 11 = 17,16 °C -> 17,2 °C.",
  "punto": "Tabella 1, colonna Imperia Osservatorio Meteo sismico (°C), anni 2014-2024",
  "ref": "ARPAL Liguria, Bilancio meteo 2024 in Liguria, 2025",
  "url": "https://www.arpal.liguria.it/home-page/notizie-tematiche/item/bilancio-meteo-2024-in-liguria.html",
  "valore": 17.2,
  "verificato": "2026-12-20"
 },
 "clima.imperia_umido_pioggia_var_perc": {
  "cit": "Il 2024 è il quarto più piovoso a Genova con 1211.2mm, terzo a La Spezia con 1188.2mm e secondo a Imperia con 906mm.",
  "lv": "calc",
  "nota": "Variazione percentuale nello scenario umido 2024 a Imperia rispetto alla media 2014-2024 (657,2 mm): (906,0 - 657,2) / 657,2 x 100 = +37,9% -> +38%.",
  "punto": "Testo bilancio 2024 e Tabella 1, riga 2024, colonna Imperia",
  "ref": "ARPAL Liguria, Bilancio meteo 2024 in Liguria, 2025",
  "url": "https://www.arpal.liguria.it/home-page/notizie-tematiche/item/bilancio-meteo-2024-in-liguria.html",
  "valore": 38,
  "verificato": "2026-12-20"
 },
 "clima.piemonte_pioggia_media_mm": {
  "cit": "La precipitazione cumulata dell'anno 2022 in Piemonte è stata di 611.9 mm, con un deficit pluviometrico di -417.6 mm (pari al 41%) nei confronti della media climatica del trentennio 1991-2020.",
  "lv": "calc",
  "nota": "Normale climatologica 1991-2020 delle precipitazioni annue in Piemonte ricavata dai dati ARPA Piemonte: 611,9 + 417,6 = 1029,5 mm (coerente con 2024: 1495,7 - 466,2 = 1029,5 mm).",
  "punto": "Articolo Il 2022 è stato caldo e secco dal principio alla fine, sezione precipitazioni",
  "ref": "ARPA Piemonte, Il 2022 è stato caldo e secco dal principio alla fine, 2023",
  "url": "https://www.arpa.piemonte.it/notizia/2022-stato-caldo-secco-dal-principio-alla-fine",
  "valore": 1029.5,
  "verificato": "2026-12-20"
 },
 "clima.piemonte_secco_pioggia_var_perc": {
  "cit": "La precipitazione cumulata dell'anno 2022 in Piemonte è stata di 611.9 mm, con un deficit pluviometrico di -417.6 mm (pari al 41%) nei confronti della media climatica del trentennio 1991-2020.",
  "lv": "fonte",
  "nota": "Deficit pluviometrico regionale Piemonte nell'anno secco di riferimento 2022 (-41% rispetto al 1991-2020; nel Torinese/Cambiano localmente fino a -65%).",
  "punto": "Articolo Il 2022 è stato caldo e secco dal principio alla fine, sezione precipitazioni",
  "ref": "ARPA Piemonte, Il 2022 è stato caldo e secco dal principio alla fine, 2023",
  "url": "https://www.arpa.piemonte.it/notizia/2022-stato-caldo-secco-dal-principio-alla-fine",
  "valore": -41,
  "verificato": "2026-12-20"
 },
 "clima.piemonte_secco_t_anomalia_c": {
  "cit": "La temperatura media annuale è risultata pari a 11.4°C, con un'anomalia positiva di +1.5°C rispetto alla norma del periodo 1991-2020.",
  "lv": "fonte",
  "nota": "Anomalia termica media annua in Piemonte nell'anno secco-caldo di riferimento 2022 (+1,5 °C rispetto al 1991-2020).",
  "punto": "Articolo Il 2022 è stato caldo e secco dal principio alla fine, sezione temperature",
  "ref": "ARPA Piemonte, Il 2022 è stato caldo e secco dal principio alla fine, 2023",
  "url": "https://www.arpa.piemonte.it/notizia/2022-stato-caldo-secco-dal-principio-alla-fine",
  "valore": 1.5,
  "verificato": "2026-12-20"
 },
 "clima.piemonte_tmedia_c": {
  "cit": "La temperatura media annuale è risultata pari a circa 11 °C, superiore di 1.1 °C rispetto al periodo climatico di riferimento (il trentennio 1991-2020, avente una media climatica di circa 9.9°C).",
  "lv": "fonte",
  "nota": "Temperatura media annua regionale Piemonte nel trentennio climatologico 1991-2020 (9,9 °C).",
  "punto": "Sezione Un focus sul Piemonte",
  "ref": "ARPA Piemonte / SNPA, Il clima in Italia nel 2024, 2025",
  "url": "https://www.arpa.piemonte.it/notizia/clima-italia-nel-2024-rapporto-snpa",
  "valore": 9.9,
  "verificato": "2026-12-20"
 },
 "clima.piemonte_umido_pioggia_var_perc": {
  "cit": "La precipitazione cumulata è stata di 1495.7 mm, con un surplus pluviometrico di 466,2 mm (pari al 45%) nei confronti della media climatica del trentennio 1991-2020",
  "lv": "fonte",
  "nota": "Surplus pluviometrico regionale Piemonte nell'anno umido di riferimento 2024 (+45% rispetto alla media 1991-2020).",
  "punto": "Sezione Un focus sul Piemonte",
  "ref": "ARPA Piemonte / SNPA, Il clima in Italia nel 2024, 2025",
  "url": "https://www.arpa.piemonte.it/notizia/clima-italia-nel-2024-rapporto-snpa",
  "valore": 45,
  "verificato": "2026-12-20"
 },
 "clima.piemonte_umido_t_anomalia_c": {
  "cit": "La temperatura media annuale è risultata pari a circa 11 °C, superiore di 1.1 °C rispetto al periodo climatico di riferimento (il trentennio 1991-2020, avente una media climatica di circa 9.9°C).",
  "lv": "fonte",
  "nota": "Anomalia termica media annua in Piemonte nell'anno umido di riferimento 2024 (+1,1 °C rispetto al 1991-2020).",
  "punto": "Sezione Un focus sul Piemonte",
  "ref": "ARPA Piemonte / SNPA, Il clima in Italia nel 2024, 2025",
  "url": "https://www.arpa.piemonte.it/notizia/clima-italia-nel-2024-rapporto-snpa",
  "valore": 1.1,
  "verificato": "2026-12-20"
 },
 "clima.pioggia_affidabile_prob": {
  "cit": "Dependable rainfall, the combined effect of dependable rainfall (80% probability of exceedance)",
  "lv": "fonte",
  "nota": "Probabilità di superamento (%) usata da FAO CROPWAT per definire la pioggia affidabile nello scenario secco (equivale al 20° percentile).",
  "punto": "Chapter 5, sezione Calculation of irrigation water requirements, nota 2",
  "ref": "FAO Water Reports 7 / Irrigation Water Requirements, 1997",
  "url": "https://www.fao.org/4/w4347e/w4347e0c.htm",
  "valore": 80,
  "verificato": "2026-12-20"
 },
 "clima.spi_secco_soglia": {
  "cit": "A drought event occurs any time the SPI is continuously negative and reaches an intensity less than or equal to -1.0.",
  "lv": "fonte",
  "nota": "Soglia standard dell'indice SPI per definire condizioni moderatamente secche (SPI <= -1.0); normale tra -0.99 e 0.99.",
  "punto": "Sezione 3. Characteristics of Drought -> Standardized Precipitation Index (SPI) e Table 1",
  "ref": "Ponce V.M. & Shetty A.V., San Diego State University (Drought Facts), 2002",
  "url": "https://ponce.sdsu.edu/droughtdatasheet.html",
  "valore": -1.0,
  "verificato": "2026-12-20"
 },
 "clima.spi_umido_soglia": {
  "cit": "1.0 to 1.49 Moderately wet",
  "lv": "fonte",
  "nota": "Soglia inferiore dell'indice SPI per definire condizioni moderatamente umide (scenario umido: SPI >= 1.0).",
  "punto": "Sezione 3. Characteristics of Drought -> Table 1. SPI classification",
  "ref": "Ponce V.M. & Shetty A.V., San Diego State University (Drought Facts), 2002",
  "url": "https://ponce.sdsu.edu/droughtdatasheet.html",
  "valore": 1.0,
  "verificato": "2026-12-20"
 },
 "costi.acqua": {
  "cit": "C) Uso Agricolo e Zootecnico — Quota Variabile Acquedotto (€/mc): Privati tariffa base (0-200 mc/anno) 1,096285 €/mc, I Eccedenza (201-500 mc/anno) 2,340517 €/mc; Imprenditori tariffa base (0-1.000 mc/anno) 0,896961 €/mc",
  "lv": "calc",
  "nota": "Tariffa 2026 dell'acquedotto Rivieracqua (ATO 1 Imperia, Diano Marina) per uso agricolo e zootecnico, al netto di IVA (10%), quota fissa annua (27,75 €/anno) e oneri perequativi ARERA (~0,04 €/m³); esclusi fognatura e depurazione. Valore centrale 1,10 €/m³ = tariffa base Privati (0–200 m³/anno, 1,096285 €/m³); fascia 0,90–2,34 €/m³ = da base Imprenditori agricoli (0,896961) a I eccedenza Privati (2,340517). Per consorzi irrigui o altri gestori (SMAT Torino, ACDA Cuneo) inserisci il tuo prezzo in «I tuoi prezzi».",
  "punto": "Sezione C) Uso Agricolo e Zootecnico — Quota Variabile Acquedotto (in vigore dal 01/01/2026, Delibera ARERA 325/2025/R/IDR)",
  "range": [
   0.9,
   2.34
  ],
  "range_cit": "Imprenditori base (0-1.000 mc/anno): 0,896961 €/mc | Privati base (0-200 mc/anno): 1,096285 €/mc | Privati I Eccedenza (201-500 mc/anno): 2,340517 €/mc",
  "range_nota": "Estremo basso = base Imprenditori agricoli 0,896961 €/m³ (arrotondato a 0,90); estremo alto = I eccedenza Privati 2,340517 €/m³ (arrotondato a 2,34); valore centrale = base Privati 1,096285 €/m³ (arrotondato a 1,10), fascia tipica dei nostri terreni (≤ 200 m³/anno). Valori al netto di IVA e perequazione ARERA.",
  "range_url": "https://www.rivieracqua.it/wp-content/uploads/2026/08/tariffe-ufficiali-2026.pdf",
  "ref": "Rivieracqua S.p.A. (ATO 1 Imperia), Tariffe ufficiali del Servizio Idrico Integrato – Anno 2026 (Delibera ARERA 325/2025/R/IDR)",
  "url": "https://www.rivieracqua.it/wp-content/uploads/2026/08/tariffe-ufficiali-2026.pdf",
  "valore": 1.1,
  "verificato": "2026-12-26"
 },
 "costi.analisi": {
  "cit": "l'analisi più frequentemente richiesta è quella relativa ad un \"pacchetto analisi tipo\" per campioni di terreno, che per utente registrato ha un prezzo di 42,00 euro compresa IVA al 22 % | Tariffa A Tariffa B Tariffa C Pacchetto analisi tipo ... 42,00 54,00 58,00",
  "lv": "calc",
  "nota": "Prezzo di un «pacchetto analisi tipo» sul terreno al Laboratorio Agrochimico Regionale del Piemonte, IVA 22% inclusa: 42 € (tariffa A, utente registrato), 54 € (tariffa B), 58 € (tariffa C). Il valore centrale 50 € è la metà dell'intervallo, perché non è chiaro quale tariffa tocchi a te. Non abbiamo potuto leggere l'elenco dei parametri compresi nel pacchetto: chiedilo al laboratorio, e altri laboratori (anche privati: un'analisi completa con tessitura e CSC può costare di più) hanno prezzi diversi. Se hai un preventivo, inseriscilo in «I tuoi prezzi».",
  "punto": "Determina regionale 2025 (BUR Piemonte 2025/39) sulle tariffe del Laboratorio Agrochimico; tariffario del laboratorio (colonne Tariffa A / B / C, riga «Pacchetto analisi tipo»)",
  "range": [
   42,
   58
  ],
  "range_cit": "Pacchetto analisi tipo: Tariffa A 42,00 | Tariffa B 54,00 | Tariffa C 58,00 (IVA inclusa)",
  "range_nota": "Estremi = la tariffa più bassa (A, 42,00 €) e la più alta (C, 58,00 €) del pacchetto tipo; valore centrale 50 € = punto medio. Il 42,00 € è confermato anche dalla determina regionale del 30/11/2026 (BU49 del 10/12/2026); 54 e 58 € tornano con gli sconti per fascia (A −35%, B −15%, C −10% sul prezzo pieno), ma la tabella completa non è stata letta.",
  "range_url": "https://servizi.regione.piemonte.it/media/1653/download",
  "ref": "Regione Piemonte, Laboratorio Agrochimico Regionale: determina dirigenziale 2025 (BUR n. 39/2025) e tariffario prestazioni (terreni)",
  "url": "https://www.regione.piemonte.it/governo/bollettino/abbonati/2025/39/attach/dda1700000781_10400.pdf",
  "valore": 50,
  "verificato": "2026-12-26"
 },
 "costi.kwh": {
  "cit": "sarà di 27,97 centesimi di euro per kilowattora, tasse incluse (I trimestre 2026) | sarà di 43,43 centesimi di euro per kilowattora, tasse incluse (IV trimestre 2026)",
  "lv": "calc",
  "nota": "Prezzo dell'energia elettrica per una famiglia, tasse incluse, nei quattro trimestri del 2026: 0,28 €/kWh a inizio anno, circa 0,30 e 0,32 in primavera-estate, 0,43 da ottobre. Il valore centrale 0,33 €/kWh è la media dei quattro trimestri. Serve per il costo della pompa (pozzo o sorgente). È il prezzo di riferimento ARERA per il cliente tipo vulnerabile in Maggior Tutela: indica l'ordine di grandezza, la tua bolletta dipende dal contratto.",
  "punto": "Comunicati stampa ARERA sul prezzo di riferimento dell'energia elettrica, I e IV trimestre 2026",
  "range": [
   0.2797,
   0.4343
  ],
  "range_cit": "I trim. 2026: 27,97 c€/kWh | II trim. 2026: +8,1% (→ 30,24) | III trim. 2026: +4,6% (→ 31,63) | IV trim. 2026: 43,43 c€/kWh",
  "range_nota": "Estremi = il trimestre 2026 più basso (I: 27,97 c€/kWh) e il più alto (IV: 43,43 c€/kWh), entrambi letti nel comunicato. II e III trimestre sono ricavati dalle variazioni percentuali dei comunicati: 27,97 × 1,081 = 30,24; 30,24 × 1,046 = 31,63. Media dei quattro: 33,32 c€/kWh.",
  "range_url": "https://www.arera.it/comunicati-stampa/dettaglio/elettricita-maggior-tutela-373-nel-iv-trimestre-2026-per-i-clienti-vulnerabili",
  "ref": "ARERA, comunicati stampa 30/12/2025 (I trim. 2026) e 29/09/2026 (IV trim. 2026) sul prezzo di riferimento dell'energia elettrica",
  "url": "https://www.arera.it/comunicati-stampa/dettaglio/elettricita-maggior-tutela-27-i-trimestre-2026-clienti-vulnerabili-calo-principali-voci-bolletta",
  "valore": 0.33,
  "verificato": "2026-12-25"
 },
 "costi.recinzione": {
  "cit": "Costruzione di recinzione rustica in legno di castagno, quercia o altre essenze forti, aventi il diametro dei piantoni di cm 10-12 | Con piantoni ad interassi di m 1,50 ed un'altezza da m 1,00 a m 1,10 fuori terra | m | 22,39 | Manod. lorda 10,74 (47.98%)",
  "lv": "calc",
  "nota": "Recinzione rustica in legno (piantoni di castagno a interasse 1,5 m, alta circa 1 m): 22,39 €/m è il prezzo lordo del Prezzario (include 27,6% di spese generali e utile d'impresa, cioè quanto costa farla fare a una ditta); 17,55 €/m è lo stesso prezzo senza quel 27,6% (22,39 / 1,276), cioè un riferimento per chi la costruisce da sé con materiali a prezzo di mercato. Il punto centrale 20 €/m è la media dei due. Esclusi cancello, rete metallica, scavi particolari e IVA. Con plinti in calcestruzzo (voce .010) il lordo sale a 28,06 €/m. Prezzi della Regione Piemonte 2025: indicano l'ordine di grandezza, non un preventivo.",
  "punto": "Sezione 20 Opere a verde, voce 20.A27.B40.005",
  "range": [
   17.55,
   22.39
  ],
  "range_cit": "20.A27.B40.005 | m | 22,39 (lordo); netto = 22,39 / 1,276 = 17,55",
  "range_nota": "Estremo basso = prezzo senza spese generali e utile (22,39 / 1,276 = 17,55); estremo alto = prezzo lordo del Prezzario (22,39).",
  "range_url": "https://www.servizi.piemonte.it/rsr/servizi-sp/dwd/OperePubbliche/prezzario/2025/pdf/sez20.pdf",
  "ref": "Regione Piemonte, Prezzario Regionale delle Opere Pubbliche, Edizione 2025, Sezione 20 Opere a verde",
  "url": "https://www.servizi.piemonte.it/rsr/servizi-sp/dwd/OperePubbliche/prezzario/2025/pdf/sez20.pdf",
  "valore": 20,
  "verificato": "2026-12-25"
 },
 "compost.cn_cippato_segatura": {
  "cit": "wood chips or sawdust 100-500:1",
  "lv": "fonte",
  "nota": "Rapporto C:N tipico di cippato e segatura (materiale strutturante ad alto carbonio).",
  "punto": "Tabella Materials High in Carbon (colonne: Materiale | C/N*)",
  "ref": "Dickson N., Richard T., Kozlowski R., Cornell Waste Management Institute, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": [
   100,
   500
  ],
  "verificato": "2026-12-20"
 },
 "compost.cn_foglie": {
  "cit": "autumn leaves 30-80:1",
  "lv": "fonte",
  "nota": "Rapporto C:N tipico delle foglie secche autunnali.",
  "punto": "Tabella Materials High in Carbon (colonne: Materiale | C/N*)",
  "ref": "Dickson N., Richard T., Kozlowski R., Cornell Waste Management Institute, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": [
   30,
   80
  ],
  "verificato": "2026-12-20"
 },
 "compost.cn_iniziale": {
  "cit": "The ideal C/N ratio for composting is generally considered to be around 30:1, or 30 parts carbon for each part nitrogen by weight.",
  "lv": "fonte",
  "nota": "Rapporto C:N iniziale ottimale della miscela da compostare (30:1 in peso).",
  "punto": "Sezione C/N Ratio",
  "ref": "Cornell Waste Management Institute, Compost Chemistry, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": 30,
  "verificato": "2026-12-20"
 },
 "compost.cn_maturo": {
  "cit": "As composting proceeds, the C/N ratio gradually decreases from 30:1 to 10-15:1 for the finished product.",
  "lv": "fonte",
  "nota": "Rapporto C:N del compost maturo pronto per la distribuzione.",
  "punto": "Sezione C/N Ratio",
  "ref": "Cornell Waste Management Institute, Compost Chemistry, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": [
   10,
   15
  ],
  "verificato": "2026-12-20"
 },
 "compost.cn_paglia": {
  "cit": "straw 40-100:1",
  "lv": "fonte",
  "nota": "Rapporto C:N tipico della paglia.",
  "punto": "Tabella Materials High in Carbon (colonne: Materiale | C/N*)",
  "ref": "Dickson N., Richard T., Kozlowski R., Cornell Waste Management Institute, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": [
   40,
   100
  ],
  "verificato": "2026-12-20"
 },
 "compost.cn_scarti_veg": {
  "cit": "vegetable scraps 15-20:1",
  "lv": "fonte",
  "nota": "Rapporto C:N tipico degli scarti vegetali di cucina/orto.",
  "punto": "Tabella Materials High in Nitrogen (colonne: Materiale | C:N*)",
  "ref": "Dickson N., Richard T., Kozlowski R., Cornell Waste Management Institute, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": [
   15,
   20
  ],
  "verificato": "2026-12-20"
 },
 "compost.cn_sfalci": {
  "cit": "grass clippings 15-25:1",
  "lv": "fonte",
  "nota": "Rapporto C:N tipico degli sfalci d'erba freschi.",
  "punto": "Tabella Materials High in Nitrogen (colonne: Materiale | C:N*)",
  "ref": "Dickson N., Richard T., Kozlowski R., Cornell Waste Management Institute, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": [
   15,
   25
  ],
  "verificato": "2026-12-20"
 },
 "compost.igienizzazione_epa_c": {
  "cit": "the compost should be maintained at minimum operating conditions of 40°C for five days, with temperatures exceeding 55°C for at least four hours of this period.",
  "lv": "fonte",
  "nota": "Soglia termica minima (°C per >= 4 ore entro 5 giorni a >= 40 °C, standard US EPA) per abbattimento significativo dei patogeni.",
  "punto": "Sezione Temperature Curve",
  "ref": "Trautmann N., Cornell Waste Management Institute, Compost Physics, 1996",
  "url": "https://compost.css.cornell.edu/physics.html",
  "valore": 55,
  "verificato": "2026-12-20"
 },
 "compost.ossigeno_min_perc": {
  "cit": "Oxygen concentrations greater than 10% are considered optimal for maintaining aerobic composting.",
  "lv": "fonte",
  "nota": "Concentrazione minima ottimale di O2 (%) nei pori per mantenere il compostaggio aerobico (soglia di sopravvivenza aerobica: 5%).",
  "punto": "Sezione Oxygen",
  "ref": "Cornell Waste Management Institute, Compost Chemistry, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": 10,
  "verificato": "2026-12-20"
 },
 "compost.ph": {
  "cit": "A pH between 5.5 and 8.5 is optimal for compost microorganisms.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale per i microrganismi del compost.",
  "punto": "Sezione pH",
  "ref": "Cornell Waste Management Institute, Compost Chemistry, 1996",
  "url": "https://compost.css.cornell.edu/chemistry.html",
  "valore": [
   5.5,
   8.5
  ],
  "verificato": "2026-12-20"
 },
 "compost.temp_termofila_c": {
  "cit": "Decomposition occurs most rapidly during the thermophilic stage of composting (40-60°C)",
  "lv": "fonte",
  "nota": "Intervallo ottimale (°C) della fase termofila; mantenere sotto ~65 °C per evitare morte dei microrganismi utili.",
  "punto": "Sezione Temperature Curve",
  "ref": "Trautmann N., Cornell Waste Management Institute, Compost Physics, 1996",
  "url": "https://compost.css.cornell.edu/physics.html",
  "valore": [
   40,
   60
  ],
  "verificato": "2026-12-20"
 },
 "compost.umidita_perc": {
  "cit": "A moisture content of 50-60% is generally considered optimum for composting.",
  "lv": "fonte",
  "nota": "Umidità ottimale (%) su base umida; sotto il 30% inibisce l'attività batterica, sopra il 65% rallenta e genera sacche anaerobiche.",
  "punto": "Sezione Moisture",
  "ref": "Trautmann N., Cornell Waste Management Institute, Compost Physics, 1996",
  "url": "https://compost.css.cornell.edu/physics.html",
  "valore": [
   50,
   60
  ],
  "verificato": "2026-12-20"
 },
 "compost.volume_min_litri": {
  "cit": "A minimum of 10 gallons is required for experimental systems in garbage cans if heat build-up is to occur within a few days.",
  "lv": "calc",
  "nota": "Conversione: 10 US gal × 3,78541 L/gal = 37,85 L (arrotondato a 37,9 L) di volume minimo per innescare l'autoriscaldamento senza isolamento.",
  "punto": "Sezione Size and Shape of Compost System",
  "ref": "Trautmann N., Cornell Waste Management Institute, Compost Physics, 1996",
  "url": "https://compost.css.cornell.edu/physics.html",
  "valore": 37.9,
  "verificato": "2026-12-20"
 },
 "basilico.ph": {
  "cit": "The well-drained soil should have a pH of 6 to 7 and contain a moderate amount of organic matter.",
  "lv": "calc",
  "nota": "Intervallo di pH valido per le erbe aromatiche in generale (la pagina non lo specifica per il solo basilico), applicato al basilico: 6–7 (sostituisce il segnaposto 6–7,5). Per il rosmarino non lo si applica: la stessa pagina non lo distingue dalle altre erbe e si lascia il segnaposto, in attesa di una fonte dedicata.",
  "punto": "Sezione Soil and fertilization (erbe in generale)",
  "ref": "Clemson Cooperative Extension HGIC 1311, Herbs (Russ K., Pertuit A., agg. 25/11/2019)",
  "url": "https://hgic.clemson.edu/factsheet/herbs/",
  "valore": [
   6,
   7
  ],
  "verificato": "2026-12-25"
 },
 "fico.bear": {
  "cit": "Quite often, it may be three or four years before the plant matures a crop",
  "lv": "calc",
  "nota": "Anni al primo raccolto del fico = 3–4 («spesso»): Radice usa il valore prudente basso, 3 anni (coincide con il valore già in uso, ora con fonte).",
  "punto": "Sezione sulla messa a frutto del fico",
  "ref": "Polomski R.F., Figs: How to Grow and Care for Figs in South Carolina, Clemson Cooperative Extension HGIC 1353, agg. 27/10/2025",
  "url": "https://hgic.clemson.edu/factsheet/figs/",
  "valore": 3,
  "verificato": "2026-12-25"
 },
 "fico.ph": {
  "cit": "Figs tolerate soil with a pH ranging from 5.5 to 8.0.",
  "lv": "fonte",
  "nota": "Fascia di pH tollerata dal fico (5,5–8,0). Il «pH preferito 6,0–6,5» della stessa pagina serve solo come obiettivo di calcitazione su suoli acidi e non è usato.",
  "punto": "Sezione Growing Figs, paragrafo sul suolo",
  "ref": "Alabama Cooperative Extension System (ACES), Fig Production Guide, rev. giugno 2023",
  "url": "https://www.aces.edu/blog/topics/crop-production/fig-production-guide/",
  "valore": [
   5.5,
   8.0
  ],
  "verificato": "2026-12-26"
 },
 "fico.tmin": {
  "cit": "mature fig trees are fully cold hardy to 15 or 20 degrees F.",
  "lv": "calc",
  "nota": "Alberi maturi dormienti senza danni a 15–20 °F = da −9,4 a −6,7 °C; Radice usa il valore prudente −9,4 °C (15 °F). Gli alberi giovani sono più sensibili.",
  "punto": "Sezione Growing Figs e Overwintering Figs",
  "range": [
   -9.4,
   -6.7
  ],
  "ref": "Alabama Cooperative Extension System (ACES), Fig Production Guide, rev. giugno 2023",
  "url": "https://www.aces.edu/blog/topics/crop-production/fig-production-guide/",
  "valore": -9.4,
  "verificato": "2026-12-26"
 },
 "fagiolo.kc": {
  "cit": "Beans, green 0.5 1.05 0.90 0.4",
  "lv": "fonte",
  "nota": "Kc mid per fagiolo da baccello fresco (green beans); per fagiolo secco (dry beans) la tabella riporta Kc mid 1.15.",
  "punto": "Table 12, e. Legumes (Leguminosae)",
  "ref": "FAO, Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "fagiolo.ph": {
  "cit": "Near neutral (6.5 to 7.5) ... Beans Beets Broccoli Chives Corn Cucumber Melons Peas",
  "lv": "fonte",
  "nota": "Fascia di adattamento pH (6,5-7,5) in terreni neutri/subalcalini per fagiolo.",
  "punto": "Table 1. Soil pH adaptation of some common garden plants",
  "ref": "Cox L. & Koenig R., Utah State University Extension, 2010",
  "url": "https://extension.usu.edu/yardandgarden/research/solutions-to-soil-problems-ii-high-ph",
  "valore": [
   6.5,
   7.5
  ],
  "verificato": "2026-12-20"
 },
 "fagiolo.profondita_cm": {
  "cit": "Beans, green 0.5-0.7",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per fagiolo verde: 0,5–0,7 m = 50–70 cm (valore conservativo 50 cm).",
  "punto": "Chapter 8, Table 22 (Legumes)",
  "range": [
   50,
   70
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 50,
  "verificato": "2026-12-24"
 },
 "fagiolo.rw": {
  "cit": "Beans, Snap, bush 4 24 seed Ma,Ju,Jl 6 lb.",
  "lv": "calc",
  "nota": "Distanza tra le file 24 in × 0,0254 = 0,610 m, arrotondato a 0,61 m (fagiolo nano).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Beans, snap (bush)",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "fagiolo.sp": {
  "cit": "Beans, Snap, bush 4 24 seed Ma,Ju,Jl 6 lb.",
  "lv": "calc",
  "nota": "Spaziatura in fila 4 in × 0,0254 = 0,102 m, arrotondato a 0,10 m (fagiolo nano).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Beans, snap (bush)",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "fagiolo.y": {
  "cit": "| Beans, bush | 1-3 in | 24-36 in | 1 oz seed | 3-5 lbs | 10 | 4 | 0 |",
  "lv": "calc",
  "nota": "Punto medio 4 lb (3–5) = 1,814 kg per 10 ft di fila (3,048 m) con file a 24 in (0,6096 m): 1,814/(3,048×0,6096) = 0,98 kg/m² (fagiolo nano). Prima 1,46 (Rutgers FS129, 6 lb/10 ft): fuori dall'intervallo VCE, quindi sostituito con il punto medio VCE, più prudente.",
  "punto": "Table 5. Guidelines for planting crops, approximate yield, plants per person, and number of plantings by season, riga Beans, bush",
  "range": [
   0.73,
   1.22
  ],
  "range_cit": "| Beans, bush | 1-3 in | 24-36 in | 1 oz seed | 3-5 lbs | 10 | 4 | 0 |",
  "range_nota": "Intervallo da Virginia Cooperative Extension 426-331 (tabella 5): 3–5 lb per 10 ft = 1,361–2,268 kg su 3,048 m × 0,6096 m (interfila 24 in, il minimo della tabella 24–36 in e quella usata dal modello) = 0,73–1,22 kg/m²; contiene il valore 0,98.",
  "range_url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "ref": "Virginia Cooperative Extension, Home Vegetable Gardening (pub. 426-331 / SPES-673P), 2025",
  "url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "valore": 0.98,
  "verificato": "2026-12-25"
 },
 "fragola.kc": {
  "cit": "Strawberries 0.40 0.85 0.75 0.2",
  "lv": "fonte",
  "nota": "Valore di Kc mid per fragola (Strawberries) in condizioni standard / climi subumidi",
  "punto": "Table 12",
  "ref": "FAO, Irrigation and Drainage Paper No. 56 - Crop evapotranspiration, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "fragola.ph": {
  "cit": "Neutral-acidic (6.0 to 7.0) ... Potato Strawberry",
  "lv": "fonte",
  "nota": "Intervallo di pH adatto per fragola (tolleranza 6,0-7,0).",
  "punto": "Table 1. Soil pH adaptation of some common garden plants",
  "ref": "Cox L. & Koenig R., Utah State University Extension, 2010",
  "url": "https://extension.usu.edu/yardandgarden/research/solutions-to-soil-problems-ii-high-ph",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": "2026-12-20"
 },
 "fragola.profondita_cm": {
  "cit": "Strawberries 0.2-0.3",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per fragola: 0,2–0,3 m = 20–30 cm (valore conservativo 20 cm).",
  "punto": "Chapter 8, Table 22 (Maximum Root Depth Zr)",
  "range": [
   20,
   30
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 20,
  "verificato": "2026-12-24"
 },
 "fragola.rw": {
  "cit": "Plant June-bearing strawberries 18 to 24 inches apart in rows at least 36 inches apart with the soil line above the roots but not covering the growing point of the crown.",
  "lv": "calc",
  "nota": "Conversione distanza minima tra le file in sistema a fila pacciamata/matted-row: 36 in x 0,0254 = 0,9144 m -> 0,91 m.",
  "punto": "Sezione Planting",
  "ref": "Penn State Extension, Growing Strawberries, 2026",
  "url": "https://extension.psu.edu/growing-strawberries",
  "valore": 0.91,
  "verificato": "2026-12-20"
 },
 "fragola.sp": {
  "cit": "Plant June-bearing strawberries 18 to 24 inches apart in rows at least 36 inches apart with the soil line above the roots but not covering the growing point of the crown.",
  "lv": "calc",
  "nota": "Punto medio spaziatura sulla fila per fragole unifere: 21 in (media 18-24 in) x 0,0254 = 0,5334 m -> 0,53 m (in pacciamatura plastica fitta 12 in = 0,30 m).",
  "punto": "Sezione Planting",
  "ref": "Penn State Extension, Growing Strawberries, 2026",
  "url": "https://extension.psu.edu/growing-strawberries",
  "valore": 0.53,
  "verificato": "2026-12-20"
 },
 "fragola.tmin": {
  "cit": "carrying day-neutral strawberries through the winter. ... winter injury can occur if crown temperatures drop below 20°F.",
  "lv": "calc",
  "nota": "Soglia di danno invernale alla corona della fragola: (20 - 32) x 5/9 = -6,7 °C (20 °F; richiede pacciamatura o copertura prima di temperature inferiori).",
  "punto": "Sezione Winter Protection",
  "ref": "Fronk L., Demchak K., Penn State Extension, 2026",
  "url": "https://extension.psu.edu/overwintering-day-neutral-strawberries",
  "valore": -6.7,
  "verificato": "2026-12-20"
 },
 "fragola.y": {
  "cit": "In the mid-Atlantic states, a well-maintained matted-row strawberry planting of June bearers should produce an average of 10,000 pounds per acre, though yields range widely from half to twice this much.",
  "lv": "calc",
  "nota": "Conversione resa media fragola in filare tradizionale (matted-row): 10.000 lb/acro x 0,45359237 kg/lb / 4.046,85642 m2/acro = 1,12085 kg/m2 -> 1,12 kg/m2. Intervallo dichiarato in fonte («from half to twice»): 0,56–2,24 kg/m2.",
  "punto": "Sezione Matted-Row Production for June-bearing Varieties",
  "range": [
   0.56,
   2.24
  ],
  "ref": "Penn State Extension, Strawberry Production, 2005",
  "url": "https://extension.psu.edu/strawberry-production",
  "valore": 1.12,
  "verificato": "2026-12-20"
 },
 "irr.aspersione.battente.eff": {
  "cit": "Sprinkler irrigation 75%",
  "lv": "fonte",
  "nota": "Efficienza indicativa di applicazione in campo (ea) per irrigazione a pioggia/aspersione = 75% (0,75).",
  "punto": "Annex I: Irrigation efficiencies, Table 8: Indicative values of the field application efficiency (ea)",
  "ref": "C. Brouwer, K. Prins, M. Heibloem, Irrigation Water Management: Irrigation Scheduling, FAO Training Manual No. 4, 1989",
  "url": "https://www.fao.org/3/t7202e/t7202e08.htm",
  "verificato": "2026-12-18"
 },
 "irr.aspersione.statico.eff": {
  "cit": "Sprinkler irrigation 75%",
  "lv": "fonte",
  "nota": "Efficienza indicativa di applicazione in campo (ea) per irrigazione a pioggia/aspersione = 75% (0,75).",
  "punto": "Annex I: Irrigation efficiencies, Table 8: Indicative values of the field application efficiency (ea)",
  "ref": "C. Brouwer, K. Prins, M. Heibloem, Irrigation Water Management: Irrigation Scheduling, FAO Training Manual No. 4, 1989",
  "url": "https://www.fao.org/3/t7202e/t7202e08.htm",
  "verificato": "2026-12-18"
 },
 "irr.goccia.ala20.eff": {
  "cit": "Drip irrigation 90%",
  "lv": "fonte",
  "nota": "Efficienza indicativa di applicazione in campo (ea) per irrigazione a goccia = 90% (0,90).",
  "punto": "Annex I: Irrigation efficiencies, Table 8: Indicative values of the field application efficiency (ea)",
  "ref": "C. Brouwer, K. Prins, M. Heibloem, Irrigation Water Management: Irrigation Scheduling, FAO Training Manual No. 4, 1989",
  "url": "https://www.fao.org/3/t7202e/t7202e08.htm",
  "verificato": "2026-12-18"
 },
 "irr.goccia.ala30.eff": {
  "cit": "Drip irrigation 90%",
  "lv": "fonte",
  "nota": "Efficienza indicativa di applicazione in campo (ea) per irrigazione a goccia = 90% (0,90).",
  "punto": "Annex I: Irrigation efficiencies, Table 8: Indicative values of the field application efficiency (ea)",
  "ref": "C. Brouwer, K. Prins, M. Heibloem, Irrigation Water Management: Irrigation Scheduling, FAO Training Manual No. 4, 1989",
  "url": "https://www.fao.org/3/t7202e/t7202e08.htm",
  "verificato": "2026-12-18"
 },
 "irr.goccia.auto2.eff": {
  "cit": "Drip irrigation 90%",
  "lv": "fonte",
  "nota": "Efficienza indicativa di applicazione in campo (ea) per irrigazione a goccia = 90% (0,90).",
  "punto": "Annex I: Irrigation efficiencies, Table 8: Indicative values of the field application efficiency (ea)",
  "ref": "C. Brouwer, K. Prins, M. Heibloem, Irrigation Water Management: Irrigation Scheduling, FAO Training Manual No. 4, 1989",
  "url": "https://www.fao.org/3/t7202e/t7202e08.htm",
  "verificato": "2026-12-18"
 },
 "irr.goccia.auto4.eff": {
  "cit": "Drip irrigation 90%",
  "lv": "fonte",
  "nota": "Efficienza indicativa di applicazione in campo (ea) per irrigazione a goccia = 90% (0,90).",
  "punto": "Annex I: Irrigation efficiencies, Table 8: Indicative values of the field application efficiency (ea)",
  "ref": "C. Brouwer, K. Prins, M. Heibloem, Irrigation Water Management: Irrigation Scheduling, FAO Training Manual No. 4, 1989",
  "url": "https://www.fao.org/3/t7202e/t7202e08.htm",
  "verificato": "2026-12-18"
 },
 "lampone.D": {
  "cit": "Red raspberry grows 3 to 9 feet tall and wide. It prefers organically rich, slightly acidic, moist but well-drained soils in full sun to partial shade.",
  "lv": "calc",
  "nota": "Punto medio larghezza cespuglio Rubus idaeus (3-9 ft): 6 ft x 0,3048 = 1,8288 m -> 1,8 m.",
  "punto": "Sezione Description",
  "ref": "NC State Extension Gardener Plant Toolbox, Rubus idaeus subsp. idaeus, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/rubus-idaeus-subsp-idaeus/",
  "valore": 1.8,
  "verificato": "2026-12-20"
 },
 "lampone.H": {
  "cit": "Red raspberry grows 3 to 9 feet tall and wide. It prefers organically rich, slightly acidic, moist but well-drained soils in full sun to partial shade.",
  "lv": "calc",
  "nota": "Punto medio altezza canne Rubus idaeus (3-9 ft): 6 ft x 0,3048 = 1,8288 m -> 1,8 m.",
  "punto": "Sezione Description",
  "ref": "NC State Extension Gardener Plant Toolbox, Rubus idaeus subsp. idaeus, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/rubus-idaeus-subsp-idaeus/",
  "valore": 1.8,
  "verificato": "2026-12-20"
 },
 "lampone.bear": {
  "cit": "Raspberry (red) | 8 | 3 | 3-5 | 1 | 5-12",
  "lv": "fonte",
  "nota": "Età media al primo raccolto del lampone rosso = 1 anno (colonna «Average bearing age (years)»).",
  "punto": "Table 1. Space requirement, yield, bearing age, and life expectancy of small-fruit plants, riga Raspberry (red)",
  "ref": "Samtani J.B., Rafie R., Wolf T.K., Small Fruit in the Home Garden, Virginia Cooperative Extension 426-840 (SPES-399P) (data di revisione non leggibile dal fetch)",
  "url": "https://www.pubs.ext.vt.edu/426/426-840/426-840.html",
  "valore": 1,
  "verificato": "2026-12-25"
 },
 "lampone.ch": {
  "cit": "Winter injury in brambles (raspberries and blackberries) ... The chilling requirement for most brambles is usually between 800 and 1,000 hours",
  "lv": "calc",
  "nota": "Punto medio di 800–1.000 ore di freddo (< 7,2 °C) per la maggior parte di lamponi e rovi.",
  "punto": "Sezione Winter injury in brambles – Chilling requirement",
  "ref": "Demchak K., Marini R., Penn State Extension, 2026",
  "url": "https://extension.psu.edu/small-fruit-cold-hardiness-winter-injury-in-brambles",
  "valore": 900,
  "verificato": "2026-12-20"
 },
 "lampone.kc": {
  "cit": "Berries (bushes) 0.30 1.05 0.50",
  "lv": "calc",
  "nota": "Kc mid = 1,05 dalla voce collettiva FAO-56 Berries (bushes) applicata al lampone (Rubus idaeus) in clima subumido.",
  "punto": "Table 12, sezione Grapes and Berries (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "lampone.life": {
  "cit": "Raspberry (red) | 8 | 3 | 3-5 | 1 | 5-12",
  "lv": "calc",
  "nota": "Durata attesa del lampone rosso = 5–12 anni (colonna «Life expectancy (years)»): punto medio 8,5, arrotondato a 9 anni (sostituisce il segnaposto 10). Con buona gestione la pagina dice che si può superare i 10 anni.",
  "punto": "Table 1. Space requirement, yield, bearing age, and life expectancy of small-fruit plants, riga Raspberry (red)",
  "ref": "Samtani J.B., Rafie R., Wolf T.K., Small Fruit in the Home Garden, Virginia Cooperative Extension 426-840 (SPES-399P) (data di revisione non leggibile dal fetch)",
  "url": "https://www.pubs.ext.vt.edu/426/426-840/426-840.html",
  "valore": 9,
  "verificato": "2026-12-25"
 },
 "lampone.ph": {
  "cit": "Neutral-acidic (6.0 to 7.0) ... Raspberry Grape",
  "lv": "fonte",
  "nota": "Intervallo di pH adatto per lampone.",
  "punto": "Table 1. Soil pH adaptation of some common garden plants",
  "ref": "Cox L. & Koenig R., Utah State University Extension, 2010",
  "url": "https://extension.usu.edu/yardandgarden/research/solutions-to-soil-problems-ii-high-ph",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": "2026-12-20"
 },
 "lampone.profondita_cm": {
  "cit": "Berries (bushes) 0.6-1.2",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 da Berries (bushes) applicata a lampone: 0,6–1,2 m = 60–120 cm (valore conservativo 60 cm).",
  "punto": "Chapter 8, Table 22 (Grapes and Berries)",
  "range": [
   60,
   120
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 60,
  "verificato": "2026-12-24"
 },
 "lampone.tmin": {
  "cit": "By early November, raspberries can withstand about 1°F, and by early December, they can survive -10°F to -35°F depending on the variety.",
  "lv": "calc",
  "nota": "Estremo conservativo di pieno inverno (dicembre): (-10 - 32) × 5/9 = -23,3 °C; cultivar rustiche arrivano a -37,2 °C (-35 °F).",
  "punto": "Sezione Small Fruit Cold Hardiness – Raspberries",
  "ref": "Demchak K., Marini R., Penn State Extension, 2026",
  "url": "https://extension.psu.edu/small-fruit-cold-hardiness-winter-injury-in-brambles",
  "valore": -23.3,
  "verificato": "2026-12-20"
 },
 "lampone.yt": {
  "cit": "Raspberry (red) | 8 | 3 | 3-5 | 1 | 5-12",
  "lv": "calc",
  "nota": "Resa annua per pianta = 3–5 lb (colonna «Annual yield per plant (pounds)»): 3 × 0,4536 = 1,4 kg; 5 × 0,4536 = 2,3 kg; punto medio 4 lb = 1,8 kg. Sostituisce il segnaposto 1,0 kg. Vale per piante adulte in buona gestione.",
  "punto": "Table 1. Space requirement, yield, bearing age, and life expectancy of small-fruit plants, riga Raspberry (red)",
  "range": [
   1.4,
   2.3
  ],
  "ref": "Samtani J.B., Rafie R., Wolf T.K., Small Fruit in the Home Garden, Virginia Cooperative Extension 426-840 (SPES-399P) (data di revisione non leggibile dal fetch)",
  "url": "https://www.pubs.ext.vt.edu/426/426-840/426-840.html",
  "valore": 1.8,
  "verificato": "2026-12-25"
 },
 "lavanda.ph": {
  "cit": "Alkaline (>8.0) ... Neutral (6.0-8.0)",
  "lv": "calc",
  "nota": "La scheda elenca come adatti i suoli neutri (6,0–8,0) e alcalini (>8,0); la descrizione dice che preferisce suoli da neutri ad alcalini. Radice usa 6–8 (limite alto prudente: la fonte non dà un massimo); sostituisce il segnaposto 6,5–8.",
  "punto": "Sezione Describe Your Garden – Soil pH",
  "ref": "NC State Extension Gardener Plant Toolbox, Lavandula angustifolia, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/lavandula-angustifolia/",
  "valore": [
   6,
   8
  ],
  "verificato": "2026-12-25"
 },
 "lattuga.kc": {
  "cit": "Lettuce 1.00 0.95 0.3",
  "lv": "fonte",
  "nota": "Kc mid per lattuga coltivata in climi sub-umidi.",
  "punto": "Table 12, a. Small Vegetables",
  "ref": "FAO, Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-06"
 },
 "lattuga.ph": {
  "cit": "Like many other garden crops, lettuce prefers a slightly acidic soil with a pH of 6.0 to 6.5.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale per la lattuga in orto (UGA Extension C1018; sostituisce la fascia di tolleranza alcalina Utah 7,0–8,0).",
  "punto": "Sezione Soil Requirements (titolo pagina «Home Garden Lettuce»)",
  "ref": "Westerfield R., UGA Extension, Home Garden Lettuce (Circular 1018), rev. 13/07/2022",
  "url": "https://fieldreport.caes.uga.edu/publications/C1018/",
  "valore": [
   6.0,
   6.5
  ],
  "verificato": "2026-12-24"
 },
 "lattuga.profondita_cm": {
  "cit": "Lettuce 0.3-0.5",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per lattuga: 0,3–0,5 m = 30–50 cm (valore conservativo 30 cm).",
  "punto": "Chapter 8, Table 22 (Small Vegetables)",
  "range": [
   30,
   50
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 30,
  "verificato": "2026-12-24"
 },
 "lattuga.rw": {
  "cit": "Lettuce,Leaf,Romaine 8 15 seed or trp. Ap,Ma,Au,Se 15 heads",
  "lv": "calc",
  "nota": "Distanza tra le file 15 in × 0,0254 = 0,381 m, arrotondato a 0,38 m (lattuga da foglia/romana).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Lettuce (leaf/romaine)",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "lattuga.sp": {
  "cit": "Lettuce,Leaf,Romaine 8 15 seed or trp. Ap,Ma,Au,Se 15 heads",
  "lv": "calc",
  "nota": "Spaziatura in fila 8 in × 0,0254 = 0,203 m, arrotondato a 0,20 m (lattuga da foglia/romana).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Lettuce (leaf/romaine)",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "lattuga.tmin": {
  "cit": "Crops from more-temperate regions can withstand light freezes (28 to 32 degrees Fahrenheit): Beets Carrot Cauliflower Lettuce",
  "lv": "calc",
  "nota": "Limite inferiore dell'intervallo 28–32 °F: (28 − 32) × 5/9 = −2,2 °C. Fonte statunitense, valore indicativo per gelate leggere.",
  "punto": "Light Frost Tolerance",
  "ref": "Rhoda Burrows, Fall Frost Tolerance of Common Vegetables, South Dakota State University Extension, 2023",
  "url": "https://extension.sdstate.edu/fall-frost-tolerance-common-vegetables",
  "verificato": "2026-12-09"
 },
 "lattuga.y": {
  "cit": "Lettuce 3 12 17 lbs.",
  "lv": "calc",
  "nota": "17 lb = 7,711 kg su 12 ft lineari (3,6576 m) in 3 cicli successivi; con interfila lattuga.rw = 0,381 m (15 in, FS129) -> 7,71106 / (3,6576 x 0,381) = 5,53 kg/m2 annui (1,84 kg/m2 per singolo ciclo).",
  "punto": "Table 1. Estimated Crop Yields by Planted Linear Feet, riga Lettuce",
  "ref": "Snipes Z., Brown T., Clemson Extension HGIC 1267, 2026",
  "url": "https://hgic.clemson.edu/factsheet/how-much-to-grow-planning-for-year-round-garden-productivity/",
  "valore": 5.53,
  "verificato": "2026-12-24"
 },
 "ler.soglia_vantaggio": {
  "cit": "LER greater than 1.0 indicates interspecific stimulation and a land use advantage from intercropping.",
  "lv": "fonte",
  "nota": "Soglia LER > 1.0 per indicare vantaggio produttivo della consociazione rispetto alle monocolture (LER = somma dei rapporti resa consociata / resa pura).",
  "punto": "Sezione 2.5.1 Land equivalent ratio",
  "ref": "Dong Q. et al., Frontiers in Plant Science (PMC11233825), 2024",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11233825/",
  "valore": 1.0,
  "verificato": "2026-12-20"
 },
 "limone.D": {
  "cit": "Width: 10 ft. 0 in. - 15 ft. 0 in.",
  "lv": "calc",
  "nota": "Larghezza chioma limone (Citrus × limon) da NC State Extension Gardener Plant Toolbox: 10–15 ft = 3,05–4,57 m (intervallo 3,0–4,6 m, punto medio 3,8 m). Sostituisce Ask IFAS HS402 (bloccata da redirect loop).",
  "punto": "Scheda Citrus x limon, sezione Dimensions (Width)",
  "range": [
   3.0,
   4.6
  ],
  "ref": "NC State Extension Gardener Plant Toolbox, Citrus x limon",
  "url": "https://plants.ces.ncsu.edu/plants/citrus-x-limon/",
  "valore": 3.8,
  "verificato": "2026-12-25"
 },
 "limone.H": {
  "cit": "Height: 10 ft. 0 in. - 20 ft. 0 in.",
  "lv": "calc",
  "nota": "Altezza naturale limone (Citrus × limon) da NC State Extension Gardener Plant Toolbox: 10–20 ft = 3,05–6,10 m (intervallo 3,0–6,1 m, punto medio 4,6 m). Con potatura domestica è mantenibile più basso.",
  "punto": "Scheda Citrus x limon, sezione Dimensions (Height)",
  "range": [
   3.0,
   6.1
  ],
  "ref": "NC State Extension Gardener Plant Toolbox, Citrus x limon",
  "url": "https://plants.ces.ncsu.edu/plants/citrus-x-limon/",
  "valore": 4.6,
  "verificato": "2026-12-25"
 },
 "limone.kc": {
  "cit": "Citrus, no ground cover ... 70% canopy 0.70 0.65 0.70",
  "lv": "calc",
  "nota": "Kc mid = 0,65 da FAO-56 Citrus (70% copertura chioma, senza copertura del suolo) applicato al limone (Citrus limon) in clima subumido.",
  "punto": "Table 12, sezione Fruit Trees, voce Citrus, no ground cover (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "limone.ph": {
  "cit": "Citrus prefers well-drained soil with a pH in the 6.0 to 6.5 range.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale generale per Citrus spp. applicato al limone (Clemson HGIC 1364). La scheda specifica Ask IFAS hs402 dà 5,5–6,5 (Morton 1987): candidata, non ancora verificata.",
  "punto": "Sezione Culture, voce Site Selection",
  "ref": "Snipes Z., Clemson Extension HGIC 1364, 2024",
  "url": "https://hgic.clemson.edu/factsheet/in-ground-citrus-production/",
  "valore": [
   6.0,
   6.5
  ],
  "verificato": "2026-12-25"
 },
 "limone.profondita_cm": {
  "cit": "Citrus ... - 70% canopy 1.2-1.5",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 da Citrus (70% canopy) applicata a limone: 1,2–1,5 m = 120–150 cm (valore conservativo 120 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees - Citrus)",
  "range": [
   120,
   150
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 120,
  "verificato": "2026-12-24"
 },
 "limone.tmin": {
  "cit": "Table 1. Cold hardiness of citrus trees. ... Lemon | 26–27 (degrees F)",
  "lv": "calc",
  "nota": "Soglia minima di temperatura tollerata dall'albero di limone senza danni al legno: 26-27 °F = -3,3 / -2,8 °C, punto medio -3,1 °C (frutti piccoli danneggiati già a 29 °F = -1,7 °C per 30-60 min). Sostituisce Ask IFAS HS402 (bloccata da redirect loop).",
  "punto": "Table 1. Cold hardiness of citrus trees, riga Lemon",
  "range": [
   -3.3,
   -2.8
  ],
  "range_cit": "Lemon | 26–27 (degrees F)",
  "range_nota": "26 °F = -3,3 °C; 27 °F = -2,8 °C.",
  "range_url": "https://extension.msstate.edu/publications/fruit-and-nut-review-citrus",
  "ref": "Stafne E. (rev.), Mississippi State University Extension Service, Pub. 1779 (POD-01-25)",
  "url": "https://extension.msstate.edu/publications/fruit-and-nut-review-citrus",
  "valore": -3.1,
  "verificato": "2026-12-25"
 },
 "lombrico.carico_kg_m2_sett": {
  "cit": "A general guideline is to provide 1 ft2 of surface area for every pound of weekly organic waste.",
  "lv": "calc",
  "nota": "Conversione: 1 lb/ft²/sett = 0,453592 kg / 0,092903 m² = 4,88 kg/m²/settimana (circa 4,9 kg/m²/settimana di scarti organici per superficie di lettiera).",
  "punto": "Sezione Bin There, Composted That: Vermicomposting Bin Selection",
  "ref": "Harris B.A., Ballard H.K., Fuder J., UGA Extension Bulletin 1596-01, 2026",
  "url": "https://fieldreport.caes.uga.edu/publications/B1596-01/vermicomposting-basics-for-gardens-landscapes-farms/",
  "valore": 4.9,
  "verificato": "2026-12-20"
 },
 "lombrico.cn_iniziale": {
  "cit": "Eisenia fetida can consume a wide range of organic matter and thrive at C:N ratios around 50:1",
  "lv": "fonte",
  "nota": "Rapporto C:N iniziale ottimale (~50:1) per Eisenia fetida, più elevato del compostaggio termofilo.",
  "punto": "Sezione Vermicomposting Requirements / Table 2 (C: N ratio)",
  "ref": "Harris B.A., Ballard H.K., Fuder J., UGA Extension Bulletin 1596-01, 2026",
  "url": "https://fieldreport.caes.uga.edu/publications/B1596-01/vermicomposting-basics-for-gardens-landscapes-farms/",
  "valore": 50,
  "verificato": "2026-12-20"
 },
 "lombrico.ph": {
  "cit": "A neutral pH (around 7) is ideal, while pH levels below 5 can encourage microbial growth in the vermicompost bin and negatively impact earthworm activity and reproduction (Table 2).",
  "lv": "fonte",
  "nota": "pH ideale neutro (7) nella lettiera; sotto pH 5 calano attività e riproduzione dei lombrichi.",
  "punto": "Sezione Vermicomposting Requirements / Table 2 (pH level)",
  "ref": "Harris B.A., Ballard H.K., Fuder J., UGA Extension Bulletin 1596-01, 2026",
  "url": "https://fieldreport.caes.uga.edu/publications/B1596-01/vermicomposting-basics-for-gardens-landscapes-farms/",
  "valore": 7,
  "verificato": "2026-12-20"
 },
 "lombrico.rapporto_cibo_peso_sett": {
  "cit": "As a general guideline, worms should be fed approximately three times their body weight per week.",
  "lv": "fonte",
  "nota": "Razione settimanale indicativa: circa 3 kg di scarti organici per 1 kg di lombrichi.",
  "punto": "Sezione Getting Started and Preparing a Vermicompost Bin System",
  "ref": "Harris B.A., Ballard H.K., Fuder J., UGA Extension Bulletin 1596-01, 2026",
  "url": "https://fieldreport.caes.uga.edu/publications/B1596-01/vermicomposting-basics-for-gardens-landscapes-farms/",
  "valore": 3,
  "verificato": "2026-12-20"
 },
 "lombrico.temp_c": {
  "cit": "In contrast, vermicomposting requires cooler conditions, with temperatures between 55–77 °F to keep worms active and healthy (Table 2).",
  "lv": "calc",
  "nota": "Conversione: (55 - 32) × 5 / 9 = 12,8 °C; (77 - 32) × 5 / 9 = 25,0 °C. Intervallo attivo per Eisenia fetida.",
  "punto": "Sezione Vermicomposting Requirements / Table 2 (Active phase temperature)",
  "ref": "Harris B.A., Ballard H.K., Fuder J., UGA Extension Bulletin 1596-01, 2026",
  "url": "https://fieldreport.caes.uga.edu/publications/B1596-01/vermicomposting-basics-for-gardens-landscapes-farms/",
  "valore": [
   12.8,
   25
  ],
  "verificato": "2026-12-20"
 },
 "lombrico.umidita_perc": {
  "cit": "The optimal moisture content for worm growth is between 70%–85% (Table 2).",
  "lv": "fonte",
  "nota": "Umidità ottimale (%) per la crescita dei lombrichi in lettiera.",
  "punto": "Sezione Vermicomposting Requirements / Table 2 (Moisture content)",
  "ref": "Harris B.A., Ballard H.K., Fuder J., UGA Extension Bulletin 1596-01, 2026",
  "url": "https://fieldreport.caes.uga.edu/publications/B1596-01/vermicomposting-basics-for-gardens-landscapes-farms/",
  "valore": [
   70,
   85
  ],
  "verificato": "2026-12-20"
 },
 "mais.kc": {
  "cit": "Maize, Field (grain) (field corn) ... 1.20 0.60-0.35",
  "lv": "fonte",
  "nota": "Kc mid = 1,20 per mais da granella (Maize, Field) in condizioni standard subumide.",
  "punto": "Table 12, sezione i. Cereals (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "mais.ph": {
  "cit": "Sweet Corn Production ... Soil should have a pH between 5.8 and 6.6.",
  "lv": "fonte",
  "nota": "Intervallo di pH per il mais dolce da orto (Zea mays, Penn State Extension).",
  "punto": "Sezione Site Selection (titolo pagina «Sweet Corn Production»)",
  "ref": "Sanchez E., Kime L.F., Harper J.K., Penn State Extension, Sweet Corn Production, 2023",
  "url": "https://extension.psu.edu/sweet-corn-production",
  "valore": [
   5.8,
   6.6
  ],
  "verificato": "2026-12-24"
 },
 "mais.profondita_cm": {
  "cit": "Maize, Field (grain) (field corn) 1.0-1.7",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per mais da granella (coerente con mais.kc = Field): 1,0–1,7 m = 100–170 cm (valore conservativo 100 cm; per Maize, Sweet la stessa tabella riporta 0,8–1,2 m).",
  "punto": "Chapter 8, Table 22 (Cereals)",
  "range": [
   100,
   170
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "mais.rw": {
  "cit": "Corn, Sweet 12 24 seed Ma,Ju 10 ears",
  "lv": "calc",
  "nota": "Conversione distanza tra le file per mais dolce: 24 in x 0,0254 = 0,6096 m -> 0,61 m.",
  "punto": "Tabella Vegetable Planting Guide, colonna Spacing (in.) Btwn. Rows, riga Corn, Sweet",
  "ref": "Nitzsche P., Reiners S., Rutgers Cooperative Extension FS129, 2020",
  "url": "https://extension.rutgers.edu/fs129",
  "valore": 0.61,
  "verificato": "2026-12-20"
 },
 "mais.sp": {
  "cit": "Corn, Sweet 12 24 seed Ma,Ju 10 ears",
  "lv": "calc",
  "nota": "Conversione distanza sulla fila per mais dolce: 12 in x 0,0254 = 0,3048 m -> 0,3 m.",
  "punto": "Tabella Vegetable Planting Guide, colonna Spacing (in.) In Row, riga Corn, Sweet",
  "ref": "Nitzsche P., Reiners S., Rutgers Cooperative Extension FS129, 2020",
  "url": "https://extension.rutgers.edu/fs129",
  "valore": 0.3,
  "verificato": "2026-12-20"
 },
 "mais.y": {
  "cit": "| Corn, sweet | 6-12 in | 24-36 in | 1/2 oz seed | 7-10 lbs | 15-20 | 3-5 | 0 |",
  "lv": "calc",
  "nota": "Resa mais dolce 7–10 lb per fila da 10 ft = 3,175–4,536 kg (punto medio 8,5 lb = 3,856 kg). Assunzione dichiarata: area per fila = 10 ft (3,048 m) × interfila mais.rw in Radice (0,61 m) = 1,859 m² (la tabella VCE indica 24–36 in) → 1,71–2,44 kg/m², punto medio 2,07 kg/m².",
  "punto": "Table 5 (Guidelines for planting crops, approximate yield...), colonna Approx. yield per 10-ft row",
  "range": [
   1.71,
   2.44
  ],
  "ref": "Jadrnicek S., Hessler A., Virginia Cooperative Extension Pub. 426-331 (SPES-673P)",
  "url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "valore": 2.07,
  "verificato": "2026-12-25"
 },
 "melo.ch": {
  "cit": "most apple varieties that are not \"low-chill\" will require between 500-1000 chilling hours below 45°F",
  "lv": "calc",
  "nota": "Punto medio di 500–1.000 ore di freddo (< 45 °F / 7,2 °C) per la maggior parte delle cultivar di melo non low-chill.",
  "punto": "Articolo Spring 2018 weather, paragrafo chill hours",
  "range": [
   500,
   1000
  ],
  "ref": "UC ANR Foothill Fodder, 23 aprile 2018",
  "url": "https://ucanr.edu/blog/foothill-fodder/article/spring-2018-weather-confounds-lack-chill-trees-frost-damage-grapes",
  "valore": 750,
  "verificato": "2026-12-24"
 },
 "melo.kc": {
  "cit": "Apples, Cherries, Pears ... no ground cover, killing frost 0.45 0.95 0.70",
  "lv": "fonte",
  "nota": "Kc mid = 0,95 per melo (senza copertura del suolo, con gelate invernali) in condizioni standard subumide.",
  "punto": "Table 12, sezione Fruit Trees (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "melo.ph": {
  "cit": "Most fruit plants, including apples, grow best when the soil pH is between 5.8 and 6.5.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale per melo.",
  "punto": "Sezione Soil Preparation & pH",
  "ref": "Polomski R.F., Reighard G., Clemson Extension HGIC 1350, 2000",
  "url": "https://hgic.clemson.edu/factsheet/apple/",
  "valore": [
   5.8,
   6.5
  ],
  "verificato": "2026-12-20"
 },
 "melo.profondita_cm": {
  "cit": "Apples, Cherries, Pears 1.0-2.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per melo: 1,0–2,0 m = 100–200 cm (valore conservativo 100 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees)",
  "range": [
   100,
   200
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "melo.tmin": {
  "cit": "Approximate lethal temperatures for dormant fruit buds ... Apple -30 -34",
  "lv": "fonte",
  "nota": "Temperatura letale approssimativa per gemme dormienti di melo in pieno inverno (-30 °F = -34 °C).",
  "punto": "Tabella Approximate lethal temperatures for dormant fruit buds (mid-winter conditions), riga Apple",
  "ref": "Dick D., MSU Extension Fruit & Nuts, 2026",
  "url": "https://www.canr.msu.edu/news/cold-weather-is-coming-but-is-it-too-cold-for-fruit-likely-not",
  "valore": -34,
  "verificato": null
 },
 "melo.yt": {
  "cit": "Approximate Yield Per Plant ... Apple - standard 8 bushels 6-10 | Apple - semidwarf 4 bushels 4-6 | Apple - dwarf 2 bushels 2-3",
  "lv": "calc",
  "nota": "Resa per albero a piena produzione del melo STANDARD (portinnesto vigoroso): 8 bushel × 42–48 lb/bushel (UGA C780, mele) = 336–384 lb = 152–174 kg, punto medio 163 kg. Radice scala poi la resa per portinnesto con 0,5 (medio = semidwarf, 4 bu) e 0,25 (nanizzante = dwarf, 2 bu), rapporti letti nella stessa tabella. Il dato è di un orto domestico in Virginia, alberi a 9 m (standard) e non potati intensivamente: in un frutteto o in un anno scarso la resa reale può essere anche molto più bassa; l'intervallo riportato misura solo l'incertezza di conversione bushel→kg, non quella di sito e di annata.",
  "punto": "VT 426-841, Table 1 «Approximate Yield Per Plant» (righe Apple standard/semidwarf/dwarf); UGA C780, Table 2 (Apples, bushel 42–48 lb net)",
  "range": [
   152,
   174
  ],
  "range_cit": "Apples | bushel (bu) | 42 to 48 (Net Weight, lb)",
  "range_nota": "Incertezza della sola conversione: 8 bu × 42 lb = 152,4 kg; 8 bu × 48 lb = 174,2 kg (1 lb = 0,4536 kg).",
  "range_tipo": "parziale",
  "range_url": "https://fieldreport.caes.uga.edu/publications/C780/weights-and-processed-yields-of-fruits-and-vegetables/",
  "ref": "Rongcai Yuan, Tree Fruit in the Home Garden, Virginia Cooperative Extension 426-841 (SPES-259P), rev. novembre 2025",
  "url": "https://www.pubs.ext.vt.edu/426/426-841/426-841.html",
  "valore": 163,
  "verificato": "2026-12-25"
 },
 "mirtillo.D": {
  "cit": "Highbush blueberry ... Dimensions: Height: 6 ft. 0 in. - 12 ft. 0 in. Width: 6 ft. 0 in. - 10 ft. 0 in.",
  "lv": "calc",
  "nota": "Punto medio larghezza chioma di Vaccinium corymbosum (6-10 ft): 8 ft x 0,3048 = 2,438 m -> 2,4 m.",
  "punto": "Sezione Attributes - Dimensions (Width)",
  "ref": "NC State Extension Gardener Plant Toolbox, Vaccinium corymbosum, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/vaccinium-corymbosum/",
  "valore": 2.4,
  "verificato": "2026-12-20"
 },
 "mirtillo.H": {
  "cit": "Highbush blueberry is in the heath (Ericaceae) family and is native to eastern North America. It can grow 6 to 12 feet tall.",
  "lv": "calc",
  "nota": "Punto medio altezza di Vaccinium corymbosum (6-12 ft): 9 ft x 0,3048 = 2,743 m -> 2,7 m.",
  "punto": "Sezione Description",
  "ref": "NC State Extension Gardener Plant Toolbox, Vaccinium corymbosum, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/vaccinium-corymbosum/",
  "valore": 2.7,
  "verificato": "2026-12-20"
 },
 "mirtillo.bear": {
  "cit": "Blueberry | 6 | 5 | 4-6 | 3 | 20-30",
  "lv": "fonte",
  "nota": "Età media al primo raccolto del mirtillo = 3 anni (colonna «Average bearing age (years)»). Il testo aggiunge che alcune varietà fruttificano già al secondo anno: Radice usa il valore medio di tabella. Sostituisce il segnaposto precedente (2 anni).",
  "punto": "Table 1. Space requirement, yield, bearing age, and life expectancy of small-fruit plants, riga Blueberry",
  "ref": "Samtani J.B., Rafie R., Wolf T.K., Small Fruit in the Home Garden, Virginia Cooperative Extension 426-840 (SPES-399P) (data di revisione non leggibile dal fetch)",
  "url": "https://www.pubs.ext.vt.edu/426/426-840/426-840.html",
  "valore": 3,
  "verificato": "2026-12-25"
 },
 "mirtillo.ch": {
  "cit": "Most require 750 hours of chilling below 45°F.",
  "lv": "fonte",
  "nota": "Fabbisogno tipico per mirtillo in generale sotto 45 °F (7,2 °C); la pagina Penn State non nomina esplicitamente highbush e non dichiara un range.",
  "punto": "Site selection and preparation for home blueberry plantings – chilling hours",
  "ref": "Penn State Extension, Site selection and preparation for home blueberry plantings",
  "url": "https://extension.psu.edu/site-selection-and-preparation-for-home-blueberry-plantings",
  "valore": 750,
  "verificato": "2026-12-25"
 },
 "mirtillo.full": {
  "cit": "Full production is reached in about six years, with a yield of 4 to 6 quarts per plant",
  "lv": "fonte",
  "nota": "Anni a piena produzione del mirtillo = circa 6 (sostituisce il segnaposto 5). La stessa frase dà la resa in «quarts» mentre la tabella la dà in libbre: Radice usa la tabella (vedi mirtillo.yt).",
  "punto": "Sezione Blueberries, paragrafo sulla produzione",
  "ref": "Samtani J.B., Rafie R., Wolf T.K., Small Fruit in the Home Garden, Virginia Cooperative Extension 426-840 (SPES-399P) (data di revisione non leggibile dal fetch)",
  "url": "https://www.pubs.ext.vt.edu/426/426-840/426-840.html",
  "valore": 6,
  "verificato": "2026-12-25"
 },
 "mirtillo.kc": {
  "cit": "Berries (bushes) 0.30 1.05 0.50",
  "lv": "calc",
  "nota": "Kc mid = 1,05 dalla voce collettiva FAO-56 Berries (bushes) applicata al mirtillo (Vaccinium corymbosum) in clima subumido.",
  "punto": "Table 12, sezione Grapes and Berries (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "mirtillo.life": {
  "cit": "Blueberry | 6 | 5 | 4-6 | 3 | 20-30",
  "lv": "calc",
  "nota": "Durata attesa del mirtillo = 20–30 anni (colonna «Life expectancy (years)»); Radice usa il punto medio, 25 anni.",
  "punto": "Table 1. Space requirement, yield, bearing age, and life expectancy of small-fruit plants, riga Blueberry",
  "ref": "Samtani J.B., Rafie R., Wolf T.K., Small Fruit in the Home Garden, Virginia Cooperative Extension 426-840 (SPES-399P) (data di revisione non leggibile dal fetch)",
  "url": "https://www.pubs.ext.vt.edu/426/426-840/426-840.html",
  "valore": 25,
  "verificato": "2026-12-25"
 },
 "mirtillo.ph": {
  "cit": "Acid-loving plants (pH 5.0 to 5.5): Azaleas, rhododendrons, blueberries and conifers",
  "lv": "fonte",
  "nota": "Intervallo acido necessario per mirtillo (suoli acidi; in suoli alcalini richiede torba/zolfo o coltivazione in vasca dedicata).",
  "punto": "Sezione Best Soil pH Ranges for Garden Plants",
  "ref": "Kluepfel M., Lippert B., Williamson J., Clemson Extension HGIC 1650, 2026",
  "url": "https://hgic.clemson.edu/factsheet/changing-the-ph-of-your-soil/",
  "valore": [
   5.0,
   5.5
  ],
  "verificato": "2026-12-20"
 },
 "mirtillo.profondita_cm": {
  "cit": "Berries (bushes) 0.6-1.2",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 da Berries (bushes) applicata a mirtillo: 0,6–1,2 m = 60–120 cm (valore conservativo 60 cm).",
  "punto": "Chapter 8, Table 22 (Grapes and Berries)",
  "range": [
   60,
   120
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 60,
  "verificato": "2026-12-24"
 },
 "mirtillo.tmin": {
  "cit": "Approximate lethal temperatures for dormant fruit buds ... Blueberry (highbush) -25 -32",
  "lv": "fonte",
  "nota": "Temperatura letale approssimativa per gemme dormienti di mirtillo americano (highbush) in pieno inverno (-25 °F = -32 °C).",
  "punto": "Tabella Approximate lethal temperatures for dormant fruit buds (mid-winter conditions), riga Blueberry (highbush)",
  "ref": "Dick D., MSU Extension Fruit & Nuts, 2026",
  "url": "https://www.canr.msu.edu/news/cold-weather-is-coming-but-is-it-too-cold-for-fruit-likely-not",
  "valore": -32,
  "verificato": null
 },
 "mirtillo.yt": {
  "cit": "Blueberry | 6 | 5 | 4-6 | 3 | 20-30",
  "lv": "calc",
  "nota": "Resa annua per pianta = 4–6 lb (colonna «Annual yield per plant (pounds)»): 4 × 0,4536 = 1,8 kg; 6 × 0,4536 = 2,7 kg; punto medio 5 lb = 2,3 kg. Vale per piante adulte; la resa dipende da vigore e potatura. Sostituisce il segnaposto 2,5 kg.",
  "punto": "Table 1. Space requirement, yield, bearing age, and life expectancy of small-fruit plants, riga Blueberry",
  "range": [
   1.8,
   2.7
  ],
  "ref": "Samtani J.B., Rafie R., Wolf T.K., Small Fruit in the Home Garden, Virginia Cooperative Extension 426-840 (SPES-399P) (data di revisione non leggibile dal fetch)",
  "url": "https://www.pubs.ext.vt.edu/426/426-840/426-840.html",
  "valore": 2.3,
  "verificato": "2026-12-25"
 },
 "nocciolo.ph": {
  "cit": "Hazelnut orchard planning ... Soil pH between 6-7",
  "lv": "fonte",
  "nota": "pH consigliato per il nocciolo (hazelnut) nella guida di produzione della Columbia Britannica. Il valore precedente (6–7,5) era un segnaposto. Altre fonti (Univ. Wisconsin) dicono che il pH ottimo non è noto e che il nocciolo si trova tra 4,5 e 7,5: qui si usa l'intervallo consigliato per la coltivazione, non quello tollerato.",
  "punto": "Sezione sul sito/suolo («Soil pH between 6-7»); titolo pagina «Hazelnut orchard planning», aggiornata 6 febbraio 2025",
  "ref": "Province of British Columbia (Ministry of Agriculture), Hazelnut orchard planning, Hazelnuts Production Guide, 2025",
  "url": "https://www2.gov.bc.ca/gov/content/industry/agriculture-seafood/animals-and-crops/crop-production/hazelnuts-production-guide/orchard-planning",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": "2026-12-27"
 },
 "nocciolo.yt": {
  "cit": "Yield (kg tree−1) ... Tonda Gentile 2.23 ± 0.65",
  "lv": "fonte",
  "nota": "Resa per pianta del nocciolo Tonda Gentile (sinonimo: Tonda Gentile delle Langhe o Trilobata, dichiarato nella stessa pagina: «'Tonda Gentile' (synonym Tonda Gentile delle Langhe or Tonda Gentile Trilobata)»). Media di quattro anni di piante adulte in piena produzione (impianto del 2000, 5,0 m × 4,0 m = 500 piante/ha) a Caprarola (VT), 570 m s.l.m. L'intervallo 1,58–2,88 è media ± deviazione standard tra gli anni (2,23 ± 0,65): misura la variazione da un anno all'altro, non la differenza tra siti (gli autori segnalano che a Caprarola Tonda Gentile ha reso meno che nell'areale piemontese). Coerenza: 2,23 kg × 500 piante/ha ≈ 1,1 t/ha l'anno, vicino alla media piemontese ISTAT 2022 (1,47 t/ha). Il valore precedente (3 kg) era un segnaposto. Riconfermato in modo indipendente (Gemini, 27/12/2026).",
  "punto": "Tabella 1, colonna «Yield (kg tree−1)», valori «mean ± SD of four–year determinations»; sez. 2.1 (sesto 5,0 × 4,0 m) e Conclusions (500 plants ha−1)",
  "range": [
   1.58,
   2.88
  ],
  "range_cit": "Yield (kg tree−1) ... Tonda Gentile 2.23 ± 0.65",
  "range_nota": "Media ± 1 deviazione standard tra le quattro annate: 2,23 − 0,65 = 1,58; 2,23 + 0,65 = 2,88.",
  "range_url": "https://mdpi.com/1999-4907/15/5/833",
  "ref": "Pacchiarelli A., Lupo M., Ferrucci A., Giovanelli F., Priori S., Pica A.L., Silvestri C., Cristofori V., Phenology, Yield and Nut Traits Evaluation of Twelve European Hazelnut Cultivars Grown in Central Italy, Forests 15(5):833, 2024",
  "url": "https://mdpi.com/1999-4907/15/5/833",
  "valore": 2.23,
  "verificato": "2026-12-27"
 },
 "noce.D": {
  "cit": "English Walnut is a broadleaf deciduous tree that usually grows 40 to 60 feet tall and equally as wide",
  "lv": "calc",
  "nota": "Punto medio diametro chioma di Juglans regia (40-60 ft): 50 ft x 0,3048 = 15,24 m -> 15,2 m.",
  "punto": "Sezione Description (Dimensions)",
  "ref": "NC State Extension Gardener Plant Toolbox, Juglans regia, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/juglans-regia/",
  "valore": 15.2,
  "verificato": "2026-12-20"
 },
 "noce.H": {
  "cit": "English Walnut is a broadleaf deciduous tree that usually grows 40 to 60 feet tall and equally as wide",
  "lv": "calc",
  "nota": "Punto medio altezza di Juglans regia (40-60 ft): 50 ft x 0,3048 = 15,24 m -> 15,2 m.",
  "punto": "Sezione Description (Dimensions)",
  "ref": "NC State Extension Gardener Plant Toolbox, Juglans regia, 2026",
  "url": "https://plants.ces.ncsu.edu/plants/juglans-regia/",
  "valore": 15.2,
  "verificato": "2026-12-20"
 },
 "noce.ch": {
  "cit": "Walnuts are adapted to areas with adequate chilling, which is 500 to 1000 hours below 45° F.",
  "lv": "calc",
  "nota": "Punto medio dell'intervallo 500–1.000 ore di freddo sotto 45 °F (7,2 °C) per noce: (500 + 1.000) / 2 = 750 h.",
  "punto": "Cultural tips for growing walnut – chilling",
  "range": [
   500,
   1000
  ],
  "ref": "UC Statewide IPM Program, Cultural tips for growing walnut",
  "url": "https://ipm.ucanr.edu/home-and-landscape/cultural-tips-for-growing-walnut/",
  "valore": 750,
  "verificato": "2026-12-25"
 },
 "noce.kc": {
  "cit": "Walnut Orchard 0.50 1.10 0.65",
  "lv": "fonte",
  "nota": "Kc mid = 1,10 per noceto (Walnut Orchard) in condizioni standard subumide.",
  "punto": "Table 12, sezione Fruit Trees (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "noce.ph": {
  "cit": "English/Persian: Juglans regia ... Plant in deep, well-drained, permeable soil (at least five to six feet) with pH between 6-7.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale per noce comune (Juglans regia) in suolo profondo e permeabile.",
  "punto": "Scheda Walnut – Soil and planting",
  "ref": "UC Master Gardeners of Marin County (UC ANR), Walnut, s.d.",
  "url": "https://ucanr.edu/site/uc-marin-master-gardeners/document/walnut",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": null
 },
 "noce.profondita_cm": {
  "cit": "Walnut Orchard 1.7-2.4",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per noceto: 1,7–2,4 m = 170–240 cm (valore conservativo 170 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees)",
  "range": [
   170,
   240
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 170,
  "verificato": "2026-12-24"
 },
 "noce.tmin": {
  "cit": "Carpathian type English walnuts are a better choice for most areas of Utah due to improved winter hardiness (approximately -10 to -20° F).",
  "lv": "calc",
  "nota": "Punto medio rusticità invernale del noce comune (Juglans regia tipo Carpatico, fascia -10..-20 °F = -23,3..-28,9 °C): (-15 - 32) x 5/9 = -26,1 °C. Fiori e germogli primaverili sensibili a gelate tardive sotto 27-29 °F (-2,8..-1,7 °C).",
  "punto": "Sezione Recommended Walnut Species and Cultivars, voce English Walnut",
  "ref": "Beddes T., Murray M., Kuhns M., Goodspeed J., USU Extension, 2011",
  "url": "https://extension.usu.edu/yardandgarden/research/walnuts-in-the-home-orchard",
  "valore": -26.1,
  "verificato": "2026-12-20"
 },
 "olivo.D": {
  "cit": "Olea europaea ... It grows 20 to 30 feet tall and 15 to 25 feet wide.",
  "lv": "calc",
  "nota": "Diametro chioma a maturità senza potatura severa: punto medio 20 ft × 0,3048 = 6,1 m (intervallo 4,6–7,6 m; in giardino familiare contenibile a 3–4 m con potatura).",
  "punto": "Sezione Description / Attributes – Dimensions",
  "ref": "NC State Extension Gardener Plant Toolbox, Olea europaea, s.d.",
  "url": "https://plants.ces.ncsu.edu/plants/olea-europaea/",
  "valore": 6.1,
  "verificato": "2026-12-20"
 },
 "olivo.H": {
  "cit": "Olea europaea ... It grows 20 to 30 feet tall and 15 to 25 feet wide.",
  "lv": "calc",
  "nota": "Altezza a maturità senza potatura severa: punto medio 25 ft × 0,3048 = 7,6 m (intervallo 6,1–9,1 m).",
  "punto": "Sezione Description / Attributes – Dimensions",
  "ref": "NC State Extension Gardener Plant Toolbox, Olea europaea, s.d.",
  "url": "https://plants.ces.ncsu.edu/plants/olea-europaea/",
  "valore": 7.6,
  "verificato": "2026-12-20"
 },
 "olivo.ch": {
  "cit": "Climate Considerations: Chill Hours ... Olive 200-300 8-13 days",
  "lv": "calc",
  "nota": "Punto medio di 200–300 ore di freddo (< 7,2 °C, pari a 8–13 giorni equivalenti) per differenziazione a fiore nell'olivo.",
  "punto": "Tabella Climate Considerations: Chill Hours",
  "ref": "UC Master Gardeners of Marin County (UC ANR), Choosing Bare Root Fruit Trees, 2022",
  "url": "https://ucanr.edu/site/uc-marin-master-gardeners/article/january-2022-choosing-bare-root-fruit-trees",
  "valore": 250,
  "verificato": null
 },
 "olivo.kc": {
  "cit": "Olives (40 to 60% ground coverage by canopy) ... 0.65 0.70 0.70",
  "lv": "fonte",
  "nota": "Kc mid = 0,70 per oliveto con copertura della chioma del 40–60% in condizioni standard subumide.",
  "punto": "Table 12, sezione Fruit Trees (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "olivo.ph": {
  "cit": "Plant Analysis Handbook ... If soil pH is in the recommended range (6.0 - 7.0), low Ca levels are unlikely.",
  "lv": "fonte",
  "nota": "Intervallo di pH raccomandato (6,0–7,0); l'olivo tollera anche suoli subalcalini/calcarei fino a 8,0 (NC State Extension).",
  "punto": "Sezione Soil and Nutrition – Calcium / pH",
  "ref": "UGA Agricultural & Environmental Services Labs, Plant Analysis Handbook – Olive, s.d.",
  "url": "https://aesl.ces.uga.edu/publications/plant/Olive.html",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": "2026-12-20"
 },
 "olivo.profondita_cm": {
  "cit": "Olives (40 to 60% ground coverage by canopy) 1.2-1.7",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per olivo (40–60% copertura chioma): 1,2–1,7 m = 120–170 cm (valore conservativo 120 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees)",
  "range": [
   120,
   170
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 120,
  "verificato": "2026-12-24"
 },
 "olivo.tmin": {
  "cit": "Touted as the hardiest olive for our climate, 10° F or below and apparently gains cold hardiness the older it gets.",
  "lv": "calc",
  "nota": "Sospesa con riserva agronomica: 10 °F = -12,2 °C è indicazione di rusticità della sola cultivar Frantoio a Seattle («10° F or below»), non soglia generale di danno da gelo per Olea europaea; cercare fonte extension .edu sulla soglia di danno.",
  "punto": "Primo paragrafo del post March 2019 Plant Profile: Olea europaea 'Frantoio'",
  "ref": "Zuckerman D., University of Washington Botanic Gardens, 2019",
  "url": "https://botanicgardens.uw.edu/about/blog/2019/03/08/march-2019-plant-profile-olea-europaea-frantoio/",
  "valore": -12.2,
  "verificato": null
 },
 "patata.kc": {
  "cit": "Tabella 12, Potato: Kc mid 1.15",
  "lv": "fonte",
  "nota": "Kc mid-season, clima subumido",
  "punto": "Capitolo 6, Tabella 12",
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., Crop evapotranspiration, FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-05"
 },
 "patata.ph": {
  "cit": "Potatoes produce optimally on soils with pH 4.5-5.5",
  "lv": "fonte",
  "nota": "Intervallo ottimale per contenere la scabbia comune della patata (Rutgers FS626 indica 5,5 contro la scabbia; tolleranza fino a 6,0-7,0 secondo USU).",
  "punto": "Sezione Soil pH (What is soil pH?)",
  "ref": "Rutgers Cooperative Extension, Soil Management (Organic Agriculture), 2026",
  "url": "https://extension.rutgers.edu/organic/soil-management",
  "valore": [
   4.5,
   5.5
  ],
  "verificato": "2026-12-20"
 },
 "patata.profondita_cm": {
  "cit": "Potato 0.4-0.6",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per patata: 0,4–0,6 m = 40–60 cm (valore conservativo 40 cm).",
  "punto": "Chapter 8, Table 22 (Roots and Tubers)",
  "range": [
   40,
   60
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 40,
  "verificato": "2026-12-24"
 },
 "patata.rw": {
  "cit": "White Potatoes 12 24 tubers Ap 18 lb.",
  "lv": "calc",
  "nota": "Distanza tra le file 24 in × 0,0254 = 0,610 m, arrotondato a 0,61 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Potatoes, white",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "patata.sp": {
  "cit": "White Potatoes 12 24 tubers Ap 18 lb.",
  "lv": "calc",
  "nota": "Spaziatura in fila 12 in × 0,0254 = 0,305 m, arrotondato a 0,30 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Potatoes, white",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "patata.tmin": {
  "cit": "No Frost Tolerance ... Sweet Corn Potatoes",
  "lv": "calc",
  "nota": "Inferenza dichiarata: la pagina elenca la patata tra le colture senza tolleranza al gelo ma non dà una temperatura in quella sezione; si assume la soglia di congelamento 32 °F = 0 °C (valore già in index.html: 0).",
  "punto": "No Frost Tolerance",
  "ref": "Rhoda Burrows, Fall Frost Tolerance of Common Vegetables, South Dakota State University Extension, 2023",
  "url": "https://extension.sdstate.edu/fall-frost-tolerance-common-vegetables",
  "verificato": "2026-12-18"
 },
 "patata.y": {
  "cit": "White Potatoes 12 24 tubers Ap 18 lb.",
  "lv": "calc",
  "nota": "18 lb = 8,165 kg per 10 ft di fila (3,048 m) con file a 24 in (0,610 m): 8,165/(3,048×0,610) = 4,39 kg/m².",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows» e «Avg. Yield per 10 ft. of Row», riga Potatoes, white",
  "range": [
   2.44,
   4.88
  ],
  "range_cit": "| Potatoes | 10-18 in | 24-42 in | 1 lb | 10-20 lbs | 10 | 1 | 0 |",
  "range_nota": "Intervallo da Virginia Cooperative Extension 426-331 (tabella 5): 10–20 lb per 10 ft = 4,536–9,072 kg su 3,048 m × 0,610 m (interfila 24 in, la stessa del valore; la tabella dà 24–42 in) = 2,44–4,88 kg/m²; contiene il valore 4,39.",
  "range_url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "valore": 4.39,
  "verificato": "2026-12-18"
 },
 "peperone.kc": {
  "cit": "Tabella 12, Sweet Peppers (bell): Kc mid 1.05",
  "lv": "fonte",
  "nota": "Kc mid-season, clima subumido",
  "punto": "Capitolo 6, Tabella 12",
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., Crop evapotranspiration, FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-05"
 },
 "peperone.ph": {
  "cit": "Near neutral (6.5 to 7.5) ... Grape Pepper Peach Pumpkin Radish Squash Tomato",
  "lv": "fonte",
  "nota": "Fascia di adattamento pH (6,5-7,5) per peperone in suoli neutri/subalcalini.",
  "punto": "Table 1. Soil pH adaptation of some common garden plants",
  "ref": "Cox L. & Koenig R., Utah State University Extension, 2010",
  "url": "https://extension.usu.edu/yardandgarden/research/solutions-to-soil-problems-ii-high-ph",
  "valore": [
   6.5,
   7.5
  ],
  "verificato": "2026-12-20"
 },
 "peperone.profondita_cm": {
  "cit": "Sweet Peppers (bell) 0.5-1.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per peperone dolce: 0,5–1,0 m = 50–100 cm (valore conservativo 50 cm).",
  "punto": "Chapter 8, Table 22 (Solanum Family)",
  "range": [
   50,
   100
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 50,
  "verificato": "2026-12-24"
 },
 "peperone.rw": {
  "cit": "Peppers 15 15 transplant Ju 12 lb.",
  "lv": "calc",
  "nota": "Distanza tra le file 15 in × 0,0254 = 0,381 m, arrotondato a 0,38 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Peppers",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "peperone.sp": {
  "cit": "Peppers 15 15 transplant Ju 12 lb.",
  "lv": "calc",
  "nota": "Spaziatura in fila 15 in × 0,0254 = 0,381 m, arrotondato a 0,38 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Peppers",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "peperone.y": {
  "cit": "Peppers 15 15 transplant Ju 12 lb.",
  "lv": "calc",
  "nota": "12 lb = 5,443 kg per 10 ft di fila (3,048 m) con file a 15 in (0,381 m): 5,443/(3,048×0,381) = 4,69 kg/m².",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows» e «Avg. Yield per 10 ft. of Row», riga Peppers",
  "range": [
   1.95,
   7.03
  ],
  "range_cit": "| Peppers | 12-24 in | 30-36 in | 10 transplants | 5-18 lbs | 3-5 | 2 | 0 |",
  "range_nota": "Intervallo da Virginia Cooperative Extension 426-331 (tabella 5): 5–18 lb per 10 ft = 2,268–8,165 kg su 3,048 m × 0,381 m (interfila 15 in, la stessa del valore; la tabella dà 30–36 in) = 1,95–7,03 kg/m²; contiene il valore 4,69. Molto ampio.",
  "range_url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "valore": 4.69,
  "verificato": "2026-12-18"
 },
 "pero.ch": {
  "cit": "Peach/Nectarine 650-850 4-5 weeks Pear 1200-1500 7-9 weeks",
  "lv": "calc",
  "nota": "Punto medio di 1.200–1.500 ore di freddo (< 7,2 °C) per pero europeo (Pyrus communis).",
  "punto": "Tabella Climate Considerations: Chill Hours",
  "ref": "UC Master Gardeners of Marin County (UC ANR), Choosing Bare Root Fruit Trees, 2022",
  "url": "https://ucanr.edu/site/uc-marin-master-gardeners/article/january-2022-choosing-bare-root-fruit-trees",
  "valore": 1350,
  "verificato": null
 },
 "pero.kc": {
  "cit": "Apples, Cherries, Pears ... no ground cover, killing frost 0.45 0.95 0.70",
  "lv": "fonte",
  "nota": "Kc mid = 0,95 per pero (senza copertura del suolo, con gelate invernali) in condizioni standard subumide.",
  "punto": "Table 12, sezione Fruit Trees (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "pero.ph": {
  "cit": "Planting Pome Fruit in Home Fruit Plantings ... Two-piece apples or pear tree ... The soil pH should be maintained between 6.0 and 6.5.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale per pomacee (pero e melo) in impianto domestico.",
  "punto": "Sezione Soil preparation and pH",
  "ref": "Seifrit D., Penn State Extension, 2026",
  "url": "https://extension.psu.edu/planting-pome-fruit-in-home-fruit-plantings",
  "valore": [
   6.0,
   6.5
  ],
  "verificato": "2026-12-20"
 },
 "pero.profondita_cm": {
  "cit": "Apples, Cherries, Pears 1.0-2.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per pero: 1,0–2,0 m = 100–200 cm (valore conservativo 100 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees)",
  "range": [
   100,
   200
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "pero.tmin": {
  "cit": "Approximate lethal temperatures for dormant fruit buds ... Pear -25 -32",
  "lv": "fonte",
  "nota": "Temperatura letale approssimativa per gemme dormienti di pero in pieno inverno (-25 °F = -32 °C).",
  "punto": "Tabella Approximate lethal temperatures for dormant fruit buds (mid-winter conditions), riga Pear",
  "ref": "Dick D., MSU Extension Fruit & Nuts, 2026",
  "url": "https://www.canr.msu.edu/news/cold-weather-is-coming-but-is-it-too-cold-for-fruit-likely-not",
  "valore": -32,
  "verificato": null
 },
 "pero.yt": {
  "cit": "Approximate Yield Per Plant ... Pear - standard 3 bushels 5-8 | Pear - dwarf 1/2 bushel 3-4",
  "lv": "calc",
  "nota": "Resa per albero a piena produzione del pero STANDARD: 3 bushel × 48–50 lb/bushel (UGA C780, pere) = 144–150 lb = 65–68 kg, punto medio 67 kg. Per il nanizzante la fonte dà 1/2 bushel (≈ 11 kg, cioè ×0,17); Radice usa ×0,25 per il nanizzante e ×0,5 per il medio (stessi fattori del melo): il medio non ha una riga nella fonte ed è un'ipotesi. Stessi limiti del melo: orto domestico in Virginia, l'intervallo copre solo la conversione bushel→kg, non sito e annata.",
  "punto": "VT 426-841, Table 1 «Approximate Yield Per Plant» (righe Pear standard/dwarf); UGA C780, Table 2 (Pears, bushel 48–50 lb net)",
  "range": [
   65,
   68
  ],
  "range_cit": "Pears | bushel | 48 to 50 (Net Weight, lb)",
  "range_nota": "Incertezza della sola conversione: 3 bu × 48 lb = 65,3 kg; 3 bu × 50 lb = 68,0 kg (1 lb = 0,4536 kg).",
  "range_tipo": "parziale",
  "range_url": "https://fieldreport.caes.uga.edu/publications/C780/weights-and-processed-yields-of-fruits-and-vegetables/",
  "ref": "Rongcai Yuan, Tree Fruit in the Home Garden, Virginia Cooperative Extension 426-841 (SPES-259P), rev. novembre 2025",
  "url": "https://www.pubs.ext.vt.edu/426/426-841/426-841.html",
  "valore": 67,
  "verificato": "2026-12-25"
 },
 "pesco.ch": {
  "cit": "Peaches and nectarines are best adapted to areas with 600 chilling hours for low-chill varieties to 900 for higher chilling varieties.",
  "lv": "calc",
  "nota": "Punto medio di 600–900 ore di freddo tra varietà di pesco/nettarina a basso e medio-alto fabbisogno.",
  "punto": "Sezione Climate requirements",
  "ref": "UC Statewide IPM Program (UC ANR), Peach and Nectarine Cultural Tips, s.d.",
  "url": "https://ipm.ucanr.edu/home-and-landscape/cultural-tips-for-growing-peach-and-nectarine/",
  "valore": 750,
  "verificato": "2026-12-20"
 },
 "pesco.kc": {
  "cit": "Apricots, Peaches, Stone Fruit ... no ground cover, killing frost 0.45 0.90 0.65",
  "lv": "fonte",
  "nota": "Kc mid = 0,90 per pesco (senza copertura del suolo, con gelate invernali) in condizioni standard subumide.",
  "punto": "Table 12, sezione Fruit Trees (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "pesco.ph": {
  "cit": "Near neutral (6.5 to 7.5) ... Grape Pepper Peach Pumpkin Radish Squash Tomato",
  "lv": "fonte",
  "nota": "Fascia di adattamento pH (6,5-7,5) per pesco.",
  "punto": "Table 1. Soil pH adaptation of some common garden plants",
  "ref": "Cox L. & Koenig R., Utah State University Extension, 2010",
  "url": "https://extension.usu.edu/yardandgarden/research/solutions-to-soil-problems-ii-high-ph",
  "valore": [
   6.5,
   7.5
  ],
  "verificato": "2026-12-20"
 },
 "pesco.profondita_cm": {
  "cit": "Apricots, Peaches, Stone Fruit 1.0-2.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per pesco: 1,0–2,0 m = 100–200 cm (valore conservativo 100 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees)",
  "range": [
   100,
   200
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "pesco.tmin": {
  "cit": "Approximate lethal temperatures for dormant fruit buds ... Peach -13 -25",
  "lv": "fonte",
  "nota": "Temperatura letale approssimativa per gemme dormienti di pesco in pieno inverno (-13 °F = -25 °C).",
  "punto": "Tabella Approximate lethal temperatures for dormant fruit buds (mid-winter conditions), riga Peach",
  "ref": "Dick D., MSU Extension Fruit & Nuts, 2026",
  "url": "https://www.canr.msu.edu/news/cold-weather-is-coming-but-is-it-too-cold-for-fruit-likely-not",
  "valore": -25,
  "verificato": null
 },
 "pesco.yt": {
  "cit": "Approximate Yield Per Plant ... Peach 20 4 3-4 15-20",
  "lv": "calc",
  "nota": "Resa per albero a piena produzione del pesco: 4 bushel × 48–52 lb/bushel (UGA C780, pesche) = 192–208 lb = 87–94 kg, punto medio 91 kg. La fonte non distingue il portinnesto: Radice continua a scalare la resa col fattore di taglia (medio ×0,75, nanizzante ×0,5), ipotesi non della fonte. Dato di un orto domestico in Virginia (alberi a 6 m); l'intervallo copre solo la conversione bushel→kg, non sito, potatura e annata (le gelate di fioritura possono azzerare la resa).",
  "punto": "VT 426-841, Table 1 «Approximate Yield Per Plant» (riga Peach: 4 bushels); UGA C780, Table 2 (Peaches, bushel 48 to 52 lb net)",
  "range": [
   87,
   94
  ],
  "range_cit": "Peaches | bushel | 48 to 52 (Net Weight, lb)",
  "range_nota": "Incertezza della sola conversione: 4 bu × 48 lb = 87,1 kg; 4 bu × 52 lb = 94,3 kg (1 lb = 0,4536 kg).",
  "range_tipo": "parziale",
  "range_url": "https://fieldreport.caes.uga.edu/publications/C780/weights-and-processed-yields-of-fruits-and-vegetables/",
  "ref": "Rongcai Yuan, Tree Fruit in the Home Garden, Virginia Cooperative Extension 426-841 (SPES-259P), rev. novembre 2025",
  "url": "https://www.pubs.ext.vt.edu/426/426-841/426-841.html",
  "valore": 91,
  "verificato": "2026-12-25"
 },
 "pesco.rsn": {
  "cit": "Peach ... Standard: 12–15 H & W; Dwarf: 8–10 H & W ... Age at first harvest: 2–4 yr",
  "lv": "calc",
  "nota": "Rapporto di taglia nanizzante/standard = punto medio nano 9 ft / punto medio standard 13,5 ft = 0,67. Il «medio» di Radice è la media tra standard e nano (0,83): ipotesi, la fonte non ha una riga intermedia. Radice lo applica ad altezza, chioma e resa (la fonte dà solo la taglia, non la resa del nano). Messa a frutto 2–4 anni senza distinzione di portinnesto. Pagina non leggibile dal fetch automatico il 25/12/2026: valori già estratti alla lettera in precedenza e riconfermati dall'estratto di ricerca MSU.",
  "punto": "Tabella «Smart Gardening: Growing Backyard Fruit Trees», riga Peach",
  "ref": "Gregerson B. & Plotkowski D. (rev.), Smart Gardening: Growing Backyard Fruit Trees, MSU Extension, 30/04/2024",
  "url": "https://www.canr.msu.edu/resources/considerations_for_growing_backyard_tree_fruit",
  "valore": 0.67,
  "verificato": "2026-12-25"
 },
 "susino.rsn": {
  "cit": "Plum ... Standard: 18–20 H & W; Dwarf: 8–10 H & W ... Age at first harvest: 3–6 yr",
  "lv": "calc",
  "nota": "Rapporto di taglia nanizzante/standard = 9 ft / 19 ft = 0,47; il «medio» è la media (0,74), ipotesi. Applicato ad altezza, chioma e resa. Messa a frutto 3–6 anni senza distinzione di portinnesto. Pagina non leggibile dal fetch automatico il 25/12/2026: valori già estratti alla lettera in precedenza e riconfermati dall'estratto di ricerca MSU.",
  "punto": "Tabella «Smart Gardening: Growing Backyard Fruit Trees», riga Plum",
  "ref": "Gregerson B. & Plotkowski D. (rev.), Smart Gardening: Growing Backyard Fruit Trees, MSU Extension, 30/04/2024",
  "url": "https://www.canr.msu.edu/resources/considerations_for_growing_backyard_tree_fruit",
  "valore": 0.47,
  "verificato": "2026-12-25"
 },
 "ciliegio.rsn": {
  "cit": "Sweet cherry ... Standard: 18 to 25 H & W; Dwarf: 10–14 H & W ... Age at first harvest: Standard 6–8 yr, Dwarf 2–3 yr",
  "lv": "calc",
  "nota": "Rapporto di taglia nanizzante/standard = 12 ft / 21,5 ft = 0,56; il «medio» è la media (0,78), ipotesi. Applicato ad altezza, chioma e resa. La fonte dà anche la messa a frutto: standard 6–8 anni, nano 2–3 anni; Radice usa ancora ±1 anno attorno a 4 (segnaposto `bear`), da allineare. Pagina non leggibile dal fetch automatico il 25/12/2026: valori già estratti alla lettera in precedenza e riconfermati dall'estratto di ricerca MSU.",
  "punto": "Tabella «Smart Gardening: Growing Backyard Fruit Trees», riga Sweet cherry",
  "ref": "Gregerson B. & Plotkowski D. (rev.), Smart Gardening: Growing Backyard Fruit Trees, MSU Extension, 30/04/2024",
  "url": "https://www.canr.msu.edu/resources/considerations_for_growing_backyard_tree_fruit",
  "valore": 0.56,
  "verificato": "2026-12-25"
 },
 "albicocco.rsn": {
  "cit": "Apricot ... Standard: 15–25 H, 20 W; Dwarf: 8–10 H & W ... Age at first harvest: 2–5 yr",
  "lv": "calc",
  "nota": "Rapporto di taglia nanizzante/standard sull'altezza = 9 ft / 20 ft = 0,45 (la fonte dà un'altezza standard molto ampia, 15–25 ft: la stima è la meno precisa delle quattro); il «medio» è la media (0,73), ipotesi. Applicato ad altezza, chioma e resa. Messa a frutto 2–5 anni senza distinzione di portinnesto. Pagina non leggibile dal fetch automatico il 25/12/2026: valori già estratti alla lettera in precedenza e riconfermati dall'estratto di ricerca MSU.",
  "punto": "Tabella «Smart Gardening: Growing Backyard Fruit Trees», riga Apricot",
  "ref": "Gregerson B. & Plotkowski D. (rev.), Smart Gardening: Growing Backyard Fruit Trees, MSU Extension, 30/04/2024",
  "url": "https://www.canr.msu.edu/resources/considerations_for_growing_backyard_tree_fruit",
  "valore": 0.45,
  "verificato": "2026-12-25"
 },
 "pioggia.cisterna_soglia_litri": {
  "cit": "A cistern is a storage tank that has more than 100-gallon storage capacity.",
  "lv": "calc",
  "nota": "Conversione: 100 US gal × 3,78541 L/gal = 378,54 L (soglia di capacità oltre la quale si parla di cisterna invece di bidone/rain barrel).",
  "punto": "Sezione Cisterns",
  "ref": "Morganello K.C., Clemson Extension HGIC 1728, 2015",
  "url": "https://hgic.clemson.edu/factsheet/best-practices-for-application-of-harvested-rainwater-on-edibles/",
  "valore": 378.5,
  "verificato": "2026-12-20"
 },
 "pioggia.coeff_deflusso_tetto": {
  "cit": "A runoff coefficient of 0.8 means that 80% of the rainfall will be collected.",
  "lv": "fonte",
  "nota": "Coefficiente di deflusso prudenziale adottato nello studio per tetto in cemento (0,8; Tab. 1 dello stesso articolo: 0,6–0,8 cemento, 0,8–0,9 tegole): Volume_L = Area_m2 × Pioggia_mm × 0,8.",
  "punto": "Sezione 2.4 Catchment Area and Runoff Coefficient (RC)",
  "range": [
   0.6,
   0.9
  ],
  "ref": "Biswas B.K. & Mandal B.H., Int. Sch. Res. Notices (PMC4897113), 2014",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4897113/",
  "valore": 0.8,
  "verificato": "2026-12-24"
 },
 "pioggia.first_flush_l_m2": {
  "cit": "The first flush diverter uses conveyance piping designed to divert one gallon of water per one hundred square feet of roof area",
  "lv": "calc",
  "nota": "Conversione: 1 US gal / 100 ft² = 3,78541 L / 9,290304 m² = 0,4075 L/m² (arrotondato a 0,41 L/m² per evento da deviare nel deviatore di prima pioggia).",
  "punto": "Sezione Cisterns",
  "ref": "Morganello K.C., Clemson Extension HGIC 1728, 2015",
  "url": "https://hgic.clemson.edu/factsheet/best-practices-for-application-of-harvested-rainwater-on-edibles/",
  "valore": 0.41,
  "verificato": "2026-12-20"
 },
 "pomodoro.kc": {
  "cit": "Tabella 12, Tomato: Kc mid 1.15",
  "lv": "fonte",
  "nota": "Kc mid-season, clima subumido",
  "punto": "Capitolo 6, Tabella 12",
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., Crop evapotranspiration, FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-05"
 },
 "pomodoro.ph": {
  "cit": "Near neutral (6.5 to 7.5) ... Grape Pepper Peach Pumpkin Radish Squash Tomato",
  "lv": "fonte",
  "nota": "Fascia di adattamento pH (6,5-7,5) per pomodoro.",
  "punto": "Table 1. Soil pH adaptation of some common garden plants",
  "ref": "Cox L. & Koenig R., Utah State University Extension, 2010",
  "url": "https://extension.usu.edu/yardandgarden/research/solutions-to-soil-problems-ii-high-ph",
  "valore": [
   6.5,
   7.5
  ],
  "verificato": "2026-12-20"
 },
 "pomodoro.profondita_cm": {
  "cit": "Tomato 0.7-1.5",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per pomodoro: 0,7–1,5 m = 70–150 cm (valore conservativo 70 cm).",
  "punto": "Chapter 8, Table 22 (Solanum Family)",
  "range": [
   70,
   150
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 70,
  "verificato": "2026-12-24"
 },
 "pomodoro.rw": {
  "cit": "Tomatoes 24 36 transplants Ma,Ju 50 lb.",
  "lv": "calc",
  "nota": "Distanza tra le file 36 in × 0,0254 = 0,914 m, arrotondato a 0,91 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Tomatoes",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "pomodoro.sp": {
  "cit": "Tomatoes 24 36 transplants Ma,Ju 50 lb.",
  "lv": "calc",
  "nota": "Spaziatura in fila 24 in × 0,0254 = 0,610 m, arrotondato a 0,61 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Tomatoes",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "pomodoro.y": {
  "cit": "| Tomatoes | 18-36 in | 36-50 in | 7 transplants | 15-45 lbs | 2-4 | 2 | 0 |",
  "lv": "calc",
  "nota": "Punto medio 30 lb (15–45) = 13,608 kg per 10 ft di fila (3,048 m) con file a 36 in (0,9144 m): 13,608/(3,048×0,9144) = 4,88 kg/m². Prima 8,14 (Rutgers FS129, 50 lb/10 ft): fuori dall'intervallo VCE, quindi sostituito con il punto medio VCE, più prudente.",
  "punto": "Table 5. Guidelines for planting crops, approximate yield, plants per person, and number of plantings by season, riga Tomatoes",
  "range": [
   2.44,
   7.32
  ],
  "range_cit": "| Tomatoes | 18-36 in | 36-50 in | 7 transplants | 15-45 lbs | 2-4 | 2 | 0 |",
  "range_nota": "Intervallo da Virginia Cooperative Extension 426-331 (tabella 5): 15–45 lb per 10 ft = 6,804–20,412 kg su 3,048 m × 0,9144 m (interfila 36 in, il minimo della tabella 36–50 in e quella usata dal modello) = 2,44–7,32 kg/m²; contiene il valore 4,88.",
  "range_url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "ref": "Virginia Cooperative Extension, Home Vegetable Gardening (pub. 426-331 / SPES-673P), 2025",
  "url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "valore": 4.88,
  "verificato": "2026-12-25"
 },
 "ribes.D": {
  "cit": "Currants grow as a multi-stemmed bush reaching about five feet tall and three to four feet wide.",
  "lv": "calc",
  "nota": "Diametro medio cespuglio di ribes: punto medio 3,5 ft × 0,3048 = 1,07 m (arrotondato a 1,1 m; intervallo 0,9–1,2 m).",
  "punto": "Sezione Growth habit",
  "ref": "UW-Madison Extension, Currants, s.d.",
  "url": "https://cropsandsoils.extension.wisc.edu/currants/",
  "valore": 1.1,
  "verificato": "2026-12-20"
 },
 "ribes.H": {
  "cit": "Currants grow as a multi-stemmed bush reaching about five feet tall and three to four feet wide.",
  "lv": "calc",
  "nota": "Altezza tipica cespuglio di ribes: 5 ft × 0,3048 = 1,52 m (arrotondato a 1,5 m).",
  "punto": "Sezione Growth habit",
  "ref": "UW-Madison Extension, Currants, s.d.",
  "url": "https://cropsandsoils.extension.wisc.edu/currants/",
  "valore": 1.5,
  "verificato": "2026-12-20"
 },
 "ribes.kc": {
  "cit": "Berries (bushes) 0.30 1.05 0.50",
  "lv": "calc",
  "nota": "Kc mid = 1,05 dalla voce collettiva FAO-56 Berries (bushes) applicata al ribes rosso (Ribes rubrum) in clima subumido.",
  "punto": "Table 12, sezione Grapes and Berries (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "ribes.ph": {
  "cit": "Currants tolerate a wide range of soil pH but do best in slightly acidic soil between 6.0-7.0.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale (leggermente acido) per ribes.",
  "punto": "Sezione Site selection and soil",
  "ref": "UW-Madison Extension, Currants, s.d.",
  "url": "https://cropsandsoils.extension.wisc.edu/currants/",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": "2026-12-20"
 },
 "ribes.profondita_cm": {
  "cit": "Berries (bushes) 0.6-1.2",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 da Berries (bushes) applicata a ribes: 0,6–1,2 m = 60–120 cm (valore conservativo 60 cm).",
  "punto": "Chapter 8, Table 22 (Grapes and Berries)",
  "range": [
   60,
   120
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 60,
  "verificato": "2026-12-24"
 },
 "ribes.tmin": {
  "cit": "Currants and gooseberries also are very winter hardy, tolerating temperatures as low as -22 to -31°F.",
  "lv": "calc",
  "nota": "Estremo conservativo di rusticità invernale: (-22 - 32) × 5/9 = -30,0 °C (fino a -35,0 °C a -31 °F).",
  "punto": "Sezione Site selection and winter hardiness",
  "ref": "Penn State Extension, Home Fruit Plantings: Gooseberries and Currants, s.d.",
  "url": "https://extension.psu.edu/home-fruit-plantings-gooseberries-and-currants",
  "valore": -30.0,
  "verificato": "2026-12-20"
 },
 "rotazione.anni_min": {
  "cit": "therefore, a crop should only be grown in the same spot a maximum of once every three years.",
  "lv": "fonte",
  "nota": "Intervallo minimo di rotazione (3 anni) prima di ripetere la stessa specie o famiglia botanica nella stessa aiuola.",
  "punto": "Introduzione (principio di rotazione)",
  "ref": "Ballew J., Clemson Extension HGIC 1330, 2021",
  "url": "https://hgic.clemson.edu/factsheet/crop-rotation/",
  "valore": 3,
  "verificato": "2026-12-20"
 },
 "rotazione.anni_ottimali": {
  "cit": "While a three-year rotation is the minimum recommended, a four or five-year rotation will be even better at reducing the buildup of soil-borne pests.",
  "lv": "fonte",
  "nota": "Ciclo ottimale di rotazione (4-5 anni) per ridurre l'accumulo di patogeni e nematodi nel suolo.",
  "punto": "Introduzione (principio di rotazione)",
  "ref": "Ballew J., Clemson Extension HGIC 1330, 2021",
  "url": "https://hgic.clemson.edu/factsheet/crop-rotation/",
  "valore": [
   4,
   5
  ],
  "verificato": "2026-12-20"
 },
 "saraceno.y": {
  "cit": "With good management and favorable weather, buckwheat should yield 1,200 to 1,600 pounds/acre in a cool, moist climate",
  "lv": "calc",
  "nota": "Resa di granella del grano saraceno (clima fresco e umido, buona gestione): 1.200–1.600 lb/acre, punto medio 1.400 lb/acre × 0,453592 kg/lb ÷ 4.046,86 m²/acre = 0,157 kg/m². L'intervallo è quello «tipico» delle prove (500–2.000 lb/acre = 0,056–0,224 kg/m²). Dati di Wisconsin e Minnesota (1989): per Entracque è plausibile, per Cambiano (più caldo e asciutto) la fonte avverte che caldo e siccità in fioritura riducono la resa.",
  "punto": "Sezione «VI. Yield Potential and Performance Results» (lb/acre)",
  "range": [
   0.056,
   0.224
  ],
  "range_cit": "Buckwheat yields in Wisconsin and Minnesota typically range from 500 to 2,000 pounds/acre.",
  "range_nota": "500 lb/acre × 0,453592 ÷ 4.046,86 = 0,056 kg/m²; 2.000 lb/acre × 0,453592 ÷ 4.046,86 = 0,224 kg/m².",
  "range_url": "https://hort.purdue.edu/newcrop/afcm/buckwheat.html",
  "ref": "Oplinger E.S., Oelke E.A., Brinkman M.A., Kelling K.A., Buckwheat, Alternative Field Crops Manual, Purdue University NewCrop / Univ. of Wisconsin-Madison e Univ. of Minnesota, 1989",
  "url": "https://hort.purdue.edu/newcrop/afcm/buckwheat.html",
  "valore": 0.157,
  "verificato": "2026-12-27"
 },
 "spinacio.kc": {
  "cit": "Spinach 1.00 0.95 0.3",
  "lv": "fonte",
  "nota": "Kc mid per spinacio (Spinach) in condizioni standard subumide (Kc ini = 0,70, Kc mid = 1,00, Kc end = 0,95).",
  "punto": "Table 12, sezione a. Small Vegetables (colonne Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "valore": 1.0,
  "verificato": "2026-12-24"
 },
 "spinacio.ph": {
  "cit": "follow the results of a soil test to maintain a soil pH between 6.0 and 7.0.",
  "lv": "fonte",
  "nota": "Intervallo di pH consigliato per lo spinacio in orto (Clemson Extension HGIC 1320; sostituisce la fascia di tolleranza alcalina Utah 7,0–8,0).",
  "punto": "Sezione Fertilizing (titolo pagina «Spinach», HGIC 1320)",
  "ref": "Smith P., Shaughnessy D., Polomski R.F., rev. Ballew J., Clemson Extension HGIC 1320, Spinach, rev. 07/05/2020",
  "url": "https://hgic.clemson.edu/factsheet/spinach/",
  "valore": [
   6.0,
   7.0
  ],
  "verificato": "2026-12-24"
 },
 "spinacio.profondita_cm": {
  "cit": "Spinach 0.3-0.5",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per spinacio: 0,3–0,5 m = 30–50 cm (valore conservativo 30 cm).",
  "punto": "Chapter 8, Table 22 (Small Vegetables)",
  "range": [
   30,
   50
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 30,
  "verificato": "2026-12-24"
 },
 "spinacio.rw": {
  "cit": "Spinach 4 18 seeds Ap,Se 7 lb.",
  "lv": "calc",
  "nota": "Distanza tra le file 18 in x 0,0254 = 0,457 m, arrotondato a 0,46 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Spinach",
  "ref": "Nitzsche P., Reiners S., Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/fs129/",
  "valore": 0.46,
  "verificato": "2026-12-24"
 },
 "spinacio.sp": {
  "cit": "Spinach 4 18 seeds Ap,Se 7 lb.",
  "lv": "calc",
  "nota": "Spaziatura in fila 4 in x 0,0254 = 0,102 m, arrotondato a 0,10 m.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Spinach",
  "ref": "Nitzsche P., Reiners S., Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/fs129/",
  "valore": 0.1,
  "verificato": "2026-12-24"
 },
 "spinacio.tmin": {
  "cit": "Crops from more-temperate regions can withstand light freezes (28 to 32 degrees Fahrenheit): ... Rhubarb Spinach",
  "lv": "calc",
  "nota": "Soglia inferiore di gelata leggera tollerata da spinacio: (28 - 32) x 5/9 = -2,2 °C (intervallo 28-32 °F).",
  "punto": "Sezione Light Frost Tolerance",
  "ref": "Burrows R., SDSU Extension, 2023",
  "url": "https://extension.sdstate.edu/fall-frost-tolerance-common-vegetables",
  "valore": -2.2,
  "verificato": "2026-12-24"
 },
 "spinacio.y": {
  "cit": "Spinach 4 18 seeds Ap,Se 7 lb.",
  "lv": "calc",
  "nota": "7 lb = 3,175 kg per 10 ft di fila (3,048 m) con file a 18 in (0,4572 m): 3,17514 / (3,048 x 0,4572) = 2,28 kg/m2.",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows» e «Avg. Yield per 10 ft. of Row», riga Spinach",
  "ref": "Nitzsche P., Reiners S., Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/fs129/",
  "valore": 2.28,
  "verificato": "2026-12-24"
 },
 "suolo.awc_argilloso_mm_m": {
  "cit": "Silty clay and clay 0.13-0.18",
  "lv": "calc",
  "nota": "Conversione: (in/in) × 1000 = mm acqua disponibile per m di profondità di suolo (argilloso/limoso-argilloso: 130-180 mm/m).",
  "punto": "Table 2. Water holding capacity based on soil texture type (colonne: Soil Texture | Available water holding capacity, inch of water/inch depth of soil)",
  "ref": "Sanchez E., Penn State Extension, 2025",
  "url": "https://extension.psu.edu/determining-how-long-to-run-drip-irrigation-systems-for-vegetables",
  "valore": [
   130,
   180
  ],
  "verificato": "2026-12-20"
 },
 "suolo.awc_franco_mm_m": {
  "cit": "Loam and silt loam 0.17-0.23",
  "lv": "calc",
  "nota": "Conversione: (in/in) × 1000 = mm acqua disponibile per m di profondità di suolo (franco/franco-limoso: 170-230 mm/m).",
  "punto": "Table 2. Water holding capacity based on soil texture type (colonne: Soil Texture | Available water holding capacity, inch of water/inch depth of soil)",
  "ref": "Sanchez E., Penn State Extension, 2025",
  "url": "https://extension.psu.edu/determining-how-long-to-run-drip-irrigation-systems-for-vegetables",
  "valore": [
   170,
   230
  ],
  "verificato": "2026-12-20"
 },
 "suolo.awc_franco_sabbioso_mm_m": {
  "cit": "Sandy loam 0.11-0.15",
  "lv": "calc",
  "nota": "Conversione: (in/in) × 1000 = mm acqua disponibile per m di profondità di suolo (franco-sabbioso: 110-150 mm/m).",
  "punto": "Table 2. Water holding capacity based on soil texture type (colonne: Soil Texture | Available water holding capacity, inch of water/inch depth of soil)",
  "ref": "Sanchez E., Penn State Extension, 2025",
  "url": "https://extension.psu.edu/determining-how-long-to-run-drip-irrigation-systems-for-vegetables",
  "valore": [
   110,
   150
  ],
  "verificato": "2026-12-20"
 },
 "suolo.awc_sabbioso_mm_m": {
  "cit": "Fine sand 0.04-0.09",
  "lv": "calc",
  "nota": "Conversione: (in/in) × 1000 = mm acqua disponibile per m di profondità di suolo (sabbia fine: 40-90 mm/m).",
  "punto": "Table 2. Water holding capacity based on soil texture type (colonne: Soil Texture | Available water holding capacity, inch of water/inch depth of soil)",
  "ref": "Sanchez E., Penn State Extension, 2025",
  "url": "https://extension.psu.edu/determining-how-long-to-run-drip-irrigation-systems-for-vegetables",
  "valore": [
   40,
   90
  ],
  "verificato": "2026-12-20"
 },
 "suolo.calce_argilloso_55_60_g_m2": {
  "cit": "Existing Soil pH ... 5.5-6.0 20 25 35",
  "lv": "calc",
  "nota": "Dose calcarea per alzare pH da 5,5-6,0 in suolo argilloso: 35 lb/1.000 ft² × 453,59237 g/lb / 92,90304 m² = 170,88 g/m² (arrotondato a 171 g/m²; +20% con SOM 4-5%).",
  "punto": "Table 3 Raising the pH (colonne: Existing Soil pH | Sandy | Loamy | Clayey, in lb per 1.000 ft²)",
  "ref": "Card A., Whiting D., Wilson C., CSU Extension GardenNotes #222, 2024",
  "url": "https://extension.colostate.edu/resource/soil-ph/",
  "valore": 171,
  "verificato": "2026-12-20"
 },
 "suolo.calce_franco_55_60_g_m2": {
  "cit": "Existing Soil pH ... 5.5-6.0 20 25 35",
  "lv": "calc",
  "nota": "Dose calcarea per alzare pH da 5,5-6,0 in suolo franco: 25 lb/1.000 ft² × 4,88243 = 122,06 g/m² (arrotondato a 122 g/m²; +20% con SOM 4-5%).",
  "punto": "Table 3 Raising the pH (colonne: Existing Soil pH | Sandy | Loamy | Clayey, in lb per 1.000 ft²)",
  "ref": "Card A., Whiting D., Wilson C., CSU Extension GardenNotes #222, 2024",
  "url": "https://extension.colostate.edu/resource/soil-ph/",
  "valore": 122,
  "verificato": "2026-12-20"
 },
 "suolo.calce_sabbioso_55_60_g_m2": {
  "cit": "Existing Soil pH ... 5.5-6.0 20 25 35",
  "lv": "calc",
  "nota": "Dose calcarea per alzare pH da 5,5-6,0 in suolo sabbioso: 20 lb/1.000 ft² × 4,88243 = 97,65 g/m² (arrotondato a 98 g/m²; +20% con SOM 4-5%).",
  "punto": "Table 3 Raising the pH (colonne: Existing Soil pH | Sandy | Loamy | Clayey, in lb per 1.000 ft²)",
  "ref": "Card A., Whiting D., Wilson C., CSU Extension GardenNotes #222, 2024",
  "url": "https://extension.colostate.edu/resource/soil-ph/",
  "valore": 98,
  "verificato": "2026-12-20"
 },
 "suolo.calce_som_maggiorazione_perc": {
  "cit": "In soils with 4-5% organic matter, increase limestone application rates by 20%.",
  "lv": "fonte",
  "nota": "Maggiorazione (%) della dose di calcare agricolo nei suoli con 4-5% di sostanza organica rispetto a suoli con <= 2%.",
  "punto": "Sezione Raising the pH (nota sotto Table 3)",
  "ref": "Card A., Whiting D., Wilson C., CSU Extension GardenNotes #222, 2024",
  "url": "https://extension.colostate.edu/resource/soil-ph/",
  "valore": 20,
  "verificato": "2026-12-20"
 },
 "suolo.drenaggio_ottimale_mm_h": {
  "cit": "Soils that drain 1 to 3 inches an hour are desirable for most plants. Soils that drain less than one inch per hour have poor drainage.",
  "lv": "calc",
  "nota": "Conversione fascia ottimale di percolazione in prova buca da 12 in: 1-3 in/h x 25,4 mm/in = 25,4-76,2 mm/h.",
  "punto": "Sezione Analyze the Results",
  "ref": "Iowa State University Extension and Outreach, Testing and Improving Soil Drainage, 2026",
  "url": "https://yardandgarden.extension.iastate.edu/how-to/testing-and-improving-soil-drainage",
  "valore": [
   25.4,
   76.2
  ],
  "verificato": "2026-12-20"
 },
 "suolo.drenaggio_rapido_mm_h": {
  "cit": "Soils that drain more than 4 inches of water per hour are very well-drained. These soils can be amended or planted with species that tolerate drier soil conditions.",
  "lv": "calc",
  "nota": "Conversione soglia di drenaggio molto rapido (suolo sciolto/sabbioso): 4 in/h x 25,4 mm/in = 101,6 mm/h.",
  "punto": "Sezione Analyze the Results",
  "ref": "Iowa State University Extension and Outreach, Testing and Improving Soil Drainage, 2026",
  "url": "https://yardandgarden.extension.iastate.edu/how-to/testing-and-improving-soil-drainage",
  "valore": 101.6,
  "verificato": "2026-12-20"
 },
 "suolo.drenaggio_scarso_mm_h": {
  "cit": "Soils that drain 1 to 3 inches an hour are desirable for most plants. Soils that drain less than one inch per hour have poor drainage.",
  "lv": "calc",
  "nota": "Conversione soglia sotto cui il drenaggio e scarso: 1 in/h x 25,4 mm/in = 25,4 mm/h.",
  "punto": "Sezione Analyze the Results",
  "ref": "Iowa State University Extension and Outreach, Testing and Improving Soil Drainage, 2026",
  "url": "https://yardandgarden.extension.iastate.edu/how-to/testing-and-improving-soil-drainage",
  "valore": 25.4,
  "verificato": "2026-12-20"
 },
 "suolo.ph_orto_ottimale": {
  "cit": "Most grains, vegetables, trees, and shrubs produce optimally on soils with pH 6.2-6.5 (slightly acidic).",
  "lv": "fonte",
  "nota": "Intervallo di riferimento ottimale per la maggior parte degli ortaggi e alberi da frutto (tolleranza ampia 6,0-7,2 secondo USU).",
  "punto": "Sezione Soil pH (What is soil pH?)",
  "ref": "Rutgers Cooperative Extension, Soil Management (Organic Agriculture), 2026",
  "url": "https://extension.rutgers.edu/organic/soil-management",
  "valore": [
   6.2,
   6.5
  ],
  "verificato": "2026-12-20"
 },
 "suolo.som_max_perc": {
  "cit": "For general agronomic and horticultural use, 10% organic matter is suggested as a maximum.",
  "lv": "fonte",
  "nota": "Limite superiore consigliato (%) di sostanza organica nei suoli orticoli per evitare ristagni o idrofobicità estiva.",
  "punto": "Sezione Organic Matter (Can I have too much organic matter?)",
  "ref": "Rutgers Cooperative Extension, Soil Management (Organic Agriculture), 2026",
  "url": "https://extension.rutgers.edu/organic/soil-management",
  "valore": 10,
  "verificato": "2026-12-20"
 },
 "suolo.som_sabbioso_buono_perc": {
  "cit": "For example, 2% organic matter in a sandy soil is very good and difficult to reach, but in a clay soil 2% indicates a depleted situation.",
  "lv": "fonte",
  "nota": "Soglia indicativa (%): 2% è buona in suolo sabbioso, ma indica suolo impoverito in suolo argilloso.",
  "punto": "Sezione What organic matter level is ideal?",
  "ref": "Gasch C. & DeJong-Hughes J., UMN Extension, 2019",
  "url": "https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/soil-organic-matter-in-cropping-systems",
  "valore": 2,
  "verificato": null
 },
 "suolo.som_soglia_resa_perc": {
  "cit": "In corn and wheat production systems, yields increased as soil organic carbon increased, but those benefits diminished after the organic carbon content exceeded 3.45% organic matter.",
  "lv": "fonte",
  "nota": "Soglia di sostanza organica (%) oltre la quale i benefici diretti sulla resa tendono a stabilizzarsi.",
  "punto": "Sezione Crop yield",
  "ref": "Gasch C. & DeJong-Hughes J., UMN Extension, 2019",
  "url": "https://extension.umn.edu/natural-resources/conservation/agricultural-soil-and-water/soil-organic-matter-in-cropping-systems",
  "valore": 3.45,
  "verificato": null
 },
 "suolo.zolfo_argilloso_75_65_g_m2": {
  "cit": "The rates are in pounds per 10 square feet for a loamy soil. Reduce the rate by one-third for sandy soils Increase the rate by one-half for clayey soils",
  "lv": "calc",
  "nota": "Maggiorazione +50% per suolo argilloso sulla dose franca da pH 7,5 a 6,5 (0,2 lb/10 ft2 = 97,65 g/m2): 97,6486 x 1,5 = 146,47 g/m2 -> 146 g/m2 (privo di calcare libero).",
  "punto": "Sezione Soil Amendment Application Rate Tables e Sulfur Application Rates for Lowering Soil pH",
  "ref": "Kluepfel M., Lippert B., Williamson J., Clemson Extension HGIC 1650, 2026",
  "url": "https://hgic.clemson.edu/factsheet/changing-the-ph-of-your-soil/",
  "valore": 146,
  "verificato": "2026-12-20"
 },
 "suolo.zolfo_franco_75_65_g_m2": {
  "cit": "Sulfur Application Rates for Lowering Soil pH ... 7.5 0.2 0.3 0.4 0.5 0.6",
  "lv": "calc",
  "nota": "Dose di zolfo elementare in suolo franco per passare da pH 7,5 a 6,5 (privo di calcare libero): 0,2 lb/10 ft² × 453,59237 g/lb / 0,92903 m² = 97,65 g/m² (arrotondato a 98 g/m²; −1/3 sabbioso, +1/2 argilloso).",
  "punto": "Tabella Sulfur Application Rates for Lowering Soil pH (Present pH | Desired pH 6.5..4.5, in Pounds per 10 square feet)",
  "ref": "Kluepfel M., Lippert B., Williamson J., Clemson Extension HGIC 1650, 2026",
  "url": "https://hgic.clemson.edu/factsheet/changing-the-ph-of-your-soil/",
  "valore": 98,
  "verificato": "2026-12-20"
 },
 "suolo.zolfo_sabbioso_75_65_g_m2": {
  "cit": "The rates are in pounds per 10 square feet for a loamy soil. Reduce the rate by one-third for sandy soils Increase the rate by one-half for clayey soils",
  "lv": "calc",
  "nota": "Riduzione -1/3 per suolo sabbioso sulla dose franca da pH 7,5 a 6,5 (0,2 lb/10 ft2 = 97,65 g/m2): 97,6486 x 2/3 = 65,10 g/m2 -> 65 g/m2 (privo di calcare libero).",
  "punto": "Sezione Soil Amendment Application Rate Tables e Sulfur Application Rates for Lowering Soil pH",
  "ref": "Kluepfel M., Lippert B., Williamson J., Clemson Extension HGIC 1650, 2026",
  "url": "https://hgic.clemson.edu/factsheet/changing-the-ph-of-your-soil/",
  "valore": 65,
  "verificato": "2026-12-20"
 },
 "susino.ch": {
  "cit": "Japanese plums require from 500 to 900 chilling hours; European plums require 700 to 1,000 chilling hours",
  "lv": "calc",
  "nota": "In Radice il susino è Prunus domestica (cultivar Stanley, Ramassin: susino europeo): 700–1.000 ore di freddo sotto 45 °F (7,2 °C), punto medio (700 + 1.000) / 2 = 850 h.",
  "punto": "Cultural tips for growing plum and prune – chilling hours",
  "range": [
   700,
   1000
  ],
  "ref": "UC Statewide IPM Program, Cultural tips for growing plum and prune",
  "url": "https://ipm.ucanr.edu/home-and-landscape/cultural-tips-for-growing-plum-and-prune/",
  "valore": 850,
  "verificato": "2026-12-25"
 },
 "susino.kc": {
  "cit": "Apricots, Peaches, Stone Fruit ... no ground cover, killing frost 0.45 0.90 0.65",
  "lv": "calc",
  "nota": "Kc mid = 0,90 dalla voce FAO-56 Stone Fruit (drupacee, senza copertura del suolo, con gelate invernali) applicata al susino (Prunus domestica) in clima subumido.",
  "punto": "Table 12, sezione Fruit Trees (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "susino.ph": {
  "cit": "Plums should be planted 18 to 22 feet apart. ... achieve a soil pH between 6.0 and 6.5.",
  "lv": "fonte",
  "nota": "Intervallo di pH ottimale del suolo per susino prima dell'impianto.",
  "punto": "Sezione Planting",
  "ref": "Parker D., Reighard G., Polomski R.F., Clemson Extension HGIC 1358, 1999",
  "url": "https://hgic.clemson.edu/factsheet/plum/",
  "valore": [
   6.0,
   6.5
  ],
  "verificato": "2026-12-20"
 },
 "susino.profondita_cm": {
  "cit": "Apricots, Peaches, Stone Fruit 1.0-2.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per susino: 1,0–2,0 m = 100–200 cm (valore conservativo 100 cm).",
  "punto": "Chapter 8, Table 22 (Fruit Trees)",
  "range": [
   100,
   200
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "susino.tmin": {
  "cit": "Approximate lethal temperatures for dormant fruit buds ... Plum (European) -15 -26",
  "lv": "fonte",
  "nota": "Temperatura letale approssimativa per gemme dormienti di susino europeo (Prunus domestica) in pieno inverno (-15 °F = -26 °C; giapponese -23 °C).",
  "punto": "Tabella Approximate lethal temperatures for dormant fruit buds (mid-winter conditions), riga Plum (European)",
  "ref": "Dick D., MSU Extension Fruit & Nuts, 2026",
  "url": "https://www.canr.msu.edu/news/cold-weather-is-coming-but-is-it-too-cold-for-fruit-likely-not",
  "valore": -26,
  "verificato": null
 },
 "susino.yt": {
  "cit": "Approximate Yield Per Plant ... Plum 20 2 4-5 15-20",
  "lv": "calc",
  "nota": "Resa per albero a piena produzione del susino: 2 bushel × 50–56 lb/bushel (UGA C780, prugne) = 100–112 lb = 45–51 kg, punto medio 48 kg. La fonte non distingue il portinnesto: Radice continua a scalare con il fattore di taglia (medio ×0,75, nanizzante ×0,5), ipotesi non della fonte. Dato di un orto domestico in Virginia (alberi a 6 m); l'intervallo copre solo la conversione bushel→kg, non sito e annata.",
  "punto": "VT 426-841, Table 1 «Approximate Yield Per Plant» (riga Plum: 2 bushels); UGA C780, Table 2 (Plums, bushel 50 to 56 lb net)",
  "range": [
   45,
   51
  ],
  "range_cit": "Plums | bushel | 50 to 56 (Net Weight, lb)",
  "range_nota": "Incertezza della sola conversione: 2 bu × 50 lb = 45,4 kg; 2 bu × 56 lb = 50,8 kg (1 lb = 0,4536 kg).",
  "range_tipo": "parziale",
  "range_url": "https://fieldreport.caes.uga.edu/publications/C780/weights-and-processed-yields-of-fruits-and-vegetables/",
  "ref": "Rongcai Yuan, Tree Fruit in the Home Garden, Virginia Cooperative Extension 426-841 (SPES-259P), rev. novembre 2025",
  "url": "https://www.pubs.ext.vt.edu/426/426-841/426-841.html",
  "valore": 48,
  "verificato": "2026-12-25"
 },
 "trombetta.kc": {
  "cit": "Tabella 12, Pumpkin, Winter Squash: Kc mid 1.0",
  "lv": "calc",
  "nota": "Kc mid-season, clima subumido; valore di Pumpkin/Winter Squash usato per Cucurbita moschata",
  "punto": "Capitolo 6, Tabella 12",
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., Crop evapotranspiration, FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-05"
 },
 "trombetta.ph": {
  "cit": "Winter squash thrives in well-drained, fertile soils with a pH between 6.0 and 6.8.",
  "lv": "fonte",
  "nota": "Intervallo di pH per zucche invernali (winter squash in generale, applicato a zucca trombetta / Cucurbita moschata; fonte PSU in sostituzione di UMN bloccata 403).",
  "punto": "Sezione Winter Squash in the Garden",
  "ref": "Marquesen S., Socko J., Penn State Extension, Pumpkins and Winter Squash in the Garden and the Kitchen, 2025",
  "url": "https://extension.psu.edu/pumpkins-and-winter-squash-in-the-garden-and-the-kitchen",
  "valore": [
   6.0,
   6.8
  ],
  "verificato": "2026-12-24"
 },
 "trombetta.profondita_cm": {
  "cit": "Pumpkin, Winter Squash 1.0-1.5",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per zucca invernale / Cucurbita moschata: 1,0–1,5 m = 100–150 cm (valore conservativo 100 cm).",
  "punto": "Chapter 8, Table 22 (Vegetables - Cucumber Family)",
  "range": [
   100,
   150
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "trombetta.rw": {
  "cit": "Squash, vine 36 72 seeds or trp. Ju 20 fruits",
  "lv": "calc",
  "nota": "Distanza tra le file 72 in × 0,0254 = 1,829 m, arrotondato a 1,83 m (zucca rampicante/strisciante usata per Cucurbita moschata).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Squash (vine)",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "trombetta.sp": {
  "cit": "Squash, vine 36 72 seeds or trp. Ju 20 fruits",
  "lv": "calc",
  "nota": "Spaziatura in fila 36 in × 0,0254 = 0,914 m, arrotondato a 0,91 m (zucca rampicante/strisciante usata per Cucurbita moschata).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Squash (vine)",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "trombetta.y": {
  "cit": "| Squash, winter | 2-4 ft | 3-10 ft | 1/10 oz seed | 10-80 lbs | 1-2 | 1 | 0 |",
  "lv": "calc",
  "nota": "Riga generale «Squash, winter» (non specifica Cucurbita moschata): 10–80 lb per fila da 10 ft = 4,536–36,287 kg (punto medio 45 lb = 20,412 kg). Assunzione dichiarata: area per fila = 10 ft (3,048 m) × interfila trombetta.rw in Radice (1,83 m) = 5,578 m²; intervallo molto ampio (8×) → 0,81–6,51 kg/m², punto medio 3,66 kg/m².",
  "punto": "Table 5 (Guidelines for planting crops, approximate yield...), colonna Approx. yield per 10-ft row",
  "range": [
   0.81,
   6.51
  ],
  "ref": "Jadrnicek S., Hessler A., Virginia Cooperative Extension Pub. 426-331 (SPES-673P)",
  "url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "valore": 3.66,
  "verificato": "2026-12-25"
 },
 "vite.ch": {
  "cit": "most grapes will need less than 200 chill hours",
  "lv": "fonte",
  "nota": "Soglia superiore tipica (< 200 ore di freddo sotto 45 °F / 7,2 °C) per la maggior parte dei vitigni; senza campo range perché la fonte indica solo un limite superiore.",
  "punto": "Articolo Spring 2018 weather, paragrafo chill hours",
  "ref": "UC ANR Foothill Fodder, 23 aprile 2018",
  "url": "https://ucanr.edu/blog/foothill-fodder/article/spring-2018-weather-confounds-lack-chill-trees-frost-damage-grapes",
  "valore": 200,
  "verificato": "2026-12-24"
 },
 "vite.kc": {
  "cit": "Grapes and Berries ... Wine 0.30 0.70 0.45",
  "lv": "fonte",
  "nota": "Kc mid = 0,70 per vite da vino (Grapes - Wine; tutte le 4 varietà in catalogo sono da vino) in condizioni standard subumide.",
  "punto": "Table 12, sezione Grapes and Berries, voce Grapes - Wine (colonne Kc ini, Kc mid, Kc end, h)",
  "ref": "FAO (Allen, Pereira, Raes, Smith), Crop evapotranspiration - Guidelines for computing crop water requirements - FAO Irrigation and drainage paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-18"
 },
 "vite.ph": {
  "cit": "Near neutral (6.5 to 7.5) ... Grape Pepper Peach Pumpkin Radish Squash Tomato",
  "lv": "fonte",
  "nota": "Fascia di adattamento pH (6,5-7,5) per vite (tollera anche 6,0-7,0 nella stessa tabella).",
  "punto": "Table 1. Soil pH adaptation of some common garden plants",
  "ref": "Cox L. & Koenig R., Utah State University Extension, 2010",
  "url": "https://extension.usu.edu/yardandgarden/research/solutions-to-soil-problems-ii-high-ph",
  "valore": [
   6.5,
   7.5
  ],
  "verificato": "2026-12-20"
 },
 "vite.profondita_cm": {
  "cit": "Grapes ... - Wine 1.0-2.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per vite da vino: 1,0–2,0 m = 100–200 cm (valore conservativo 100 cm).",
  "punto": "Chapter 8, Table 22 (Grapes and Berries)",
  "range": [
   100,
   200
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 100,
  "verificato": "2026-12-24"
 },
 "vite.tmin": {
  "cit": "Approximate lethal temperatures for dormant fruit buds ... Grape (vinifera) -8 to -15 -22 to -26",
  "lv": "calc",
  "nota": "Punto medio dell'intervallo letale invernale per gemme dormienti di Vitis vinifera (-22 to -26 °C) = (-22 + -26)/2 = -24 °C (soglia cautelativa minima invernale sito da Penn State: 0 °F = -17,8 °C).",
  "punto": "Tabella Approximate lethal temperatures for dormant fruit buds (mid-winter conditions), riga Grape (vinifera)",
  "ref": "Dick D., MSU Extension Fruit & Nuts, 2026",
  "url": "https://www.canr.msu.edu/news/cold-weather-is-coming-but-is-it-too-cold-for-fruit-likely-not",
  "valore": -24,
  "verificato": null
 },
 "zucchina.kc": {
  "cit": "Tabella 12, Squash, Zucchini: Kc mid 0.95",
  "lv": "fonte",
  "nota": "Kc mid-season, clima subumido",
  "punto": "Capitolo 6, Tabella 12",
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., Crop evapotranspiration, FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/3/x0490e/x0490e0b.htm",
  "verificato": "2026-12-05"
 },
 "zucchina.ph": {
  "cit": "Near neutral (6.5 to 7.5) ... Grape Pepper Peach Pumpkin Radish Squash Tomato",
  "lv": "fonte",
  "nota": "Fascia di adattamento pH (6,5-7,5) per zucchina (Squash/Zucchini).",
  "punto": "Table 1. Soil pH adaptation of some common garden plants",
  "ref": "Cox L. & Koenig R., Utah State University Extension, 2010",
  "url": "https://extension.usu.edu/yardandgarden/research/solutions-to-soil-problems-ii-high-ph",
  "valore": [
   6.5,
   7.5
  ],
  "verificato": "2026-12-20"
 },
 "zucchina.profondita_cm": {
  "cit": "Squash, Zucchini 0.6-1.0",
  "lv": "calc",
  "nota": "Profondità radicale massima effettiva (Zr) FAO-56 Tab. 22 per zucchina: 0,6–1,0 m = 60–100 cm (valore conservativo 60 cm).",
  "punto": "Chapter 8, Table 22 (Vegetables - Cucumber Family)",
  "range": [
   60,
   100
  ],
  "ref": "Allen R.G., Pereira L.S., Raes D., Smith M., FAO Irrigation and Drainage Paper 56, 1998",
  "url": "https://www.fao.org/4/x0490e/x0490e0e.htm",
  "valore": 60,
  "verificato": "2026-12-24"
 },
 "zucchina.rw": {
  "cit": "Squash, bush 24 48 seeds or trp. Ju,Jl 25 fruit",
  "lv": "calc",
  "nota": "Distanza tra le file 48 in × 0,0254 = 1,219 m, arrotondato a 1,22 m (zucchina a cespuglio).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Squash (bush)",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "zucchina.sp": {
  "cit": "Squash, bush 24 48 seeds or trp. Ju,Jl 25 fruit",
  "lv": "calc",
  "nota": "Spaziatura in fila 24 in × 0,0254 = 0,610 m, arrotondato a 0,61 m (zucchina a cespuglio).",
  "punto": "Vegetable Planting Guide, colonne «Spacing (in.) In Row / Btwn. Rows», riga Squash (bush)",
  "ref": "Peter Nitzsche, Steve Reiners, Planning a Vegetable Garden, Rutgers NJAES Cooperative Extension Fact Sheet FS129, 2020",
  "url": "https://njaes.rutgers.edu/FS129",
  "verificato": "2026-12-18"
 },
 "zucchina.y": {
  "cit": "Summer Squash 2 12 30 lbs.",
  "lv": "calc",
  "nota": "30 lb = 13,608 kg su 12 ft lineari (3,6576 m) in 2 cicli; con interfila zucchina.rw = 1,219 m (48 in, FS129) -> 13,60776 / (3,6576 x 1,2192) = 3,05 kg/m2 annui (1,53 kg/m2 per singolo ciclo).",
  "punto": "Table 1. Estimated Crop Yields by Planted Linear Feet, riga Summer Squash",
  "range": [
   2.44,
   9.76
  ],
  "range_cit": "| Squash, summer | 18-36 in | 36-60 in | 1/10 oz seed | 20-80 lbs | 1-2 | 3 | 0 |",
  "range_nota": "Intervallo da Virginia Cooperative Extension 426-331 (tabella 5): 20–80 lb per 10 ft = 9,072–36,287 kg su 3,048 m × 1,219 m (interfila 48 in, punto medio VCE 36–60 in) = 2,44–9,76 kg/m². Molto ampio: il valore 3,05 (Clemson) sta nella parte bassa.",
  "range_url": "https://pubs.ext.vt.edu/426/426-331/426-331.html",
  "ref": "Snipes Z., Brown T., Clemson Extension HGIC 1267, 2026",
  "url": "https://hgic.clemson.edu/factsheet/how-much-to-grow-planning-for-year-round-garden-productivity/",
  "valore": 3.05,
  "verificato": "2026-12-24"
 }
}
;
