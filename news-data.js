/* =====================================================================
   United Community Support Initiative (UCSI) — Authentic News Archive
   Single source of truth for the homepage and news.html.

   When authentic photographs are supplied for each article, set `image`
   (and optional `gallery` array) to the matching image path relative to
   the site root (for example: "images/news/news-01.jpg").
   Keep `articleNumber` matched to the supplied photograph number.
   ===================================================================== */

(function (global) {
  "use strict";

  const RAW_ARTICLES = [
    {
      id: "news-1",
      articleNumber: 1,
      sortPriority: 5,
      category: "P2P Girls Unit",
      slug: "official-unveiling-ucsi-p2p-girls-unit-nov-2026",
      headline: "Official Unveiling of the UCSI P2P Girls Unit",
      date: "2026-11-14",
      displayDate: "14 November 2026",
      upperDate: "NOVEMBER 14, 2026",
      image: "assets/aistudio/cover_c6787898.jpg",
      imagePosition: "center 35%",
      gallery: [
        "assets/aistudio/cover_c6787898.jpg",
        "assets/aistudio/IMG-20261115-WA0019_8fd6165d.jpg",
        "assets/aistudio/IMG-20261115-WA0020_9cf6b003.jpg",
        "assets/aistudio/IMG-20261115-WA0021_6f74816a.jpg",
        "assets/aistudio/IMG-20261115-WA0022_9e6bc6fd.jpg",
        "assets/aistudio/IMG-20261115-WA0023_1e379520.jpg",
        "assets/aistudio/IMG-20261115-WA0024_6b5a65da.jpg",
        "assets/aistudio/IMG-20261115-WA0025_a13c4d03.jpg",
        "assets/aistudio/IMG-20261115-WA0026_2719183e.jpg",
        "assets/aistudio/IMG-20261115-WA0027_64b52573.jpg",
        "assets/aistudio/IMG-20261115-WA0028_b6c6fa00.jpg",
        "assets/aistudio/IMG-20261115-WA0029_d101fb2c.jpg",
        "assets/aistudio/IMG-20261115-WA0030_b6b855aa.jpg",
        "assets/aistudio/IMG-20261115-WA0031_92c78630.jpg",
        "assets/aistudio/IMG-20261115-WA0032_640e1b55.jpg",
        "assets/aistudio/IMG-20261115-WA0033_7a62827f.jpg",
        "assets/aistudio/IMG-20261115-WA0034_9ecad2d2.jpg",
        "assets/aistudio/IMG-20261115-WA0035_ee79052e.jpg",
        "assets/aistudio/IMG-20261115-WA0036_d52e0702.jpg",
        "assets/aistudio/IMG-20261115-WA0037_610242e2.jpg",
        "assets/aistudio/IMG-20261115-WA0038_7a422d8b.jpg",
        "assets/aistudio/IMG-20261115-WA0039_d5f90f88.jpg",
        "assets/aistudio/IMG-20261115-WA0040_04d7a6f5.jpg",
        "assets/aistudio/IMG-20261115-WA0041_8fdb33ce.jpg",
        "assets/aistudio/IMG-20261115-WA0042_45b62862.jpg",
        "assets/aistudio/IMG-20261115-WA0044_5e039dfc.jpg",
        "assets/aistudio/IMG-20261115-WA0045_5e58f4d8.jpg",
        "assets/aistudio/IMG-20261115-WA0046_84e5a7d1.jpg",
        "assets/aistudio/IMG-20261115-WA0047_8ce1aa45.jpg",
        "assets/aistudio/IMG-20261115-WA0048_f150586d.jpg",
        "assets/aistudio/IMG-20261115-WA0049_e56cded1.jpg",
        "assets/aistudio/IMG-20261115-WA0050_154d1e16.jpg",
        "assets/aistudio/IMG-20261115-WA0051_8a246117.jpg",
        "assets/aistudio/IMG-20261115-WA0052_1ba1ab6b.jpg",
        "assets/aistudio/IMG-20261115-WA0053_057fc2b3.jpg",
        "assets/aistudio/IMG-20261115-WA0054_783e9dd6.jpg",
        "assets/aistudio/IMG-20261115-WA0055_648c3fb5.jpg",
        "assets/aistudio/IMG-20261115-WA0056_04e24c2b.jpg",
        "assets/aistudio/IMG-20261115-WA0057_d83814ca.jpg",
        "assets/aistudio/IMG-20261115-WA0058_02e5eda1.jpg",
        "assets/aistudio/IMG-20261115-WA0059_6cb0eb8d.jpg",
        "assets/aistudio/IMG-20261115-WA0060_91d5b42d.jpg",
        "assets/aistudio/IMG-20261115-WA0061_24043120.jpg",
        "assets/aistudio/IMG-20261115-WA0062_c09a0795.jpg",
        "assets/aistudio/IMG-20261115-WA0063_ea2e2087.jpg",
        "assets/aistudio/IMG-20261115-WA0064_ebd57429.jpg",
        "assets/aistudio/IMG-20261115-WA0065_8a9726d0.jpg",
        "assets/aistudio/IMG-20261115-WA0066_ea3e6505.jpg",
        "assets/aistudio/IMG-20261115-WA0067_2ea991d8.jpg",
        "assets/aistudio/IMG-20261115-WA0068_f50d19f4.jpg",
        "assets/aistudio/IMG-20261115-WA0069_a47f2788.jpg",
        "assets/aistudio/IMG-20261115-WA0070_b3703c43.jpg",
        "assets/aistudio/IMG-20261115-WA0071_e32881d7.jpg",
        "assets/aistudio/IMG-20261115-WA0072_72b5e686.jpg",
        "assets/aistudio/IMG-20261115-WA0073_e6f373a5.jpg",
        "assets/aistudio/IMG-20261115-WA0074_ccc9d0c2.jpg",
        "assets/aistudio/IMG-20261115-WA0075_163bc828.jpg",
        "assets/aistudio/IMG-20261115-WA0076_753926f9.jpg",
        "assets/aistudio/IMG-20261115-WA0077_307efb1e.jpg",
        "assets/aistudio/IMG-20261115-WA0078_59d59831.jpg",
        "assets/aistudio/IMG-20261115-WA0079_4ca3588a.jpg",
        "assets/aistudio/IMG-20261115-WA0080_096a7192.jpg"
      ],
      caption:
        "Moments from the official unveiling of the UCSI Peer-to-Peer (P2P) Girls Unit held on 14th November, 2026.",
      alt: "Moments from the official unveiling of the UCSI Peer-to-Peer (P2P) Girls Unit held on 14 November 2026",
      excerpt:
        "The United Community Support Initiative (UCSI) officially unveiled its Peer-to-Peer (P2P) Girls Unit to provide a safe and supportive platform for adolescent girls.",
      body: [
        "The United Community Support Initiative (UCSI) officially unveiled its Peer-to-Peer (P2P) Girls Unit on 14th November, 2026.",
        "The P2P Girls Unit was established to provide a safe and supportive platform for adolescent girls to learn from one another, build confidence, develop leadership skills, and champion positive change within their communities."
      ]
    },
    {
      id: "news-2",
      articleNumber: 2,
      sortPriority: 4,
      category: "P2P Girls Unit",
      slug: "p2p-girls-courtesy-visit-hajiya-habiba-mohammed-nov-2026",
      headline:
        "UCSI P2P Girls Unit Pays Courtesy Visit to BOT Chairperson, Hajiya Habiba Mohammed",
      date: "2026-11-26",
      displayDate: "26 November 2026",
      upperDate: "NOVEMBER 26, 2026",
      image: "assets/aistudio/cover_c88247a2.jpg",
      imagePosition: "center 38%",
      gallery: [
        "assets/aistudio/cover_c88247a2.jpg",
        "assets/aistudio/Screenshot_20261126_153741_WhatsAppBusiness_d7dfb82f.jpg",
        "assets/aistudio/Screenshot_20261126_153746_WhatsAppBusiness_f0a98234.jpg",
        "assets/aistudio/Screenshot_20261126_153746_WhatsAppBusiness_resized_85b3c31c.jpg"
      ],
      caption:
        "Members of the UCSI P2P Girls Unit during a courtesy and familiarization visit to the Chairperson, UCSI Board of Trustees (BOT), Hajiya Habiba Mohammed, on 26th November, 2026.",
      alt: "Members of the UCSI P2P Girls Unit during a courtesy visit to BOT Chairperson Hajiya Habiba Mohammed on 26 November 2026",
      excerpt:
        "Members of the UCSI P2P Girls Unit paid a courtesy and familiarization visit to the Chairperson of the UCSI Board of Trustees, Hajiya Habiba Mohammed.",
      body: [
        "Members of the Peer-to-Peer (P2P) Girls Unit of the United Community Support Initiative (UCSI) paid a courtesy and familiarization visit to the Chairperson of the UCSI Board of Trustees (BOT), Hajiya Habiba Mohammed, on 26th November, 2026.",
        "The visit provided an opportunity for the girls to formally introduce themselves, interact with the Chairperson, and receive encouragement and guidance on their role as peer leaders and advocates for adolescent girls."
      ]
    },
    {
      id: "news-3",
      articleNumber: 3,
      sortPriority: 2,
      category: "P2P Girls Unit",
      slug: "p2p-girls-courtesy-visit-dr-ibrahim-balarabe-dec-2026",
      headline:
        "UCSI P2P Girls Unit Pays Courtesy Visit to BOT Member, Dr. Ibrahim Balarabe",
      date: "2026-12-07",
      displayDate: "7 December 2026",
      upperDate: "DECEMBER 07, 2026",
      image: "assets/aistudio/cover_1c5a04e8.jpg",
      imagePosition: "center 18%",
      gallery: [
        "assets/aistudio/cover_1c5a04e8.jpg",
        "assets/aistudio/IMG-20261207-WA9829_a85dbea4.jpg",
        "assets/aistudio/IMG-20261207-WA9312_d5266d3e.jpg",
        "assets/aistudio/IMG-20261207-WA0118_acb91db9.jpg",
        "assets/aistudio/IMG-20261207-WA0120_3e0fb55a.jpg",
        "assets/aistudio/IMG-20261207-WA0121_2b93c250.jpg",
        "assets/aistudio/IMG-20261207-WA0122_84b112f0.jpg",
        "assets/aistudio/IMG-20261207-WA0124_dbf5488d.jpg",
        "assets/aistudio/IMG-20261207-WA0125_c1333079.jpg",
        "assets/aistudio/IMG-20261207-WA0126_687b0cbd.jpg",
        "assets/aistudio/IMG-20261207-WA1757_a529ae32.jpg",
        "assets/aistudio/1796666494892_196a2f9c.jpg",
        "assets/aistudio/IMG-20261207-WA0117_7d599f41.jpg",
        "assets/aistudio/IMG-20261207-WA0123_43de34ca.jpg",
        "assets/aistudio/IMG-20261207-WA5899_9cdd6af4.jpg",
        "assets/aistudio/IMG-20261207-WA6167_a0711511.jpg"
      ],
      caption:
        "Members of the UCSI P2P Girls Unit during a courtesy and familiarization visit to Dr. Ibrahim Balarabe, Member, UCSI Board of Trustees (BOT), on 7th December, 2026.",
      alt: "Members of the UCSI P2P Girls Unit during a courtesy visit to BOT Member Dr. Ibrahim Balarabe on 7 December 2026",
      excerpt:
        "Members of the UCSI P2P Girls Unit visited BOT Member Dr. Ibrahim Balarabe to share their experiences in the P2P programme and receive guidance.",
      body: [
        "Members of the Peer-to-Peer (P2P) Girls Unit of the United Community Support Initiative (UCSI) paid a courtesy and familiarization visit to Dr. Ibrahim Balarabe, a Member of the UCSI Board of Trustees (BOT), on 7th December, 2026.",
        "The visit provided an opportunity for the girls to familiarize themselves with the BOT member, share their experiences in the P2P programme, and receive words of encouragement and guidance."
      ]
    },
    {
      id: "news-4",
      articleNumber: 4,
      sortPriority: 1,
      category: "Governance",
      slug: "ucsi-management-team-end-of-year-review-meeting-dec-2026",
      headline: "UCSI Management Team Holds End-of-Year Review Meeting",
      date: "2026-12-19",
      displayDate: "19 December 2026",
      upperDate: "DECEMBER 19, 2026",
      image: "assets/aistudio/cover_a7bedcbf.jpg",
      imagePosition: "20% 35%",
      gallery: [
        "assets/aistudio/cover_a7bedcbf.jpg",
        "assets/aistudio/Screenshot_20261220_115013_Gallery_10fd6025.jpg",
        "assets/aistudio/VideoCapture_20261220-115017_78331876.jpg",
        "assets/aistudio/VideoCapture_20261227-181140_6f081d83.jpg",
        "assets/aistudio/VideoCapture_20261227-181134_9cabdf74.jpg",
        "assets/aistudio/20261219_105344_65bd7a80.jpg",
        "assets/aistudio/20261219_105340_da0d9c05.jpg",
        "assets/aistudio/20261219_105320_d7ac26a7.jpg",
        "assets/aistudio/20261219_112502_ab480300.jpg",
        "assets/aistudio/20261219_105244_8a45f0a0.jpg",
        "assets/aistudio/20261219_112514_7f6745c7.jpg",
        "assets/aistudio/20261219_105337_4347572d.jpg",
        "assets/aistudio/20261219_105250_6b457e8e.jpg",
        "assets/aistudio/20261219_105327_2292911e.jpg",
        "assets/aistudio/20261219_105334_8da853e0.jpg",
        "assets/aistudio/20261219_105314_3f19ad6b.jpg",
        "assets/aistudio/20261219_105301_a09514d6.jpg",
        "assets/aistudio/20261219_112505_cbe473d8.jpg",
        "assets/aistudio/20261219_112534_21f2376f.jpg",
        "assets/aistudio/20261219_112540_b3336b79.jpg"
      ],
      caption:
        "Members of the UCSI Management Team during the End-of-Year Review Meeting held on 19th December, 2026.",
      alt: "Members of the UCSI Management Team during the End-of-Year Review Meeting held on 19 December 2026",
      excerpt:
        "The UCSI Management Team reviewed the organisation's activities, achievements, and challenges for the year and deliberated on priorities for the coming year.",
      body: [
        "The Management Team of the United Community Support Initiative (UCSI) held its End-of-Year Review Meeting on 19th December, 2026.",
        "The meeting provided an opportunity for the team to review the organisation's activities, achievements, and challenges for the year, and to deliberate on strategies and priorities for the coming year."
      ]
    },
    {
      id: "news-5",
      articleNumber: 5,
      sortPriority: 6,
      category: "School Visit",
      slug: "ucsi-project-team-visits-wtc-secondary-school-zaria-nov-2026",
      headline: "UCSI Project Team Visits WTC Secondary School, Zaria",
      date: "2026-11-09",
      displayDate: "9 November 2026",
      upperDate: "NOVEMBER 09, 2026",
      image: "assets/aistudio/cover_b00c1280.jpg",
      imagePosition: "58% 18%",
      gallery: [
        "assets/aistudio/cover_b00c1280.jpg",
        "assets/aistudio/20261109_094525_8b085456.jpg",
        "assets/aistudio/20261109_094544_a55dd835.jpg",
        "assets/aistudio/20261109_094546_7c0062a5.jpg",
        "assets/aistudio/20261109_094619_f35d4c45.jpg",
        "assets/aistudio/20261109_094632_e3bb38d7.jpg",
        "assets/aistudio/20261109_094637_9bf6a9bf.jpg",
        "assets/aistudio/20261109_094642_0e7d1e12.jpg",
        "assets/aistudio/20261109_094645_5882ddb9.jpg",
        "assets/aistudio/20261109_094705_a7d0b39b.jpg",
        "assets/aistudio/20261109_094716_3c7026f3.jpg",
        "assets/aistudio/20261109_094717_06d38764.jpg",
        "assets/aistudio/20261109_094732_c90bf7d9.jpg",
        "assets/aistudio/20261109_094738_672b5519.jpg",
        "assets/aistudio/20261109_094808_3d9e2a22.jpg",
        "assets/aistudio/20261109_094812_b98282f2.jpg",
        "assets/aistudio/20261109_094838_06250f62.jpg",
        "assets/aistudio/20261109_094840_1e97095d.jpg",
        "assets/aistudio/20261109_094944_ec9a59fa.jpg",
        "assets/aistudio/20261109_095513_8d53c88b.jpg",
        "assets/aistudio/20261109_100021_c194d46a.jpg",
        "assets/aistudio/20261109_100027_8a5e0e20.jpg",
        "assets/aistudio/20261109_100029_2ed2626f.jpg",
        "assets/aistudio/20261109_112538_562c6191.jpg"
      ],
      caption:
        "Members of the UCSI Project Team during a visit to WTC Secondary School, Zaria, on 9th November, 2026.",
      alt: "Members of the UCSI Project Team during a visit to WTC Secondary School, Zaria, on 9 November 2026",
      excerpt:
        "The UCSI Project Team engaged the management of WTC Secondary School, Zaria, selected as a beneficiary school for digital literacy and personal hygiene training for adolescent girls.",
      body: [
        "The Project Team of the United Community Support Initiative (UCSI) paid a visit to WTC Secondary School, Zaria, on 9th November, 2026.",
        "WTC Secondary School was selected as one of the beneficiary schools for UCSI's pilot project on digital literacy and personal hygiene training for adolescent girls. The visit was to formally engage the school management and introduce the project."
      ]
    },
    {
      id: "news-6",
      articleNumber: 6,
      sortPriority: 7,
      category: "School Visit",
      slug: "ucsi-project-team-visits-gss-kudan-lga-nov-2026",
      headline: "UCSI Project Team Visits Government Secondary School, Kudan LGA",
      date: "2026-11-09",
      displayDate: "9 November 2026",
      upperDate: "NOVEMBER 09, 2026",
      image: "assets/aistudio/cover_29b18667.jpg",
      imagePosition: "32% center",
      gallery: [
        "assets/aistudio/cover_29b18667.jpg",
        "assets/aistudio/20261109_112536_23d9f2a9.jpg",
        "assets/aistudio/VideoCapture_20261109-190616_1189b694.jpg",
        "assets/aistudio/VideoCapture_20261109-190644_224b3601.jpg"
      ],
      caption:
        "Members of the UCSI Project Team during a visit to Government Secondary School, Kudan, on 9th November, 2026.",
      alt: "Members of the UCSI Project Team during a visit to Government Secondary School, Kudan, on 9 November 2026",
      excerpt:
        "The UCSI Project Team visited Government Secondary School, Kudan, to introduce the pilot project on digital literacy and personal hygiene training for boys and adolescent girls.",
      body: [
        "The Project Team of the United Community Support Initiative (UCSI) paid a visit to Government Secondary School, Kudan, on 9th November, 2026.",
        "Government Secondary School was selected as one of the beneficiary schools for UCSI's pilot project on digital literacy and personal hygiene training for boys and adolescent girls. The visit was to formally engage the school management and introduce the project."
      ]
    },
    {
      id: "news-7",
      articleNumber: 7,
      sortPriority: 10,
      category: "Advocacy",
      slug: "advocacy-visit-secretary-zaria-lga-oct-2026",
      headline:
        "UCSI Pays Advocacy Visit to Secretary, Zaria Local Government Area, Hon. Shuaibu Abdullahi Mai Canter",
      date: "2026-10-20",
      displayDate: "20 October 2026",
      upperDate: "OCTOBER 20, 2026",
      image: "assets/aistudio/cover_814b9834.jpg",
      imagePosition: "center 18%",
      gallery: [
        "assets/aistudio/cover_814b9834.jpg",
        "assets/aistudio/1792496015986_7217851a.jpg"
      ],
      caption:
        "Members of the UCSI Team during an advocacy visit to the Secretary, Zaria Local Government Area (LGA), on 20th October, 2026.",
      alt: "Members of the UCSI Team during an advocacy visit to the Secretary of Zaria LGA, Hon. Shuaibu Abdullahi Mai Canter, on 20 October 2026",
      excerpt:
        "UCSI formally introduced its work to the Secretary of Zaria LGA and sought collaboration for programmes targeted at adolescent girls and community development.",
      body: [
        "The United Community Support Initiative (UCSI) paid an advocacy visit to the Secretary, Zaria Local Government Area (LGA), Hon. Shuaibu Abdullahi Mai Canter, on 20th October, 2026.",
        "The visit was to formally introduce UCSI and its work to the Local Government, and to seek collaboration and support for its programmes targeted at adolescent girls and community development."
      ]
    },
    {
      id: "news-8",
      articleNumber: 8,
      sortPriority: 8,
      category: "Advocacy",
      slug: "advocacy-visit-education-secretary-makarfi-lga-nov-2026",
      headline: "UCSI Pays Advocacy Visit to Education Secretary, Makarfi LGA",
      date: "2026-11-04",
      displayDate: "4 November 2026",
      upperDate: "NOVEMBER 04, 2026",
      image: "assets/aistudio/cover_a8b16fc6.jpg",
      imagePosition: "32% center",
      gallery: [
        "assets/aistudio/cover_a8b16fc6.jpg"
      ],
      caption:
        "Members of the UCSI Team during an advocacy visit to the Education Secretary, Makarfi Local Government Area (LGA), on 4th November, 2026.",
      alt: "Members of the UCSI Team during an advocacy visit to the Education Secretary of Makarfi LGA on 4 November 2026",
      excerpt:
        "UCSI paid an advocacy visit to the Education Secretary of Makarfi LGA to seek collaboration for school programmes serving boys and adolescent girls.",
      body: [
        "The United Community Support Initiative (UCSI) paid an advocacy visit to the Education Secretary, Makarfi Local Government Area (LGA), on 4th November, 2026.",
        "The visit was to formally introduce UCSI and its work, and to seek collaboration and support for its programmes targeted at boys and adolescent girls in schools within the LGA."
      ]
    },
    {
      id: "news-9",
      articleNumber: 9,
      sortPriority: 9,
      category: "Organisation",
      slug: "official-unveiling-ucsi-oct-2026",
      headline:
        "Official Unveiling of the United Community Support Initiative (UCSI)",
      date: "2026-10-31",
      displayDate: "31 October 2026",
      upperDate: "OCTOBER 31, 2026",
      image: "assets/aistudio/cover_22749573.jpg",
      imagePosition: "center 75%",
      gallery: [
        "assets/aistudio/cover_22749573.jpg",
        "assets/aistudio/VideoCapture_20261030-200100_df16de11.jpg",
        "assets/aistudio/VideoCapture_20261030-200122_15c95010.jpg",
        "assets/aistudio/VideoCapture_20261030-200139_63ef28f7.jpg",
        "assets/aistudio/VideoCapture_20261031-191435_a681cbdd.jpg",
        "assets/aistudio/VideoCapture_20261101-115925_e866b597.jpg",
        "assets/aistudio/20261030_182547_45440475.jpg",
        "assets/aistudio/20261030_182556_8cda86db.jpg",
        "assets/aistudio/20261030_182614_e643f740.jpg",
        "assets/aistudio/20261031_120038_0a59615f.jpg",
        "assets/aistudio/20261031_120040_7f96ca5e.jpg",
        "assets/aistudio/20261031_120043_7e56d67d.jpg",
        "assets/aistudio/IMG-20261031-WA0019_0f9d3c3f.jpg",
        "assets/aistudio/IMG-20261031-WA0022_c564d0bc.jpg",
        "assets/aistudio/IMG-20261031-WA0025_39316dec.jpg",
        "assets/aistudio/IMG-20261031-WA0028_ef1cd8ff.jpg",
        "assets/aistudio/IMG-20261031-WA0031_6c556a6a.jpg",
        "assets/aistudio/IMG-20261031-WA0037_44635015.jpg",
        "assets/aistudio/IMG-20261031-WA0040_4c871ad2.jpg",
        "assets/aistudio/IMG-20261031-WA0043_2e592dfc.jpg",
        "assets/aistudio/IMG-20261031-WA0044_78afcb27.jpg",
        "assets/aistudio/IMG-20261031-WA0050_595f8a69.jpg",
        "assets/aistudio/IMG-20261031-WA0051_05b9a437.jpg",
        "assets/aistudio/IMG-20261031-WA0054_d294d313.jpg",
        "assets/aistudio/IMG-20261031-WA0061_8764d516.jpg",
        "assets/aistudio/IMG-20261031-WA0062_b74d8bc0.jpg",
        "assets/aistudio/IMG-20261031-WA0065_8368f7ef.jpg",
        "assets/aistudio/IMG-20261031-WA0068_732025cc.jpg",
        "assets/aistudio/IMG-20261031-WA0069_1e1b5812.jpg",
        "assets/aistudio/IMG-20261031-WA0072_46985bb1.jpg",
        "assets/aistudio/Screenshot_20261102_062448_WhatsAppBusiness_1f0968c9.jpg"
      ],
      caption:
        "Moments from the official unveiling programme of the United Community Support Initiative (UCSI) held on 31st October, 2026, at No. 11, Queen Elizabeth Road, G.R.A, Zaria, Kaduna State.",
      alt: "Moments from the official unveiling programme of the United Community Support Initiative (UCSI) in Zaria on 31 October 2026",
      excerpt:
        "UCSI was officially unveiled at No. 11, Queen Elizabeth Road, G.R.A, Zaria, marking its formal launch as a community-based organisation.",
      body: [
        "The United Community Support Initiative (UCSI) was officially unveiled on 31st October, 2026, at No. 11, Queen Elizabeth Road, G.R.A, Zaria, Kaduna State.",
        "The unveiling programme marked the formal launch of UCSI as a community-based organisation committed to the empowerment of adolescent girls and the development of communities through education, mentorship, digital literacy, and personal hygiene awareness."
      ]
    },
    {
      id: "news-10",
      articleNumber: 10,
      sortPriority: 11,
      category: "Advocacy",
      slug: "advocacy-visit-education-secretary-sabon-gari-lga-oct-2026",
      headline: "UCSI Pays Advocacy Visit to Education Secretary, Sabon-Gari LGA",
      date: "2026-10-14",
      displayDate: "14 October 2026",
      upperDate: "OCTOBER 14, 2026",
      image: "assets/aistudio/cover_a526a604.jpg",
      imagePosition: "center 35%",
      gallery: [
        "assets/aistudio/cover_a526a604.jpg",
        "assets/aistudio/20261014_142710_4c577360.jpg",
        "assets/aistudio/20261014_142724_fd2a169d.jpg",
        "assets/aistudio/20261014_142728_96551a76.jpg",
        "assets/aistudio/VideoCapture_20261014-171432_48981b98.jpg",
        "assets/aistudio/VideoCapture_20261014-171453_f0d462b1.jpg",
        "assets/aistudio/VideoCapture_20261014-171516_61615b23.jpg",
        "assets/aistudio/VideoCapture_20261014-171528_ce3c98e1.jpg",
        "assets/aistudio/1791995267406_a5691616.jpg"
      ],
      caption:
        "Members of the UCSI Team during an advocacy visit to the Education Secretary, Sabon-Gari Local Government Area (LGA), on 14th October, 2026.",
      alt: "Members of the UCSI Team during an advocacy visit to the Education Secretary of Sabon-Gari LGA on 14 October 2026",
      excerpt:
        "UCSI visited the Education Secretary of Sabon-Gari LGA to introduce its work and seek collaboration for programmes serving boys and adolescent girls in schools.",
      body: [
        "The United Community Support Initiative (UCSI) paid an advocacy visit to the Education Secretary, Sabon-Gari Local Government Area (LGA), on 14th October, 2026.",
        "The visit was to formally introduce UCSI and its work, and to seek collaboration and support for its programmes targeted at boys and adolescent girls in schools within the LGA."
      ]
    },
    {
      id: "news-11",
      articleNumber: 11,
      sortPriority: 13,
      category: "Stakeholders",
      slug: "mtn-stakeholders-roundtable-kaduna-jun-2026",
      headline: "UCSI Attends MTN Stakeholders Roundtable 2026 in Kaduna",
      date: "2026-06-16",
      displayDate: "16 June 2026",
      upperDate: "JUNE 16, 2026",
      image: "assets/aistudio/cover_e9204c58.jpg",
      imagePosition: "26% center",
      gallery: [
        "assets/aistudio/cover_e9204c58.jpg",
        "assets/aistudio/20260616_114639_3c48aa35.jpg",
        "assets/aistudio/20260616_114845_576ef38d.jpg",
        "assets/aistudio/20260616_114904_d0e4714e.jpg",
        "assets/aistudio/20260616_115044_f675fb52.jpg",
        "assets/aistudio/20260616_121250_26e69a59.jpg",
        "assets/aistudio/20260616_121333_38660d84.jpg",
        "assets/aistudio/20260616_121340_629680df.jpg",
        "assets/aistudio/20260616_124150_bb28cf79.jpg",
        "assets/aistudio/VideoCapture_20260616-221648_cc46634c.jpg",
        "assets/aistudio/VideoCapture_20260622-004900_3f23fa9c.jpg"
      ],
      caption:
        "Representatives of the United Community Support Initiative (UCSI) at the MTN Anti Substance Abuse Program (ASAP) Stakeholders Roundtable 2026 held on 16th June, 2026, at Hotel Seventeen, Kaduna State.",
      alt: "Representatives of UCSI at the MTN Anti Substance Abuse Program Stakeholders Roundtable 2026 in Kaduna State on 16 June 2026",
      excerpt:
        "UCSI participated in the MTN Anti Substance Abuse Program (ASAP) Stakeholders State Roundtable Conference at Hotel Seventeen, Kaduna State.",
      body: [
        "The United Community Support Initiative (UCSI) participated in the MTN Stakeholders State Roundtable Conference under the MTN Anti Substance Abuse Program (ASAP), held on Tuesday, 16th June, 2026, at Hotel Seventeen, Kaduna State.",
        "The roundtable brought together key stakeholders to discuss strategies for addressing substance abuse and promoting healthier communities, especially among young people."
      ]
    },
    {
      id: "news-12",
      articleNumber: 12,
      sortPriority: 14,
      category: "Training",
      slug: "digital-literacy-training-nilest-zaria-jun-2026",
      headline:
        "UCSI Organizes Digital Literacy Training for Girls and Youths at NILEST, Zaria",
      date: "2026-06-03",
      displayDate: "3 June 2026",
      upperDate: "JUNE 03, 2026",
      image: "assets/aistudio/cover_934afe65.png",
      imagePosition: "center 20%",
      gallery: [
        "assets/aistudio/cover_934afe65.png",
        "assets/aistudio/20260521_150244_6e3c78d3.jpg",
        "assets/aistudio/20260521_151527_8eb47918.jpg",
        "assets/aistudio/20260521_155416_005d8326.jpg",
        "assets/aistudio/20260521_155451_9baec4d9.jpg",
        "assets/aistudio/20260521_155456_0ef5bc4e.jpg",
        "assets/aistudio/1779392531989_86d418ca.png",
        "assets/aistudio/1779393031441_86f54ac0.png",
        "assets/aistudio/1779393120042_5c99469d.png",
        "assets/aistudio/VideoCapture_20260521-201234_ce8785f8.jpg",
        "assets/aistudio/VideoCapture_20260521-201259_20bcbf63.jpg",
        "assets/aistudio/VideoCapture_20260521-201339_9dc66200.jpg"
      ],
      caption:
        "Girls and youth boys aged 15 to 18 during the Digital Literacy Training organized and sponsored by the United Community Support Initiative (UCSI) at NILEST, Zaria, on 3rd June, 2026.",
      alt: "Girls and youth boys aged 15 to 18 during the Digital Literacy Training organized by UCSI at NILEST, Zaria, on 3 June 2026",
      excerpt:
        "UCSI organized and sponsored a Digital Literacy Training for girls and youth boys aged 15 to 18 at NILEST, Zaria, on 3 June 2026.",
      body: [
        "The United Community Support Initiative (UCSI) organized and sponsored a Digital Literacy Training for girls and youth boys aged 15 to 18, held at the Nigerian Institute of Leather and Science Technology (NILEST), Zaria, on 3rd June, 2026.",
        "The training was aimed at enhancing digital skills among young people and promoting the effective use of technology for learning, empowerment, and community development."
      ]
    },
    {
      id: "news-13",
      articleNumber: 13,
      sortPriority: 15,
      category: "Training",
      slug: "digital-literacy-training-nilest-zaria-may-2026",
      headline:
        "UCSI Organizes Digital Literacy Training for Girls and Youths at NILEST, Zaria",
      date: "2026-05-21",
      displayDate: "21 May 2026",
      upperDate: "MAY 21, 2026",
      image: "assets/aistudio/cover_dd6650fd.png",
      imagePosition: "55% center",
      gallery: [
        "assets/aistudio/cover_dd6650fd.png",
        "assets/aistudio/20260521_151524_0c6e7a07.jpg",
        "assets/aistudio/20260521_155421_395d40b0.jpg",
        "assets/aistudio/20260521_155451_9baec4d9.jpg",
        "assets/aistudio/20260521_155456_0ef5bc4e.jpg",
        "assets/aistudio/20260521_155527_7cc352f8.jpg",
        "assets/aistudio/20260521_155532_01c02b75.jpg",
        "assets/aistudio/1779392531989_86d418ca.png",
        "assets/aistudio/1779393595785_bf8fe1c3.png",
        "assets/aistudio/VideoCapture_20260521-201224_0dcd537d.jpg"
      ],
      caption:
        "Girls and youth boys aged 15 to 18 during the Digital Literacy Training organized and sponsored by the United Community Support Initiative (UCSI) at NILEST, Zaria, on 21st May, 2026.",
      alt: "Girls and youth boys aged 15 to 18 during the Digital Literacy Training organized by UCSI at NILEST, Zaria, on 21 May 2026",
      excerpt:
        "UCSI organized and sponsored a Digital Literacy Training for girls and youth boys aged 15 to 18 at NILEST, Zaria, on 21 May 2026.",
      body: [
        "The United Community Support Initiative (UCSI) organized and sponsored a Digital Literacy Training for girls and youth boys aged 15 to 18, held at the Nigerian Institute of Leather and Science Technology (NILEST), Zaria, on 21st May, 2026.",
        "The training was aimed at enhancing digital skills among young people and promoting the effective use of technology for learning, empowerment, and community development."
      ]
    },
    {
      id: "news-14",
      articleNumber: 14,
      sortPriority: 16,
      category: "Training",
      slug: "personal-hygiene-training-adolescent-girls-nilest-zaria-may-2026",
      headline:
        "UCSI Organizes Personal Hygiene Training for Adolescent Girls at NILEST, Zaria",
      date: "2026-05-07",
      displayDate: "7 May 2026",
      upperDate: "MAY 07, 2026",
      image: "assets/aistudio/cover_ac243f97.jpg",
      imagePosition: "center 65%",
      gallery: [
        "assets/aistudio/cover_ac243f97.jpg",
        "assets/aistudio/IMG-20260507-WA0001_629183b1.jpg",
        "assets/aistudio/IMG-20260507-WA0002_09193d5c.jpg",
        "assets/aistudio/IMG-20260507-WA0003_0e33cde3.jpg",
        "assets/aistudio/IMG-20260507-WA0004_d0a43eb1.jpg",
        "assets/aistudio/IMG-20260507-WA0005_f5c1d2c9.jpg",
        "assets/aistudio/IMG-20260507-WA0006_cadc725c.jpg",
        "assets/aistudio/IMG-20260507-WA0009_82ad5cee.jpg",
        "assets/aistudio/IMG-20260507-WA0011_ca0a56f2.jpg",
        "assets/aistudio/IMG-20260507-WA0012_d1256d3f.jpg",
        "assets/aistudio/IMG-20260507-WA0013_fe326741.jpg",
        "assets/aistudio/IMG-20260507-WA0014_05ec57b3.jpg",
        "assets/aistudio/IMG-20260507-WA0015_a6388061.jpg",
        "assets/aistudio/IMG-20260507-WA0016_17f6560c.jpg",
        "assets/aistudio/IMG-20260507-WA0017_38ca5b06.jpg",
        "assets/aistudio/IMG-20260507-WA0018_947afbce.jpg",
        "assets/aistudio/IMG-20260507-WA0020_26cfb044.jpg",
        "assets/aistudio/IMG-20260507-WA0021_4f5c9929.jpg",
        "assets/aistudio/IMG-20260507-WA0024_38fe67c3.jpg",
        "assets/aistudio/IMG-20260507-WA0025_2b21a73c.jpg"
      ],
      caption:
        "Adolescent girls during the Personal Hygiene Training organized and sponsored by the United Community Support Initiative (UCSI) at NILEST, Zaria, on 7th May, 2026.",
      alt: "Adolescent girls during the Personal Hygiene Training organized by UCSI at NILEST, Zaria, on 7 May 2026",
      excerpt:
        "UCSI organized and sponsored a Personal Hygiene Training at NILEST, Zaria, to promote good hygiene practices and menstrual health awareness among adolescent girls.",
      body: [
        "The United Community Support Initiative (UCSI) organized and sponsored a Personal Hygiene Training for adolescent girls, held at the Nigerian Institute of Leather and Science Technology (NILEST), Zaria, on 7th May, 2026.",
        "The training was aimed at promoting good personal hygiene practices, menstrual health awareness, and healthy living among adolescent girls."
      ]
    },
    {
      id: "news-15",
      articleNumber: 15,
      sortPriority: 17,
      category: "Training",
      slug: "digital-literacy-training-nilest-zaria-apr-2026",
      headline:
        "UCSI Organizes Digital Literacy Training for Girls and Youths at NILEST, Zaria",
      date: "2026-04-23",
      displayDate: "23 April 2026",
      upperDate: "APRIL 23, 2026",
      image: "assets/aistudio/cover_50514c4d.jpg",
      imagePosition: "center 62%",
      gallery: [
        "assets/aistudio/cover_50514c4d.jpg",
        "assets/aistudio/IMG-20260603-WA0172_523455fc.jpg",
        "assets/aistudio/IMG-20260603-WA0173_fd4af757.jpg",
        "assets/aistudio/IMG-20260603-WA0174_423e3718.jpg",
        "assets/aistudio/IMG-20260603-WA0175_ef50081c.jpg",
        "assets/aistudio/IMG-20260603-WA0176_ea1db8f6.jpg",
        "assets/aistudio/IMG-20260603-WA0177_a0da84e1.jpg",
        "assets/aistudio/IMG-20260603-WA0178_7bf7a7ce.jpg",
        "assets/aistudio/IMG-20260603-WA0188_61dbc7c4.jpg",
        "assets/aistudio/IMG-20260603-WA0190_989ba5ef.jpg",
        "assets/aistudio/IMG-20260603-WA0191_190e55e4.jpg",
        "assets/aistudio/IMG-20260603-WA0192_daeeb789.jpg",
        "assets/aistudio/IMG-20260603-WA0193_3e56cddf.jpg",
        "assets/aistudio/IMG-20260603-WA0194_f2fd019f.jpg",
        "assets/aistudio/IMG-20260603-WA0195_6376b19b.jpg",
        "assets/aistudio/IMG-20260603-WA0196_7ab7a820.jpg",
        "assets/aistudio/IMG-20260603-WA0197_ed7a5ebd.jpg",
        "assets/aistudio/IMG-20260603-WA0198_7fa1d42b.jpg",
        "assets/aistudio/IMG-20260603-WA0199_5b166695.jpg",
        "assets/aistudio/IMG-20260603-WA0200_37598fd3.jpg",
        "assets/aistudio/IMG-20260603-WA0201_d154dcb1.jpg",
        "assets/aistudio/IMG-20260603-WA0202_22f3abdc.jpg",
        "assets/aistudio/IMG-20260603-WA0203_d01fae34.jpg",
        "assets/aistudio/IMG-20260603-WA0204_859557eb.jpg",
        "assets/aistudio/IMG-20260603-WA0205_a634f972.jpg",
        "assets/aistudio/IMG-20260603-WA0206_6e42df67.jpg",
        "assets/aistudio/IMG-20260603-WA0207_034746f4.jpg",
        "assets/aistudio/IMG-20260603-WA0208_906ce328.jpg",
        "assets/aistudio/IMG-20260603-WA0209_8494fb4d.jpg",
        "assets/aistudio/IMG-20260603-WA0211_909f431a.jpg",
        "assets/aistudio/IMG-20260603-WA0212_2088795a.jpg",
        "assets/aistudio/IMG-20260603-WA0213_ccc3cba4.jpg",
        "assets/aistudio/IMG-20260603-WA0214_95f4ad1a.jpg",
        "assets/aistudio/IMG-20260603-WA0215_4e0a16a9.jpg",
        "assets/aistudio/IMG-20260603-WA0216_b64d4b13.jpg",
        "assets/aistudio/IMG-20260603-WA0217_9dfe7986.jpg",
        "assets/aistudio/IMG-20260603-WA0219_27f1525b.jpg",
        "assets/aistudio/IMG-20260603-WA0220_4d61f1ee.jpg",
        "assets/aistudio/IMG-20260603-WA0222_7c1dbc79.jpg",
        "assets/aistudio/IMG-20260603-WA0223_b3c9eb76.jpg",
        "assets/aistudio/IMG-20260605-WA0005_a1960a0c.jpg",
        "assets/aistudio/IMG-20260605-WA0006_ee7fd92b.jpg"
      ],
      caption:
        "Girls and youth boys aged 15 to 18 during the Digital Literacy Training organized and sponsored by the United Community Support Initiative (UCSI) at NILEST, Zaria, on 23rd April, 2026.",
      alt: "Girls and youth boys aged 15 to 18 during the Digital Literacy Training organized by UCSI at NILEST, Zaria, on 23 April 2026",
      excerpt:
        "UCSI organized and sponsored a Digital Literacy Training for girls and youth boys aged 15 to 18 at NILEST, Zaria, on 23 April 2026.",
      body: [
        "The United Community Support Initiative (UCSI) organized and sponsored a Digital Literacy Training for girls and youth boys aged 15 to 18, held at the Nigerian Institute of Leather and Science Technology (NILEST), Zaria, on 23rd April, 2026.",
        "The training was aimed at enhancing digital skills among young people and promoting the effective use of technology for learning, empowerment, and community development."
      ]
    },
    {
      id: "news-16",
      articleNumber: 16,
      sortPriority: 12,
      category: "Advocacy",
      slug: "advocacy-visit-education-secretary-kudan-lga-oct-2026",
      headline: "UCSI Pays Advocacy Visit to Education Secretary, Kudan LGA",
      date: "2026-10-14",
      displayDate: "14 October 2026",
      upperDate: "OCTOBER 14, 2026",
      image: "assets/aistudio/cover_abb1109d.jpg",
      imagePosition: "45% center",
      gallery: [
        "assets/aistudio/cover_abb1109d.jpg",
        "assets/aistudio/20261014_130311_8428ea1c.jpg",
        "assets/aistudio/20261014_130318_761d4174.jpg",
        "assets/aistudio/20261014_130329_f544161a.jpg"
      ],
      caption:
        "Members of the UCSI Team during an advocacy visit to the Education Secretary, Kudan Local Government Area (LGA), on 14th October, 2026.",
      alt: "Members of the UCSI Team during an advocacy visit to the Education Secretary of Kudan LGA on 14 October 2026",
      excerpt:
        "UCSI visited the Education Secretary of Kudan LGA to introduce its work and seek collaboration for programmes targeted at adolescent girls in schools.",
      body: [
        "The United Community Support Initiative (UCSI) paid an advocacy visit to the Education Secretary, Kudan Local Government Area (LGA), on 14th October, 2026.",
        "The visit was to formally introduce UCSI and its work, and to seek collaboration and support for its programmes targeted at adolescent girls in schools within the LGA."
      ]
    },
    {
      id: "news-17",
      articleNumber: 17,
      sortPriority: 3,
      category: "P2P Girls Unit",
      slug: "p2p-girls-capacity-building-training-nov-2026",
      headline:
        "UCSI P2P Girls Unit Holds Capacity Building Training for Members",
      date: "2026-11-28",
      displayDate: "28 November 2026",
      upperDate: "NOVEMBER 28, 2026",
      image: "assets/aistudio/news17_cover_7936b5a1.jpg",
      imagePosition: "center center",
      video: "assets/aistudio/WhatsApp_Video_2026-12-27_at_8.42.06_PM_7936b5a1.mp4",
      poster: "assets/aistudio/news17_poster_7936b5a1.jpg",
      gallery: [],
      caption:
        "Members of the UCSI P2P Girls Unit during a Capacity Building Training conducted by their Manager, Mrs. Aisha Aliyu Gambo, on 28th November, 2026.",
      alt: "Members of the UCSI P2P Girls Unit during a Capacity Building Training conducted by Mrs. Aisha Aliyu Gambo on 28 November 2026",
      excerpt:
        "The UCSI P2P Girls Unit, headed by Mrs. Aisha Aliyu Gambo, conducted a Capacity Building Training to strengthen confidence, communication, and leadership skills.",
      body: [
        "The Peer-to-Peer (P2P) Girls Unit of the United Community Support Initiative (UCSI), headed by their Manager, Mrs. Aisha Aliyu Gambo, conducted a Capacity Building Training for its members on 28th November, 2026.",
        "The training was aimed at strengthening the capacity of the girls as peer leaders, enhancing their confidence, communication, and leadership skills."
      ]
    }
  ];

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSortedArticles() {
    return RAW_ARTICLES.slice().sort(function (a, b) {
      if (a.date !== b.date) {
        return a.date < b.date ? 1 : -1;
      }
      return a.sortPriority - b.sortPriority;
    });
  }

  function findArticle(slugOrId) {
    if (!slugOrId) return null;
    return (
      RAW_ARTICLES.find(function (item) {
        return item.slug === slugOrId || item.id === slugOrId;
      }) || null
    );
  }

  function renderMediaHtml(article, options) {
    const opts = options || {};
    const imgClass = opts.imgClass || "";
    const loading = opts.loading || "lazy";

    const objFit = opts.fit || "cover";

    if (article && article.video && objFit === "contain") {
      const posterAttr = article.poster
        ? ' poster="' + escapeHtml(article.poster) + '"'
        : (article.image ? ' poster="' + escapeHtml(article.image) + '"' : "");
      return (
        '<video class="ucsi-detail-video" controls playsinline preload="metadata"' +
        posterAttr +
        ' aria-label="' +
        escapeHtml(article.alt || article.headline) +
        '">' +
        '<source src="' +
        escapeHtml(article.video) +
        '" type="video/mp4" />' +
        "Your browser does not support HTML5 video playback." +
        "</video>"
      );
    }

    if (article && article.image) {
      const objPos = objFit === "contain" ? "center center" : (article.imagePosition || "center top");
      const imgHtml =
        '<img src="' +
        escapeHtml(article.image) +
        '" alt="' +
        escapeHtml(article.alt || article.headline) +
        '" class="' +
        escapeHtml(imgClass) +
        '" loading="' +
        escapeHtml(loading) +
        '" style="width:100%;height:100%;object-fit:' +
        escapeHtml(objFit) +
        ';object-position:' +
        escapeHtml(objPos) +
        ';display:block;" />';
      if (article.video) {
        return (
          '<span class="ucsi-video-thumb-wrap">' +
          imgHtml +
          '<span class="ucsi-video-play-icon" aria-hidden="true">' +
          '<i class="bi bi-play-fill"></i>' +
          "</span>" +
          "</span>"
        );
      }
      return imgHtml;
    }

    const numLabel =
      "NEWS " + String(article.articleNumber).padStart(2, "0");

    return (
      '<div class="ucsi-photo-pending" role="img" aria-label="' +
      escapeHtml(article.alt || article.headline) +
      '">' +
      '<img src="logo.jpeg" alt="" class="ucsi-photo-pending-logo" aria-hidden="true" />' +
      '<span class="ucsi-photo-pending-label">' +
      escapeHtml(numLabel) +
      "</span>" +
      '<span class="ucsi-photo-pending-note">Photograph Pending</span>' +
      "</div>"
    );
  }

  global.UCSI_NEWS_ARTICLES = getSortedArticles();
  global.UCSI_NEWS_HELPERS = {
    escapeHtml: escapeHtml,
    getSortedArticles: getSortedArticles,
    findArticle: findArticle,
    renderMediaHtml: renderMediaHtml
  };
})(window);
