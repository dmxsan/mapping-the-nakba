import type { HistoricalEvent } from '@/types'

export const events: HistoricalEvent[] = [
  {
    id: 'nakba-1948',
    title: 'Nakba (The Catastrophe)',
    titleAr: 'النكبة',
    dateType: 'period',
    startDate: '1947-11-29',
    endDate: '1949-07-20',
    description: 'During the 1948 war, Zionist forces and later Israeli forces expelled Palestinians from many communities across Mandatory Palestine. Others fled the fighting or fear of attack. Al-Aref estimated about 13,000 Palestinian deaths, and the Palestinian Central Bureau of Statistics reported 15,000. The timeline runs from the UN partition vote to the last 1949 armistice and includes the Deir Yassin massacre on April 9, 1948.',
    coordinates: [31.65, 34.95],
    casualties: '13,000–15,000 Palestinian deaths (published estimates)',
    refugeesCreated: '700,000–800,000 refugees',
    villagesDestroyed: '418 villages (Khalidi) · 531 localities (Abu Sitta)',
    location: 'Mandatory Palestine',
    sources: [
      { name: 'PalQuest — Al-Aref death estimate', url: 'https://palquest.org/en/places/Appendices' },
      { name: 'PCBS — Nakba estimates, p. 1', url: 'https://www.pcbs.gov.ps/portals/_pcbs/PressRelease/Press_En_Nakba2015E.pdf#page=1' },
      { name: 'Palestine Land Society — Locality counts and criteria', url: 'https://www.plands.org/en/books-reports/books/palestine-right-of-return/compilation-of-the-depopulated-villages-list' },
      { name: 'PalQuest — Deir Yassin massacre', url: 'https://palquest.org/en/highlight/21194/deir-yasin-massacre-9-april-1948' },
      { name: 'UN — Israel–Syria armistice map and date', url: 'https://www.un.org/unispal/document/auto-insert-183273/' },
      { name: 'UN Resolution 181 (1947)', url: 'https://digitallibrary.un.org/record/210008' },
      { name: 'UN Resolution 194 (1948)', url: 'https://digitallibrary.un.org/record/210025' },
      { name: 'Palestine Open Maps', url: 'https://palopenmaps.org/en' }
    ]
  },
  {
    id: 'six-day-war-1967',
    title: 'Six-Day War (Al-Naksa)',
    titleAr: 'حرب 1967 (النكسة)',
    dateType: 'period',
    startDate: '1967-06-05',
    endDate: '1967-06-10',
    description: 'Israel occupied the West Bank, including East Jerusalem, the Gaza Strip, Sinai and the Golan Heights. Published Arab death estimates differ: CSIS lists 4,296, while a U.S. congressional record cites 15,000. A separate Palestinian civilian death toll remains unverified.',
    coordinates: [31.9522, 35.2332],
    casualties: 'Palestinian civilian death toll unverified',
    refugeesCreated: '~325,000 Palestinians sought refuge in neighboring states',
    location: 'West Bank, Gaza, Golan Heights & Sinai',
    sources: [
      { name: 'U.S. Office of the Historian — Dates and territories', url: 'https://history.state.gov/milestones/1961-1968/arab-israeli-war-1967' },
      { name: 'CSIS — 1967 war death estimates, Table Eight', url: 'https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/951219perilousprospects.pdf#page=153' },
      { name: 'U.S. Congressional Record — Arab death estimate', url: 'https://www.govinfo.gov/content/pkg/GPO-CRECB-1970-pt15/pdf/GPO-CRECB-1970-pt15-2-2.pdf#page=14' },
      { name: 'UN archive — 1967 Palestinian refugee estimate', url: 'https://www.un.org/unispal/en/document/auto-insert-180476' },
      { name: 'UN SCR 242 (1967)', url: 'https://digitallibrary.un.org/record/90717' },
      { name: 'UN SCR 338 (1973, reaffirming SCR 242)', url: 'https://digitallibrary.un.org/record/93466' },
      { name: 'UN OCHA OPT — 50 Years of Occupation: Facts & Figures', url: 'https://www.ochaopt.org/content/humanitarian-facts-and-figures' }
    ]
  },
  {
    id: 'first-intifada-1987',
    title: 'First Intifada',
    titleAr: 'الانتفاضة الأولى',
    dateType: 'period',
    startDate: '1987-12-09',
    endDate: '1993-09-13',
    description: 'The Palestinian uprising began in Jabalia and spread across Gaza and the West Bank, including East Jerusalem. B\'Tselem records 1,124 Palestinians killed there by Israeli forces or civilians, plus 38 in Israel. It also records 160 Israelis killed by Palestinians across both areas.',
    coordinates: [31.5372, 34.4964],
    casualties: '1,124 Palestinians killed in the occupied Palestinian territory (B’Tselem)',
    location: 'Gaza Strip, West Bank & East Jerusalem',
    sources: [
      { name: "B'Tselem — Fatalities Before Oslo I (Table 1)", url: 'https://www.btselem.org/sites/default/files/publications/199905_oslo_befor_and_after_eng.pdf#page=9' },
      { name: "B'Tselem — First Intifada Statistics", url: 'https://www.btselem.org/statistics/first_intifada_tables' },
      { name: 'UN SCR 605 (1987, Protection of Palestinian Civilians)', url: 'https://digitallibrary.un.org/record/151623' }
    ]
  },
  {
    id: 'oslo-accords-1993',
    title: 'Oslo I Accord',
    titleAr: 'اتفاق أوسلو الأول',
    dateType: 'specific',
    startDate: '1993-09-13',
    description: 'The PLO and Israel signed the Declaration of Principles in Washington, D.C., establishing a framework for interim Palestinian self-government. The Gaza Strip and Jericho were the first areas designated for withdrawal.',
    coordinates: [31.912, 35.215], // Al-Muqata'a / Al-Bireh
    location: 'Signed in Washington, D.C. · Initial withdrawal in Gaza and Jericho',
    sources: [
      { name: 'Signed Declaration of Principles, p. 18', url: 'https://peacemaker.un.org/sites/default/files/document/files/2024/05/il20ps930913declarationprinciplesnterimself-government28oslo20accords29.pdf#page=18' },
      { name: 'UN — 1994 Gaza–Jericho Agreement, Articles I–III', url: 'https://www.un.org/unispal/en/document/auto-insert-193676' },
      { name: 'Oslo I Accord (A/48/486-S/26560)', url: 'https://digitallibrary.un.org/record/174951' },
      { name: 'PLO–Israel Mutual Recognition Letters', url: 'https://www.un.org/unispal/en/document/auto-insert-183553' }
    ]
  },
  {
    id: 'oslo-ii-1995',
    title: 'Oslo II Accord (Areas A, B & C)',
    titleAr: 'اتفاق أوسلو الثاني (أ، ب، ج)',
    dateType: 'specific',
    startDate: '1995-09-28',
    description: 'Concluded in Taba and signed in Washington, D.C., the agreement defined Areas A, B and C in the West Bank. OCHA’s 2022 overview shows the later distribution at about 18% Area A, 22% Area B and over 60% Area C.',
    coordinates: [31.98, 35.28],
    location: 'West Bank (Areas A, B & C) & Gaza Strip',
    sources: [
      { name: 'Signed Interim Agreement, p. 31', url: 'https://peacemaker.un.org/sites/default/files/document/files/2024/05/il20ps950928interimagreementwestbankgazastrip28osloii29.pdf#page=31' },
      { name: 'OCHA — Later West Bank area shares, p. 9', url: 'https://www.ochaopt.org/sites/default/files/HNO_2022.pdf#page=9' },
      { name: 'Oslo II Interim Agreement (UNISPAL, 1995)', url: 'https://www.un.org/unispal/en/document/auto-insert-185434' },
      { name: "B'Tselem — Area C", url: 'https://www.btselem.org/topic/area_c' },
      { name: 'UN OCHA OPT — Area C', url: 'https://www.ochaopt.org/content/area-c' }
    ]
  },
  {
    id: 'second-intifada-2000',
    title: 'Second Intifada',
    titleAr: 'انتفاضة الأقصى',
    dateType: 'period',
    startDate: '2000-09-28',
    endDate: '2005-02-08',
    description: 'The Palestinian uprising followed Ariel Sharon’s visit to Al-Aqsa. The timeline ends at the February 2005 Sharm el-Sheikh summit. B\'Tselem records 3,256 Palestinians killed by Israeli forces or civilians and 958 Israelis killed by Palestinians across the occupied territory and Israel.',
    coordinates: [31.7762, 35.2358], // Al-Aqsa
    casualties: '3,256 Palestinians killed (B’Tselem)',
    location: 'West Bank (including East Jerusalem), Gaza Strip & Israel',
    sources: [
      { name: "B'Tselem — Fatalities by Incident Date (Before Cast Lead)", url: 'https://statistics.btselem.org/en/stats/before-cast-lead/by-date-of-incident/israel-civ-by-pal/occupied-territories' },
      { name: 'UN OCHA Fatalities Since 2000 (2007 Report)', url: 'https://www.ochaopt.org/content/israeli-palestinian-fatalities-2000-key-trends-august-2007' },
      { name: 'Human Rights Watch — Israel/Palestine Portal', url: 'https://www.hrw.org/middle-east/north-africa/israel/palestine' }
    ]
  },
  {
    id: 'separation-wall-2002',
    title: 'Israel’s Separation Wall in the Occupied West Bank',
    titleAr: 'جدار الفصل العنصري',
    dateType: 'period',
    startDate: '2002-06-16',
    endDate: 'present',
    description: 'Israel began building the separation wall in June 2002. OCHA reported in April 2026 that 64% of the planned 712 km route had been built and that 85% of the planned route lay inside the occupied West Bank. In 2004, the ICJ found that Israel’s construction of the wall in occupied Palestinian territory, including in and around East Jerusalem, and the rules governing it violated international law.',
    coordinates: [32.192, 34.985],
    location: 'West Bank & East Jerusalem',
    sources: [
      { name: 'UNRWA — First construction phase', url: 'https://www.un.org/unispal/en/document/auto-insert-198529' },
      { name: 'OCHA — Route and construction status, April 2026', url: 'https://www.ochaopt.org/content/movement-and-access-west-bank-april-2026' },
      { name: 'ICJ Legal Consequences of the Construction of a Wall (2004)', url: 'https://www.icj-cij.org/case/131' },
      { name: "B'Tselem — The Separation Barrier", url: 'https://www.btselem.org/separation_barrier' }
    ]
  },
  {
    id: 'gaza-disengagement-2005',
    title: 'Israeli Withdrawal from Gaza and Four Northern West Bank Settlements',
    titleAr: 'خطة فك الارتباط عن غزة',
    dateType: 'period',
    startDate: '2005-08-15',
    endDate: '2005-09-20',
    description: 'In 2005, Israel removed about 8,500 settlers from 21 settlements in Gaza and four in the northern West Bank. Israeli troops completed their withdrawal from Gaza on September 12 and from the four West Bank sites on September 20. The ICJ later found that Israel continued to exercise key authority over Gaza’s land, sea and air borders.',
    coordinates: [31.35, 34.30], // Khan Younis
    casualties: undefined,
    refugeesCreated: undefined,
    villagesDestroyed: undefined,
    location: 'Gaza Strip & Northern West Bank',
    sources: [
      { name: 'UNRWA — Gaza military withdrawal, September 12', url: 'https://www.un.org/unispal/en/document/auto-insert-209676' },
      { name: 'UN A/60/35 — Settlement evacuations and West Bank withdrawal, para. 21', url: 'https://digitallibrary.un.org/record/559913/files/A_60_35-EN.pdf#page=12' },
      { name: 'ICJ — Continuing authority over Gaza, paras. 92–94', url: 'https://icj-web.leman.un-icc.cloud/sites/default/files/case-related/186/186-20240719-adv-01-00-en.pdf#page=33' },
      { name: "B'Tselem — Gaza Strip Legal Status Portal", url: 'https://www.btselem.org/topic/gaza_strip' },
      { name: 'Israeli Gov Disengagement Plan', url: 'https://www.gov.il/en/pages/disengagement-plan' },
      { name: 'UN OCHA OPT — Gaza Disengagement SitRep No. 3 (2005)', url: 'https://www.ochaopt.org/content/gaza-disengagement-no-3' }
    ]
  },
  {
    id: 'gaza-blockade-2007',
    title: 'Gaza Blockade',
    titleAr: 'حصار غزة',
    dateType: 'period',
    startDate: '2007-06-16',
    endDate: 'present',
    description: 'Hamas took full control of Gaza by June 15, 2007. Israel closed the border on June 16, with an exception for essential humanitarian imports. Israel’s land, air and sea restrictions and Egypt’s restrictions at Rafah limited movement and access to supplies.',
    coordinates: [31.42, 34.38], // central Gaza Strip
    casualties: undefined,
    villagesDestroyed: undefined,
    location: 'Gaza Strip',
    sources: [
      { name: 'OCHA — June 2007 monitor, p. 1', url: 'https://unispal.un.org/pdfs/HM0607.pdf#page=1' },
      { name: 'UN Yearbook — June 2007 border closure', url: 'https://www.un.org/sites/un2.un.org/files/2021/07/2007EN.pdf#page=79' },
      { name: 'UN OCHA — 15 Years of Blockade (2022)', url: 'https://www.ochaopt.org/content/gaza-strip-humanitarian-impact-15-years-blockade-june-2022' },
      { name: "Human Rights Watch — Open-Air Prison at 15", url: 'https://www.hrw.org/news/2022/06/14/gaza-israels-open-air-prison-15' },
      { name: 'Amnesty International — Gaza Blockade', url: 'https://www.amnesty.org/en/documents/mde15/011/2010/en/' }
    ]
  },
  {
    id: 'operation-cast-lead-2008',
    title: '2008–2009 Gaza War',
    titleAr: 'الحرب على غزة (2008–2009)',
    dateType: 'period',
    startDate: '2008-12-27',
    endDate: '2009-01-18',
    description: 'Operation Cast Lead affected all five Gaza governorates. OCHA’s retrospective records 1,383 Palestinians killed and over 5,300 injured. The UN fact-finding mission reports 13 Israeli deaths, including four soldiers killed by friendly fire.',
    coordinates: [31.52, 34.46],
    casualties: '1,383 Palestinians killed (OCHA)',
    location: 'Gaza Strip',
    sources: [
      { name: 'OCHA — Gaza 2008–2009 conflict retrospective', url: 'https://www.ochaopt.org/content/gaza-2008-2009-conflict-operation-cast-lead' },
      { name: 'UN fact-finding report — dates and Israeli deaths, paras. 29–31', url: 'https://digitallibrary.un.org/record/666096/files/A_HRC_12_48-EN.pdf#page=17' },
      { name: 'UN Goldstone Report (A/HRC/12/48)', url: 'https://digitallibrary.un.org/record/666096' },
      { name: "B'Tselem — Operation Cast Lead Statistics", url: 'https://statistics.btselem.org/en/stats/during-cast-lead/by-date-of-incident' },
      { name: 'Human Rights Watch — Rain of Fire (2009)', url: 'https://www.hrw.org/report/2009/03/25/rain-fire/israels-unlawful-use-white-phosphorus-gaza' }
    ]
  },
  {
    id: 'operation-pillar-of-defense-2012',
    title: '2012 Gaza Escalation',
    titleAr: 'الحرب على غزة (2012)',
    dateType: 'period',
    startDate: '2012-11-14',
    endDate: '2012-11-21',
    description: 'The escalation began with Israel’s strike killing Hamas military commander Ahmad Jabari in Gaza City. OHCHR recorded 174 Palestinians killed overall and six Israelis killed. B’Tselem recorded 167 Palestinians killed by the Israeli military.',
    coordinates: [31.43, 34.41],
    casualties: '174 Palestinians killed overall (OHCHR)',
    location: 'Gaza Strip & southern Israel',
    sources: [
      { name: 'OHCHR — November 2012 hostilities, para. 6', url: 'https://documents.un.org/api/symbol/access?l=en&s=A%2FHRC%2F22%2F35%2FAdd.1&t=pdf#page=3' },
      { name: 'B’Tselem — Operation Pillar of Defense fatalities', url: 'https://www.btselem.org/press_releases/20130509_pillar_of_defense_report' },
      { name: "B'Tselem — Nov. 2012 Hostilities", url: 'https://www.btselem.org/gaza_strip/gaza_nov_2012_operation' },
      { name: 'UN OCHA OPT Casualties', url: 'https://www.ochaopt.org/data/casualties' },
      { name: 'Amnesty International (2013 Report)', url: 'https://www.amnesty.org/en/wp-content/uploads/2021/06/mde150102013en.pdf' }
    ]
  },
  {
    id: 'operation-protective-edge-2014',
    title: '2014 Gaza War',
    titleAr: 'الحرب على غزة (2014)',
    dateType: 'period',
    startDate: '2014-07-07',
    endDate: '2014-08-26',
    description: 'The UN commission dates the operation from July 7 to the August 26 ceasefire. It recorded 2,251 Palestinians killed, including 551 children, and 11,231 injured. It also recorded 67 Israeli soldiers and six civilians killed in Israel, including a Thai national.',
    coordinates: [31.51, 34.46],
    casualties: '2,251 Palestinians killed (UN commission)',
    refugeesCreated: '~500,000 displaced (peak)',
    location: 'Gaza Strip & southern Israel',
    sources: [
      { name: 'OCHA — Key figures on the 2014 hostilities', url: 'https://www.ochaopt.org/content/key-figures-2014-hostilities' },
      { name: 'UN Commission of Inquiry — Dates and casualties, paras. 19–21', url: 'https://www.un.org/unispal/en/document/auto-insert-185919' },
      { name: 'UN OCHA OPT Casualties', url: 'https://www.ochaopt.org/data/casualties' },
      { name: 'Amnesty International — Two Years After 2014 War', url: 'https://www.amnesty.org/en/documents/mde15/4199/2016/en/' },
      { name: "B'Tselem — 2014 Gaza Conflict", url: 'https://www.btselem.org/2014_gaza_conflict/en/' }
    ]
  },
  {
    id: 'great-march-of-return-2018',
    title: 'Great March of Return',
    titleAr: 'مسيرة العودة الكبرى',
    dateType: 'period',
    startDate: '2018-03-30',
    endDate: '2019-12-27',
    description: 'Palestinians demonstrated at five sites along Gaza’s eastern perimeter, calling for an end to the blockade and the right of return. OCHA recorded 214 Palestinians killed, including 46 children, and over 36,100 injured.',
    coordinates: [31.488, 34.495],
    casualties: '214 Palestinians killed and 36,100+ injured (OCHA)',
    location: 'Eastern perimeter of the Gaza Strip',
    sources: [
      { name: 'UN Commission of Inquiry — Five protest sites, paras. 25–26', url: 'https://www.un.org/unispal/wp-content/uploads/2019/06/A.HRC_.40.74.pdf#page=5' },
      { name: 'UN OCHA — Two Years On: Great March of Return', url: 'https://www.ochaopt.org/content/two-years-people-injured-and-traumatized-during-great-march-return-are-still-struggling' },
      { name: 'UN OCHA OPT Casualties', url: 'https://www.ochaopt.org/data/casualties' }
    ]
  },
  {
    id: 'escalation-2021',
    title: '2021 Gaza & Jerusalem Escalation',
    titleAr: 'تصعيد غزة والقدس (2021)',
    dateType: 'period',
    startDate: '2021-05-10',
    endDate: '2021-05-21',
    description: 'Hostilities in Gaza followed unrest including in Sheikh Jarrah and at Al-Aqsa. For May 10–21, OCHA initially reported 256 Palestinians killed in Gaza, 26 in the West Bank and 13 people killed in Israel. Its September update put the Gaza toll at 261.',
    coordinates: [31.7946, 35.2319],
    casualties: '261 Palestinians killed in Gaza (September update)',
    refugeesCreated: '~113,000 displaced (peak)',
    location: 'Gaza Strip, West Bank & East Jerusalem',
    sources: [
      { name: 'OCHA — May reporting window and casualties', url: 'https://www.ochaopt.org/poc/24-31-may-2021' },
      { name: 'OCHA — September update to the Gaza death toll', url: 'https://www.ochaopt.org/content/response-escalation-opt-situation-report-no-10-september-2021' },
      { name: 'UN OCHA OPT Casualties', url: 'https://www.ochaopt.org/data/casualties' },
      { name: 'ICC Palestine Investigation', url: 'https://www.icc-cpi.int/palestine' },
      { name: "B'Tselem — Words Fail Us (2021)", url: 'https://www.btselem.org/press_releases/20211021_words_fail_us' }
    ]
  },
  {
    id: 'gaza-genocide-2023',
    title: 'Gaza Genocide',
    titleAr: 'حرب الإبادة على غزة',
    dateType: 'period',
    startDate: '2023-10-07',
    endDate: 'present',
    description: 'Gaza’s Ministry of Health reported 74,808 Palestinians killed and 176,416 injured by December 2, 2026. From the October 2025 ceasefire through December 7, 2026, it reported 1,745 deaths, including from earlier wounds, and 6,307 injuries. OCHA reported 82% of structures damaged or destroyed as of June 2026. The ICJ ordered provisional measures. Amnesty International, B’Tselem and a UN commission concluded that Israel committed genocide.',
    coordinates: [31.418, 34.35],
    casualties: '74,808 reported Palestinian deaths (Dec 2, 2026)',
    refugeesCreated: '~1.6M people living at displacement sites (Oct 2026)',
    location: 'Gaza Strip (with parallel West Bank escalation)',
    sources: [
      { name: 'UN OCHA OPT — Gaza Crisis Portal', url: 'https://www.ochaopt.org/crisis' },
      { name: 'UN OCHA OPT — Gaza Reported Impact Snapshot (Dec 2, 2026)', url: 'https://www.ochaopt.org/sites/default/files/Gaza_Reported_Impact_Snapshot_2_December_2026.pdf#page=1' },
      { name: 'UN OCHA OPT — Humanitarian Situation Report (Dec 10, 2026)', url: 'https://www.ochaopt.org/content/humanitarian-situation-report-10-december-2026' },
      { name: 'ICJ South Africa v. Israel (Case 192)', url: 'https://www.icj-cij.org/case/192' },
      { name: 'ICC — Situation in the State of Palestine', url: 'https://www.icc-cpi.int/palestine' },
      { name: 'UNRWA — Situation Reports (Gaza & West Bank)', url: 'https://www.unrwa.org/situation-reports-gaza-and-west-bank' },
      { name: 'Amnesty International — Gaza Genocide Report (2024)', url: 'https://www.amnesty.org/en/documents/mde15/8668/2024/en/' }
    ]
  },
  {
    id: 'west-bank-iron-wall-2023',
    title: 'West Bank Escalation & Operation Iron Wall',
    titleAr: 'تصعيد الضفة الغربية وعملية السور الحديدي',
    dateType: 'period',
    startDate: '2023-10-07',
    endDate: 'present',
    description: 'UNICEF reported at least 1,216 Palestinians killed West Bank-wide from October 7, 2023 to September 9, 2026. Operation Iron Wall started in Jenin on January 21, 2025. OCHA recorded at least 55 Palestinians killed in Jenin, Tulkarm and Tubas during its first six weeks.',
    coordinates: [32.3178, 35.0589],
    casualties: 'At least 1,216 Palestinians killed across the West Bank (through Sep 9, 2026)',
    refugeesCreated: '~40,000 displaced in the northern West Bank by Feb 10, 2025',
    location: 'West Bank · Map highlights Jenin, Tulkarm and Tubas',
    sources: [
      { name: 'UNICEF — West Bank deaths and injuries through September 9, 2026', url: 'https://www.un.org/unispal/sites/default/files/2026/11/UNICEF-State-of-Palestine-Humanitarian-Situation-Update-and-Humanitarian-Response-West-Bank-16-October-2026.pdf#page=1' },
      { name: 'OCHA — Northern West Bank, first six weeks of the operation', url: 'https://www.ochaopt.org/content/humanitarian-situation-update-268-west-bank' },
      { name: 'UNRWA — Northern West Bank displacement, February 10, 2025', url: 'https://www.unrwa.org/newsroom/official-statements/large-scale-forced-displacement-west-bank-impacts-40000-people' },
      { name: 'UN OCHA OPT — West Bank Situation Update #281', url: 'https://www.ochaopt.org/content/humanitarian-situation-update-281-west-bank' },
      { name: 'Human Rights Watch — Northern West Bank Forced Displacement (2025)', url: 'https://www.hrw.org/report/2025/11/20/all-my-dreams-have-been-erased/israels-forced-displacement-of-palestinians-in-the' },
      { name: "B'Tselem — West Bank Topic Portal", url: 'https://www.btselem.org/topic/west_bank' }
    ]
  },
  {
    id: 'icj-occupation-opinion-2024',
    title: 'ICJ Advisory Opinion on the Occupation',
    titleAr: 'رأي محكمة العدل الدولية: عدم شرعية الاحتلال',
    dateType: 'specific',
    startDate: '2024-07-19',
    description: 'The ICJ found Israel’s continued presence in the occupied Palestinian territory unlawful and called for it to end as rapidly as possible. A separate October 2025 advisory opinion addressed Israel’s obligations concerning UN and humanitarian activities.',
    coordinates: [31.786, 35.242],
    location: 'Occupied Palestinian Territory (West Bank, East Jerusalem & Gaza)',
    sources: [
      { name: 'UN General Assembly resolution ES-10/24', url: 'https://digitallibrary.un.org/record/4062853/files/A_RES_ES-10_24-EN.pdf' },
      { name: 'ICJ Advisory Opinion (Case 186)', url: 'https://www.icj-cij.org/case/186' },
      { name: 'ICJ UNRWA Advisory Opinion (Case 196)', url: 'https://www.icj-cij.org/case/196' },
      { name: 'Amnesty International — ICJ Opinion (2024)', url: 'https://www.amnesty.org/en/latest/news/2024/07/icj-opinion-declaring-israels-occupation-of-palestinian-territories-unlawful-is-historic-vindication-of-palestinians-rights/' },
      { name: 'Human Rights Watch — World Court Findings', url: 'https://www.hrw.org/news/2024/07/19/world-court-finds-israel-responsible-apartheid' }
    ]
  }
]
