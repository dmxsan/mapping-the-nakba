import type { HistoricalEvent } from '@/types'

export const events: HistoricalEvent[] = [
  {
    id: 'nakba-1948',
    title: 'Nakba (The Catastrophe)',
    titleAr: 'النكبة',
    dateType: 'period',
    startDate: '1947-11-29',
    endDate: '1949-07-20',
    description: 'Systematic expulsion and flight of 700,000–800,000 Palestinians and depopulation of 418 villages (531 localities including Bedouin tribes and towns). Followed UN General Assembly Resolution 181 (Nov 29, 1947) proposing partition; the Deir Yassin massacre occurred on April 9, 1948. Approximately 13,000–15,000 Palestinians were killed alongside roughly 6,000 Israelis and regular Arab soldiers.',
    coordinates: [31.65, 34.95],
    casualties: '~13,000–15,000 Palestinians killed',
    refugeesCreated: '700,000–800,000 refugees',
    villagesDestroyed: '418–531 villages/localities',
    location: 'Mandatory Palestine',
    sources: [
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
    description: 'Israel occupied the West Bank and East Jerusalem (then under Jordanian rule), the Gaza Strip and Sinai Peninsula (Egypt), and the Golan Heights (Syria), marking the start of military occupation over all remaining Palestinian territory. Approximately 15,000–20,000 Arab coalition soldiers, 776–983 Israeli soldiers, and hundreds of Palestinian civilians were killed; 280,000–350,000 Palestinians were displaced.',
    coordinates: [31.9522, 35.2332],
    casualties: '15,000–20,000+ killed (mostly Arab armies)',
    refugeesCreated: '280,000–350,000 Palestinians displaced',
    location: 'West Bank, Gaza, Golan Heights & Sinai',
    sources: [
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
    description: 'Mass Palestinian popular uprising against Israeli military occupation, sparked in Jabalia Refugee Camp and spreading across the Gaza Strip, West Bank, and East Jerusalem. Characterized by general strikes, civil disobedience, and popular committees; over 1,070–1,600 Palestinians (including hundreds of minors) and ~160–200 Israelis were killed before the 1993 Oslo I Accord.',
    coordinates: [31.5372, 34.4964],
    casualties: '~1,070–1,600+ Palestinians killed',
    location: 'Gaza Strip, West Bank & East Jerusalem',
    sources: [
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
    description: 'Signing of the Declaration of Principles (Oslo I) between the PLO and Israel in Washington, DC, following mutual recognition letters on September 9, 1993. Established the framework for interim Palestinian self-government, followed by the May 1994 Gaza–Jericho Agreement creating the Palestinian Authority and the September 1995 Oslo II Accord.',
    coordinates: [31.912, 35.215], // Al-Muqata'a / Al-Bireh
    location: 'Washington, DC, Gaza, Jericho & Ramallah',
    sources: [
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
    description: 'Interim Agreement on the West Bank and the Gaza Strip (signed in Taba / Washington, DC), dividing the West Bank into Area A (~18%, PA civil and security control), Area B (~22%, PA civil / Israeli security control), and Area C (>60%, full Israeli civil and military control), fragmenting Palestinian territory into disconnected enclaves.',
    coordinates: [31.98, 35.28],
    location: 'West Bank (Areas A, B & C) & Gaza Strip',
    sources: [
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
    description: 'Palestinian uprising against Israeli occupation, triggered by Ariel Sharon\'s visit to the Al-Aqsa Mosque compound on September 28, 2000, and ending around the February 2005 Sharm el-Sheikh Summit. During this period, approximately 3,168–3,354 Palestinians and 950–1,010 Israelis were killed (B\'Tselem).',
    coordinates: [31.7762, 35.2358], // Al-Aqsa
    casualties: '~4,200–4,430 killed (~3,200+ Palestinians)',
    location: 'West Bank & Gaza Strip',
    sources: [
      { name: "B'Tselem — Fatalities Statistics Portal", url: 'https://www.btselem.org/statistics' },
      { name: 'UN OCHA Fatalities Since 2000 (2007 Report)', url: 'https://www.ochaopt.org/content/israeli-palestinian-fatalities-2000-key-trends-august-2007' },
      { name: 'Human Rights Watch — Israel/Palestine Portal', url: 'https://www.hrw.org/middle-east/north-africa/israel/palestine' }
    ]
  },
  {
    id: 'separation-wall-2002',
    title: 'West Bank Separation Wall',
    titleAr: 'جدار الفصل العنصري',
    dateType: 'period',
    startDate: '2002-06-16',
    endDate: 'present',
    description: 'Construction of a 712 km concrete wall and fence system (~85% routed inside the occupied West Bank rather than along the 1949 Green Line), isolating Palestinian communities in closed Seam Zones and severing East Jerusalem from its West Bank hinterland. Ruled contrary to international law by the ICJ Advisory Opinion on July 9, 2004.',
    coordinates: [32.192, 34.985],
    location: 'West Bank & East Jerusalem',
    sources: [
      { name: 'ICJ Legal Consequences of the Construction of a Wall (2004)', url: 'https://www.icj-cij.org/case/131' },
      { name: "B'Tselem — The Separation Barrier", url: 'https://www.btselem.org/separation_barrier' }
    ]
  },
  {
    id: 'gaza-disengagement-2005',
    title: 'Gaza Disengagement',
    titleAr: 'خطة فك الارتباط عن غزة',
    dateType: 'period',
    startDate: '2005-08-15',
    endDate: '2005-09-12',
    description: 'Israel unilaterally dismantled 21 settlements in the Gaza Strip and 4 in the northern West Bank, relocating approximately 8,500–9,000 Israeli settlers. No Israeli soldiers or settlers were killed in evacuation clashes, while Israel retained effective control over Gaza\'s borders, airspace, and coastline.',
    coordinates: [31.35, 34.30], // Khan Younis
    casualties: undefined,
    refugeesCreated: undefined,
    villagesDestroyed: undefined,
    location: 'Gaza Strip & Northern West Bank',
    sources: [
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
    startDate: '2007-06-15',
    endDate: 'present',
    description: 'Israeli-Egyptian land, air, and sea blockade of the Gaza Strip tightened after Hamas\'s June 2007 takeover (with Israel formally declaring Gaza a "hostile territory" in September 2007). Severely restricts movement of people, goods, medical supplies, and humanitarian aid for over 2 million Palestinians in what human rights organizations and UN experts describe as an "open-air prison."',
    coordinates: [31.42, 34.38], // central Gaza Strip
    casualties: undefined,
    villagesDestroyed: undefined,
    location: 'Gaza Strip',
    sources: [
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
    description: '22-day Israeli military offensive across the entire Gaza Strip (Operation Cast Lead), with heavy bombardment in northern Gaza, Gaza City, central Gaza, Khan Younis, and Rafah. Approximately 1,385–1,444 Palestinians and 13 Israelis were killed, with widespread destruction of homes, schools, and infrastructure. The UN Fact-Finding Mission (Goldstone Report) found evidence of war crimes by both Israeli forces and Palestinian armed groups.',
    coordinates: [31.52, 34.46],
    casualties: '~1,400 Palestinians killed (13 Israelis)',
    location: 'Gaza Strip',
    sources: [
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
    description: '8-day Israeli military offensive across the Gaza Strip (Operation Pillar of Defense / عمود السحاب), beginning with the assassination of Hamas commander Ahmed Jabari. 167–174 Palestinians (B\'Tselem / UN OCHA) and 6 Israelis were killed, over 1,200 Palestinians were wounded, and civilian infrastructure sustained extensive damage.',
    coordinates: [31.43, 34.41],
    casualties: '167–174 Palestinians killed (6 Israelis)',
    location: 'Gaza Strip',
    sources: [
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
    startDate: '2014-07-08',
    endDate: '2014-08-26',
    description: '50-day Israeli military offensive across the Gaza Strip (Operation Protective Edge), with severe devastation in Shuja\'iyya, Rafah, Khuza\'a, and Beit Hanoun. 2,251 Palestinians (including 551 children) and 73 Israelis were killed, approximately 18,000 housing units were destroyed or severely damaged, and ~500,000 people were displaced at peak (UN OCHA).',
    coordinates: [31.51, 34.46],
    casualties: '2,251 Palestinians killed (73 Israelis)',
    refugeesCreated: '~500,000 displaced (peak)',
    location: 'Gaza Strip',
    sources: [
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
    description: 'Weekly mass demonstrations at five tent camps along Gaza\'s perimeter fence demanding an end to the blockade and the right of return for Palestinian refugees (peaking on Nakba Day, May 14–15, 2018). Israeli live fire killed 214–223 Palestinians (including over 40 children) and injured over 36,000, including 8,000+ shot with live ammunition (UN OCHA).',
    coordinates: [31.488, 34.495],
    casualties: '214–223 Palestinians killed (36,000+ injured)',
    location: 'Gaza Strip Perimeter',
    sources: [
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
    description: '11-day escalation across the Gaza Strip (heaviest urban strikes in Gaza City and northern Gaza), East Jerusalem (Sheikh Jarrah and Al-Aqsa), and the West Bank. 256–261 Palestinians in Gaza (including 66–67 children), 26–29 in the West Bank, and 13 people in Israel were killed. Roughly 2,000–2,300 housing units were destroyed or severely damaged, with ~113,000 displaced at peak (UN OCHA).',
    coordinates: [31.7946, 35.2319],
    casualties: '256–261 Palestinians in Gaza killed',
    refugeesCreated: '~113,000 displaced (peak)',
    location: 'Gaza Strip, West Bank & Jerusalem',
    sources: [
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
    description: 'Ongoing Israeli military campaign across the Gaza Strip — flattening ~81% of structures across North Gaza, Gaza City (~83%), Khan Younis, Deir al-Balah, and Rafah, alongside hospitals, universities, and cultural heritage sites. As of Dec 2026, UN OCHA / Gaza MoH report 74,808+ Palestinians killed and 176,416+ injured (peer-reviewed Lancet studies indicate higher true mortality), with ~1.6M still displaced (down from a ~1.9M / 90%+ peak). Despite an Oct 10, 2025 ceasefire (UNSCR 2803), post-ceasefire strikes have killed 1,780+ Palestinians and Israeli control behind the "Yellow Line" expanded toward ~70% of Gaza, alongside a parallel West Bank offensive (1,135+ killed; ~40,000 displaced in Operation Iron Wall). The ICJ ordered provisional measures (Jan–May 2024) citing a real and imminent risk of irreparable harm to Palestinians\' plausible rights under the Genocide Convention; the UN Commission of Inquiry (2025), Amnesty International (2024), and B\'Tselem (2025) concluded Israel committed genocide; ICC arrest warrants (Nov 2024) remain active for Benjamin Netanyahu and Yoav Gallant.',
    coordinates: [31.418, 34.35],
    casualties: '74,808+ Palestinians killed (Dec 2026)',
    refugeesCreated: 'Up to 1.9M displaced (~1.6M Dec 2026)',
    location: 'Gaza Strip (with parallel West Bank escalation)',
    sources: [
      { name: 'UN OCHA OPT — Gaza Crisis Portal', url: 'https://www.ochaopt.org/crisis' },
      { name: 'UN OCHA OPT — Gaza Reported Impact Snapshot (PDF)', url: 'https://www.ochaopt.org/sites/default/files/Gaza_Reported_Impact_Snapshot_28_October_2026.pdf' },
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
    description: 'Unprecedented Israeli military raids, airstrikes, and settler violence across the occupied West Bank since October 2023, killing 1,135+ Palestinians (including 250+ children). Beginning January 21, 2025, Operation Iron Wall emptied Jenin, Tulkarm, and Nur Shams refugee camps, forcibly displacing ~40,000 Palestinians initially (>32,000 remaining displaced) — the largest West Bank displacement since 1967.',
    coordinates: [32.3178, 35.0589],
    casualties: '1,135+ Palestinians killed (Dec 2026)',
    refugeesCreated: '~40,000 displaced (Operation Iron Wall)',
    location: 'Northern West Bank (Jenin, Tulkarm, Nur Shams & Tubas)',
    sources: [
      { name: 'UN OCHA OPT — West Bank Situation Update #281', url: 'https://www.ochaopt.org/content/humanitarian-situation-update-281-west-bank' },
      { name: 'Human Rights Watch — Northern West Bank Forced Displacement (2025)', url: 'https://www.hrw.org/report/2025/11/20/all-my-dreams-have-been-erased/israels-forced-displacement-of-palestinians-in-the' },
      { name: "B'Tselem — West Bank Topic Portal", url: 'https://www.btselem.org/topic/west_bank' }
    ]
  },
  {
    id: 'icj-occupation-opinion-2024',
    title: 'ICJ Ruling: Unlawful Occupation',
    titleAr: 'رأي محكمة العدل الدولية: عدم شرعية الاحتلال',
    dateType: 'specific',
    startDate: '2024-07-19',
    description: 'Landmark Advisory Opinion in Case 186 in which the International Court of Justice ruled Israel\'s continued presence in the Occupied Palestinian Territory (West Bank, East Jerusalem, and Gaza) unlawful, demanding rapid withdrawal, settler evacuation, and reparations; endorsed by UNGA Resolution ES-10/24 (Sept 18, 2024) and followed by the Oct 22, 2025 ICJ Advisory Opinion upholding UNRWA\'s mandate.',
    coordinates: [31.786, 35.242],
    location: 'Occupied Palestinian Territory (West Bank, East Jerusalem & Gaza)',
    sources: [
      { name: 'ICJ Advisory Opinion (Case 186)', url: 'https://www.icj-cij.org/case/186' },
      { name: 'ICJ UNRWA Advisory Opinion (Case 196)', url: 'https://www.icj-cij.org/case/196' },
      { name: 'Amnesty International — ICJ Opinion (2024)', url: 'https://www.amnesty.org/en/latest/news/2024/07/icj-opinion-declaring-israels-occupation-of-palestinian-territories-unlawful-is-historic-vindication-of-palestinians-rights/' },
      { name: 'Human Rights Watch — World Court Findings', url: 'https://www.hrw.org/news/2024/07/19/world-court-finds-israel-responsible-apartheid' }
    ]
  }
]
