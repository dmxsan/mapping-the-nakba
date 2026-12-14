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
    coordinates: [31.9522, 35.2332],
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
      { name: 'UN OCHA OPT', url: 'https://www.ochaopt.org/' }
    ]
  },
  {
    id: 'oslo-accords-1993',
    title: 'Oslo I Accord',
    titleAr: 'اتفاق أوسلو الأول',
    dateType: 'specific',
    startDate: '1993-09-13',
    description: 'Signing of the Declaration of Principles (Oslo I) between the PLO and Israel in Washington, DC, following mutual recognition letters on September 9, 1993. Established the framework for interim Palestinian self-government, followed by the May 1994 Gaza–Jericho Agreement creating the Palestinian Authority and the September 1995 Oslo II Accord.',
    coordinates: [31.8996, 35.2042], // Ramallah - PNA headquarters
    location: 'Washington, DC, Gaza, Jericho & Ramallah',
    sources: [
      { name: 'Oslo I Accord (A/48/486-S/26560)', url: 'https://digitallibrary.un.org/record/174951' },
      { name: 'PLO–Israel Mutual Recognition Letters', url: 'https://www.un.org/unispal/document/auto-insert-183553/' },
      { name: 'PASSIA', url: 'https://www.passia.org/' }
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
      { name: "B'Tselem Statistics", url: 'https://www.btselem.org/statistics' },
      { name: 'UN OCHA Fatalities Since 2000 (2007 Report)', url: 'https://www.ochaopt.org/content/israeli-palestinian-fatalities-2000-key-trends-august-2007' },
      { name: 'Human Rights Watch', url: 'https://www.hrw.org/middle-east/north-africa/israel/palestine' }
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
      { name: "B'Tselem — Gaza Strip", url: 'https://www.btselem.org/topic/gaza_strip' },
      { name: 'Israeli Gov Disengagement Plan', url: 'https://www.gov.il/en/pages/disengagement-plan' },
      { name: 'UN OCHA OPT', url: 'https://www.ochaopt.org/' }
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
    id: 'escalation-2021',
    title: '2021 Gaza & Jerusalem Escalation',
    titleAr: 'تصعيد غزة والقدس (2021)',
    dateType: 'period',
    startDate: '2021-05-10',
    endDate: '2021-05-21',
    description: '11-day escalation across the Gaza Strip (heaviest urban strikes in Gaza City and northern Gaza), East Jerusalem (Sheikh Jarrah and Al-Aqsa), and the West Bank. 256–261 Palestinians in Gaza (including 66–67 children), 26–29 in the West Bank, and 13 people in Israel were killed. Roughly 2,000–2,300 housing units were destroyed or severely damaged, with ~113,000 displaced at peak (UN OCHA).',
    coordinates: [31.42, 34.38],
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
    coordinates: [31.28, 34.26],
    casualties: '74,808+ Palestinians killed (Dec 2026)',
    refugeesCreated: 'Up to 1.9M displaced (~1.6M Dec 2026)',
    location: 'Gaza Strip (with parallel West Bank escalation)',
    sources: [
      { name: 'UN OCHA OPT — October 2023 Crisis', url: 'https://www.ochaopt.org/crisis' },
      { name: 'Palestinian Ministry of Health', url: 'https://www.moh.gov.ps/en/' },
      { name: 'ICJ South Africa v. Israel (Case 192)', url: 'https://www.icj-cij.org/case/192' },
      { name: 'ICC Palestine Investigation', url: 'https://www.icc-cpi.int/palestine' },
      { name: 'UNRWA Situation Reports', url: 'https://www.unrwa.org/situation-reports-gaza-and-west-bank' },
      { name: 'Amnesty International — Gaza Genocide Report (2024)', url: 'https://www.amnesty.org/en/documents/mde15/8668/2024/en/' }
    ]
  }
]
