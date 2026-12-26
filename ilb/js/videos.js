/* =====================================================================
   VIDEO DARSLAR VA UY VAZIFALARI JOYI
   ---------------------------------------------------------------------
   Har bir kunlik dars uchun alohida joy bor. Kalit formati:
     «en-A1-001»  = ingliz tili · A1 daraja · 1-kun
     «ru-B1-045»  = rus tili · B1 daraja · 45-kun (B1 ikki oy: 1..60)
     «it-M3-012»  = IT · 3-oy · 12-kun
   Silkani qo'shtirnoq ichiga qo'ying (YouTube, Vimeo yoki to'g'ridan-to'g'ri .mp4):
     "en-A1-001": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
   Bo'sh qoldirilsa, sahifada «Video tez orada qo'shiladi» ko'rinadi.
   Uy vazifasi matni (ixtiyoriy) — HOMEWORK ichida xuddi shu kalit bilan.
   Barcha joylar ro'yxati: video-slots.csv
   ===================================================================== */
window.VIDEOS = {

  /* ======== INGLIZ TILI ======== */

  // --- A1 · 1-oy ---
  "en-A1-001": "", // 1-kun: Greetings & introductions — Grammatika
  "en-A1-002": "", // 2-kun: Greetings & introductions — Lug'at (Vocabulary)
  "en-A1-003": "", // 3-kun: Greetings & introductions — Tinglab tushunish (Listening)
  "en-A1-004": "", // 4-kun: Greetings & introductions — O'qish (Reading)
  "en-A1-005": "", // 5-kun: Greetings & introductions — Gapirish va yozish
  "en-A1-006": "", // 6-kun: Greetings & introductions — Takrorlash
  "en-A1-007": "", // 7-kun: Family, numbers & colours — Grammatika
  "en-A1-008": "", // 8-kun: Family, numbers & colours — Lug'at (Vocabulary)
  "en-A1-009": "", // 9-kun: Family, numbers & colours — Tinglab tushunish (Listening)
  "en-A1-010": "", // 10-kun: Family, numbers & colours — O'qish (Reading)
  "en-A1-011": "", // 11-kun: Family, numbers & colours — Gapirish va yozish
  "en-A1-012": "", // 12-kun: Family, numbers & colours — Takrorlash
  "en-A1-013": "", // 13-kun: Daily routine & telling the time — Grammatika
  "en-A1-014": "", // 14-kun: Daily routine & telling the time — Lug'at (Vocabulary)
  "en-A1-015": "", // 15-kun: Daily routine & telling the time — Tinglab tushunish (Listening)
  "en-A1-016": "", // 16-kun: Daily routine & telling the time — O'qish (Reading)
  "en-A1-017": "", // 17-kun: Daily routine & telling the time — Gapirish va yozish
  "en-A1-018": "", // 18-kun: Daily routine & telling the time — Takrorlash
  "en-A1-019": "", // 19-kun: Food, shopping & prices — Grammatika
  "en-A1-020": "", // 20-kun: Food, shopping & prices — Lug'at (Vocabulary)
  "en-A1-021": "", // 21-kun: Food, shopping & prices — Tinglab tushunish (Listening)
  "en-A1-022": "", // 22-kun: Food, shopping & prices — O'qish (Reading)
  "en-A1-023": "", // 23-kun: Food, shopping & prices — Gapirish va yozish
  "en-A1-024": "", // 24-kun: Food, shopping & prices — Takrorlash
  "en-A1-025": "", // 25-kun: Home, city & directions — Grammatika
  "en-A1-026": "", // 26-kun: Home, city & directions — Lug'at (Vocabulary)
  "en-A1-027": "", // 27-kun: Home, city & directions — Tinglab tushunish (Listening)
  "en-A1-028": "", // 28-kun: Home, city & directions — O'qish (Reading)
  "en-A1-029": "", // 29-kun: Home, city & directions — Gapirish va yozish
  "en-A1-030": "", // 30-kun: Oylik yakuniy test — A1 (1-oy)

  // --- A2 · 1-oy ---
  "en-A2-001": "", // 1-kun: Past Simple: telling stories — Grammatika
  "en-A2-002": "", // 2-kun: Past Simple: telling stories — Lug'at (Vocabulary)
  "en-A2-003": "", // 3-kun: Past Simple: telling stories — Tinglab tushunish (Listening)
  "en-A2-004": "", // 4-kun: Past Simple: telling stories — O'qish (Reading)
  "en-A2-005": "", // 5-kun: Past Simple: telling stories — Gapirish va yozish
  "en-A2-006": "", // 6-kun: Past Simple: telling stories — Takrorlash
  "en-A2-007": "", // 7-kun: Travel & transport — Grammatika
  "en-A2-008": "", // 8-kun: Travel & transport — Lug'at (Vocabulary)
  "en-A2-009": "", // 9-kun: Travel & transport — Tinglab tushunish (Listening)
  "en-A2-010": "", // 10-kun: Travel & transport — O'qish (Reading)
  "en-A2-011": "", // 11-kun: Travel & transport — Gapirish va yozish
  "en-A2-012": "", // 12-kun: Travel & transport — Takrorlash
  "en-A2-013": "", // 13-kun: Health, body & feelings — Grammatika
  "en-A2-014": "", // 14-kun: Health, body & feelings — Lug'at (Vocabulary)
  "en-A2-015": "", // 15-kun: Health, body & feelings — Tinglab tushunish (Listening)
  "en-A2-016": "", // 16-kun: Health, body & feelings — O'qish (Reading)
  "en-A2-017": "", // 17-kun: Health, body & feelings — Gapirish va yozish
  "en-A2-018": "", // 18-kun: Health, body & feelings — Takrorlash
  "en-A2-019": "", // 19-kun: Future plans (going to / will) — Grammatika
  "en-A2-020": "", // 20-kun: Future plans (going to / will) — Lug'at (Vocabulary)
  "en-A2-021": "", // 21-kun: Future plans (going to / will) — Tinglab tushunish (Listening)
  "en-A2-022": "", // 22-kun: Future plans (going to / will) — O'qish (Reading)
  "en-A2-023": "", // 23-kun: Future plans (going to / will) — Gapirish va yozish
  "en-A2-024": "", // 24-kun: Future plans (going to / will) — Takrorlash
  "en-A2-025": "", // 25-kun: Comparing things & people — Grammatika
  "en-A2-026": "", // 26-kun: Comparing things & people — Lug'at (Vocabulary)
  "en-A2-027": "", // 27-kun: Comparing things & people — Tinglab tushunish (Listening)
  "en-A2-028": "", // 28-kun: Comparing things & people — O'qish (Reading)
  "en-A2-029": "", // 29-kun: Comparing things & people — Gapirish va yozish
  "en-A2-030": "", // 30-kun: Oylik yakuniy test — A2 (1-oy)

  // --- B1 · 1-oy ---
  "en-B1-001": "", // 1-kun: Present Perfect — Grammatika
  "en-B1-002": "", // 2-kun: Present Perfect — Lug'at (Vocabulary)
  "en-B1-003": "", // 3-kun: Present Perfect — Tinglab tushunish (Listening)
  "en-B1-004": "", // 4-kun: Present Perfect — O'qish (Reading)
  "en-B1-005": "", // 5-kun: Present Perfect — Gapirish va yozish
  "en-B1-006": "", // 6-kun: Present Perfect — Takrorlash
  "en-B1-007": "", // 7-kun: Work & careers — Grammatika
  "en-B1-008": "", // 8-kun: Work & careers — Lug'at (Vocabulary)
  "en-B1-009": "", // 9-kun: Work & careers — Tinglab tushunish (Listening)
  "en-B1-010": "", // 10-kun: Work & careers — O'qish (Reading)
  "en-B1-011": "", // 11-kun: Work & careers — Gapirish va yozish
  "en-B1-012": "", // 12-kun: Work & careers — Takrorlash
  "en-B1-013": "", // 13-kun: Technology & media — Grammatika
  "en-B1-014": "", // 14-kun: Technology & media — Lug'at (Vocabulary)
  "en-B1-015": "", // 15-kun: Technology & media — Tinglab tushunish (Listening)
  "en-B1-016": "", // 16-kun: Technology & media — O'qish (Reading)
  "en-B1-017": "", // 17-kun: Technology & media — Gapirish va yozish
  "en-B1-018": "", // 18-kun: Technology & media — Takrorlash
  "en-B1-019": "", // 19-kun: Modal verbs & advice — Grammatika
  "en-B1-020": "", // 20-kun: Modal verbs & advice — Lug'at (Vocabulary)
  "en-B1-021": "", // 21-kun: Modal verbs & advice — Tinglab tushunish (Listening)
  "en-B1-022": "", // 22-kun: Modal verbs & advice — O'qish (Reading)
  "en-B1-023": "", // 23-kun: Modal verbs & advice — Gapirish va yozish
  "en-B1-024": "", // 24-kun: Modal verbs & advice — Takrorlash
  "en-B1-025": "", // 25-kun: Conditionals (0, 1) — Grammatika
  "en-B1-026": "", // 26-kun: Conditionals (0, 1) — Lug'at (Vocabulary)
  "en-B1-027": "", // 27-kun: Conditionals (0, 1) — Tinglab tushunish (Listening)
  "en-B1-028": "", // 28-kun: Conditionals (0, 1) — O'qish (Reading)
  "en-B1-029": "", // 29-kun: Conditionals (0, 1) — Gapirish va yozish
  "en-B1-030": "", // 30-kun: Oylik yakuniy test — B1 (1-oy)

  // --- B1 · 2-oy ---
  "en-B1-031": "", // 1-kun: Passive voice — Grammatika
  "en-B1-032": "", // 2-kun: Passive voice — Lug'at (Vocabulary)
  "en-B1-033": "", // 3-kun: Passive voice — Tinglab tushunish (Listening)
  "en-B1-034": "", // 4-kun: Passive voice — O'qish (Reading)
  "en-B1-035": "", // 5-kun: Passive voice — Gapirish va yozish
  "en-B1-036": "", // 6-kun: Passive voice — Takrorlash
  "en-B1-037": "", // 7-kun: Reported speech — Grammatika
  "en-B1-038": "", // 8-kun: Reported speech — Lug'at (Vocabulary)
  "en-B1-039": "", // 9-kun: Reported speech — Tinglab tushunish (Listening)
  "en-B1-040": "", // 10-kun: Reported speech — O'qish (Reading)
  "en-B1-041": "", // 11-kun: Reported speech — Gapirish va yozish
  "en-B1-042": "", // 12-kun: Reported speech — Takrorlash
  "en-B1-043": "", // 13-kun: Relative clauses — Grammatika
  "en-B1-044": "", // 14-kun: Relative clauses — Lug'at (Vocabulary)
  "en-B1-045": "", // 15-kun: Relative clauses — Tinglab tushunish (Listening)
  "en-B1-046": "", // 16-kun: Relative clauses — O'qish (Reading)
  "en-B1-047": "", // 17-kun: Relative clauses — Gapirish va yozish
  "en-B1-048": "", // 18-kun: Relative clauses — Takrorlash
  "en-B1-049": "", // 19-kun: Education & learning — Grammatika
  "en-B1-050": "", // 20-kun: Education & learning — Lug'at (Vocabulary)
  "en-B1-051": "", // 21-kun: Education & learning — Tinglab tushunish (Listening)
  "en-B1-052": "", // 22-kun: Education & learning — O'qish (Reading)
  "en-B1-053": "", // 23-kun: Education & learning — Gapirish va yozish
  "en-B1-054": "", // 24-kun: Education & learning — Takrorlash
  "en-B1-055": "", // 25-kun: Environment & nature — Grammatika
  "en-B1-056": "", // 26-kun: Environment & nature — Lug'at (Vocabulary)
  "en-B1-057": "", // 27-kun: Environment & nature — Tinglab tushunish (Listening)
  "en-B1-058": "", // 28-kun: Environment & nature — O'qish (Reading)
  "en-B1-059": "", // 29-kun: Environment & nature — Gapirish va yozish
  "en-B1-060": "", // 30-kun: Oylik yakuniy test — B1 (2-oy)

  // --- B2 · 1-oy ---
  "en-B2-001": "", // 1-kun: Narrative tenses — Grammatika
  "en-B2-002": "", // 2-kun: Narrative tenses — Lug'at (Vocabulary)
  "en-B2-003": "", // 3-kun: Narrative tenses — Tinglab tushunish (Listening)
  "en-B2-004": "", // 4-kun: Narrative tenses — O'qish (Reading)
  "en-B2-005": "", // 5-kun: Narrative tenses — Gapirish va yozish
  "en-B2-006": "", // 6-kun: Narrative tenses — Takrorlash
  "en-B2-007": "", // 7-kun: Wishes, regrets & Conditionals 2/3 — Grammatika
  "en-B2-008": "", // 8-kun: Wishes, regrets & Conditionals 2/3 — Lug'at (Vocabulary)
  "en-B2-009": "", // 9-kun: Wishes, regrets & Conditionals 2/3 — Tinglab tushunish (Listening)
  "en-B2-010": "", // 10-kun: Wishes, regrets & Conditionals 2/3 — O'qish (Reading)
  "en-B2-011": "", // 11-kun: Wishes, regrets & Conditionals 2/3 — Gapirish va yozish
  "en-B2-012": "", // 12-kun: Wishes, regrets & Conditionals 2/3 — Takrorlash
  "en-B2-013": "", // 13-kun: Business communication — Grammatika
  "en-B2-014": "", // 14-kun: Business communication — Lug'at (Vocabulary)
  "en-B2-015": "", // 15-kun: Business communication — Tinglab tushunish (Listening)
  "en-B2-016": "", // 16-kun: Business communication — O'qish (Reading)
  "en-B2-017": "", // 17-kun: Business communication — Gapirish va yozish
  "en-B2-018": "", // 18-kun: Business communication — Takrorlash
  "en-B2-019": "", // 19-kun: News & media language — Grammatika
  "en-B2-020": "", // 20-kun: News & media language — Lug'at (Vocabulary)
  "en-B2-021": "", // 21-kun: News & media language — Tinglab tushunish (Listening)
  "en-B2-022": "", // 22-kun: News & media language — O'qish (Reading)
  "en-B2-023": "", // 23-kun: News & media language — Gapirish va yozish
  "en-B2-024": "", // 24-kun: News & media language — Takrorlash
  "en-B2-025": "", // 25-kun: Opinions & debates — Grammatika
  "en-B2-026": "", // 26-kun: Opinions & debates — Lug'at (Vocabulary)
  "en-B2-027": "", // 27-kun: Opinions & debates — Tinglab tushunish (Listening)
  "en-B2-028": "", // 28-kun: Opinions & debates — O'qish (Reading)
  "en-B2-029": "", // 29-kun: Opinions & debates — Gapirish va yozish
  "en-B2-030": "", // 30-kun: Oylik yakuniy test — B2 (1-oy)

  // --- B2 · 2-oy ---
  "en-B2-031": "", // 1-kun: Causative & advanced passive — Grammatika
  "en-B2-032": "", // 2-kun: Causative & advanced passive — Lug'at (Vocabulary)
  "en-B2-033": "", // 3-kun: Causative & advanced passive — Tinglab tushunish (Listening)
  "en-B2-034": "", // 4-kun: Causative & advanced passive — O'qish (Reading)
  "en-B2-035": "", // 5-kun: Causative & advanced passive — Gapirish va yozish
  "en-B2-036": "", // 6-kun: Causative & advanced passive — Takrorlash
  "en-B2-037": "", // 7-kun: Phrasal verbs in context — Grammatika
  "en-B2-038": "", // 8-kun: Phrasal verbs in context — Lug'at (Vocabulary)
  "en-B2-039": "", // 9-kun: Phrasal verbs in context — Tinglab tushunish (Listening)
  "en-B2-040": "", // 10-kun: Phrasal verbs in context — O'qish (Reading)
  "en-B2-041": "", // 11-kun: Phrasal verbs in context — Gapirish va yozish
  "en-B2-042": "", // 12-kun: Phrasal verbs in context — Takrorlash
  "en-B2-043": "", // 13-kun: Science & innovation — Grammatika
  "en-B2-044": "", // 14-kun: Science & innovation — Lug'at (Vocabulary)
  "en-B2-045": "", // 15-kun: Science & innovation — Tinglab tushunish (Listening)
  "en-B2-046": "", // 16-kun: Science & innovation — O'qish (Reading)
  "en-B2-047": "", // 17-kun: Science & innovation — Gapirish va yozish
  "en-B2-048": "", // 18-kun: Science & innovation — Takrorlash
  "en-B2-049": "", // 19-kun: Culture & society — Grammatika
  "en-B2-050": "", // 20-kun: Culture & society — Lug'at (Vocabulary)
  "en-B2-051": "", // 21-kun: Culture & society — Tinglab tushunish (Listening)
  "en-B2-052": "", // 22-kun: Culture & society — O'qish (Reading)
  "en-B2-053": "", // 23-kun: Culture & society — Gapirish va yozish
  "en-B2-054": "", // 24-kun: Culture & society — Takrorlash
  "en-B2-055": "", // 25-kun: Formal writing — Grammatika
  "en-B2-056": "", // 26-kun: Formal writing — Lug'at (Vocabulary)
  "en-B2-057": "", // 27-kun: Formal writing — Tinglab tushunish (Listening)
  "en-B2-058": "", // 28-kun: Formal writing — O'qish (Reading)
  "en-B2-059": "", // 29-kun: Formal writing — Gapirish va yozish
  "en-B2-060": "", // 30-kun: Oylik yakuniy test — B2 (2-oy)

  // --- C1 · 1-oy ---
  "en-C1-001": "", // 1-kun: Inversion & emphasis — Grammatika
  "en-C1-002": "", // 2-kun: Inversion & emphasis — Lug'at (Vocabulary)
  "en-C1-003": "", // 3-kun: Inversion & emphasis — Tinglab tushunish (Listening)
  "en-C1-004": "", // 4-kun: Inversion & emphasis — O'qish (Reading)
  "en-C1-005": "", // 5-kun: Inversion & emphasis — Gapirish va yozish
  "en-C1-006": "", // 6-kun: Inversion & emphasis — Takrorlash
  "en-C1-007": "", // 7-kun: Nuance with modal verbs — Grammatika
  "en-C1-008": "", // 8-kun: Nuance with modal verbs — Lug'at (Vocabulary)
  "en-C1-009": "", // 9-kun: Nuance with modal verbs — Tinglab tushunish (Listening)
  "en-C1-010": "", // 10-kun: Nuance with modal verbs — O'qish (Reading)
  "en-C1-011": "", // 11-kun: Nuance with modal verbs — Gapirish va yozish
  "en-C1-012": "", // 12-kun: Nuance with modal verbs — Takrorlash
  "en-C1-013": "", // 13-kun: Academic reading — Grammatika
  "en-C1-014": "", // 14-kun: Academic reading — Lug'at (Vocabulary)
  "en-C1-015": "", // 15-kun: Academic reading — Tinglab tushunish (Listening)
  "en-C1-016": "", // 16-kun: Academic reading — O'qish (Reading)
  "en-C1-017": "", // 17-kun: Academic reading — Gapirish va yozish
  "en-C1-018": "", // 18-kun: Academic reading — Takrorlash
  "en-C1-019": "", // 19-kun: Idioms & collocations — Grammatika
  "en-C1-020": "", // 20-kun: Idioms & collocations — Lug'at (Vocabulary)
  "en-C1-021": "", // 21-kun: Idioms & collocations — Tinglab tushunish (Listening)
  "en-C1-022": "", // 22-kun: Idioms & collocations — O'qish (Reading)
  "en-C1-023": "", // 23-kun: Idioms & collocations — Gapirish va yozish
  "en-C1-024": "", // 24-kun: Idioms & collocations — Takrorlash
  "en-C1-025": "", // 25-kun: Abstract topics — Grammatika
  "en-C1-026": "", // 26-kun: Abstract topics — Lug'at (Vocabulary)
  "en-C1-027": "", // 27-kun: Abstract topics — Tinglab tushunish (Listening)
  "en-C1-028": "", // 28-kun: Abstract topics — O'qish (Reading)
  "en-C1-029": "", // 29-kun: Abstract topics — Gapirish va yozish
  "en-C1-030": "", // 30-kun: Oylik yakuniy test — C1 (1-oy)

  // --- C1 · 2-oy ---
  "en-C1-031": "", // 1-kun: Essay writing — Grammatika
  "en-C1-032": "", // 2-kun: Essay writing — Lug'at (Vocabulary)
  "en-C1-033": "", // 3-kun: Essay writing — Tinglab tushunish (Listening)
  "en-C1-034": "", // 4-kun: Essay writing — O'qish (Reading)
  "en-C1-035": "", // 5-kun: Essay writing — Gapirish va yozish
  "en-C1-036": "", // 6-kun: Essay writing — Takrorlash
  "en-C1-037": "", // 7-kun: Debate & persuasion — Grammatika
  "en-C1-038": "", // 8-kun: Debate & persuasion — Lug'at (Vocabulary)
  "en-C1-039": "", // 9-kun: Debate & persuasion — Tinglab tushunish (Listening)
  "en-C1-040": "", // 10-kun: Debate & persuasion — O'qish (Reading)
  "en-C1-041": "", // 11-kun: Debate & persuasion — Gapirish va yozish
  "en-C1-042": "", // 12-kun: Debate & persuasion — Takrorlash
  "en-C1-043": "", // 13-kun: Global issues — Grammatika
  "en-C1-044": "", // 14-kun: Global issues — Lug'at (Vocabulary)
  "en-C1-045": "", // 15-kun: Global issues — Tinglab tushunish (Listening)
  "en-C1-046": "", // 16-kun: Global issues — O'qish (Reading)
  "en-C1-047": "", // 17-kun: Global issues — Gapirish va yozish
  "en-C1-048": "", // 18-kun: Global issues — Takrorlash
  "en-C1-049": "", // 19-kun: Professional presentations — Grammatika
  "en-C1-050": "", // 20-kun: Professional presentations — Lug'at (Vocabulary)
  "en-C1-051": "", // 21-kun: Professional presentations — Tinglab tushunish (Listening)
  "en-C1-052": "", // 22-kun: Professional presentations — O'qish (Reading)
  "en-C1-053": "", // 23-kun: Professional presentations — Gapirish va yozish
  "en-C1-054": "", // 24-kun: Professional presentations — Takrorlash
  "en-C1-055": "", // 25-kun: Cohesion & style — Grammatika
  "en-C1-056": "", // 26-kun: Cohesion & style — Lug'at (Vocabulary)
  "en-C1-057": "", // 27-kun: Cohesion & style — Tinglab tushunish (Listening)
  "en-C1-058": "", // 28-kun: Cohesion & style — O'qish (Reading)
  "en-C1-059": "", // 29-kun: Cohesion & style — Gapirish va yozish
  "en-C1-060": "", // 30-kun: Oylik yakuniy test — C1 (2-oy)

  // --- C2 · 1-oy ---
  "en-C2-001": "", // 1-kun: Tense subtleties & mastery — Grammatika
  "en-C2-002": "", // 2-kun: Tense subtleties & mastery — Lug'at (Vocabulary)
  "en-C2-003": "", // 3-kun: Tense subtleties & mastery — Tinglab tushunish (Listening)
  "en-C2-004": "", // 4-kun: Tense subtleties & mastery — O'qish (Reading)
  "en-C2-005": "", // 5-kun: Tense subtleties & mastery — Gapirish va yozish
  "en-C2-006": "", // 6-kun: Tense subtleties & mastery — Takrorlash
  "en-C2-007": "", // 7-kun: Literary texts — Grammatika
  "en-C2-008": "", // 8-kun: Literary texts — Lug'at (Vocabulary)
  "en-C2-009": "", // 9-kun: Literary texts — Tinglab tushunish (Listening)
  "en-C2-010": "", // 10-kun: Literary texts — O'qish (Reading)
  "en-C2-011": "", // 11-kun: Literary texts — Gapirish va yozish
  "en-C2-012": "", // 12-kun: Literary texts — Takrorlash
  "en-C2-013": "", // 13-kun: Register & tone — Grammatika
  "en-C2-014": "", // 14-kun: Register & tone — Lug'at (Vocabulary)
  "en-C2-015": "", // 15-kun: Register & tone — Tinglab tushunish (Listening)
  "en-C2-016": "", // 16-kun: Register & tone — O'qish (Reading)
  "en-C2-017": "", // 17-kun: Register & tone — Gapirish va yozish
  "en-C2-018": "", // 18-kun: Register & tone — Takrorlash
  "en-C2-019": "", // 19-kun: Precise vocabulary choice — Grammatika
  "en-C2-020": "", // 20-kun: Precise vocabulary choice — Lug'at (Vocabulary)
  "en-C2-021": "", // 21-kun: Precise vocabulary choice — Tinglab tushunish (Listening)
  "en-C2-022": "", // 22-kun: Precise vocabulary choice — O'qish (Reading)
  "en-C2-023": "", // 23-kun: Precise vocabulary choice — Gapirish va yozish
  "en-C2-024": "", // 24-kun: Precise vocabulary choice — Takrorlash
  "en-C2-025": "", // 25-kun: Critical analysis — Grammatika
  "en-C2-026": "", // 26-kun: Critical analysis — Lug'at (Vocabulary)
  "en-C2-027": "", // 27-kun: Critical analysis — Tinglab tushunish (Listening)
  "en-C2-028": "", // 28-kun: Critical analysis — O'qish (Reading)
  "en-C2-029": "", // 29-kun: Critical analysis — Gapirish va yozish
  "en-C2-030": "", // 30-kun: Oylik yakuniy test — C2 (1-oy)

  // --- C2 · 2-oy ---
  "en-C2-031": "", // 1-kun: Paraphrase & translation — Grammatika
  "en-C2-032": "", // 2-kun: Paraphrase & translation — Lug'at (Vocabulary)
  "en-C2-033": "", // 3-kun: Paraphrase & translation — Tinglab tushunish (Listening)
  "en-C2-034": "", // 4-kun: Paraphrase & translation — O'qish (Reading)
  "en-C2-035": "", // 5-kun: Paraphrase & translation — Gapirish va yozish
  "en-C2-036": "", // 6-kun: Paraphrase & translation — Takrorlash
  "en-C2-037": "", // 7-kun: Speeches & rhetoric — Grammatika
  "en-C2-038": "", // 8-kun: Speeches & rhetoric — Lug'at (Vocabulary)
  "en-C2-039": "", // 9-kun: Speeches & rhetoric — Tinglab tushunish (Listening)
  "en-C2-040": "", // 10-kun: Speeches & rhetoric — O'qish (Reading)
  "en-C2-041": "", // 11-kun: Speeches & rhetoric — Gapirish va yozish
  "en-C2-042": "", // 12-kun: Speeches & rhetoric — Takrorlash
  "en-C2-043": "", // 13-kun: Research writing — Grammatika
  "en-C2-044": "", // 14-kun: Research writing — Lug'at (Vocabulary)
  "en-C2-045": "", // 15-kun: Research writing — Tinglab tushunish (Listening)
  "en-C2-046": "", // 16-kun: Research writing — O'qish (Reading)
  "en-C2-047": "", // 17-kun: Research writing — Gapirish va yozish
  "en-C2-048": "", // 18-kun: Research writing — Takrorlash
  "en-C2-049": "", // 19-kun: Humour & cultural nuance — Grammatika
  "en-C2-050": "", // 20-kun: Humour & cultural nuance — Lug'at (Vocabulary)
  "en-C2-051": "", // 21-kun: Humour & cultural nuance — Tinglab tushunish (Listening)
  "en-C2-052": "", // 22-kun: Humour & cultural nuance — O'qish (Reading)
  "en-C2-053": "", // 23-kun: Humour & cultural nuance — Gapirish va yozish
  "en-C2-054": "", // 24-kun: Humour & cultural nuance — Takrorlash
  "en-C2-055": "", // 25-kun: Final mastery & exam preparation — Grammatika
  "en-C2-056": "", // 26-kun: Final mastery & exam preparation — Lug'at (Vocabulary)
  "en-C2-057": "", // 27-kun: Final mastery & exam preparation — Tinglab tushunish (Listening)
  "en-C2-058": "", // 28-kun: Final mastery & exam preparation — O'qish (Reading)
  "en-C2-059": "", // 29-kun: Final mastery & exam preparation — Gapirish va yozish
  "en-C2-060": "", // 30-kun: Oylik yakuniy test — C2 (2-oy)

  /* ======== RUS TILI ======== */

  // --- A1 · 1-oy ---
  "ru-A1-001": "", // 1-kun: Alifbo va talaffuz (Алфавит) — Grammatika
  "ru-A1-002": "", // 2-kun: Alifbo va talaffuz (Алфавит) — Lug'at (Vocabulary)
  "ru-A1-003": "", // 3-kun: Alifbo va talaffuz (Алфавит) — Tinglab tushunish (Listening)
  "ru-A1-004": "", // 4-kun: Alifbo va talaffuz (Алфавит) — O'qish (Reading)
  "ru-A1-005": "", // 5-kun: Alifbo va talaffuz (Алфавит) — Gapirish va yozish
  "ru-A1-006": "", // 6-kun: Alifbo va talaffuz (Алфавит) — Takrorlash
  "ru-A1-007": "", // 7-kun: Tanishuv va salomlashish — Grammatika
  "ru-A1-008": "", // 8-kun: Tanishuv va salomlashish — Lug'at (Vocabulary)
  "ru-A1-009": "", // 9-kun: Tanishuv va salomlashish — Tinglab tushunish (Listening)
  "ru-A1-010": "", // 10-kun: Tanishuv va salomlashish — O'qish (Reading)
  "ru-A1-011": "", // 11-kun: Tanishuv va salomlashish — Gapirish va yozish
  "ru-A1-012": "", // 12-kun: Tanishuv va salomlashish — Takrorlash
  "ru-A1-013": "", // 13-kun: Sanoqlar, vaqt va oila — Grammatika
  "ru-A1-014": "", // 14-kun: Sanoqlar, vaqt va oila — Lug'at (Vocabulary)
  "ru-A1-015": "", // 15-kun: Sanoqlar, vaqt va oila — Tinglab tushunish (Listening)
  "ru-A1-016": "", // 16-kun: Sanoqlar, vaqt va oila — O'qish (Reading)
  "ru-A1-017": "", // 17-kun: Sanoqlar, vaqt va oila — Gapirish va yozish
  "ru-A1-018": "", // 18-kun: Sanoqlar, vaqt va oila — Takrorlash
  "ru-A1-019": "", // 19-kun: Kundalik so'zlar: ovqat va do'kon — Grammatika
  "ru-A1-020": "", // 20-kun: Kundalik so'zlar: ovqat va do'kon — Lug'at (Vocabulary)
  "ru-A1-021": "", // 21-kun: Kundalik so'zlar: ovqat va do'kon — Tinglab tushunish (Listening)
  "ru-A1-022": "", // 22-kun: Kundalik so'zlar: ovqat va do'kon — O'qish (Reading)
  "ru-A1-023": "", // 23-kun: Kundalik so'zlar: ovqat va do'kon — Gapirish va yozish
  "ru-A1-024": "", // 24-kun: Kundalik so'zlar: ovqat va do'kon — Takrorlash
  "ru-A1-025": "", // 25-kun: Shahar va uy — Grammatika
  "ru-A1-026": "", // 26-kun: Shahar va uy — Lug'at (Vocabulary)
  "ru-A1-027": "", // 27-kun: Shahar va uy — Tinglab tushunish (Listening)
  "ru-A1-028": "", // 28-kun: Shahar va uy — O'qish (Reading)
  "ru-A1-029": "", // 29-kun: Shahar va uy — Gapirish va yozish
  "ru-A1-030": "", // 30-kun: Oylik yakuniy test — A1 (1-oy)

  // --- A2 · 1-oy ---
  "ru-A2-001": "", // 1-kun: Kelishiklar 1: Именительный, Винительный, Предложный — Grammatika
  "ru-A2-002": "", // 2-kun: Kelishiklar 1: Именительный, Винительный, Предложный — Lug'at (Vocabulary)
  "ru-A2-003": "", // 3-kun: Kelishiklar 1: Именительный, Винительный, Предложный — Tinglab tushunish (Listening)
  "ru-A2-004": "", // 4-kun: Kelishiklar 1: Именительный, Винительный, Предложный — O'qish (Reading)
  "ru-A2-005": "", // 5-kun: Kelishiklar 1: Именительный, Винительный, Предложный — Gapirish va yozish
  "ru-A2-006": "", // 6-kun: Kelishiklar 1: Именительный, Винительный, Предложный — Takrorlash
  "ru-A2-007": "", // 7-kun: Harakat fe'llari (идти / ехать) — Grammatika
  "ru-A2-008": "", // 8-kun: Harakat fe'llari (идти / ехать) — Lug'at (Vocabulary)
  "ru-A2-009": "", // 9-kun: Harakat fe'llari (идти / ехать) — Tinglab tushunish (Listening)
  "ru-A2-010": "", // 10-kun: Harakat fe'llari (идти / ехать) — O'qish (Reading)
  "ru-A2-011": "", // 11-kun: Harakat fe'llari (идти / ехать) — Gapirish va yozish
  "ru-A2-012": "", // 12-kun: Harakat fe'llari (идти / ехать) — Takrorlash
  "ru-A2-013": "", // 13-kun: O'tgan va kelasi zamon — Grammatika
  "ru-A2-014": "", // 14-kun: O'tgan va kelasi zamon — Lug'at (Vocabulary)
  "ru-A2-015": "", // 15-kun: O'tgan va kelasi zamon — Tinglab tushunish (Listening)
  "ru-A2-016": "", // 16-kun: O'tgan va kelasi zamon — O'qish (Reading)
  "ru-A2-017": "", // 17-kun: O'tgan va kelasi zamon — Gapirish va yozish
  "ru-A2-018": "", // 18-kun: O'tgan va kelasi zamon — Takrorlash
  "ru-A2-019": "", // 19-kun: Sayohat va transport — Grammatika
  "ru-A2-020": "", // 20-kun: Sayohat va transport — Lug'at (Vocabulary)
  "ru-A2-021": "", // 21-kun: Sayohat va transport — Tinglab tushunish (Listening)
  "ru-A2-022": "", // 22-kun: Sayohat va transport — O'qish (Reading)
  "ru-A2-023": "", // 23-kun: Sayohat va transport — Gapirish va yozish
  "ru-A2-024": "", // 24-kun: Sayohat va transport — Takrorlash
  "ru-A2-025": "", // 25-kun: Salomatlik va shifokor — Grammatika
  "ru-A2-026": "", // 26-kun: Salomatlik va shifokor — Lug'at (Vocabulary)
  "ru-A2-027": "", // 27-kun: Salomatlik va shifokor — Tinglab tushunish (Listening)
  "ru-A2-028": "", // 28-kun: Salomatlik va shifokor — O'qish (Reading)
  "ru-A2-029": "", // 29-kun: Salomatlik va shifokor — Gapirish va yozish
  "ru-A2-030": "", // 30-kun: Oylik yakuniy test — A2 (1-oy)

  // --- B1 · 1-oy ---
  "ru-B1-001": "", // 1-kun: Olti kelishikning to'liq tizimi — Grammatika
  "ru-B1-002": "", // 2-kun: Olti kelishikning to'liq tizimi — Lug'at (Vocabulary)
  "ru-B1-003": "", // 3-kun: Olti kelishikning to'liq tizimi — Tinglab tushunish (Listening)
  "ru-B1-004": "", // 4-kun: Olti kelishikning to'liq tizimi — O'qish (Reading)
  "ru-B1-005": "", // 5-kun: Olti kelishikning to'liq tizimi — Gapirish va yozish
  "ru-B1-006": "", // 6-kun: Olti kelishikning to'liq tizimi — Takrorlash
  "ru-B1-007": "", // 7-kun: Fe'l turlari (совершенный / несовершенный вид) — Grammatika
  "ru-B1-008": "", // 8-kun: Fe'l turlari (совершенный / несовершенный вид) — Lug'at (Vocabulary)
  "ru-B1-009": "", // 9-kun: Fe'l turlari (совершенный / несовершенный вид) — Tinglab tushunish (Listening)
  "ru-B1-010": "", // 10-kun: Fe'l turlari (совершенный / несовершенный вид) — O'qish (Reading)
  "ru-B1-011": "", // 11-kun: Fe'l turlari (совершенный / несовершенный вид) — Gapirish va yozish
  "ru-B1-012": "", // 12-kun: Fe'l turlari (совершенный / несовершенный вид) — Takrorlash
  "ru-B1-013": "", // 13-kun: Ish va kasb — Grammatika
  "ru-B1-014": "", // 14-kun: Ish va kasb — Lug'at (Vocabulary)
  "ru-B1-015": "", // 15-kun: Ish va kasb — Tinglab tushunish (Listening)
  "ru-B1-016": "", // 16-kun: Ish va kasb — O'qish (Reading)
  "ru-B1-017": "", // 17-kun: Ish va kasb — Gapirish va yozish
  "ru-B1-018": "", // 18-kun: Ish va kasb — Takrorlash
  "ru-B1-019": "", // 19-kun: Texnologiya va internet — Grammatika
  "ru-B1-020": "", // 20-kun: Texnologiya va internet — Lug'at (Vocabulary)
  "ru-B1-021": "", // 21-kun: Texnologiya va internet — Tinglab tushunish (Listening)
  "ru-B1-022": "", // 22-kun: Texnologiya va internet — O'qish (Reading)
  "ru-B1-023": "", // 23-kun: Texnologiya va internet — Gapirish va yozish
  "ru-B1-024": "", // 24-kun: Texnologiya va internet — Takrorlash
  "ru-B1-025": "", // 25-kun: Maslahat va buyruq (повелительное наклонение) — Grammatika
  "ru-B1-026": "", // 26-kun: Maslahat va buyruq (повелительное наклонение) — Lug'at (Vocabulary)
  "ru-B1-027": "", // 27-kun: Maslahat va buyruq (повелительное наклонение) — Tinglab tushunish (Listening)
  "ru-B1-028": "", // 28-kun: Maslahat va buyruq (повелительное наклонение) — O'qish (Reading)
  "ru-B1-029": "", // 29-kun: Maslahat va buyruq (повелительное наклонение) — Gapirish va yozish
  "ru-B1-030": "", // 30-kun: Oylik yakuniy test — B1 (1-oy)

  // --- B1 · 2-oy ---
  "ru-B1-031": "", // 1-kun: Sifatdosh va ravishdosh bilan tanishuv — Grammatika
  "ru-B1-032": "", // 2-kun: Sifatdosh va ravishdosh bilan tanishuv — Lug'at (Vocabulary)
  "ru-B1-033": "", // 3-kun: Sifatdosh va ravishdosh bilan tanishuv — Tinglab tushunish (Listening)
  "ru-B1-034": "", // 4-kun: Sifatdosh va ravishdosh bilan tanishuv — O'qish (Reading)
  "ru-B1-035": "", // 5-kun: Sifatdosh va ravishdosh bilan tanishuv — Gapirish va yozish
  "ru-B1-036": "", // 6-kun: Sifatdosh va ravishdosh bilan tanishuv — Takrorlash
  "ru-B1-037": "", // 7-kun: Bog'lovchilar va murakkab gap — Grammatika
  "ru-B1-038": "", // 8-kun: Bog'lovchilar va murakkab gap — Lug'at (Vocabulary)
  "ru-B1-039": "", // 9-kun: Bog'lovchilar va murakkab gap — Tinglab tushunish (Listening)
  "ru-B1-040": "", // 10-kun: Bog'lovchilar va murakkab gap — O'qish (Reading)
  "ru-B1-041": "", // 11-kun: Bog'lovchilar va murakkab gap — Gapirish va yozish
  "ru-B1-042": "", // 12-kun: Bog'lovchilar va murakkab gap — Takrorlash
  "ru-B1-043": "", // 13-kun: Ta'lim — Grammatika
  "ru-B1-044": "", // 14-kun: Ta'lim — Lug'at (Vocabulary)
  "ru-B1-045": "", // 15-kun: Ta'lim — Tinglab tushunish (Listening)
  "ru-B1-046": "", // 16-kun: Ta'lim — O'qish (Reading)
  "ru-B1-047": "", // 17-kun: Ta'lim — Gapirish va yozish
  "ru-B1-048": "", // 18-kun: Ta'lim — Takrorlash
  "ru-B1-049": "", // 19-kun: Ekologiya — Grammatika
  "ru-B1-050": "", // 20-kun: Ekologiya — Lug'at (Vocabulary)
  "ru-B1-051": "", // 21-kun: Ekologiya — Tinglab tushunish (Listening)
  "ru-B1-052": "", // 22-kun: Ekologiya — O'qish (Reading)
  "ru-B1-053": "", // 23-kun: Ekologiya — Gapirish va yozish
  "ru-B1-054": "", // 24-kun: Ekologiya — Takrorlash
  "ru-B1-055": "", // 25-kun: Rasmiy xat va ariza — Grammatika
  "ru-B1-056": "", // 26-kun: Rasmiy xat va ariza — Lug'at (Vocabulary)
  "ru-B1-057": "", // 27-kun: Rasmiy xat va ariza — Tinglab tushunish (Listening)
  "ru-B1-058": "", // 28-kun: Rasmiy xat va ariza — O'qish (Reading)
  "ru-B1-059": "", // 29-kun: Rasmiy xat va ariza — Gapirish va yozish
  "ru-B1-060": "", // 30-kun: Oylik yakuniy test — B1 (2-oy)

  // --- B2 · 1-oy ---
  "ru-B2-001": "", // 1-kun: Sifatdosh (причастия) — Grammatika
  "ru-B2-002": "", // 2-kun: Sifatdosh (причастия) — Lug'at (Vocabulary)
  "ru-B2-003": "", // 3-kun: Sifatdosh (причастия) — Tinglab tushunish (Listening)
  "ru-B2-004": "", // 4-kun: Sifatdosh (причастия) — O'qish (Reading)
  "ru-B2-005": "", // 5-kun: Sifatdosh (причастия) — Gapirish va yozish
  "ru-B2-006": "", // 6-kun: Sifatdosh (причастия) — Takrorlash
  "ru-B2-007": "", // 7-kun: Ravishdosh (деепричастия) — Grammatika
  "ru-B2-008": "", // 8-kun: Ravishdosh (деепричастия) — Lug'at (Vocabulary)
  "ru-B2-009": "", // 9-kun: Ravishdosh (деепричастия) — Tinglab tushunish (Listening)
  "ru-B2-010": "", // 10-kun: Ravishdosh (деепричастия) — O'qish (Reading)
  "ru-B2-011": "", // 11-kun: Ravishdosh (деепричастия) — Gapirish va yozish
  "ru-B2-012": "", // 12-kun: Ravishdosh (деепричастия) — Takrorlash
  "ru-B2-013": "", // 13-kun: Ish muloqoti — Grammatika
  "ru-B2-014": "", // 14-kun: Ish muloqoti — Lug'at (Vocabulary)
  "ru-B2-015": "", // 15-kun: Ish muloqoti — Tinglab tushunish (Listening)
  "ru-B2-016": "", // 16-kun: Ish muloqoti — O'qish (Reading)
  "ru-B2-017": "", // 17-kun: Ish muloqoti — Gapirish va yozish
  "ru-B2-018": "", // 18-kun: Ish muloqoti — Takrorlash
  "ru-B2-019": "", // 19-kun: Ommaviy axborot vositalari — Grammatika
  "ru-B2-020": "", // 20-kun: Ommaviy axborot vositalari — Lug'at (Vocabulary)
  "ru-B2-021": "", // 21-kun: Ommaviy axborot vositalari — Tinglab tushunish (Listening)
  "ru-B2-022": "", // 22-kun: Ommaviy axborot vositalari — O'qish (Reading)
  "ru-B2-023": "", // 23-kun: Ommaviy axborot vositalari — Gapirish va yozish
  "ru-B2-024": "", // 24-kun: Ommaviy axborot vositalari — Takrorlash
  "ru-B2-025": "", // 25-kun: Munozara va fikr bildirish — Grammatika
  "ru-B2-026": "", // 26-kun: Munozara va fikr bildirish — Lug'at (Vocabulary)
  "ru-B2-027": "", // 27-kun: Munozara va fikr bildirish — Tinglab tushunish (Listening)
  "ru-B2-028": "", // 28-kun: Munozara va fikr bildirish — O'qish (Reading)
  "ru-B2-029": "", // 29-kun: Munozara va fikr bildirish — Gapirish va yozish
  "ru-B2-030": "", // 30-kun: Oylik yakuniy test — B2 (1-oy)

  // --- B2 · 2-oy ---
  "ru-B2-031": "", // 1-kun: Harakat fe'llari prefikslari — Grammatika
  "ru-B2-032": "", // 2-kun: Harakat fe'llari prefikslari — Lug'at (Vocabulary)
  "ru-B2-033": "", // 3-kun: Harakat fe'llari prefikslari — Tinglab tushunish (Listening)
  "ru-B2-034": "", // 4-kun: Harakat fe'llari prefikslari — O'qish (Reading)
  "ru-B2-035": "", // 5-kun: Harakat fe'llari prefikslari — Gapirish va yozish
  "ru-B2-036": "", // 6-kun: Harakat fe'llari prefikslari — Takrorlash
  "ru-B2-037": "", // 7-kun: Majhul nisbat konstruksiyalari — Grammatika
  "ru-B2-038": "", // 8-kun: Majhul nisbat konstruksiyalari — Lug'at (Vocabulary)
  "ru-B2-039": "", // 9-kun: Majhul nisbat konstruksiyalari — Tinglab tushunish (Listening)
  "ru-B2-040": "", // 10-kun: Majhul nisbat konstruksiyalari — O'qish (Reading)
  "ru-B2-041": "", // 11-kun: Majhul nisbat konstruksiyalari — Gapirish va yozish
  "ru-B2-042": "", // 12-kun: Majhul nisbat konstruksiyalari — Takrorlash
  "ru-B2-043": "", // 13-kun: Fan va innovatsiya — Grammatika
  "ru-B2-044": "", // 14-kun: Fan va innovatsiya — Lug'at (Vocabulary)
  "ru-B2-045": "", // 15-kun: Fan va innovatsiya — Tinglab tushunish (Listening)
  "ru-B2-046": "", // 16-kun: Fan va innovatsiya — O'qish (Reading)
  "ru-B2-047": "", // 17-kun: Fan va innovatsiya — Gapirish va yozish
  "ru-B2-048": "", // 18-kun: Fan va innovatsiya — Takrorlash
  "ru-B2-049": "", // 19-kun: Madaniyat va jamiyat — Grammatika
  "ru-B2-050": "", // 20-kun: Madaniyat va jamiyat — Lug'at (Vocabulary)
  "ru-B2-051": "", // 21-kun: Madaniyat va jamiyat — Tinglab tushunish (Listening)
  "ru-B2-052": "", // 22-kun: Madaniyat va jamiyat — O'qish (Reading)
  "ru-B2-053": "", // 23-kun: Madaniyat va jamiyat — Gapirish va yozish
  "ru-B2-054": "", // 24-kun: Madaniyat va jamiyat — Takrorlash
  "ru-B2-055": "", // 25-kun: Rasmiy yozuv — Grammatika
  "ru-B2-056": "", // 26-kun: Rasmiy yozuv — Lug'at (Vocabulary)
  "ru-B2-057": "", // 27-kun: Rasmiy yozuv — Tinglab tushunish (Listening)
  "ru-B2-058": "", // 28-kun: Rasmiy yozuv — O'qish (Reading)
  "ru-B2-059": "", // 29-kun: Rasmiy yozuv — Gapirish va yozish
  "ru-B2-060": "", // 30-kun: Oylik yakuniy test — B2 (2-oy)

  // --- C1 · 1-oy ---
  "ru-C1-001": "", // 1-kun: Nutq uslublari (стили речи) — Grammatika
  "ru-C1-002": "", // 2-kun: Nutq uslublari (стили речи) — Lug'at (Vocabulary)
  "ru-C1-003": "", // 3-kun: Nutq uslublari (стили речи) — Tinglab tushunish (Listening)
  "ru-C1-004": "", // 4-kun: Nutq uslublari (стили речи) — O'qish (Reading)
  "ru-C1-005": "", // 5-kun: Nutq uslublari (стили речи) — Gapirish va yozish
  "ru-C1-006": "", // 6-kun: Nutq uslublari (стили речи) — Takrorlash
  "ru-C1-007": "", // 7-kun: Fe'l boshqaruvi nozikliklari — Grammatika
  "ru-C1-008": "", // 8-kun: Fe'l boshqaruvi nozikliklari — Lug'at (Vocabulary)
  "ru-C1-009": "", // 9-kun: Fe'l boshqaruvi nozikliklari — Tinglab tushunish (Listening)
  "ru-C1-010": "", // 10-kun: Fe'l boshqaruvi nozikliklari — O'qish (Reading)
  "ru-C1-011": "", // 11-kun: Fe'l boshqaruvi nozikliklari — Gapirish va yozish
  "ru-C1-012": "", // 12-kun: Fe'l boshqaruvi nozikliklari — Takrorlash
  "ru-C1-013": "", // 13-kun: Akademik matn o'qish — Grammatika
  "ru-C1-014": "", // 14-kun: Akademik matn o'qish — Lug'at (Vocabulary)
  "ru-C1-015": "", // 15-kun: Akademik matn o'qish — Tinglab tushunish (Listening)
  "ru-C1-016": "", // 16-kun: Akademik matn o'qish — O'qish (Reading)
  "ru-C1-017": "", // 17-kun: Akademik matn o'qish — Gapirish va yozish
  "ru-C1-018": "", // 18-kun: Akademik matn o'qish — Takrorlash
  "ru-C1-019": "", // 19-kun: Frazeologizmlar — Grammatika
  "ru-C1-020": "", // 20-kun: Frazeologizmlar — Lug'at (Vocabulary)
  "ru-C1-021": "", // 21-kun: Frazeologizmlar — Tinglab tushunish (Listening)
  "ru-C1-022": "", // 22-kun: Frazeologizmlar — O'qish (Reading)
  "ru-C1-023": "", // 23-kun: Frazeologizmlar — Gapirish va yozish
  "ru-C1-024": "", // 24-kun: Frazeologizmlar — Takrorlash
  "ru-C1-025": "", // 25-kun: Mavhum mavzular — Grammatika
  "ru-C1-026": "", // 26-kun: Mavhum mavzular — Lug'at (Vocabulary)
  "ru-C1-027": "", // 27-kun: Mavhum mavzular — Tinglab tushunish (Listening)
  "ru-C1-028": "", // 28-kun: Mavhum mavzular — O'qish (Reading)
  "ru-C1-029": "", // 29-kun: Mavhum mavzular — Gapirish va yozish
  "ru-C1-030": "", // 30-kun: Oylik yakuniy test — C1 (1-oy)

  // --- C1 · 2-oy ---
  "ru-C1-031": "", // 1-kun: Esse yozish — Grammatika
  "ru-C1-032": "", // 2-kun: Esse yozish — Lug'at (Vocabulary)
  "ru-C1-033": "", // 3-kun: Esse yozish — Tinglab tushunish (Listening)
  "ru-C1-034": "", // 4-kun: Esse yozish — O'qish (Reading)
  "ru-C1-035": "", // 5-kun: Esse yozish — Gapirish va yozish
  "ru-C1-036": "", // 6-kun: Esse yozish — Takrorlash
  "ru-C1-037": "", // 7-kun: Bahs va ishontirish — Grammatika
  "ru-C1-038": "", // 8-kun: Bahs va ishontirish — Lug'at (Vocabulary)
  "ru-C1-039": "", // 9-kun: Bahs va ishontirish — Tinglab tushunish (Listening)
  "ru-C1-040": "", // 10-kun: Bahs va ishontirish — O'qish (Reading)
  "ru-C1-041": "", // 11-kun: Bahs va ishontirish — Gapirish va yozish
  "ru-C1-042": "", // 12-kun: Bahs va ishontirish — Takrorlash
  "ru-C1-043": "", // 13-kun: Global muammolar — Grammatika
  "ru-C1-044": "", // 14-kun: Global muammolar — Lug'at (Vocabulary)
  "ru-C1-045": "", // 15-kun: Global muammolar — Tinglab tushunish (Listening)
  "ru-C1-046": "", // 16-kun: Global muammolar — O'qish (Reading)
  "ru-C1-047": "", // 17-kun: Global muammolar — Gapirish va yozish
  "ru-C1-048": "", // 18-kun: Global muammolar — Takrorlash
  "ru-C1-049": "", // 19-kun: Taqdimot qilish — Grammatika
  "ru-C1-050": "", // 20-kun: Taqdimot qilish — Lug'at (Vocabulary)
  "ru-C1-051": "", // 21-kun: Taqdimot qilish — Tinglab tushunish (Listening)
  "ru-C1-052": "", // 22-kun: Taqdimot qilish — O'qish (Reading)
  "ru-C1-053": "", // 23-kun: Taqdimot qilish — Gapirish va yozish
  "ru-C1-054": "", // 24-kun: Taqdimot qilish — Takrorlash
  "ru-C1-055": "", // 25-kun: Matn bog'liqligi va uslub — Grammatika
  "ru-C1-056": "", // 26-kun: Matn bog'liqligi va uslub — Lug'at (Vocabulary)
  "ru-C1-057": "", // 27-kun: Matn bog'liqligi va uslub — Tinglab tushunish (Listening)
  "ru-C1-058": "", // 28-kun: Matn bog'liqligi va uslub — O'qish (Reading)
  "ru-C1-059": "", // 29-kun: Matn bog'liqligi va uslub — Gapirish va yozish
  "ru-C1-060": "", // 30-kun: Oylik yakuniy test — C1 (2-oy)

  // --- C2 · 1-oy ---
  "ru-C2-001": "", // 1-kun: Grammatik nozikliklar — Grammatika
  "ru-C2-002": "", // 2-kun: Grammatik nozikliklar — Lug'at (Vocabulary)
  "ru-C2-003": "", // 3-kun: Grammatik nozikliklar — Tinglab tushunish (Listening)
  "ru-C2-004": "", // 4-kun: Grammatik nozikliklar — O'qish (Reading)
  "ru-C2-005": "", // 5-kun: Grammatik nozikliklar — Gapirish va yozish
  "ru-C2-006": "", // 6-kun: Grammatik nozikliklar — Takrorlash
  "ru-C2-007": "", // 7-kun: Badiiy matn tahlili — Grammatika
  "ru-C2-008": "", // 8-kun: Badiiy matn tahlili — Lug'at (Vocabulary)
  "ru-C2-009": "", // 9-kun: Badiiy matn tahlili — Tinglab tushunish (Listening)
  "ru-C2-010": "", // 10-kun: Badiiy matn tahlili — O'qish (Reading)
  "ru-C2-011": "", // 11-kun: Badiiy matn tahlili — Gapirish va yozish
  "ru-C2-012": "", // 12-kun: Badiiy matn tahlili — Takrorlash
  "ru-C2-013": "", // 13-kun: Nutq registri va ohangi — Grammatika
  "ru-C2-014": "", // 14-kun: Nutq registri va ohangi — Lug'at (Vocabulary)
  "ru-C2-015": "", // 15-kun: Nutq registri va ohangi — Tinglab tushunish (Listening)
  "ru-C2-016": "", // 16-kun: Nutq registri va ohangi — O'qish (Reading)
  "ru-C2-017": "", // 17-kun: Nutq registri va ohangi — Gapirish va yozish
  "ru-C2-018": "", // 18-kun: Nutq registri va ohangi — Takrorlash
  "ru-C2-019": "", // 19-kun: Aniq lug'at tanlash — Grammatika
  "ru-C2-020": "", // 20-kun: Aniq lug'at tanlash — Lug'at (Vocabulary)
  "ru-C2-021": "", // 21-kun: Aniq lug'at tanlash — Tinglab tushunish (Listening)
  "ru-C2-022": "", // 22-kun: Aniq lug'at tanlash — O'qish (Reading)
  "ru-C2-023": "", // 23-kun: Aniq lug'at tanlash — Gapirish va yozish
  "ru-C2-024": "", // 24-kun: Aniq lug'at tanlash — Takrorlash
  "ru-C2-025": "", // 25-kun: Tanqidiy tahlil — Grammatika
  "ru-C2-026": "", // 26-kun: Tanqidiy tahlil — Lug'at (Vocabulary)
  "ru-C2-027": "", // 27-kun: Tanqidiy tahlil — Tinglab tushunish (Listening)
  "ru-C2-028": "", // 28-kun: Tanqidiy tahlil — O'qish (Reading)
  "ru-C2-029": "", // 29-kun: Tanqidiy tahlil — Gapirish va yozish
  "ru-C2-030": "", // 30-kun: Oylik yakuniy test — C2 (1-oy)

  // --- C2 · 2-oy ---
  "ru-C2-031": "", // 1-kun: Tarjima va parafraz — Grammatika
  "ru-C2-032": "", // 2-kun: Tarjima va parafraz — Lug'at (Vocabulary)
  "ru-C2-033": "", // 3-kun: Tarjima va parafraz — Tinglab tushunish (Listening)
  "ru-C2-034": "", // 4-kun: Tarjima va parafraz — O'qish (Reading)
  "ru-C2-035": "", // 5-kun: Tarjima va parafraz — Gapirish va yozish
  "ru-C2-036": "", // 6-kun: Tarjima va parafraz — Takrorlash
  "ru-C2-037": "", // 7-kun: Notiqlik san'ati — Grammatika
  "ru-C2-038": "", // 8-kun: Notiqlik san'ati — Lug'at (Vocabulary)
  "ru-C2-039": "", // 9-kun: Notiqlik san'ati — Tinglab tushunish (Listening)
  "ru-C2-040": "", // 10-kun: Notiqlik san'ati — O'qish (Reading)
  "ru-C2-041": "", // 11-kun: Notiqlik san'ati — Gapirish va yozish
  "ru-C2-042": "", // 12-kun: Notiqlik san'ati — Takrorlash
  "ru-C2-043": "", // 13-kun: Ilmiy yozuv — Grammatika
  "ru-C2-044": "", // 14-kun: Ilmiy yozuv — Lug'at (Vocabulary)
  "ru-C2-045": "", // 15-kun: Ilmiy yozuv — Tinglab tushunish (Listening)
  "ru-C2-046": "", // 16-kun: Ilmiy yozuv — O'qish (Reading)
  "ru-C2-047": "", // 17-kun: Ilmiy yozuv — Gapirish va yozish
  "ru-C2-048": "", // 18-kun: Ilmiy yozuv — Takrorlash
  "ru-C2-049": "", // 19-kun: Hazil va madaniy nozikliklar — Grammatika
  "ru-C2-050": "", // 20-kun: Hazil va madaniy nozikliklar — Lug'at (Vocabulary)
  "ru-C2-051": "", // 21-kun: Hazil va madaniy nozikliklar — Tinglab tushunish (Listening)
  "ru-C2-052": "", // 22-kun: Hazil va madaniy nozikliklar — O'qish (Reading)
  "ru-C2-053": "", // 23-kun: Hazil va madaniy nozikliklar — Gapirish va yozish
  "ru-C2-054": "", // 24-kun: Hazil va madaniy nozikliklar — Takrorlash
  "ru-C2-055": "", // 25-kun: Yakuniy tayyorgarlik (ТРКИ) — Grammatika
  "ru-C2-056": "", // 26-kun: Yakuniy tayyorgarlik (ТРКИ) — Lug'at (Vocabulary)
  "ru-C2-057": "", // 27-kun: Yakuniy tayyorgarlik (ТРКИ) — Tinglab tushunish (Listening)
  "ru-C2-058": "", // 28-kun: Yakuniy tayyorgarlik (ТРКИ) — O'qish (Reading)
  "ru-C2-059": "", // 29-kun: Yakuniy tayyorgarlik (ТРКИ) — Gapirish va yozish
  "ru-C2-060": "", // 30-kun: Oylik yakuniy test — C2 (2-oy)

  /* ======== IT (umumiy, 7 oy) ======== */

  // --- 1-oy: Kompyuter savodxonligi ---
  "it-M1-001": "", // 1-kun: Kompyuter tuzilishi (hardware) — nazariya
  "it-M1-002": "", // 2-kun: Kompyuter tuzilishi (hardware) — amaliyot
  "it-M1-003": "", // 3-kun: Protsessor, xotira va saqlash qurilmalari — nazariya
  "it-M1-004": "", // 4-kun: Protsessor, xotira va saqlash qurilmalari — amaliyot
  "it-M1-005": "", // 5-kun: Operatsion tizimlar (Windows / Linux) — nazariya
  "it-M1-006": "", // 6-kun: Operatsion tizimlar (Windows / Linux) — amaliyot
  "it-M1-007": "", // 7-kun: Fayl va papkalar bilan ishlash — nazariya
  "it-M1-008": "", // 8-kun: Fayl va papkalar bilan ishlash — amaliyot
  "it-M1-009": "", // 9-kun: Klaviatura va tez yozish — nazariya
  "it-M1-010": "", // 10-kun: Klaviatura va tez yozish — amaliyot
  "it-M1-011": "", // 11-kun: Dastur o'rnatish va yangilash — nazariya
  "it-M1-012": "", // 12-kun: Dastur o'rnatish va yangilash — amaliyot
  "it-M1-013": "", // 13-kun: Internet va brauzerlar — nazariya
  "it-M1-014": "", // 14-kun: Internet va brauzerlar — amaliyot
  "it-M1-015": "", // 15-kun: Qidiruv va ma'lumot topish — nazariya
  "it-M1-016": "", // 16-kun: Qidiruv va ma'lumot topish — amaliyot
  "it-M1-017": "", // 17-kun: Elektron pochta — nazariya
  "it-M1-018": "", // 18-kun: Elektron pochta — amaliyot
  "it-M1-019": "", // 19-kun: Bulutli xizmatlar (Drive, Docs) — nazariya
  "it-M1-020": "", // 20-kun: Bulutli xizmatlar (Drive, Docs) — amaliyot
  "it-M1-021": "", // 21-kun: Ofis: matn muharriri — nazariya
  "it-M1-022": "", // 22-kun: Ofis: matn muharriri — amaliyot
  "it-M1-023": "", // 23-kun: Ofis: jadvallar — nazariya
  "it-M1-024": "", // 24-kun: Ofis: jadvallar — amaliyot
  "it-M1-025": "", // 25-kun: Ofis: taqdimotlar — nazariya
  "it-M1-026": "", // 26-kun: Ofis: taqdimotlar — amaliyot
  "it-M1-027": "", // 27-kun: Periferiya va nosozliklarni bartaraf etish — nazariya
  "it-M1-028": "", // 28-kun: Periferiya va nosozliklarni bartaraf etish — amaliyot
  "it-M1-029": "", // 29-kun: Raqamli xavfsizlik asoslari — nazariya
  "it-M1-030": "", // 30-kun: Oy yakuni: takrorlash va mini-loyiha

  // --- 2-oy: Kompyuter fanlari asoslari va mantiq ---
  "it-M2-001": "", // 1-kun: Algoritm nima — nazariya
  "it-M2-002": "", // 2-kun: Algoritm nima — amaliyot
  "it-M2-003": "", // 3-kun: Blok-sxemalar — nazariya
  "it-M2-004": "", // 4-kun: Blok-sxemalar — amaliyot
  "it-M2-005": "", // 5-kun: Sanoq sistemalari (ikkilik, o'n oltilik) — nazariya
  "it-M2-006": "", // 6-kun: Sanoq sistemalari (ikkilik, o'n oltilik) — amaliyot
  "it-M2-007": "", // 7-kun: Ma'lumot turlari — nazariya
  "it-M2-008": "", // 8-kun: Ma'lumot turlari — amaliyot
  "it-M2-009": "", // 9-kun: Mantiq va shartlar — nazariya
  "it-M2-010": "", // 10-kun: Mantiq va shartlar — amaliyot
  "it-M2-011": "", // 11-kun: Takrorlash (sikl) g'oyasi — nazariya
  "it-M2-012": "", // 12-kun: Takrorlash (sikl) g'oyasi — amaliyot
  "it-M2-013": "", // 13-kun: Muammoni bo'laklarga ajratish — nazariya
  "it-M2-014": "", // 14-kun: Muammoni bo'laklarga ajratish — amaliyot
  "it-M2-015": "", // 15-kun: Psevdokod — nazariya
  "it-M2-016": "", // 16-kun: Psevdokod — amaliyot
  "it-M2-017": "", // 17-kun: Ma'lumotlar tuzilmalari tushunchasi — nazariya
  "it-M2-018": "", // 18-kun: Ma'lumotlar tuzilmalari tushunchasi — amaliyot
  "it-M2-019": "", // 19-kun: Kompyuter tarmoqlari asoslari — nazariya
  "it-M2-020": "", // 20-kun: Kompyuter tarmoqlari asoslari — amaliyot
  "it-M2-021": "", // 21-kun: IP, DNS va HTTP — nazariya
  "it-M2-022": "", // 22-kun: IP, DNS va HTTP — amaliyot
  "it-M2-023": "", // 23-kun: Veb qanday ishlaydi — nazariya
  "it-M2-024": "", // 24-kun: Veb qanday ishlaydi — amaliyot
  "it-M2-025": "", // 25-kun: Dasturlash tillari turlari — nazariya
  "it-M2-026": "", // 26-kun: Dasturlash tillari turlari — amaliyot
  "it-M2-027": "", // 27-kun: Terminal (komanda qatori) — nazariya
  "it-M2-028": "", // 28-kun: Terminal (komanda qatori) — amaliyot
  "it-M2-029": "", // 29-kun: Versiyalarni boshqarish (Git) tushunchasi — nazariya
  "it-M2-030": "", // 30-kun: Oy yakuni: takrorlash va mini-loyiha

  // --- 3-oy: Dasturlash asoslari (Python) ---
  "it-M3-001": "", // 1-kun: Python o'rnatish va birinchi dastur — nazariya
  "it-M3-002": "", // 2-kun: Python o'rnatish va birinchi dastur — amaliyot
  "it-M3-003": "", // 3-kun: O'zgaruvchilar — nazariya
  "it-M3-004": "", // 4-kun: O'zgaruvchilar — amaliyot
  "it-M3-005": "", // 5-kun: Sonlar va matnlar — nazariya
  "it-M3-006": "", // 6-kun: Sonlar va matnlar — amaliyot
  "it-M3-007": "", // 7-kun: Kiritish va chiqarish — nazariya
  "it-M3-008": "", // 8-kun: Kiritish va chiqarish — amaliyot
  "it-M3-009": "", // 9-kun: Shartli operatorlar — nazariya
  "it-M3-010": "", // 10-kun: Shartli operatorlar — amaliyot
  "it-M3-011": "", // 11-kun: Sikllar (for, while) — nazariya
  "it-M3-012": "", // 12-kun: Sikllar (for, while) — amaliyot
  "it-M3-013": "", // 13-kun: Ro'yxatlar — nazariya
  "it-M3-014": "", // 14-kun: Ro'yxatlar — amaliyot
  "it-M3-015": "", // 15-kun: Lug'atlar va to'plamlar — nazariya
  "it-M3-016": "", // 16-kun: Lug'atlar va to'plamlar — amaliyot
  "it-M3-017": "", // 17-kun: Funksiyalar — nazariya
  "it-M3-018": "", // 18-kun: Funksiyalar — amaliyot
  "it-M3-019": "", // 19-kun: Modullar va kutubxonalar — nazariya
  "it-M3-020": "", // 20-kun: Modullar va kutubxonalar — amaliyot
  "it-M3-021": "", // 21-kun: Fayllar bilan ishlash — nazariya
  "it-M3-022": "", // 22-kun: Fayllar bilan ishlash — amaliyot
  "it-M3-023": "", // 23-kun: Xatolar va debugging — nazariya
  "it-M3-024": "", // 24-kun: Xatolar va debugging — amaliyot
  "it-M3-025": "", // 25-kun: OOP ga kirish — nazariya
  "it-M3-026": "", // 26-kun: OOP ga kirish — amaliyot
  "it-M3-027": "", // 27-kun: Mini-loyiha: kalkulyator — nazariya
  "it-M3-028": "", // 28-kun: Mini-loyiha: kalkulyator — amaliyot
  "it-M3-029": "", // 29-kun: Mini-loyiha: oddiy o'yin — nazariya
  "it-M3-030": "", // 30-kun: Oy yakuni: takrorlash va mini-loyiha

  // --- 4-oy: Veb-dasturlash (frontend asoslari) ---
  "it-M4-001": "", // 1-kun: HTML asoslari — nazariya
  "it-M4-002": "", // 2-kun: HTML asoslari — amaliyot
  "it-M4-003": "", // 3-kun: CSS asoslari — nazariya
  "it-M4-004": "", // 4-kun: CSS asoslari — amaliyot
  "it-M4-005": "", // 5-kun: Layout: Flexbox va Grid — nazariya
  "it-M4-006": "", // 6-kun: Layout: Flexbox va Grid — amaliyot
  "it-M4-007": "", // 7-kun: Responsive (moslashuvchan) dizayn — nazariya
  "it-M4-008": "", // 8-kun: Responsive (moslashuvchan) dizayn — amaliyot
  "it-M4-009": "", // 9-kun: Formalar — nazariya
  "it-M4-010": "", // 10-kun: Formalar — amaliyot
  "it-M4-011": "", // 11-kun: JavaScript asoslari — nazariya
  "it-M4-012": "", // 12-kun: JavaScript asoslari — amaliyot
  "it-M4-013": "", // 13-kun: DOM bilan ishlash — nazariya
  "it-M4-014": "", // 14-kun: DOM bilan ishlash — amaliyot
  "it-M4-015": "", // 15-kun: Hodisalar (events) — nazariya
  "it-M4-016": "", // 16-kun: Hodisalar (events) — amaliyot
  "it-M4-017": "", // 17-kun: Fetch va API — nazariya
  "it-M4-018": "", // 18-kun: Fetch va API — amaliyot
  "it-M4-019": "", // 19-kun: JSON — nazariya
  "it-M4-020": "", // 20-kun: JSON — amaliyot
  "it-M4-021": "", // 21-kun: Veb-sayt loyihasi — nazariya
  "it-M4-022": "", // 22-kun: Veb-sayt loyihasi — amaliyot
  "it-M4-023": "", // 23-kun: Accessibility (qulaylik) — nazariya
  "it-M4-024": "", // 24-kun: Accessibility (qulaylik) — amaliyot
  "it-M4-025": "", // 25-kun: Brauzer DevTools — nazariya
  "it-M4-026": "", // 26-kun: Brauzer DevTools — amaliyot
  "it-M4-027": "", // 27-kun: Hosting va joylashtirish — nazariya
  "it-M4-028": "", // 28-kun: Hosting va joylashtirish — amaliyot
  "it-M4-029": "", // 29-kun: Portfolio sayt — nazariya
  "it-M4-030": "", // 30-kun: Oy yakuni: takrorlash va mini-loyiha

  // --- 5-oy: Backend va ma'lumotlar bazasi ---
  "it-M5-001": "", // 1-kun: Server nima — nazariya
  "it-M5-002": "", // 2-kun: Server nima — amaliyot
  "it-M5-003": "", // 3-kun: Flask ga kirish — nazariya
  "it-M5-004": "", // 4-kun: Flask ga kirish — amaliyot
  "it-M5-005": "", // 5-kun: Routing — nazariya
  "it-M5-006": "", // 6-kun: Routing — amaliyot
  "it-M5-007": "", // 7-kun: REST API — nazariya
  "it-M5-008": "", // 8-kun: REST API — amaliyot
  "it-M5-009": "", // 9-kun: Autentifikatsiya asoslari — nazariya
  "it-M5-010": "", // 10-kun: Autentifikatsiya asoslari — amaliyot
  "it-M5-011": "", // 11-kun: SQL ga kirish — nazariya
  "it-M5-012": "", // 12-kun: SQL ga kirish — amaliyot
  "it-M5-013": "", // 13-kun: SELECT va INSERT — nazariya
  "it-M5-014": "", // 14-kun: SELECT va INSERT — amaliyot
  "it-M5-015": "", // 15-kun: Jadvallar va bog'lanishlar — nazariya
  "it-M5-016": "", // 16-kun: Jadvallar va bog'lanishlar — amaliyot
  "it-M5-017": "", // 17-kun: SQLite amaliyoti — nazariya
  "it-M5-018": "", // 18-kun: SQLite amaliyoti — amaliyot
  "it-M5-019": "", // 19-kun: ORM tushunchasi — nazariya
  "it-M5-020": "", // 20-kun: ORM tushunchasi — amaliyot
  "it-M5-021": "", // 21-kun: Git va GitHub amaliyoti — nazariya
  "it-M5-022": "", // 22-kun: Git va GitHub amaliyoti — amaliyot
  "it-M5-023": "", // 23-kun: Testlash asoslari — nazariya
  "it-M5-024": "", // 24-kun: Testlash asoslari — amaliyot
  "it-M5-025": "", // 25-kun: Deployment (VPS) — nazariya
  "it-M5-026": "", // 26-kun: Deployment (VPS) — amaliyot
  "it-M5-027": "", // 27-kun: Maxfiy kalitlar va sozlamalar — nazariya
  "it-M5-028": "", // 28-kun: Maxfiy kalitlar va sozlamalar — amaliyot
  "it-M5-029": "", // 29-kun: Full-stack mini loyiha — nazariya
  "it-M5-030": "", // 30-kun: Oy yakuni: takrorlash va mini-loyiha

  // --- 6-oy: Ma'lumotlar, sun'iy intellekt va xavfsizlik ---
  "it-M6-001": "", // 1-kun: Ma'lumot bilan ishlash — nazariya
  "it-M6-002": "", // 2-kun: Ma'lumot bilan ishlash — amaliyot
  "it-M6-003": "", // 3-kun: Jadvallar: ilg'or imkoniyatlar — nazariya
  "it-M6-004": "", // 4-kun: Jadvallar: ilg'or imkoniyatlar — amaliyot
  "it-M6-005": "", // 5-kun: Python pandas ga kirish — nazariya
  "it-M6-006": "", // 6-kun: Python pandas ga kirish — amaliyot
  "it-M6-007": "", // 7-kun: Vizualizatsiya — nazariya
  "it-M6-008": "", // 8-kun: Vizualizatsiya — amaliyot
  "it-M6-009": "", // 9-kun: Statistika asoslari — nazariya
  "it-M6-010": "", // 10-kun: Statistika asoslari — amaliyot
  "it-M6-011": "", // 11-kun: Sun'iy intellekt nima — nazariya
  "it-M6-012": "", // 12-kun: Sun'iy intellekt nima — amaliyot
  "it-M6-013": "", // 13-kun: Mashinaviy o'rganish tushunchasi — nazariya
  "it-M6-014": "", // 14-kun: Mashinaviy o'rganish tushunchasi — amaliyot
  "it-M6-015": "", // 15-kun: AI vositalari va prompt yozish — nazariya
  "it-M6-016": "", // 16-kun: AI vositalari va prompt yozish — amaliyot
  "it-M6-017": "", // 17-kun: Kiberxavfsizlik asoslari — nazariya
  "it-M6-018": "", // 18-kun: Kiberxavfsizlik asoslari — amaliyot
  "it-M6-019": "", // 19-kun: Parollar va 2-bosqichli himoya — nazariya
  "it-M6-020": "", // 20-kun: Parollar va 2-bosqichli himoya — amaliyot
  "it-M6-021": "", // 21-kun: Fishing va firibgarlik — nazariya
  "it-M6-022": "", // 22-kun: Fishing va firibgarlik — amaliyot
  "it-M6-023": "", // 23-kun: Shifrlash tushunchasi — nazariya
  "it-M6-024": "", // 24-kun: Shifrlash tushunchasi — amaliyot
  "it-M6-025": "", // 25-kun: Bulutli texnologiyalar — nazariya
  "it-M6-026": "", // 26-kun: Bulutli texnologiyalar — amaliyot
  "it-M6-027": "", // 27-kun: Konteynerlar (Docker) tushunchasi — nazariya
  "it-M6-028": "", // 28-kun: Konteynerlar (Docker) tushunchasi — amaliyot
  "it-M6-029": "", // 29-kun: Linux buyruqlari — nazariya
  "it-M6-030": "", // 30-kun: Oy yakuni: takrorlash va mini-loyiha

  // --- 7-oy: Amaliyot va karyera ---
  "it-M7-001": "", // 1-kun: Loyihani rejalashtirish — nazariya
  "it-M7-002": "", // 2-kun: Loyihani rejalashtirish — amaliyot
  "it-M7-003": "", // 3-kun: Agile va Scrum — nazariya
  "it-M7-004": "", // 4-kun: Agile va Scrum — amaliyot
  "it-M7-005": "", // 5-kun: Kod sifati va code review — nazariya
  "it-M7-006": "", // 6-kun: Kod sifati va code review — amaliyot
  "it-M7-007": "", // 7-kun: Hujjatlashtirish — nazariya
  "it-M7-008": "", // 8-kun: Hujjatlashtirish — amaliyot
  "it-M7-009": "", // 9-kun: Yakuniy loyiha: g'oya — nazariya
  "it-M7-010": "", // 10-kun: Yakuniy loyiha: g'oya — amaliyot
  "it-M7-011": "", // 11-kun: Yakuniy loyiha: dizayn — nazariya
  "it-M7-012": "", // 12-kun: Yakuniy loyiha: dizayn — amaliyot
  "it-M7-013": "", // 13-kun: Yakuniy loyiha: yozish — nazariya
  "it-M7-014": "", // 14-kun: Yakuniy loyiha: yozish — amaliyot
  "it-M7-015": "", // 15-kun: Yakuniy loyiha: sinash — nazariya
  "it-M7-016": "", // 16-kun: Yakuniy loyiha: sinash — amaliyot
  "it-M7-017": "", // 17-kun: Portfolio tayyorlash — nazariya
  "it-M7-018": "", // 18-kun: Portfolio tayyorlash — amaliyot
  "it-M7-019": "", // 19-kun: GitHub profil — nazariya
  "it-M7-020": "", // 20-kun: GitHub profil — amaliyot
  "it-M7-021": "", // 21-kun: CV va LinkedIn — nazariya
  "it-M7-022": "", // 22-kun: CV va LinkedIn — amaliyot
  "it-M7-023": "", // 23-kun: Intervyu savollari — nazariya
  "it-M7-024": "", // 24-kun: Intervyu savollari — amaliyot
  "it-M7-025": "", // 25-kun: Frilans va ish topish — nazariya
  "it-M7-026": "", // 26-kun: Frilans va ish topish — amaliyot
  "it-M7-027": "", // 27-kun: Keyingi yo'nalishni tanlash (frontend, backend, data, DevOps) — nazariya
  "it-M7-028": "", // 28-kun: Keyingi yo'nalishni tanlash (frontend, backend, data, DevOps) — amaliyot
  "it-M7-029": "", // 29-kun: Yakuniy taqdimot — nazariya
  "it-M7-030": "", // 30-kun: Oy yakuni: takrorlash va mini-loyiha
};

// Uy vazifalari (video oxirida beriladi). Misol: "en-A1-001": "Shu mavzu bo'yicha 5 ta gap yozing."
window.HOMEWORK = {
};

window.videoFor = key => (window.VIDEOS && VIDEOS[key]) || '';
