/**
 * ROSTER 74 -- fresh new-candidate cycle (29
 * people, all freshly researched, zero backlog reuse -- see
 * docs/checkpoints/roster74.md).
 *
 * Generated from `data-pipeline/candidates/*.json` via
 * `src/dev/roster1000/generateRoster74.ts`, which calls
 * `preparePersonSeedForPromotion()` per candidate -- NOT `toPersonSeed()`
 * directly -- and never checks `computedEligibility.eligible`. All are
 * `evidence_approved` as an honest result of evidence-grounded scoring --
 * none targeted eligibility_v2. Every score's rationale is preserved as
 * the inline comment above its Row.
 */
import { build, bio, wiki, type PersonSeed } from "./builder.js";
import type { Person } from "../../core/types.js";

const seeds: PersonSeed[] = [
  {
    id: "p_abala_bose",
    slug: "abala-bose",
    canonicalName: "Abala Bose",
    aliases: ["Lady Abala Bose", "Abala Das", "Abala Basu", "অবলা বসু"],
    birthYear: 1864,
    deathYear: 1951,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["IN"],
    regionCode: "south_asia",
    occupationIds: ["educator", "activist"],
    fieldIds: ["education", "social_reform"],
    impactDomains: ["educational", "social", "historical"],
    tagIds: ["founder", "organizer", "advocate"],
    archetypeIds: ["organizational_leader", "social_influencer"],
    externalIdentity: { wikidataId: "Q3350084" },
    portrait: {
      url: "/portraits/abala-bose-chevalier-1920.jpg",
      source: "Autochrome portrait by Georges Chevalier, 15 July 1920, Archives de la Planete, Musee departemental Albert-Kahn, inventory A 22 270; holder open-data file (593 x 800), cropped at the plate edges, not upscaled.",
      license: "CC BY 4.0, as stated in the holder's open-data record for this item",
      width: 556,
      height: 745,
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      attribution: "Georges Chevalier, Archives de la Planete, Musee departemental Albert-Kahn / Departement des Hauts-de-Seine (A 22 270), CC BY 4.0; cropped",
      attributionUrl: "https://opendata.hauts-de-seine.fr/explore/dataset/archives-de-la-planete/",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_abala_wikidata", kind: "wikidata", title: "Abala Bose (Q3350084), checked live through the Wikidata API: human, English description 'Indian educationist, social reformer, suffragist and travel writer', born 1864, died 1951. Orientation only; supports no row.", url: "https://www.wikidata.org/wiki/Q3350084" }, { id: "src_abala_encyclopedia", kind: "biography", title: "Barbara Morgan, 'Bose, Abala (1865-1951)', Women in World History: A Biographical Encyclopedia (Gale, read on Encyclopedia.com). CANONICAL SIGNIFICANCE SOURCE: Indian educator and reformer; as secretary of the Brahmo Balika Shikshalaya broadened its curriculum, launched the Nari Shiksha Samiti in 1919, set up a home for widows and a women's industrial co-operative home. Short entry.", url: "https://encyclopedia.com/women/encyclopedias-almanacs-transcripts-and-maps/bose-abala-1865-1951" }, { id: "src_abala_geddes", kind: "biography", title: "Patrick Geddes, The Life and Work of Sir Jagadis C. Bose (London: Longmans, Green, 1920; scan of the Cornell University Library copy, relevant chapters read). A contemporary friend's biography of her husband: her medical studies, the couple's travels, their shared economies, and her leadership in running a girls' high school in Calcutta. Admiring, and centred on her husband.", url: "https://archive.org/details/cu31924012222778" }, { id: "src_abala_report", kind: "archive", title: "Nari Siksha Samiti, Twenty-Second Annual Report, 1940-41 (issued under Abala Bose as Honorary Secretary; scan text read in part): aims, schools founded since 1919, the widows' home, teacher training, industrial school and adult classes. The organisation's own account, so self-reported.", url: "https://archive.org/details/narisikshasamiti0000abal_q9s7" }, { id: "src_abala_liberals", kind: "press", title: "'The Resolute Abala Bose: Educationist, Suffragist, Philanthropist', Indian Liberals (essay, read in full). Modern popular account of her school secretaryship, the Samiti, work with widows and her argument for women's education in the Modern Review. Admiring.", url: "https://indianliberals.in/content/the-resolute-abala-bose/" }, { id: "src_abala_betterindia", kind: "press", title: "Divya Sethu, 'This Little Known Bose Was a Feminist Icon Who Fought For The Education of Widows', The Better India (7 January 2021; read in full). Popular account that largely parallels the Indian Liberals essay; not counted as a separate evidence family.", url: "https://www.thebetterindia.com/246706/lady-abala-bose-indian-feminist-jagadish-chandra-bose-radio-science-women-education-widow-upliftment-british-raj-womens-suffrage-inspiration-div200" }, { id: "src_abala_ptti", kind: "institution", title: "Vidyasagar Bani Bhawan Primary Teachers' Training Institute, 'About Us' (read): says Lady Abala Bose founded it, dating it to 1925, to give vocational training to distressed women and widows. Founder tribute by the successor institution.", url: "https://vidyasagarbanibhawan.wbptti.in/about-us/" }],
    rows: {
      // [src_abala_encyclopedia, src_abala_liberals, src_abala_report, src_abala_ptti | 1919-1935 | encyclopedia entry, essay, organisation report, institute page] She is credited with launching the Nari Shiksha Samiti in 1919, with a home where widows could study and train as teachers, and later with an industrial co-operative home for women; the Samiti's report records new schools opened from its first year. The institutions are well attested, but how much of each initiative was hers alone rather than her committee's is not documented. SELF-CALIBRATION (agent): Lowered because founding credit comes mostly from admiring later accounts, a successor institute and her own organisation, and the widows' home is dated differently (1922 in the report, 1925 elsewhere).
      proactive_agency: [72, 0.62, "s", "A"],
      // [src_abala_geddes, src_abala_encyclopedia, src_abala_liberals, src_abala_report | 1910-1941 | contemporary biography, encyclopedia entry, essay, organisation report] She was secretary of the Brahmo Balika Shikshalaya from 1910 for some twenty-six years, Geddes writing in 1920 credits her leadership in running a highly efficient girls' high school, and the 1940-41 report is issued under her as Honorary Secretary of the Samiti. Sustained office-holding with one contemporary witness; little detail on how she led.
      leadership_drive: [72, 0.62, "s", "A"],
      // [src_abala_report, src_abala_liberals, src_abala_encyclopedia | 1910-1941 | organisation report, essay, encyclopedia entry] The school secretaryship ran for about twenty-six years and she was still the Samiti's Honorary Secretary in its twenty-second year; the report shows the widows' home growing from two residents in a rented house to its own building, while also admitting closed schools and refused applicants. Duration is documented; the report is her organisation's own. SELF-CALIBRATION (agent): Lowered slightly because the growth figures are the organisation's own.
      persistence: [72, 0.6, "s", "A"],
      // [src_abala_report, src_abala_liberals, src_abala_encyclopedia | 1910-1941 | organisation report, essay, encyclopedia entry] Across three decades her organised work was directed at girls' schooling, teacher training for women and a means of livelihood for widows. The stated aims come from the Samiti's own report and later admiring accounts; the pattern is consistent but private motives are not documented. SELF-CALIBRATION (agent): Lowered because the aims are self-stated or retold admiringly.
      impact_motivation: [72, 0.58, "s", "A"],
      // [src_abala_report, src_abala_liberals | 1919-1938 | organisation report, essay] The Samiti's programme was built in connected stages: girls' schools, then a widows' home to meet the shortage of women teachers, then a junior training school in 1935 and adult classes from 1938. The sequence is documented in the organisation's own report; how far she personally designed it is inferred from her office.
      planning_orientation: [66, 0.54, "s", "A"],
      // [src_abala_liberals, src_abala_betterindia | 1910-1919 | essay, online feature] The accounts say she brought prominent Calcutta figures together to set up the Samiti and asked Sister Nivedita to help train kindergarten teachers at the school. Both accounts are modern popular retellings that overlap. SELF-CALIBRATION (agent): Lowered to inference because both accounts are one popular retelling.
      collaboration: [58, 0.4, "i", "A"],
      // [src_abala_geddes, src_abala_encyclopedia, src_abala_liberals | 1887-1933 | contemporary biography, encyclopedia entry, essay] She had studied medicine, travelled widely in India and abroad with her husband, and is said to have visited schools in Europe and brought methods home; Geddes mentions her active cultural interests.
      curiosity: [60, 0.44, "s", "A"],
      // [src_abala_encyclopedia, src_abala_liberals | 1910-1936 | encyclopedia entry, essay] As school secretary she is said to have broadened the curriculum with self-defence training and introduced the Montessori method. Two brief later accounts, with no detail on trials or revisions.
      experimentation: [62, 0.44, "i", "A"],
      // [src_abala_liberals, src_abala_betterindia, src_abala_report | undated essay; 1941 | essay, online feature, organisation report] Later writers quote her Modern Review argument that girls should be educated because a woman, like a man, is first of all a mind, rather than to improve marriage prospects. The original article was not read, the two retellings are not independent, and her own organisation's 1941 report states a more conventional aim of training good wives and mothers who could also earn if needed. SELF-CALIBRATION (agent): Lowered: one quoted statement, original not read, with a more conventional aim in the organisation's own report.
      independent_thinking: [58, 0.36, "i", "A"],
    },
  },
  {
    id: "p_abu_l_qasim_arif_qazvini",
    slug: "abu-l-qasim-arif-qazvini",
    canonicalName: "Aref Qazvini",
    aliases: ["Abu'l-Qasim 'Arif Qazvini", "'Arif Qazvini", "Arif of Qazvin", "Abolqasem Aref Qazvini", "عارف قزوینی"],
    birthYear: 1882,
    deathYear: 1934,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["IR"],
    regionCode: "west_asia",
    occupationIds: ["poet", "songwriter", "singer", "composer"],
    fieldIds: ["music", "literature"],
    impactDomains: ["artistic", "cultural", "literary"],
    tagIds: ["innovator", "advocate"],
    archetypeIds: ["creative_creator"],
    externalIdentity: { wikidataId: "Q2654962" },
    portrait: {
      url: "/portraits/abu-l-qasim-arif-qazvini-unknown-1914.jpg",
      source: "Photograph (photographer not credited) printed as a plate captioned 'The Poet 'Arif of Qazwin' in Edward G. Browne, The Press and Poetry of Modern Persia (Cambridge University Press, 1914); Internet Archive scan of a University of Toronto copy, leaf n356. Cropped and downscaled from the 1958 x 3146 page image; not upscaled.",
      license: "Treated as public domain on age: published in 1914 (before 1931 in the United States) with no photographer credited; an inference from the publication date, not a conclusive determination for every jurisdiction",
      width: 736,
      height: 1000,
      licenseUrl: "https://archive.org/details/presspoetryofmod00browuoft",
      attribution: "Photographer unknown; plate in Edward G. Browne, The Press and Poetry of Modern Persia (Cambridge University Press, 1914); scan via Internet Archive, University of Toronto",
      attributionUrl: "https://archive.org/details/presspoetryofmod00browuoft/page/n356",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_aref_wikidata", kind: "wikidata", title: "Wikidata entry for Aref Qazvini (Q2654962): human, Iranian poet, lyricist and musician, born 1882, died 21 January 1934. Identity and orientation only; supports no score.", url: "https://www.wikidata.org/wiki/Q2654962" }, { id: "src_aref_golha", kind: "institution", title: "Sayyid Ali Riza Mir-Alinaqi, 'Arif Qazvini', biography on the Golha music archive site: his training, move from court circles to the constitutional cause, concerts and later seclusion.", url: "https://www.golha.co.uk/en/people/257" }, { id: "src_aref_browne", kind: "biography", title: "Edward G. Browne, The Press and Poetry of Modern Persia (Cambridge University Press, 1914): a contemporary notice of Arif as poet and singer, his 1913 imprisonment, and one of his poems in translation.", url: "https://archive.org/details/presspoetryofmod00browuoft" }, { id: "src_aref_bagriacik", kind: "institution", title: "Yesim Isik Bagriacik, 'An Enthusiastic Poet in the Persian Constitutional Period: Arif Qazvini', e-Sarkiyat Journal of Oriental Scientific Research 12:3 (2020), in Turkish. Draws on his collected poems and Persian scholarship, and is critical on some points.", url: "https://dergipark.org.tr/en/download/article-file/1109423" }, { id: "src_aref_rezania", kind: "institution", title: "Mehdi Rezania (University of Alberta), 'Archiving of Persian Classical Music in the Past Century', MELA Notes: on the circulation and effect of his political songs.", url: "https://journalpub.escholarship.org/melanotes/article/62283/galley/48629/download" }, { id: "src_aref_iran1400", kind: "institution", title: "Mehdi Rezania, 'One Hundred Years of Persian Classical Music', Iran 1400 Project (2023): places him among late Qajar innovators and later among traditionalists.", url: "https://iran1400.org/content/one-hundred-years-of-persian-classical-music/" }],
    rows: {
      // [src_aref_bagriacik, src_aref_golha, src_aref_iran1400 | 1906-1924 | scholarly article, archive biography, music history essay] He took the tasnif, an older song form used mainly for entertainment, and wrote, composed and sang it on political and social themes; later writers describe him as the leading song-writer of the period and as an innovator in late Qajar music. The form itself and the wider push for change were not his alone, and he later resisted more radical musical reform, so the score is not higher. Self-calibration lowered score and confidence.
      creative_originality: [76, 0.65, "s", "A"],
      // [src_aref_browne, src_aref_bagriacik, src_aref_golha | 1911-1928 | contemporary account, scholarly article, archive biography] A verse offensive to the Regent led to his imprisonment in early 1913, after which he escaped to Isfahan; after returning from Istanbul he went on criticising the government from the concert stage, and he also wrote sharp invective against opponents. The pattern of open confrontation is documented across independent accounts and carried real costs. Self-calibration lowered score and confidence slightly.
      conflict_tolerance: [76, 0.66, "d", "D"],
      // [src_aref_bagriacik, src_aref_golha, src_aref_browne | 1906-1924 | scholarly article, archive biography, contemporary account] Over many years he put songs and poems to the service of constitutional government and national independence, performing them at public and patriotic meetings and treating stage performance as serious work. The reading of his aims rests partly on his own poems as interpreted by one scholar. Self-calibration lowered score and confidence.
      impact_motivation: [74, 0.58, "s", "A"],
      // [src_aref_browne, src_aref_golha, src_aref_rezania | 1906-1924 | contemporary account, archive biography, journal article] The notice printed by Browne says he sang at public meetings in a charming and affecting manner to warm applause, and later writers say his concerts and songs moved wide audiences and helped rally support. These are admiring accounts of audience response, with little detail on opinions actually changed. Self-calibration lowered score and confidence.
      persuasiveness: [68, 0.52, "s", "A"],
      // [src_aref_golha, src_aref_bagriacik, src_aref_browne | 1906-1913 | archive biography, scholarly article, contemporary account] He had found favour in court circles and was being groomed as a court singer, but turned to the constitutional cause and later published verse that brought imprisonment. How far he weighed these risks is not recorded, so this is an inference from the choices. Self-calibration lowered score and confidence.
      risk_tolerance: [68, 0.5, "s", "D"],
      // [src_aref_bagriacik, src_aref_golha | 1906-1924 | scholarly article, archive biography] He staged repeated concerts, including at the Grand Hotel in Tehran, to carry his social and political songs directly to listeners. The same scholar notes that a wish to open a music school did not lead to concrete steps, so the score stays moderate. Self-calibration lowered score and confidence.
      proactive_agency: [68, 0.5, "s", "A"],
      // [src_aref_browne, src_aref_bagriacik | 1911-1928 | contemporary account, scholarly article] A contemporary notice calls him a man of dervish-like disposition, and the article reports that in 1928 he walked on without joining the cheering for Reza Shah in Hamadan. Two slight signs of keeping his own course; his later letter praising the government under pressure points the other way. Self-calibration lowered score and confidence.
      autonomy_need: [60, 0.38, "i", "D"],
    },
  },
  {
    id: "p_asako_hirooka",
    slug: "asako-hirooka",
    canonicalName: "Asako Hirooka",
    aliases: ["Hirooka Asako", "広岡浅子"],
    birthYear: 1849,
    deathYear: 1919,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["entrepreneur", "philanthropist"],
    fieldIds: ["business", "education", "social_reform"],
    impactDomains: ["entrepreneurial", "industrial", "educational", "social"],
    tagIds: ["founder", "self_taught", "leader", "advocate"],
    archetypeIds: ["entrepreneurial_builder", "institution_builder"],
    externalIdentity: { wikidataId: "Q18011700" },
    portrait: {
      url: "/portraits/asako-hirooka-unknown-1916.jpg",
      source: "Oval portrait photograph of Hirooka Asako printed in Fujin Shuho vol. 2 no. 9 (February 1916; National Diet Library item 1580442), shown on the library's site 'Portraits of Modern Japanese Historical Figures'. The site's 549 x 697 pixel file is used as is.",
      license: "Presumed public domain: the National Diet Library states that all images in this digital exhibition are in the public domain and reusable, with the source cited; printed in Japan in 1916 (pre-1957 Japanese photograph; published before 1931 for the United States). Photographer not named.",
      width: 549,
      height: 697,
      licenseUrl: "https://www.ndl.go.jp/portrait/e/about",
      attribution: "Portrait of Hirooka Asako, from Fujin Shuho (1916). Source: National Diet Library, Japan, Portraits of Modern Japanese Historical Figures.",
      attributionUrl: "https://www.ndl.go.jp/portrait/e/datas/6003.html",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_asako_wikidata", kind: "wikidata", title: "Hirooka Asako (Q18011700), checked through the Wikidata API: human, born 18 October 1849, died 14 January 1919. Orientation only.", url: "https://www.wikidata.org/wiki/Q18011700" }, { id: "src_asako_ndl", kind: "institution", title: "National Diet Library, Portraits of Modern Japanese Historical Figures: Hirooka Asako", url: "https://www.ndl.go.jp/portrait/e/datas/6003.html" }, { id: "src_asako_jwu40", kind: "biography", title: "Forty-Year History of Japan Women's College (Nihon Joshi Daigakko yonjunenshi, 1942): founding account and memorial biography of Hirooka Asako (National Diet Library digitised text)", url: "https://dl.ndl.go.jp/pid/1142385" }, { id: "src_asako_zaikai", kind: "biography", title: "Zaikai bukko ketsubutsu den (Lives of Departed Business Leaders), Jitsugyo no Sekaisha, 1936: entry on Hirooka Asako", url: "https://dl.ndl.go.jp/pid/1228946" }, { id: "src_asako_yamamuro", kind: "archive", title: "Yamamuro Gunpei, Christianity and the Japanese (Kirisutokyo to Nihonjin, 1920): the author's first-hand account of his exchange with Hirooka Asako", url: "https://dl.ndl.go.jp/pid/963226" }, { id: "src_asako_katagiri", kind: "institution", title: "Katagiri Yoshio, Naruse Jinzo at the most difficult period: from returning home to the foundation of Japan Women's University (Japan Women's University repository)", url: "https://jwu.repo.nii.ac.jp/record/3114/files/11%20%E4%BA%BA%E9%96%93%E7%A0%94%E7%A9%B655%20%E8%AB%96%E6%96%87%20%E7%89%87%E6%A1%90%E5%85%88%E7%94%9F.pdf" }, { id: "src_asako_jjs", kind: "institution", title: "Garrett L. Washington and Alexandre Roy, A Businesswoman in Meiji Japan, Journal of Japanese Studies 52(2), 2026 (abstract only was read)", url: "https://www.citedrive.com/en/discovery/a-businesswoman-in-meiji-japan/" }, { id: "src_asako_ct", kind: "press", title: "Christian Today Japan, report on the Naruse Memorial Hall exhibition about Hirooka Asako (14 March 2016)", url: "https://www.christiantoday.co.jp/articles/19821/20160314/nhk-asagakita-hirooka-asako.htm" }, { id: "src_asako_jikihitsu", kind: "institution", title: "National Diet Library handwriting exhibition: Hirooka Asako's 1908 letter about a go match", url: "https://www.ndl.go.jp/jikihitsu/part2/s6_1" }],
    rows: {
      // [src_asako_jwu40, src_asako_zaikai, src_asako_jjs, src_asako_ndl | 1868-1904 | college history, business biography, journal abstract, national library] After the Meiji upheaval she herself took up the family's banking and mine supervision, in a household where the business had been left to managers; the journal abstract reports that she played a leading role in developing and managing the Uruno coal mine.
      proactive_agency: [78, 0.7, "d", "A"],
      // [src_asako_jwu40, src_asako_katagiri, src_asako_ct | 1896-1919 | college history, scholarly article, press] She put up 5,000 yen early in the campaign for a women's college, sought other backers, arranged the Mitsui family's help with the Mejiro site and kept visiting and encouraging students after it opened. The accounts all descend from the college's own records.
      impact_motivation: [76, 0.68, "d", "A"],
      // [src_asako_jwu40, src_asako_zaikai, src_asako_jjs | 1880s-1901 | college history, business biography, journal abstract] With one other backer she undertook to carry the cost of the college campaign if it failed, and she took on a struggling coal mine. A 1936 business biography adds that she at times lived among the miners and carried a pistol while directing them; that story has a single traced origin here.
      risk_tolerance: [74, 0.6, "d", "D"],
      // [src_asako_jjs, src_asako_katagiri, src_asako_jwu40 | 1884-1901 | journal abstract, scholarly article, college history] The journal abstract says she drew on family and professional networks and direct management to turn the mine around; for the college she used her birth family's ties to help obtain land and recruit supporters.
      resourcefulness: [72, 0.6, "s", "A"],
      // [src_asako_ndl, src_asako_zaikai, src_asako_yamamuro | 1884-1919 | national library, business biography, first-hand account] Her activity ran across coal mining, banking, life insurance, women's higher education, relief work and, late in life, religious speaking.
      cross_domain_range: [70, 0.64, "d", "A"],
      // [src_asako_jwu40, src_asako_zaikai | 1884-1910s | college history, business biography] She directed mine operations, served on the college's founding committee, supervised students strictly at its summer dormitory and initiated a support body for the alumnae association.
      leadership_drive: [70, 0.58, "s", "A"],
      // [src_asako_jjs, src_asako_jwu40 | 1884-1901 | journal abstract, college history] The abstract credits her determination in turning a failing mine project into a profitable one, and the college history shows support sustained through a slow campaign. The full article was not read.
      persistence: [68, 0.5, "s", "A"],
      // [src_asako_jwu40, src_asako_ct, src_asako_yamamuro | 1896-1910s | college history, press, first-hand account] She did not endorse Naruse at their first meeting, then committed after reading his book; late in life, Yamamuro records, she asked his judgement on a spiritual difficulty and accepted his rebuke that her go playing was getting in the way.
      belief_updating: [65, 0.52, "s", "A"],
      // [src_asako_ct, src_asako_jwu40, src_asako_zaikai | 1860s-1900s | press, college history, business biography] She is reported to have read boys' texts despite a household ban and later stepped into business roles not expected of a merchant's wife. The childhood account goes back to her own recollections.
      independent_thinking: [68, 0.5, "s", "A"],
      // [src_asako_jwu40, src_asako_yamamuro, src_asako_jikihitsu | 1867-1910s | college history, first-hand account, letter] She taught herself arithmetic and bookkeeping, took up the study of religious philosophy late in life and followed go closely. The self-teaching account is likely drawn from her own telling.
      curiosity: [60, 0.4, "i", "A"],
      // [src_asako_jwu40 | 1867-1868 | college history] The college history says she studied bookkeeping at night against the chance that the family fortune might decline. A single account, probably resting on her own recollection.
      planning_orientation: [58, 0.38, "i", "A"],
      // [src_asako_jwu40, src_asako_katagiri | 1896-1901 | college history, scholarly article] She personally solicited support and widened the circle of backers; the sources do not show how much any given person was moved by her own argument.
      persuasiveness: [62, 0.42, "i", "A"],
    },
  },
  {
    id: "p_carl_christian_reindorf",
    slug: "carl-christian-reindorf",
    canonicalName: "Carl Christian Reindorf",
    aliases: ["C. C. Reindorf", "Carl Reindorf"],
    birthYear: 1834,
    deathYear: 1917,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["GH"],
    regionCode: "sub_saharan_africa",
    occupationIds: ["historian", "religious_leader", "teacher"],
    fieldIds: ["history", "religion", "education"],
    impactDomains: ["historical", "literary", "educational"],
    tagIds: ["field_researcher", "cross_disciplinary", "independent"],
    archetypeIds: ["scholarly_specialist", "independent_creator"],
    externalIdentity: { wikidataId: "Q1037319" },
    portrait: {
      url: "/portraits/carl-christian-reindorf-unknown-1895.jpg",
      source: "Oval photographic portrait (photographer not named) on the title page of C. C. Reindorf, History of the Gold Coast and Asante (Basel: printed for the author, 1895), directly under the printed author name; Brandeis University Libraries copy scanned by the Internet Archive. Cropped from the title page, not upscaled.",
      license: "Presumed public domain: published in 1895 (before 1931 for the United States); photographer uncredited, so the position elsewhere is inferred from age and is not a conclusive determination.",
      width: 680,
      height: 1027,
      licenseUrl: "https://archive.org/details/historyofgoldcoa00rein",
      attribution: "Photographer unknown; title page of C. C. Reindorf, History of the Gold Coast and Asante (1895); Brandeis University Libraries copy via the Internet Archive",
      attributionUrl: "https://archive.org/details/historyofgoldcoa00rein/page/n4",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_reindorf_wikidata", kind: "wikidata", title: "Carl Christian Reindorf (Q1037319), verified live via the Wikidata API: human, born 1834, died 1917. Orientation only; not used as support for any row.", url: "https://www.wikidata.org/wiki/Q1037319" }, { id: "src_reindorf_jenkins", kind: "biography", title: "Paul Jenkins, 'Reindorf, Carl Christian', Dictionary of African Christian Biography (reproduced from the Biographical Dictionary of Christian Missions, 1998). CANONICAL SIGNIFICANCE SOURCE: first African to publish a full-length Western-style history of a region of Africa; notes family records of respected healing and a Basel Mission archive picture of a pastor able to take an independent line.", url: "https://dacb.org/stories/ghana/reindorf2-carl/" }, { id: "src_reindorf_ofosu", kind: "biography", title: "L. H. Ofosu-Appiah, 'Reindorf, Carl Christian', Encyclopaedia Africana Dictionary of African Biography, reprinted in the Dictionary of African Christian Biography: detailed life as trader, catechist, teacher, farmer, wartime surgeon, pastor and historian.", url: "https://dacb.org/stories/ghana/reindorf3-carl/" }, { id: "src_reindorf_dacb", kind: "biography", title: "'Reindorf, Carl Christian', short biography in the Dictionary of African Christian Biography.", url: "https://dacb.org/stories/ghana/reindorf-carl/" }, { id: "src_reindorf_preface", kind: "archive", title: "C. C. Reindorf, preface (dated Christiansborg, 1889) to 'History of the Gold Coast and Asante' (Basel, 1895): the author's own account of his purpose and method.", url: "https://archive.org/details/historyofgoldcoa00rein" }, { id: "src_reindorf_christaller", kind: "archive", title: "J. G. Christaller, 'Prefatory Remarks of the author's friend who carried the work through the press', in Reindorf's 'History of the Gold Coast and Asante' (Basel, 1895): the difficulty of getting the book printed and the revision of the manuscript.", url: "https://archive.org/details/historyofgoldcoa00rein" }, { id: "src_reindorf_historyinafrica", kind: "institution", title: "'Examining text sediments', History in Africa (Cambridge University Press), on the annotated edition of Reindorf's History (opening extract only read; full text not accessed): Ga manuscripts in Basel and written and oral sources.", url: "https://www.cambridge.org/core/journals/history-in-africa/article/examining-text-sedimentscommending-a-pioneer-historian-as-an-african-herodotus-on-the-making-of-the-new-annotated-edition-of-cc-reindorfs-history-of-the-gold-coast-and-asante1/ADCDBFAD195A4EEFABD4E81255C58D15" }],
    rows: {
      // [src_reindorf_preface, src_reindorf_christaller, src_reindorf_jenkins | 1860-1895 | author's preface, friend's remarks, reference biography] He collected and compared traditions over many years, finished the book in 1889 despite elders at first withholding information, and kept seeking a printer after printing at home was impossible and attempts in England failed.
      persistence: [72, 0.58, "s", "A"],
      // [src_reindorf_preface, src_reindorf_jenkins | 1860-1889 | author's preface, reference biography] He describes learning traditions from his grandmother, a strong wish to complete them, and gathering material from more than two hundred people of both sexes. The detail is essentially his own account, which the biography repeats.
      curiosity: [72, 0.55, "s", "A"],
      // [src_reindorf_ofosu, src_reindorf_dacb, src_reindorf_jenkins | 1850-1912 | reference biographies] Sustained work as catechist, teacher and pastor, farmer with a coffee plantation, healer who also served as an assistant surgeon in local wars, Ga hymn writer and Bible reviser, and historian.
      cross_domain_range: [76, 0.64, "d", "A"],
      // [src_reindorf_ofosu, src_reindorf_dacb | 1862-1893 | reference biographies] He started a school at Mayera and paid boys' costs to draw them to it, set up a coffee plantation and began mission work in Accra town. Several of these were also tasks of a church post, so the personal initiative is only partly separable.
      proactive_agency: [64, 0.5, "s", "A"],
      // [src_reindorf_jenkins, src_reindorf_preface, src_reindorf_ofosu | 1846-1895 | reference biographies, author's preface] The mission archive suggests he could state an independent line against missionaries; he argued that his country's history needed writing by someone with access to its traditions; as a youth he left a school over the way a language was taught.
      independent_thinking: [64, 0.48, "s", "A"],
      // [src_reindorf_preface, src_reindorf_ofosu | 1889-1912 | author's preface, reference biography] He states that the book was meant to get his countrymen studying and collecting their history, and he later returned to work on the Ga Bible. The purpose is largely his own statement.
      impact_motivation: [64, 0.48, "s", "A"],
      // [src_reindorf_preface, src_reindorf_historyinafrica | 1889 | author's preface, journal article extract] He says he compared the traditions to reach the truth, used European published accounts and manuscripts, and states which regions and records he could not cover. No independent assessment of the method was read in full.
      analytical_rigor: [60, 0.44, "i", "A"],
      // [src_reindorf_preface, src_reindorf_christaller | 1864-1895 | author's preface, friend's remarks] Without access to government records, he combined oral accounts, borrowed manuscripts and translated German works, and obtained printing through friends in Basel.
      resourcefulness: [58, 0.42, "i", "A"],
      // [src_reindorf_preface, src_reindorf_christaller | 1889-1895 | author's preface, friend's remarks] He invited readers to correct and extend his work, said no one person could complete it, and relied on colleagues for translation and revision.
      collaboration: [54, 0.4, "i", "A"],
    },
  },
  {
    id: "p_casely_hayford",
    slug: "casely-hayford",
    canonicalName: "J. E. Casely Hayford",
    aliases: ["Casely Hayford", "Joseph Ephraim Casely Hayford", "Ekra-Agyeman"],
    birthYear: 1866,
    deathYear: 1930,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["GH"],
    regionCode: "sub_saharan_africa",
    occupationIds: ["lawyer", "editor", "writer", "political_activist"],
    fieldIds: ["law", "journalism", "literature", "politics"],
    impactDomains: ["social", "literary", "historical"],
    tagIds: ["founder", "organizer", "advocate", "cross_disciplinary"],
    archetypeIds: ["social_influencer", "institution_builder"],
    externalIdentity: { wikidataId: "Q327522" },
    portrait: {
      url: "/portraits/casely-hayford-unknown-1913.jpg",
      source: "Photograph of Casely Hayford in barrister's wig and gown (photographer not named), top right of a four-portrait plate captioned 'Casely Hayford, Esq., Barrister-at-Law, Secundi, Africa, Author of Gold Coast Native Institutions' in William H. Ferris, The African Abroad, vol. 2 (New Haven, 1913); Library of Congress copy scanned by the Internet Archive. Cropped from the plate scan, not upscaled.",
      license: "Presumed public domain in the United States: published there in 1913 (before 1931). Photographer uncredited, so the position in other countries is inferred from age and is not a conclusive determination.",
      width: 690,
      height: 989,
      licenseUrl: "https://archive.org/details/africanabroadorh02ferr",
      attribution: "Photographer unknown; plate in W. H. Ferris, The African Abroad, vol. 2 (1913); Library of Congress copy via the Internet Archive",
      attributionUrl: "https://archive.org/details/africanabroadorh02ferr/page/n330",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_casely_wikidata", kind: "wikidata", title: "J. E. Casely Hayford (Q327522), verified live via the Wikidata API: human, born 29 September 1866, died 11 August 1930. Orientation only; not used as support for any row.", url: "https://www.wikidata.org/wiki/Q327522" }, { id: "src_casely_wikipedia", kind: "wikipedia", title: "Wikipedia, 'J. E. Casely Hayford'. Orientation only; not used as support for any row.", url: "https://en.wikipedia.org/wiki/J._E._Casely_Hayford" }, { id: "src_casely_eluwa", kind: "institution", title: "Gabriel I. C. Eluwa, 'The Colonial Office and the Emergence of the National Congress of British West Africa', PhD thesis, Michigan State University, 1967 (scan read in the biographical, founding, London delegation, Legislative Council and later-session passages). CANONICAL SIGNIFICANCE SOURCE: calls Casely Hayford the dominant personality behind the Congress, while crediting Dr Akiwande Savage of Nigeria with the idea; also records shortcomings (self-confidence that ignored needed allies, weak branch organisation) and critics who called his conduct opportunist.", url: "https://d.lib.msu.edu/etd/39851" }, { id: "src_casely_ewb", kind: "biography", title: "Encyclopedia of World Biography, 'J. E. Casely Hayford', as published on Encyclopedia.com: journalism posts, law studies, education schemes, land-bill opposition, books and the Congress, which it says lacked mass support.", url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/j-e-casely-hayford" }, { id: "src_casely_innertemple", kind: "institution", title: "The Inner Temple, 'Joseph Ephraim Casely Hayford' (Celebrating Diversity at the Bar): call to the Bar in 1896, journalism, the 1911 land protest and the Legislative Council.", url: "https://www.innertemple.org.uk/celebrating-diversity-at-the-bar/joseph-ephraim-casely-hayford/" }, { id: "src_casely_quarcoopome", kind: "institution", title: "S. S. Quarcoopome, 'The Politics and Nationalism of A. W. Kojo Thompson, 1924-1944', Research Review (University of Ghana), new series vol. 7, 1991: the split from the Aborigines' Rights Protection Society, opposition to the Congress, and Casely Hayford's later regret at having refused a legislative nomination.", url: "https://d.lib.msu.edu/asrvns/95" }, { id: "src_casely_ferris", kind: "biography", title: "William H. Ferris, 'The African Abroad', vol. 2 (New Haven: Tuttle, Morehouse & Taylor, 1913): captioned portrait of Casely Hayford and a short contemporary notice of him as barrister and author.", url: "https://archive.org/details/africanabroadorh02ferr/page/n330" }],
    rows: {
      // [src_casely_eluwa, src_casely_ewb, src_casely_quarcoopome | 1912-1930 | doctoral thesis, reference biography, journal article] Leadership of the West African congress idea passed to him; he convened and founded the Congress with others, later presided over it and remained its main source of energy until his death, after which it lapsed. He conceded the first presidency to T. Hutton Mills.
      leadership_drive: [74, 0.66, "d", "A"],
      // [src_casely_eluwa, src_casely_ewb | 1888-1921 | doctoral thesis, reference biography] Concrete initiatives: sounding out leading people in the other colonies about a conference, writing to Dr Savage in November 1918 to urge action, gathering letters from chiefs after the 1921 setback, and helping start newspapers and education schemes.
      proactive_agency: [70, 0.6, "d", "A"],
      // [src_casely_eluwa, src_casely_ewb | 1897-1930 | doctoral thesis, reference biography] The congress idea was pursued from before the First World War to its 1920 inauguration and then through sessions up to 1929-30, despite the rejection of its London petition; his opposition to colonial land bills began in 1897 and continued in 1911-1913. The continuity is documented; the thesis supplies most of the detail.
      persistence: [70, 0.58, "s", "A"],
      // [src_casely_eluwa, src_casely_ewb, src_casely_innertemple | 1885-1930 | doctoral thesis, reference biography, professional body] Sustained work as teacher-principal, newspaper editor, barrister, author of legal-political studies and a novel, and legislator, with output in each.
      cross_domain_range: [74, 0.64, "d", "A"],
      // [src_casely_eluwa, src_casely_quarcoopome | 1912-1921 | doctoral thesis, journal article] In April 1921 he attacked Nana Ofori Atta I at length and by name in the Legislative Council over the chief's opposition to the Congress; he and his supporters had also broken with the older leadership of the Aborigines' Rights Protection Society. The thesis records the bitterness this carried.
      conflict_tolerance: [68, 0.58, "d", "D"],
      // [src_casely_eluwa, src_casely_ewb | 1903-1929 | doctoral thesis, reference biography] Books, speeches and organised campaigns repeatedly aimed at representation, land rights and African education. Much of the statement of purpose is his own writing as summarised by others, so confidence is limited.
      impact_motivation: [66, 0.5, "s", "A"],
      // [src_casely_eluwa, src_casely_ewb | 1888-1911 | doctoral thesis, reference biography] He argued that Gold Coast institutions already embodied representative government and criticised uncritical adoption of European customs. He drew openly on Blyden and the thesis calls his views fairly representative of his circle.
      independent_thinking: [58, 0.42, "i", "A"],
      // [src_casely_eluwa | 1920-1921 | doctoral thesis] He drew delegates from four colonies into one conference and obtained letters and declarations from chiefs backing the Congress, but the London petition was rejected and the thesis says some letters may have been prompted by him. Admirers' praise of his oratory is not counted.
      persuasiveness: [56, 0.4, "i", "A"],
      // [src_casely_quarcoopome, src_casely_eluwa | 1925-1927 | journal article, doctoral thesis] After boycotting under the 1925 constitution he came to regret refusing a nomination, praised a colleague who had fought from within, and re-entered the council as an elected member. Critics read such moves as opportunism.
      adaptability: [58, 0.46, "s", "D"],
      // [src_casely_eluwa, src_casely_quarcoopome | 1912-1925 | doctoral thesis, journal article] He worked with Dr Savage and colleagues in four colonies and ceded the first presidency to an elder colleague, yet split from the older Society leadership and failed to bring many chiefs along.
      collaboration: [54, 0.4, "i", "D"],
      // [src_casely_eluwa | 1920-1929 | doctoral thesis] The thesis faults the failure to consult widely before sending the London delegation, says little was done to create the conditions for a united West Africa, and says he paid scarcely any attention to branch organisation. One author's judgement.
      planning_orientation: [40, 0.4, "i", "R"],
    },
  },
  {
    id: "p_chika_kuroda",
    slug: "chika-kuroda",
    canonicalName: "Chika Kuroda",
    aliases: ["Kuroda Chika", "黒田チカ"],
    birthYear: 1884,
    deathYear: 1968,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["chemist", "professor"],
    fieldIds: ["chemistry", "education"],
    impactDomains: ["scientific", "educational"],
    tagIds: ["sustained_excellence", "specialist", "mentor", "detail_oriented"],
    archetypeIds: ["scientific_explorer", "scholarly_specialist"],
    externalIdentity: { wikidataId: "Q11678556" },
    portrait: {
      url: "/portraits/chika-kuroda-unknown-1937.jpg",
      source: "Photograph of Kuroda Chika in a laboratory (photographer not named) reproduced in Nagashima Yuzuru, Onna hakase retsuden (Lives of Women Doctors), 1937 (National Diet Library item 1230336), shown on the library's site 'Portraits of Modern Japanese Historical Figures'. Cropped from the site's 647 x 637 pixel file; not resized or upscaled.",
      license: "Presumed public domain: the National Diet Library states that all images in this digital exhibition are in the public domain and reusable, with the source cited; printed in Japan in 1937 (pre-1957 Japanese photograph, expired in Japan before 1996, so treated as not restored in the United States). Photographer not named.",
      width: 400,
      height: 533,
      licenseUrl: "https://www.ndl.go.jp/portrait/e/about",
      attribution: "Photograph of Kuroda Chika, from Onna hakase retsuden (1937), cropped. Source: National Diet Library, Japan, Portraits of Modern Japanese Historical Figures.",
      attributionUrl: "https://www.ndl.go.jp/portrait/e/datas/6472.html",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_kurodac_wikidata", kind: "wikidata", title: "Chika Kuroda (Q11678556), checked through the Wikidata API: human, born 24 March 1884, died 8 November 1968. Orientation only.", url: "https://www.wikidata.org/wiki/Q11678556" }, { id: "src_kurodac_ndl", kind: "institution", title: "National Diet Library, Portraits of Modern Japanese Historical Figures: Kuroda Chika", url: "https://www.ndl.go.jp/portrait/e/datas/6472.html" }, { id: "src_kurodac_maeda", kind: "biography", title: "Maeda Koko, The life and research of Professor Kuroda Chika (Ochanomizu University, 1986), by a former student and junior colleague", url: "https://www.sci.ocha.ac.jp/chemHP/ouca/archives/kurodachika.pdf" }, { id: "src_kurodac_siderer", kind: "institution", title: "Yona Siderer, Kuroda Chika (1884-1968): Pioneer Woman Chemist in Twentieth Century Japan, Substantia 7(1), 2023", url: "https://riviste.fupress.net/index.php/subs/article/download/1792/1296/14528" }, { id: "src_kurodac_ocha", kind: "institution", title: "Ochanomizu University Library History Museum: Chika Kuroda", url: "https://www.lib.ocha.ac.jp/en/06/kuroda_chika.html" }, { id: "src_kurodac_cv", kind: "press", title: "ChemistryViews: Chika Kuroda, the pioneering female chemist in Japan", url: "https://www.chemistryviews.org/?p=74434" }],
    rows: {
      // [src_kurodac_maeda, src_kurodac_siderer, src_kurodac_ocha | 1916-1967 | biography by a former student, history journal, university museum] She spent years on pigments that resisted crystallisation, about five on the safflower red alone, and kept working at the institute laboratory long after retiring from her professorship.
      persistence: [80, 0.7, "d", "A"],
      // [src_kurodac_maeda, src_kurodac_siderer | 1902-1960s | biography by a former student, history journal] Her subjects ran from gromwell root and safflower to dayflower, food plants, sea urchin spines and onion skins, and she wrote of being drawn on by the joy of finding what she had not yet seen.
      curiosity: [74, 0.62, "d", "A"],
      // [src_kurodac_maeda, src_kurodac_siderer | 1916-1923 | biography by a former student, history journal] She taught herself semi-micro elemental analysis by practising on about forty known compounds and went on to further research at Oxford.
      mastery_orientation: [74, 0.6, "d", "A"],
      // [src_kurodac_maeda, src_kurodac_ocha | 1916-1953 | biography by a former student, university museum] She developed new extraction and crystallisation procedures after repeated failures and moved a laboratory finding on onion skins into trial production.
      experimentation: [72, 0.58, "d", "A"],
      // [src_kurodac_maeda, src_kurodac_siderer | 1918-1967 | biography by a former student, history journal] Natural pigments remained her line of work for about half a century; Maeda, who knew her, writes that research came first in her life.
      deep_focus: [72, 0.52, "s", "A"],
      // [src_kurodac_maeda | 1916-1953 | biography by a former student] With wartime imports of microbalances cut off, she had a Japanese maker attempt a semi-micro balance and found help to pay for it; she also ran a methane digester at home for cooking gas. One account.
      resourcefulness: [68, 0.52, "s", "A"],
      // [src_kurodac_maeda | 1950s | biography by a former student] Maeda, who prepared her lecture demonstrations, recalls that she kept small labelled portions from each stage and insisted on labels written in ink that would not fade. A single witness.
      detail_orientation: [66, 0.5, "s", "A"],
      // [src_kurodac_maeda, src_kurodac_siderer | 1924-1967 | biography by a former student, history journal] She combined a teaching post with research at the institute for decades, which Maeda describes as daily attendance at a small laboratory.
      discipline: [68, 0.5, "s", "A"],
      // [src_kurodac_siderer, src_kurodac_maeda | 1918-1967 | history journal, biography by a former student] She published with Majima and Perkin and later with a series of women co-authors whom she trained.
      collaboration: [62, 0.5, "s", "A"],
      // [src_kurodac_siderer, src_kurodac_maeda | 1952-1957 | history journal, biography by a former student] She and the biologist Yasui Kono gave their retirement gifts to found a scholarship for women researchers, and she wrote of her happiness that the onion-skin medicine would be useful to many people.
      impact_motivation: [64, 0.48, "s", "A"],
      // [src_kurodac_maeda, src_kurodac_siderer | 1913-1953 | biography by a former student, history journal] She named natural pigments as the subject she wanted to study and drove the onion project into manufacture, though her teachers prompted her university application.
      proactive_agency: [62, 0.46, "s", "A"],
      // [src_kurodac_maeda, src_kurodac_siderer | 1923-1945 | biography by a former student, history journal] After the 1923 earthquake wrecked her school she moved her research to the institute, and under wartime shortage turned to a waste material.
      adaptability: [60, 0.42, "i", "A"],
    },
  },
  {
    id: "p_dorabji_tata",
    slug: "dorabji-tata",
    canonicalName: "Dorabji Tata",
    aliases: ["Sir Dorabji Tata", "Dorab Tata", "Dorabji Jamsetji Tata"],
    birthYear: 1859,
    deathYear: 1932,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["IN"],
    regionCode: "south_asia",
    occupationIds: ["entrepreneur", "industrialist", "philanthropist"],
    fieldIds: ["business", "sport"],
    impactDomains: ["entrepreneurial", "industrial", "social"],
    tagIds: ["founder", "organizer"],
    archetypeIds: ["entrepreneurial_builder", "institution_builder"],
    externalIdentity: { wikidataId: "Q1243687" },
    portrait: {
      url: "/portraits/dorabji-tata-unknown-1912.jpg",
      source: "Halftone photograph captioned 'Sir Dorabji Jamsetji Tata, Kt.' printed in S. M. Rutnagur (ed.), Electricity in India (Bombay, Indian Textile Journal, 1912). The file is the Wikimedia Commons extract of the plate (585 x 683 pixels), used without resizing; it was compared by eye with the captioned page in the Internet Archive scan electricityinind00bomb.",
      license: "Public domain by age: published in Bombay in 1912 (before 1931 for the United States); photographer not credited, and a photograph of this date is treated as out of copyright in India. The Internet Archive record marks the book not in copyright.",
      width: 585,
      height: 683,
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      attribution: "Unknown photographer, portrait of Sir Dorabji Tata, from S. M. Rutnagur (ed.), Electricity in India, 1912 (via Wikimedia Commons).",
      attributionUrl: "https://commons.wikimedia.org/wiki/File:Dorabji_Tata.jpg",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_dorab_wikidata", kind: "wikidata", title: "Wikidata entry for Dorabji Tata (Q1243687): Indian industrialist and philanthropist, 1859-1932. Used only to confirm identity and dates.", url: "https://www.wikidata.org/wiki/Q1243687" }, { id: "src_dorab_britannica", kind: "biography", title: "Encyclopaedia Britannica, 'Tata family': under Dorabji and Ratanji Tata the Tata Iron and Steel Company became the largest privately owned steelmaker in India; the research institute at Bangalore was later founded by Jamsetji Tata's sons.", url: "https://www.britannica.com/money/Tata-family" }, { id: "src_dorab_harris", kind: "biography", title: "F. R. Harris, Jamsetji Nusserwanji Tata: A Chronicle of His Life (Oxford University Press, 1925), including chapters on the iron and steel project drawn from Lovat Fraser. A family-assisted account: Dorabji Tata supplied material to the author.", url: "https://archive.org/details/in.ernet.dli.2015.12498" }, { id: "src_dorab_rutnagur", kind: "archive", title: "S. M. Rutnagur, editor, Electricity in India: a history of the Tata hydro-electric project (Bombay, Indian Textile Journal, 1912). Contemporary and celebratory; prints Dorabji Tata's own foundation-stone speech.", url: "https://archive.org/details/electricityinind00bomb" }, { id: "src_dorab_raianu", kind: "biography", title: "Mircea Raianu, excerpt from Tata: The Global Corporation That Built Indian Capitalism (Harvard University Press), published by Outlook Business as 'Was Tata Swadeshi Enough?'. Independent historical scholarship on the post-war crisis.", url: "https://www.outlookbusiness.com/hardbound/was-tata-swadeshi-enough-6381" }, { id: "src_dorab_olympedia", kind: "institution", title: "Olympedia (OlyMADMen Olympic history database), biography of Sir Dorabji Tata: paid for Indian athletes at the 1920 Antwerp Games; IOC member; president of the Indian Olympic Association.", url: "https://www.olympedia.org/athletes/899358" }, { id: "src_dorab_tatagroup", kind: "institution", title: "Tata group heritage page, 'Sir Dorabji Tata'. Company-written and admiring: the 1924 steel crisis and pledge of personal wealth, the Olympic teams, and the trusts he created.", url: "https://www.tata.com/about-us/tata-group-our-heritage/tata-titans/sir-dorabji-tata" }],
    rows: {
      // [src_dorab_harris, src_dorab_rutnagur | 1902-1911 | family-assisted biography, contemporary trade history] He took over much of the iron project from about 1902, continued after the first ore district proved inadequate and after months of fund-raising in London failed, and the 1912 history says he had devoted years to finishing the hydro-electric scheme through its critical stage in late 1910. Both accounts are sympathetic to the family, and the work was shared with colleagues.
      persistence: [70, 0.56, "s", "A"],
      // [src_dorab_harris, src_dorab_tatagroup | 1906-1924 | family-assisted biography, company heritage page] When London capital did not materialise he, Padshah and Bilimoria turned to Indian investors in 1907, and the company says that in the 1924 steel crisis he pledged personal wealth to obtain a loan. The first episode was a joint idea and the second rests on the company account.
      resourcefulness: [70, 0.55, "s", "A"],
      // [src_dorab_harris, src_dorab_olympedia | 1903-1920 | family-assisted biography, Olympic history database] In 1903, after the Chanda ore had been written off, he raised a lead he had noticed on a museum map with the provincial government and invited the doubting head of the Geological Survey to inspect it; in 1920 he paid for Indian athletes to go to the Antwerp Games.
      proactive_agency: [70, 0.55, "s", "A"],
      // [src_dorab_harris, src_dorab_tatagroup, src_dorab_raianu | 1907-1924 | family-assisted biography, company heritage page, independent scholarship] The 1907 appeal to Indian investors is described as a risky decision that many expected to fail, and the company says he staked his personal fortune on the steel works in 1924. Raianu confirms the severity of the crisis but not the pledge, and reports rumours that he considered selling the steel agency.
      risk_tolerance: [68, 0.5, "s", "D"],
      // [src_dorab_harris, src_dorab_rutnagur, src_dorab_olympedia | 1903-1927 | family-assisted biography, contemporary trade history, Olympic history database] The steel and power schemes were carried through with Padshah, Bilimoria, the prospector Weld and outside financiers and princely rulers, and he enlisted the YMCA to help form the Indian Olympic Association. The sources record joint work more than they describe how he worked with people.
      collaboration: [64, 0.5, "s", "A"],
      // [src_dorab_olympedia, src_dorab_tatagroup, src_dorab_britannica | 1920-1932 | Olympic history database, company heritage page, reference work] He financed Indian Olympic participation and placed his wealth in a trust for learning, research and relief of distress, and set up trusts for leukaemia research and women's training. Statements about motive come from the company page and from his own words.
      impact_motivation: [68, 0.5, "s", "A"],
      // [src_dorab_harris | 1890s | family-assisted biography] Running the Svadeshi cotton mill he is said to have attended closely to reeling, insisted on accurate weights and measures and rejected cotton below standard. A single account from a family-assisted source.
      detail_orientation: [60, 0.36, "i", "A"],
      // [src_dorab_harris | 1890s | family-assisted biography] The same account says he set out to outdo the two Bombay mills then rated best for yarn sold to the Far East. One biographer's characterisation with a single instance.
      competitiveness: [60, 0.34, "i", "A"],
    },
  },
  {
    id: "p_eloisa_diaz_insunza",
    slug: "eloisa-diaz-insunza",
    canonicalName: "Eloísa Díaz Insunza",
    aliases: ["Eloísa Díaz", "Eloisa Diaz Insunza", "Eloísa Díaz Inzunza"],
    birthYear: 1866,
    deathYear: 1950,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["CL"],
    regionCode: "latin_america",
    occupationIds: ["physician", "teacher"],
    fieldIds: ["medicine", "education"],
    impactDomains: ["medical", "educational", "social"],
    tagIds: ["advocate", "organizer", "field_researcher"],
    archetypeIds: ["institution_builder", "social_influencer"],
    externalIdentity: { wikidataId: "Q5367262" },
    portrait: {
      url: "/portraits/eloisa-diaz-insunza-rojas-1897.jpg",
      source: "Engraved portrait by Luis Fernando Rojas, lettered 'Srta. Doctora Eloísa Díaz', from Pedro Pablo Figueroa's Diccionario biográfico de Chile (4th ed., Santiago, 1897-1901), digitised by Memoria Chilena, National Library of Chile (MC0017534). Holder file used unaltered, not upscaled.",
      license: "Patrimonio cultural común (common cultural heritage) according to the National Library of Chile item record: free use and reproduction, respecting authorship and integrity",
      width: 539,
      height: 750,
      licenseUrl: "https://www.memoriachilena.gob.cl/602/w3-article-123838.html",
      attribution: "Luis Fernando Rojas (1857-1942), 'Srta. Doctora Eloísa Díaz'; Colección Biblioteca Nacional de Chile, available at Memoria Chilena",
      attributionUrl: "https://www.memoriachilena.gob.cl/602/w3-article-73868.html",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_ediaz_wikidata", kind: "wikidata", title: "Wikidata entry for Eloísa Díaz (Q5367262): Chilean physician, born 25 June 1866, died 1 November 1950. Identity check only.", url: "https://www.wikidata.org/wiki/Q5367262" }, { id: "src_ediaz_mc_bio", kind: "institution", title: "Memoria Chilena (National Library of Chile), 'Eloísa Díaz Insunza (1866-1950)', presentation of her life and public work", url: "https://www.memoriachilena.gob.cl/602/w3-article-636811.html" }, { id: "src_ediaz_mc_labor", kind: "institution", title: "Memoria Chilena (National Library of Chile), 'The public work of Eloísa Díaz Insunza', with quotations from her school inspection reports", url: "https://www.memoriachilena.gob.cl/602/w3-article-92520.html" }, { id: "src_ediaz_salas", kind: "institution", title: "G. Salas, H. Scholten, L. Guerra-Labbé, J. Ramos-Vera and E. Pardo-González, 'Eloísa Díaz: between medicine, psychology and education', Revista Médica de Chile 147 (2019), 499-504", url: "https://revistamedicadechile.cl/index.php/rmedica/article/view/7160" }, { id: "src_ediaz_donoso", kind: "institution", title: "Alejandro Donoso Fuentes, 'Dr. Eloísa Díaz Insunza (1866-1950) and the comprehensive health of Chilean schoolchildren', Andes Pediátrica 95 (2024), 319-324", url: "https://andespediatrica.cl/index.php/rchped/article/download/5207/4888/41306" }, { id: "src_ediaz_zanelli", kind: "biography", title: "Luisa Zanelli López, 'University women: Eloísa Díaz Insunza', chapter of a 1917 book on Chilean women, digitised by Memoria Chilena", url: "https://www.memoriachilena.gob.cl/archivos2/pdfs/MC0076796.pdf" }, { id: "src_ediaz_uchile", kind: "institution", title: "University of Chile, 'Eloísa Díaz Insunza', page in its series on distinguished figures", url: "https://uchile.cl/presentacion/historia/grandes-figuras/otras-figuras-ilustres/eloisa-diaz-insunza" }],
    rows: {
      // [src_ediaz_zanelli, src_ediaz_donoso, src_ediaz_mc_bio | 1881-1925 | 1917 biography, journal article, national library biography] She entered medical school in 1881 as its first woman student, attended classes accompanied by her mother and was placed behind a screen in anatomy lessons (Donoso), finished the course and qualified in January 1887, and then stayed with school health work from 1898 for more than two decades. A 1917 writer says she overcame prejudice and obstacles put in her way to make her give up. Family support for her studies is also recorded.
      persistence: [72, 0.6, "s", "A"],
      // [src_ediaz_zanelli, src_ediaz_mc_labor, src_ediaz_salas, src_ediaz_donoso | 1899-1912 | 1917 biography, national library account, two journal articles] As inspector she went beyond reporting conditions: she proposed dispensaries, a society to protect schoolchildren and a reorganised school medical service (1899-1901), and a 1917 account records that in 1912 she set up a meal canteen at one school with her own money. The proposals are known mainly from her own reports as read by later authors; the canteen comes from one contemporary writer.
      proactive_agency: [72, 0.58, "s", "A"],
      // [src_ediaz_mc_labor, src_ediaz_donoso, src_ediaz_salas, src_ediaz_zanelli | 1898-1924 | national library account, two journal articles, 1917 biography] She set aside gynaecological work to inspect public schools, pressed repeatedly for food, light, air and medical care for poor pupils, and also worked in anti-tuberculosis and anti-alcohol associations. The sustained work is well recorded; her stated aims, which include a concern about the vigour of the national population, come from her own reports.
      impact_motivation: [70, 0.56, "s", "A"],
      // [src_ediaz_salas, src_ediaz_donoso | 1886-1905 | two journal articles] Her graduation thesis on puberty in Chilean women combined case statistics with differences of region and social class, and her inspection work recorded conditions school by school before recommending changes. The thesis follows the medical ideas of its time, and the sources do not assess its statistical quality.
      analytical_rigor: [66, 0.5, "s", "A"],
      // [src_ediaz_salas, src_ediaz_donoso | 1886-1901 | two journal articles] Both articles describe her linking school buildings, hunger, illness, attendance, home life and drink into one problem, with the school as the point of intervention. This is the authors' reading of her thesis and reports.
      systems_abstraction: [64, 0.48, "s", "A"],
      // [src_ediaz_zanelli, src_ediaz_mc_labor, src_ediaz_donoso | 1901-1911 | 1917 biography, national library account, journal article] Her 1901 paper set out a reorganisation of the school medical service, and her 1908 conclusions listed concrete measures, including one doctor per thousand pupils, compulsory hygiene teaching, school canteens, holiday colonies and sanatoria.
      planning_orientation: [64, 0.5, "s", "A"],
      // [src_ediaz_zanelli | 1901-1917 | 1917 biography] A contemporary writer says the 1901 congress approved her proposals and the government then decreed the reorganisation of the school medical service, and that some of her later proposals were put into practice. This rests on one account and on outcomes that others also worked for.
      persuasiveness: [58, 0.42, "i", "A"],
      // [src_ediaz_mc_labor, src_ediaz_donoso, src_ediaz_salas | 1899-1903 | national library account, two journal articles] Her reports specify windows, ventilators, drainage ditches, latrines, spittoons, showers and classroom proportions. All three sources draw on the same set of her own reports.
      detail_orientation: [62, 0.44, "i", "A"],
    },
  },
  {
    id: "p_esther_kim_pak",
    slug: "esther-kim-pak",
    canonicalName: "Esther Kim Pak",
    aliases: ["Esther Park", "Kim Jeom-dong", "Kim Chyom Tong", "김점동", "에스더 박", "金點童"],
    birthYear: 1877,
    deathYear: 1910,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["KR"],
    regionCode: "east_asia",
    occupationIds: ["physician"],
    fieldIds: ["medicine"],
    impactDomains: ["medical", "social", "historical"],
    tagIds: ["overcame_adversity", "communicator"],
    archetypeIds: ["social_influencer", "scientific_explorer"],
    externalIdentity: { wikidataId: "Q12606707" },
    portrait: {
      url: "/portraits/esther-kim-pak-unknown-1909.jpg",
      source: "Cover photograph captioned 'Dr. Pak' on Rosetta Sherwood Hall's booklet Mrs. Esther Kim Pak, M.D. (Boston, Woman's Foreign Missionary Society, after April 1910); scan of the Columbia University Libraries copy on the Internet Archive; cropped and downscaled.",
      license: "Presumed public domain in the United States (booklet issued in Boston without a visible copyright notice; undated, so not a conclusive determination)",
      width: 660,
      height: 750,
      licenseUrl: "https://archive.org/details/mrsestherkimpakk00hall",
      attribution: "Photographer unknown, 1909; cover of R. S. Hall's booklet, Columbia University Libraries scan via Internet Archive",
      attributionUrl: "https://archive.org/details/mrsestherkimpakk00hall",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_pak_wikidata", kind: "wikidata", title: "Esther Park (Q12606707), checked live through the Wikidata API: human, 'first Korean female medical doctor', Korean label 에스더 박, several birth years, died 1910. Orientation only; supports no row.", url: "https://www.wikidata.org/wiki/Q12606707" }, { id: "src_pak_lee", kind: "institution", title: "이방원, '박 에스더(1877-1910)의 생애와 의료선교활동' (The life and medical missionary work of Esther Pak), Korean Journal of Medical History 16(2), 2007 (Korean; read through the medical career and death). CANONICAL SIGNIFICANCE SOURCE: scholarly study of the first Korean woman to practise Western medicine, built on mission annual reports, periodicals and memoirs.", url: "https://www.medhist.or.kr/upload/pdf/kjmh-16-2-193.pdf" }, { id: "src_pak_hall", kind: "biography", title: "Rosetta Sherwood Hall, Mrs. Esther Kim Pak, M.D., Korea's First Woman Doctor (Boston: Woman's Foreign Missionary Society, Methodist Episcopal Church, undated, printed after April 1910; read in full). By her teacher and colleague, with extracts from Pak's letters; a missionary appeal, admiring and devotional.", url: "https://archive.org/details/mrsestherkimpakk00hall" }, { id: "src_pak_kim", kind: "press", title: "김경일 (Academy of Korean Studies), '피고름 짜내며 헌신‧봉사로 살다 간 한국 최초 女醫師', 한국교육신문 (Korean historian's newspaper column; her medical career section read). Uses the established Korean name 박에스더 (born 김점동).", url: "https://www.hangyo.com/news/article.html?no=88849" }, { id: "src_pak_pressian", kind: "press", title: "Pressian (프레시안), '한국 최초 의사는 왜 개업을 하지 않았나' (Korean medical-history column; the passage on her read). Brief outline of 김점동 (박에스더) among the first Korean doctors.", url: "https://www.pressian.com/pages/articles/96197" }],
    rows: {
      // [src_pak_hall, src_pak_lee, src_pak_kim | 1895-1900 | colleague's biography, scholarly study, historian's column] Asked in the United States whether she would give up and return to Korea, she wrote that she would not stop before doing her best; she prepared while working in a New York hospital, entered medical college in 1896 and finished in 1900 although her husband died of tuberculosis shortly before her final examinations. Strongly documented; the letter survives through her mentor's account. SELF-CALIBRATION (agent): The accounts of the study years trace back largely to Rosetta Hall's circle.
      persistence: [80, 0.68, "d", "A"],
      // [src_pak_hall, src_pak_lee | 1890-1895 | colleague's biography, scholarly study] After assisting at a harelip operation she declared she wanted to perform such surgery herself, and when her teacher decided to return to America she asked to be taken along to study medicine.
      proactive_agency: [76, 0.64, "d", "A"],
      // [src_pak_lee, src_pak_hall, src_pak_kim | 1894-1910 | scholarly study, colleague's biography, historian's column] Her stated aim was to care for and teach her own people; the study says she declined a chance to practise in the United States, and she then spent the rest of her life on medical work and health teaching for Korean women. Stated motives come from mission sources that framed them religiously. SELF-CALIBRATION (agent): Lowered because the stated motives come through missionary writing.
      impact_motivation: [76, 0.62, "s", "A"],
      // [src_pak_hall, src_pak_lee | 1890-1896 | colleague's biography, scholarly study] She learned physiology and materia medica, the Latin drug names, prescription compounding and ether administration as an assistant, then studied Latin, physics and mathematics to qualify for a full medical degree.
      mastery_orientation: [72, 0.58, "s", "A"],
      // [src_pak_hall, src_pak_lee | 1894-1903 | colleague's biography, scholarly study] She moved from a Seoul mission school to Pyongyang, then to a New York public school, hospital work and a Baltimore medical college, and after returning took on posts in both Pyongyang and Seoul. SELF-CALIBRATION (agent): A list of moves shows the changes more than how she handled them.
      adaptability: [66, 0.48, "s", "A"],
      // [src_pak_lee, src_pak_hall | 1900-1908 | scholarly study, colleague's biography] She shared the Pyongyang women's hospital work with Rosetta Hall, who wrote that she could leave the hospital in her hands, and the study records that a missionary nurse thanked her among those who helped organise the first nurses' training course in Seoul.
      collaboration: [68, 0.55, "s", "A"],
      // [src_pak_lee, src_pak_kim | 1901-1905 | scholarly study, historian's column] In Seoul she carried a dispensary recording over three thousand treatments a year, added house calls and saw urgent cases outside regular hours, including Sundays and holidays. The figures and descriptions rest largely on mission reports, some written by her. SELF-CALIBRATION (agent): Case counts are output; only the out-of-hours conduct speaks to habit, and it rests partly on her own reports.
      discipline: [66, 0.5, "s", "A"],
      // [src_pak_lee, src_pak_hall | 1895-1908 | scholarly study, colleague's biography] She earned her way in a New York hospital while preparing for college, and in Pyongyang, without trained surgical nurses, prepared operations herself and operated with Hall. SELF-CALIBRATION (agent): Two limited episodes, one of them shared with Hall.
      resourcefulness: [62, 0.44, "i", "A"],
      // [src_pak_lee, src_pak_hall | 1894-1902 | scholarly study, colleague's biography] She went to Pyongyang during a period of persecution of Christians, later left for years of study abroad, and visited patients' homes during the 1902 cholera epidemic. Documented episodes, but her own weighing of the risks is not. SELF-CALIBRATION (agent): Risk-taking is read from circumstances.
      risk_tolerance: [60, 0.4, "i", "A"],
    },
  },
  {
    id: "p_ganga_ram",
    slug: "ganga-ram",
    canonicalName: "Ganga Ram",
    aliases: ["Sir Ganga Ram", "Gangaram", "Rai Bahadur Ganga Ram"],
    birthYear: 1851,
    deathYear: 1927,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["IN"],
    regionCode: "south_asia",
    occupationIds: ["engineer", "entrepreneur", "philanthropist"],
    fieldIds: ["engineering", "agriculture", "social_reform"],
    impactDomains: ["engineering", "social", "innovation", "educational"],
    tagIds: ["founder", "innovator", "cross_disciplinary"],
    archetypeIds: ["entrepreneurial_builder", "institution_builder"],
    externalIdentity: { wikidataId: "Q150465" },
    portrait: {
      url: "/portraits/ganga-ram-unknown-1927.jpg",
      source: "Photograph captioned 'SIR GANGARAM' printed as a plate in The Modern Review (Calcutta), 1927, volume 42. Wikimedia Commons extract of the plate (973 x 1308 pixels) downscaled to 744 x 1000; compared by eye with the captioned plate in the Internet Archive scan dli.calcutta.09838.",
      license: "Public domain by age: published in Calcutta in 1927 (before 1931 for the United States); photographer not credited, and a photograph of this date is treated as out of copyright in India.",
      width: 744,
      height: 1000,
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      attribution: "Unknown photographer, portrait of Sir Ganga Ram, The Modern Review, 1927 (via Wikimedia Commons; downscaled).",
      attributionUrl: "https://commons.wikimedia.org/wiki/File:Gangaram.jpg",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_gangaram_wikidata", kind: "wikidata", title: "Wikidata entry for Ganga Ram (Q150465), 1851-1927. Used only to confirm identity and dates.", url: "https://www.wikidata.org/wiki/Q150465" }, { id: "src_gangaram_modreview", kind: "archive", title: "The Modern Review (Calcutta), 1927, volume 42: obituary note 'Sir Ganga Ram', quoting The Tribune, The Hindu Herald, Governor Malcolm Hailey and the chemist S. S. Bhatnagar. Contemporary and admiring.", url: "https://archive.org/details/dli.calcutta.09838" }, { id: "src_gangaram_bedi", kind: "biography", title: "Excerpt from B. P. L. Bedi, Harvest from the Desert (Sir Ganga Ram Trust Society, Lahore, 1940), reprinted by The News (Pakistan), 2015. An authorised biography published by his own trust; only the excerpt was read.", url: "https://thenews.com.pk/print/32189-harvest-from-the-desert" }, { id: "src_gangaram_hanif", kind: "institution", title: "Kalsoom Hanif and Maryam Hanif, 'Rai Bahadur Sir Ganga Ram: Architectural Contribution of Father of Modern Lahore', University of the Punjab journal article. Draws partly on Bedi's biography.", url: "https://pu.edu.pk/images/journal/studies/PDF-FILES/5_v25_1_24.pdf" }, { id: "src_gangaram_dawn", kind: "press", title: "Majid Sheikh, 'Harking Back: The abiding contribution of Sir Ganga Ram', Dawn, 2 October 2022. Stresses that the building of colonial Lahore was shared among several people.", url: "https://www.dawn.com/news/1712964" }, { id: "src_gangaram_lhi", kind: "press", title: "LiveHistory India, 'Sir Ganga Ram: Father of Modern Lahore'.", url: "https://livehistoryindia.com/story/cover-story/ganga-ram" }, { id: "src_gangaram_imeche", kind: "institution", title: "Institution of Mechanical Engineers archive, members gallery: 'Lala Ganga Ram'.", url: "https://archives.imeche.org/archive/institution-history/members-gallery/lala-ganga-ram" }],
    rows: {
      // [src_gangaram_modreview, src_gangaram_hanif, src_gangaram_lhi, src_gangaram_dawn | 1917-1927 | contemporary obituary, journal article, online history, newspaper column] He gave large sums during his own lifetime to a trust, a hospital and dispensary, homes and schools for widows, a commerce college site and a home for the disabled. The Tribune, as quoted in 1927, ranked these lifetime gifts almost without equal in the province. The record is of action; statements about his feelings are not used.
      impact_motivation: [80, 0.7, "d", "A"],
      // [src_gangaram_dawn, src_gangaram_modreview, src_gangaram_lhi, src_gangaram_imeche | 1900s-1920s | newspaper column, contemporary obituary, online history, engineering archive] He leased very large tracts of dry land on the plan that water could be raised to them by machinery and hydro-electric power, and turned them into productive farms. Accounts agree on the scheme but disagree on its dating.
      opportunity_sensing: [74, 0.62, "s", "A"],
      // [src_gangaram_modreview, src_gangaram_bedi, src_gangaram_hanif, src_gangaram_dawn | 1873-1927 | contemporary obituary, authorised biography excerpt, journal article, newspaper column] Sustained work in public buildings and drainage, large-scale irrigated farming, social reform for widows, and applied chemistry research with a university laboratory.
      cross_domain_range: [76, 0.68, "s", "A"],
      // [src_gangaram_modreview, src_gangaram_bedi, src_gangaram_lhi | 1903-1927 | contemporary obituary, authorised biography excerpt, online history] He ran model and experimental farms, introduced newer implements, and late in life pursued trials for a cane-skin fodder and a whiter unrefined sugar, with samples made. The laboratory work was done with S. S. Bhatnagar.
      experimentation: [70, 0.55, "s", "A"],
      // [src_gangaram_hanif, src_gangaram_modreview | 1917-1923 | journal article, contemporary obituary] After an attempt to pass a widow remarriage resolution at a 1917 religious gathering failed, he founded and funded his own association, and later a home, schools and a trust. The 1917 sequence comes from one article that follows Bedi.
      proactive_agency: [72, 0.58, "s", "A"],
      // [src_gangaram_modreview, src_gangaram_lhi | 1900s-1920s | contemporary obituary, online history] He put personal savings into leasing and equipping barren land, on terms that The Tribune said were in at least one case far from favourable to him. The sources do not describe how he weighed the danger of loss.
      risk_tolerance: [68, 0.5, "s", "D"],
      // [src_gangaram_bedi, src_gangaram_lhi | 1885-1903 | authorised biography excerpt, online history] A contemporary college principal quoted by Bedi said his public works aimed at the most result for the least expense consistent with efficiency, and at Gangapur he linked the village to the railway with a horse-drawn tramway.
      resourcefulness: [68, 0.5, "s", "A"],
      // [src_gangaram_bedi | 1885-1903 | authorised biography excerpt] Bedi reports that he patented a slide rule for structural calculations, a heat-resisting flat roof and interlocking bricks for wells. The patents themselves were not examined.
      creative_originality: [62, 0.4, "i", "A"],
      // [src_gangaram_hanif | 1917-1921 | journal article] Finding that many widows did not wish to remarry, he added a home that trained women to support themselves. A single account.
      adaptability: [62, 0.4, "i", "A"],
    },
  },
  {
    id: "p_haji_agus_salim",
    slug: "haji-agus-salim",
    canonicalName: "Haji Agus Salim",
    aliases: ["Agus Salim", "H. Agus Salim", "Hadji Agoes Salim"],
    birthYear: 1884,
    deathYear: 1954,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["ID"],
    regionCode: "south_asia",
    occupationIds: ["diplomat", "journalist", "political_leader", "teacher"],
    fieldIds: ["diplomacy", "politics", "journalism", "education"],
    impactDomains: ["historical", "social", "educational"],
    tagIds: ["communicator", "mentor", "cross_disciplinary", "founder", "independent"],
    archetypeIds: ["social_influencer", "organizational_leader"],
    externalIdentity: { wikidataId: "Q118629" },
    portrait: {
      url: "/portraits/haji-agus-salim-sport-and-general-1947.jpg",
      source: "Press photograph by the Sport & General agency (London), New Delhi, April 1947; Nationaal Archief (Netherlands), Fotocollectie, Bestanddeelnr 022-1341. Cropped from the holder's original scan to remove the border and file number, then downscaled; not upscaled.",
      license: "Marked rights-free ('Rechtenvrij') by the holder, the Nationaal Archief, with direct download offered. This is the holder's statement rather than an explicit CC0 mark, and the status of this British agency photograph was not independently determined.",
      width: 718,
      height: 1000,
      licenseUrl: "https://www.nationaalarchief.nl/en/research/terms-of-use-for-scans-of-documents-maps-and-photos",
      attribution: "Photo: Sport & General, National Archives of the Netherlands",
      attributionUrl: "https://www.nationaalarchief.nl/onderzoeken/fotocollectie/add3c93e-d0b4-102d-bcf8-003048976d84",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_salim_wikidata", kind: "wikidata", title: "Agus Salim (Q118629), Wikidata: Indonesian politician, born 8 October 1884, died 4 November 1954. Identity check only; not used as support for any rating.", url: "https://www.wikidata.org/wiki/Q118629" }, { id: "src_salim_kahfi", kind: "institution", title: "Erni Haryanti Kahfi, 'Haji Agus Salim: His Role in Nationalist Movements in Indonesia during the Early Twentieth Century', master's thesis, Institute of Islamic Studies, McGill University, 1996 (full text consulted in the relevant chapters; it ends before the 1945 revolution and draws partly on admiring Indonesian memoir literature)", url: "https://mcgill.scholaris.ca/items/6f944535-e217-4b76-bd92-9f46b8b6bfb1" }, { id: "src_salim_formichi", kind: "institution", title: "Chiara Formichi, 'Islam and the Making of the Nation: Kartosuwiryo and Political Islam in Twentieth-Century Indonesia' (KITLV Press, 2012; open access via OAPEN): states that Salim joined Sarekat Islam in 1915 as an informant for the colonial secret police and soon converted to its cause.", url: "https://library.oapen.org/bitstream/id/9a878a0a-8957-423a-93c5-a3363de5783b/424363.pdf" }, { id: "src_salim_nieuwestem", kind: "press", title: "Soendoro Tirtosiwojo, 'In memoriam Hadji Agus Salim', De Nieuwe Stem, volume 9 (1954), digitised by DBNL (a contemporary, admiring obituary, in Dutch)", url: "https://dbnl.org/tekst/_nie017195401_01/_nie017195401_01_0111.php" }, { id: "src_salim_schermerhorn", kind: "archive", title: "Het dagboek van Schermerhorn: the 1946-1947 diary of the chairman of the Dutch Commission-General, the opposing negotiating side, digitised by DBNL (passages naming Salim consulted)", url: "https://www.dbnl.org/tekst/sche115dagb01_01/sche115dagb01_01_0009.php" }, { id: "src_salim_wacana", kind: "institution", title: "Suranta Abd. Rahman, 'Diplomasi RI di Mesir dan Negara-Negara Arab pada Tahun 1947', Wacana 9:2 (2007), Faculty of Humanities, Universitas Indonesia (in Indonesian)", url: "https://scholarhub.ui.ac.id/wacana/vol9/iss2/2" }, { id: "src_salim_nationaalarchief", kind: "archive", title: "Nationaal Archief (Netherlands), photograph record of Haji A. Salim, vice-minister of foreign affairs of the Republic of Indonesia, at the Inter-Asian Conference in New Delhi, April 1947 (Bestanddeelnr 022-1341)", url: "https://www.nationaalarchief.nl/onderzoeken/fotocollectie/add3c93e-d0b4-102d-bcf8-003048976d84" }],
    rows: {
      // [src_salim_kahfi, src_salim_nieuwestem | 1921-1954 | university thesis, contemporary obituary] At the 1921 Sarekat Islam congress he spoke for the side demanding party discipline, answered the Communist delegates by arguing that Islam already contained socialism, and the motion passed 23 to 7; the thesis calls him the most important figure at that congress. A 1954 obituary independently calls him eloquent, a difficult opponent in debate, and a speaker who used sharp humour to set audiences laughing and so disarm critics. A vote has several causes, which keeps the rating below the top band. SELF-CALIBRATION: lowered slightly because one congress vote has several causes and the speaking praise comes from an admiring obituary.
      persuasiveness: [76, 0.64, "d", "A"],
      // [src_salim_kahfi, src_salim_nieuwestem | 1906-1937 | university thesis, contemporary obituary] The thesis records open friction with his Dutch superiors at the Jeddah consulate, where he tended to side with Indonesian pilgrims; his leading the 1921 fight that removed Communist members from Sarekat Islam; and a challenge to his own party's non-cooperation line that ended in his expulsion in 1937. The obituary says he was known for polemics. The same readiness helped split organisations he belonged to.
      conflict_tolerance: [75, 0.64, "d", "D"],
      // [src_salim_kahfi | 1919-1937 | university thesis] Two episodes: he argued for staying in the colonial People's Council when the party secretary asked for the party's representatives to withdraw, and in 1935, as chairman of the party council, he asked the executive to re-examine non-cooperation, was refused, and formed a dissenting wing that was expelled. Both come from one study, and the thesis reads the second partly as tactics under colonial repression. SELF-CALIBRATION: lowered because both episodes come from the same thesis.
      independent_thinking: [68, 0.52, "s", "D"],
      // [src_salim_kahfi | 1921-1935 | university thesis] After years of defending participation in the People's Council he concluded that it could not deliver the movement's aims and backed non-cooperation; about a decade later he argued that non-cooperation was not working. The thesis describes both as practical reassessments and suggests tactics, so the reading is moderate and rests on one source.
      belief_updating: [62, 0.45, "s", "N"],
      // [src_salim_kahfi, src_salim_nieuwestem | 1912-1936 | university thesis, contemporary obituary] He left a government post in 1912 and set up and ran an elementary school in his home village of Kota Gadang; the obituary names him as one of those who stimulated the founding of the Young Muslims League in 1925, and the thesis records him forming his own wing inside the party in 1936. The school rests on the thesis alone; others shared in the youth league.
      proactive_agency: [70, 0.6, "s", "A"],
      // [src_salim_kahfi, src_salim_nieuwestem | 1912-1954 | university thesis, contemporary obituary] The thesis describes the village school, with voluntary teachers and support for poor pupils, as his answer to the lack of educated people in the national struggle; the obituary says he gave up much as a young idealist and accepted living poor, as many popular leaders did. Motive is inferred from admiring accounts, so the rating is kept moderate.
      impact_motivation: [68, 0.5, "s", "A"],
      // [src_salim_kahfi, src_salim_nieuwestem | 1906-1954 | university thesis, contemporary obituary] On arriving at the Jeddah consulate he asked for a desk of his own as a mark of equal standing; later, in the People's Council, he spoke in Indonesian to demand redress for his imprisoned party leader, which the thesis calls a first for that body. The obituary describes a ready talker and engaging conversationalist.
      social_assertiveness: [70, 0.54, "s", "A"],
      // [src_salim_nieuwestem, src_salim_kahfi | 1906-1954 | contemporary obituary, university thesis] The obituary says he read Kant, Hegel, Marx, Schopenhauer, Fichte and Nietzsche alongside Averroes and Avicenna; the thesis says he liked reading very much and studied accounts of earlier Indonesian resistance movements to understand why they failed. Both accounts are general and admiring.
      curiosity: [70, 0.52, "s", "A"],
      // [src_salim_kahfi, src_salim_nieuwestem, src_salim_wacana | 1906-1954 | university thesis, contemporary obituary, journal article] Documented working roles as consular translator, school founder and teacher, translator for the government publishing office, newspaper editor, party politician, writer on Islam, and diplomat; the obituary adds university teaching at Cornell and Princeton in 1952-1953. The breadth is well attested; how far it was chosen rather than forced by colonial circumstance is less clear. SELF-CALIBRATION: lowered because a list of posts held is partly circumstance rather than chosen breadth.
      cross_domain_range: [72, 0.6, "s", "A"],
      // [src_salim_kahfi, src_salim_nieuwestem | 1915-1937 | university thesis, contemporary obituary] He rose to lead Sarekat Islam beside Tjokroaminoto, took the front role against the left at the 1921 congress and organised his own wing in 1936. The obituary calls Tjokroaminoto the popular leader and strategist and Salim its intellect, which points to a real but not purely commanding style of leadership.
      leadership_drive: [66, 0.54, "s", "A"],
      // [src_salim_kahfi, src_salim_nieuwestem | 1915-1934 | university thesis, contemporary obituary] The thesis records an early agreement with Tjokroaminoto that neither would take a party decision without the other, and says he guided younger Muslim students without dictating to them; the obituary says the two men's names were spoken together. Against this stand the party splits he was part of.
      collaboration: [60, 0.46, "s", "A"],
      // [src_salim_kahfi | 1925-1930 | university thesis] The thesis says his courses for the Young Muslims League examined questions critically instead of reciting accepted doctrine, and that students took up the habit. This is one source's general characterisation.
      analytical_rigor: [62, 0.44, "i", "A"],
      // [src_salim_kahfi, src_salim_wacana | 1915-1947 | university thesis, journal article] He stayed active in the nationalist movement from 1915 to the revolution despite colonial surveillance, and in 1947 the mission he led waited about three months in Cairo before its work was completed. The delay was political and the continuity is a broad pattern rather than a recorded response to a particular setback.
      persistence: [62, 0.44, "i", "A"],
      // [src_salim_kahfi | 1905-1915 | university thesis] The thesis says he showed little interest in government service, to his father's irritation, first refused the Jeddah post and accepted it after his mother's death, and moved on from several jobs. Limited offers and discrimination also explain these moves, so the lean is small.
      autonomy_need: [58, 0.4, "i", "N"],
    },
  },
  {
    id: "p_hattori_kintaro",
    slug: "hattori-kintaro",
    canonicalName: "Hattori Kintaro",
    aliases: ["Kintaro Hattori", "服部金太郎"],
    birthYear: 1860,
    deathYear: 1934,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["entrepreneur", "industrialist", "philanthropist"],
    fieldIds: ["business", "engineering", "technology"],
    impactDomains: ["entrepreneurial", "industrial", "technological"],
    tagIds: ["founder", "leader", "craft_focused", "sustained_excellence"],
    archetypeIds: ["entrepreneurial_builder", "institution_builder"],
    externalIdentity: { wikidataId: "Q3197218" },
    portrait: {
      url: "/portraits/hattori-kintaro-unknown-1932.jpg",
      source: "Studio photograph of Hattori Kintaro (photographer not named) reproduced in Zaikai hyaku meishi (One Hundred Notables of the Business World), 1932 (National Diet Library item 1026967), shown on the library's site 'Portraits of Modern Japanese Historical Figures'. The site's 556 x 737 pixel file is used as is.",
      license: "Presumed public domain: the National Diet Library states that all images in this digital exhibition are in the public domain and reusable, with the source cited; printed in Japan in 1932 (pre-1957 Japanese photograph, expired in Japan before 1996, so treated as not restored in the United States). Photographer not named.",
      width: 556,
      height: 737,
      licenseUrl: "https://www.ndl.go.jp/portrait/e/about",
      attribution: "Portrait of Hattori Kintaro, from Zaikai hyaku meishi (1932). Source: National Diet Library, Japan, Portraits of Modern Japanese Historical Figures.",
      attributionUrl: "https://www.ndl.go.jp/portrait/e/datas/6033.html",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_hattori_wikidata", kind: "wikidata", title: "Kintaro Hattori (Q3197218), checked through the Wikidata API: human, born 21 November 1860, died 1 March 1934. Orientation only.", url: "https://www.wikidata.org/wiki/Q3197218" }, { id: "src_hattori_ndl", kind: "institution", title: "National Diet Library, Portraits of Modern Japanese Historical Figures: Hattori Kintaro", url: "https://www.ndl.go.jp/portrait/e/datas/6033.html" }, { id: "src_hattori_museum", kind: "institution", title: "The Seiko Museum Ginza (company museum), The Kintaro Hattori Story, episodes on the shop, the Seikosha factory and its growth (pages 004 to 006)", url: "https://museum.seiko.co.jp/en/seiko_history/founder/founder/004/" }, { id: "src_hattori_quake", kind: "institution", title: "The Seiko Museum Ginza (company museum), The Kintaro Hattori Story: the Great Kanto Earthquake and recovery", url: "https://museum.seiko.co.jp/en/seiko_history/founder/founder/007/" }, { id: "src_hattori_1911", kind: "press", title: "Inoue Taigaku (ed.), Gendai meishi no katsudoburi (How Notable People of Today Work), 1911: profile of Hattori Kintaro with quoted remarks", url: "https://dl.ndl.go.jp/pid/777764" }, { id: "src_hattori_muramatsu", kind: "biography", title: "Muramatsu Shofu, Ningen kutoshi (Histories of Human Struggle), 1934: narrative life of Hattori Kintaro with dramatised dialogue", url: "https://dl.ndl.go.jp/pid/1906748" }, { id: "src_hattori_yamashita", kind: "archive", title: "Yamashita Kamesaburo, Shizumitsu ukitsu (Sinking and Floating), 1943: a business acquaintance's recollection of Hattori Kintaro", url: "https://dl.ndl.go.jp/pid/1140151" }, { id: "src_hattori_chosen", kind: "archive", title: "Chosen Kogyo Company, Twenty-Five Year History (1929): founding purposes and list of officers", url: "https://dl.ndl.go.jp/pid/1465961" }],
    rows: {
      // [src_hattori_museum, src_hattori_quake, src_hattori_1911, src_hattori_muramatsu | 1877-1924 | company museum, 1911 profile, narrative biography] He rebuilt after a fire destroyed his early shop and again after the 1923 earthquake burned the factory, announcing reconstruction within days; a 1911 profile quotes him on working night and day in the small-shop years.
      persistence: [80, 0.7, "d", "A"],
      // [src_hattori_1911, src_hattori_museum, src_hattori_muramatsu, src_hattori_yamashita | 1881-1930s | 1911 profile, company museum, biography, recollection] He paid foreign suppliers on the agreed dates when other shops delayed, and the 1911 profile describes a fixed daily regime of reading, walking, exercise and early nights.
      discipline: [78, 0.68, "d", "A"],
      // [src_hattori_museum, src_hattori_muramatsu, src_hattori_ndl | 1874-1892 | company museum, biography, national library] He chose the clock trade as a boy, opened his own repair business in 1877, set up his shop in 1881 and began manufacturing in 1892.
      proactive_agency: [76, 0.66, "d", "A"],
      // [src_hattori_1911, src_hattori_yamashita | 1911-1917 | 1911 profile, recollection] The profile reports that he settled most business matters on the spot and kept the weightiest for evening reflection, in his own words; Yamashita recalls him agreeing in a single word to join the promoters of a new insurer.
      decisiveness: [72, 0.6, "d", "A"],
      // [src_hattori_museum, src_hattori_muramatsu | 1883-1924 | company museum, biography] He turned to buying from foreign trading houses in Yokohama, then to making clocks and watches at home after visiting a clock factory, ahead of many dealers.
      opportunity_sensing: [74, 0.6, "s", "A"],
      // [src_hattori_museum, src_hattori_1911 | 1892-1911 | company museum, 1911 profile] He expanded factory power in stages, brought parts making in house and organised the business into departments with their own heads.
      planning_orientation: [66, 0.5, "s", "A"],
      // [src_hattori_museum, src_hattori_muramatsu | 1874-1913 | company museum, biography] He moved into a clock shop to learn repair, kept studying the technology while working for another craftsman and made precision the stated aim of his factory.
      mastery_orientation: [66, 0.5, "s", "A"],
      // [src_hattori_museum, src_hattori_ndl | 1900-1930 | company museum, national library] He set up evening classes for young employees, later a night commercial school, gave to social causes and endowed a foundation for research and public works.
      impact_motivation: [66, 0.54, "s", "A"],
      // [src_hattori_quake, src_hattori_muramatsu | 1883, 1923 | company museum, biography] After the fires he restocked through new channels; in 1923 the firm resumed selling imported timepieces while its own factory was still being rebuilt.
      adaptability: [66, 0.5, "s", "A"],
      // [src_hattori_1911, src_hattori_chosen | 1904-1911 | 1911 profile, company history] The 1911 profile says he put his whole strength into timepieces and declined advisory titles; this is tempered by the fact that he also held an auditor's post at an unrelated company in those years.
      deep_focus: [64, 0.42, "s", "A"],
      // [src_hattori_yamashita, src_hattori_museum | 1892-1930s | recollection, company museum] He built the factory with the engineer Yoshikawa Tsuruhiko, and Yamashita recalls him deliberately seating people who did not get along at his dinners so that they might.
      collaboration: [60, 0.46, "i", "A"],
      // [src_hattori_1911 | 1911 | 1911 profile] The profile says he read for an hour or two before work, mainly history and religion. A single account.
      curiosity: [58, 0.4, "i", "A"],
    },
  },
  {
    id: "p_john_tengo_jabavu",
    slug: "john-tengo-jabavu",
    canonicalName: "John Tengo Jabavu",
    aliases: ["J. T. Jabavu", "Tengo Jabavu"],
    birthYear: 1859,
    deathYear: 1921,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["ZA"],
    regionCode: "sub_saharan_africa",
    occupationIds: ["editor", "journalist", "teacher", "political_activist"],
    fieldIds: ["journalism", "education", "politics", "civil_rights"],
    impactDomains: ["social", "educational", "historical"],
    tagIds: ["founder", "communicator", "advocate", "independent"],
    archetypeIds: ["social_influencer", "institution_builder"],
    externalIdentity: { wikidataId: "Q982869" },
    portrait: {
      url: "/portraits/john-tengo-jabavu-unknown-1896.jpg",
      source: "Photograph of John Tengo Jabavu (photographer not named), frontispiece captioned 'J. T. Jabavu, 1896' in D. D. T. Jabavu, The Life of John Tengo Jabavu (Alice, Cape: Lovedale Institution Press, 1922); Princeton Theological Seminary Library copy scanned by the Internet Archive. Cropped to the plate frame and downscaled.",
      license: "Presumed public domain: published in 1922 (before 1931 for the United States) and, as an uncredited photograph, treated as expired in South Africa by age; not a conclusive determination because the photographer is unknown.",
      width: 759,
      height: 1000,
      licenseUrl: "https://archive.org/details/lifeofjohntengoj00jaba",
      attribution: "Photographer unknown; frontispiece of D. D. T. Jabavu, The Life of John Tengo Jabavu (1922); Princeton Theological Seminary Library copy via the Internet Archive",
      attributionUrl: "https://archive.org/details/lifeofjohntengoj00jaba/page/n5",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_jabavu_wikidata", kind: "wikidata", title: "John Tengo Jabavu (Q982869), verified live via the Wikidata API: human, born 11 January 1859, died 10 September 1921. Orientation only; not used as support for any row.", url: "https://www.wikidata.org/wiki/Q982869" }, { id: "src_jabavu_saunders", kind: "institution", title: "Christopher Saunders, 'Ngcongco, Jabavu, and the South African War', PULA Journal of African Studies, vol. 11, no. 1, 1997 (read in full). CANONICAL SIGNIFICANCE SOURCE: founding editor of Imvo Zabantsundu, leading spokesman for Cape African voters and key person in establishing the South African Native College; reports Leonard Ngcongco's findings, including a series of political blunders.", url: "https://d.lib.msu.edu/pula/242" }, { id: "src_jabavu_son", kind: "biography", title: "D. D. T. Jabavu, 'The Life of John Tengo Jabavu, Editor of Imvo Zabantsundu, 1884-1921' (Lovedale, 1922): a son's biography with a long recollection by R. W. Rose-Innes, one of the paper's financial backers; admiring, but calls support for the 1913 Natives Land Act a great error (relevant passages read).", url: "https://archive.org/details/lifeofjohntengoj00jaba" }, { id: "src_jabavu_plaatje", kind: "archive", title: "Sol T. Plaatje, 'Native Life in South Africa' (1916), chapter on Tengo-Jabavu: a hostile contemporary account by a political opponent and rival editor.", url: "https://www.gutenberg.org/ebooks/1452" }, { id: "src_jabavu_feinberg", kind: "institution", title: "Harvey M. Feinberg, 'Protest in South Africa: Prominent Black Leaders' Commentary on the Natives Land Act, 1913-1936', Historia, vol. 52, no. 2, 2006.", url: "https://upjournals.up.ac.za/index.php/historia/article/download/1393/1287/5379" }, { id: "src_jabavu_dacb", kind: "biography", title: "Gerhardus C. Oosthuizen, 'Jabavu, John Tengo', Dictionary of African Christian Biography (reproduced from the Biographical Dictionary of Christian Missions, 1998).", url: "https://dacb.org/stories/southafrica/jabavu-johntengo/" }, { id: "src_jabavu_saho", kind: "institution", title: "South African History Online, 'John Tengo Jabavu'.", url: "https://www.sahistory.org.za/people/john-tengo-jabavu" }],
    rows: {
      // [src_jabavu_son, src_jabavu_saunders, src_jabavu_dacb | 1884-1921 | family biography, journal article, reference biography] He ran Imvo from 1884, brought it back in 1902 after a military closure that left lasting losses, and worked for the Native College from its planning until his death, attending its meetings despite failing health (the last detail from the son).
      persistence: [74, 0.64, "d", "A"],
      // [src_jabavu_son, src_jabavu_saunders, src_jabavu_dacb | 1884-1913 | family biography, journal article, reference biography] He set up an independent African-edited newspaper, toured the Native Territories to find readers, and later organised voters and travelled to London to oppose the colour bar in the draft Union constitution.
      proactive_agency: [72, 0.6, "d", "A"],
      // [src_jabavu_saunders, src_jabavu_son | 1899-1902 | journal article, family biography] He opposed the South African War although most Africans backed the British side, and kept an anti-war line at real cost. Saunders reports Ngcongco's view that political allies influenced him but that he was no one's tool; opponents said otherwise.
      independent_thinking: [68, 0.58, "d", "D"],
      // [src_jabavu_son, src_jabavu_saunders, src_jabavu_plaatje | 1898-1914 | family biography, journal article, opponent's account] He held unpopular positions against rival editors and former supporters. His son says he could not reconcile with opponents in frank discussion and instead ignored or ridiculed them in his paper; Plaatje describes him declining to meet and debate.
      conflict_tolerance: [66, 0.56, "d", "D"],
      // [src_jabavu_son, src_jabavu_dacb, src_jabavu_saunders | 1883-1921 | family biography, reference biography, journal article] Unpaid election work in 1883 as a backer recalled it, long campaigns for African voting rights and justice, and sustained work for African higher education.
      impact_motivation: [68, 0.54, "s", "A"],
      // [src_jabavu_son, src_jabavu_saho | 1876-1883 | family biography, history website] While a young teacher he worked before school in a newspaper office and studied Latin and Greek afterwards, then passed matriculation in 1883 while editing. The history website appears to follow the son's account, so these are one family of evidence.
      discipline: [66, 0.5, "s", "A"],
      // [src_jabavu_saunders, src_jabavu_son, src_jabavu_plaatje | 1883-1914 | journal article, family biography, opponent's account] He became the leading spokesman for Cape African voters and contested a Tembuland seat in 1914. In 1883 he had declined an invitation to stand himself.
      leadership_drive: [64, 0.52, "s", "A"],
      // [src_jabavu_son, src_jabavu_dacb, src_jabavu_plaatje | 1884-1914 | family biography, reference biography, opponent's account] His editorials drew parliamentary attention and mobilised voters, though the son's claim of direct legislative effect is his own; in 1914 he was heavily defeated at the polls.
      persuasiveness: [58, 0.42, "i", "D"],
      // [src_jabavu_son | 1884 | backer's recollection in family biography] R. W. Rose-Innes recalled that before asking for money Jabavu had the paper's name, party stance, languages and other details already worked out. One recollection.
      planning_orientation: [58, 0.42, "i", "A"],
      // [src_jabavu_son | 1884 | family biography] He left a salaried editorship to launch an independent paper with uncertain readers and money, backed by two guarantors. Single source.
      risk_tolerance: [56, 0.4, "i", "A"],
    },
  },
  {
    id: "p_kinue_hitomi",
    slug: "kinue-hitomi",
    canonicalName: "Kinue Hitomi",
    aliases: ["Hitomi Kinue", "人見絹枝"],
    birthYear: 1907,
    deathYear: 1931,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["athlete", "journalist", "writer"],
    fieldIds: ["sport", "journalism"],
    impactDomains: ["athletic", "social"],
    tagIds: ["competitor", "advocate", "mentor"],
    archetypeIds: ["competitive_performer"],
    externalIdentity: { wikidataId: "Q271463" },
    portrait: {
      url: "/portraits/kinue-hitomi-unknown-1929.jpg",
      source: "Oval photograph of Kinue Hitomi from the front matter of her book Supaiku no ato (Tokyo: Heibonsha, 1929), NDL Digital Collections item 1174596, frame 4, shown on the National Diet Library site 'Portraits of Modern Japanese Historical Figures' (file 6452_3.jpg). Used at its served size of 635 x 807; not resized.",
      license: "Treated as public domain, not a conclusive determination: published in Japan in 1929 with no photographer named, and the National Diet Library states that all images in this exhibition are in the public domain and reusable, including commercially, with the source cited",
      width: 635,
      height: 807,
      licenseUrl: "https://www.ndl.go.jp/portrait/e/about",
      attribution: "Photographer unknown (1929). Source: Portraits of Modern Japanese Historical Figures, National Diet Library, Japan",
      attributionUrl: "https://www.ndl.go.jp/portrait/e/datas/6452",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_hitomik_wikidata", kind: "wikidata", title: "Kinue Hitomi (Q271463): Japanese athlete, 1907-1931. Identity orientation only.", url: "https://www.wikidata.org/wiki/Q271463" }, { id: "src_hitomik_ndl", kind: "institution", title: "National Diet Library, Japan, 'HITOMI Kinue', Portraits of Modern Japanese Historical Figures (short biography).", url: "https://www.ndl.go.jp/portrait/e/datas/6452" }, { id: "src_hitomik_olympedia", kind: "biography", title: "Olympedia, 'Kinue Hitomi' (athlete biography and results).", url: "https://www.olympedia.org/athletes/72364" }, { id: "src_hitomik_britannica", kind: "biography", title: "Britannica, 'Hitomi Kinue: A Strong Woman'.", url: "https://www.britannica.com/topic/Hitomi-Kinue-A-Strong-Woman-1795626" }, { id: "src_hitomik_okayama", kind: "institution", title: "Okayama Prefectural Government (Tokyo Office), 'Commemorative statue of Hitomi Kinue' (in Japanese).", url: "https://www.pref.okayama.jp/page/detail-29566.html" }, { id: "src_hitomik_bunshun", kind: "press", title: "Kondo Masataka, article on 2 August 1928 and Japan's first Olympic medals, Bunshun Online, 2017 (in Japanese).", url: "https://bunshun.jp/articles/-/3550" }, { id: "src_hitomik_misawa_activity", kind: "institution", title: "Misawa Mitsuo, 'Investigating and listing Kinue Hitomi's sporting life', Bulletin of Japan Women's College of Physical Education vol. 33 (in Japanese).", url: "https://jwcpe.repo.nii.ac.jp/record/779/files/nichijo_kiyo33-08.pdf" }, { id: "src_hitomik_misawa_tanka", kind: "institution", title: "Misawa Mitsuo, 'Kinue Hitomi's tanka and her life', Bulletin of Japan Women's College of Physical Education vol. 40 (in Japanese).", url: "https://jwcpe.repo.nii.ac.jp/record/875/files/nichijo_kiyo40-10.pdf" }],
    rows: {
      // [src_hitomik_bunshun, src_hitomik_okayama, src_hitomik_olympedia, src_hitomik_britannica | 1926-1930 | press article, prefectural page, reference biographies] After going out in the 100 m in 1928 she asked to be entered in the 800 m, a distance she had not raced officially, and fought for the lead to the end, taking silver. Her repeated international campaigns across many events point the same way.
      competitiveness: [78, 0.62, "d", "A"],
      // [src_hitomik_olympedia, src_hitomik_misawa_tanka | 1928-1930 | reference biography, college bulletin] After thinking of leaving competition following Amsterdam she returned in 1929 and kept setting records, and in 1930 she went on competing at European meetings while ill with a high fever. The same drive carried a physical cost, though no source shows it caused her death.
      persistence: [72, 0.54, "s", "D"],
      // [src_hitomik_misawa_activity, src_hitomik_misawa_tanka, src_hitomik_okayama | 1927-1930 | college bulletins, prefectural page] Alongside competing she toured Japan with lectures and coaching sessions, including sixteen cities in one month in late 1928, wrote books and trained younger athletes, which the bulletin author links to a wish to raise the standing of women's sport.
      impact_motivation: [75, 0.56, "s", "A"],
      // [src_hitomik_britannica, src_hitomik_misawa_activity, src_hitomik_misawa_tanka | 1930 | reference biography, college bulletins] She captained the team at the 1930 Women's World Games in Prague, brought young schoolgirl athletes with her, coached them and struggled to find the team's travel money.
      leadership_drive: [62, 0.46, "s", "A"],
      // [src_hitomik_ndl, src_hitomik_olympedia, src_hitomik_misawa_tanka | 1920-1931 | library biography, reference biography, college bulletin] She moved from tennis to track and field, competed in sprints, jumps and throws, worked as a sports reporter and wrote tanka poetry from her school years to her final illness.
      cross_domain_range: [66, 0.52, "d", "A"],
    },
  },
  {
    id: "p_louisa_may_alcott",
    slug: "louisa-may-alcott",
    canonicalName: "Louisa May Alcott",
    aliases: ["Louisa Alcott", "A. M. Barnard", "Flora Fairfield", "Tribulation Periwinkle"],
    birthYear: 1832,
    deathYear: 1888,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["writer", "nurse"],
    fieldIds: ["literature"],
    impactDomains: ["literary", "cultural"],
    tagIds: ["overcame_adversity", "advocate"],
    archetypeIds: ["creative_creator"],
    externalIdentity: { wikidataId: "Q185696" },
    portrait: {
      url: "/portraits/louisa-may-alcott-warren-1870.jpg",
      source: "Carte de visite portrait of Louisa May Alcott by George Kendall Warren (Warren's Portraits, 465 Washington St., Boston), ca. 1870, albumen print on card mount, Library of Congress Prints and Photographs Division, Liljenquist Family Collection of Civil War Photographs (LCCN 2017660625, call number LOT 14043-2, no. 525, digital id ppmsca.53264). Cropped from the Library's 1987 x 3148 pixel master scan to the photograph itself and downscaled to 610 x 1000 (not upscaled).",
      license: "Treated as public domain by age (photographer G. K. Warren died in 1884; a studio carte de visite of about 1870, so any US or foreign copyright term has expired); Library of Congress rights advisory: 'No known restrictions on publication.' The Library states it owns no rights, charges no fees and cannot grant or deny permission. This is an age-based assessment, not a Library determination.",
      width: 610,
      height: 1000,
      licenseUrl: "https://www.loc.gov/item/2017660625/",
      attribution: "Warren's Portraits (George Kendall Warren), Boston, ca. 1870; Library of Congress, Prints and Photographs Division, Liljenquist Family Collection of Civil War Photographs, LC-DIG-ppmsca-53264",
      attributionUrl: "https://www.loc.gov/item/2017660625/",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_alcott_wikidata", kind: "wikidata", title: "Louisa May Alcott (Q185696), verified live via the Wikidata API (2026-12-13): English description 'American novelist (1832-1888)', instance of human, born 29 November 1832, died 6 March 1888, citizen of the United States, Korean label 루이자 메이 올컷. Orientation only; not used as support for any row.", url: "https://www.wikidata.org/wiki/Q185696" }, { id: "src_alcott_gale", kind: "biography", title: "Encyclopedia.com, 'Louisa May Alcott' (compiled reference entries drawing on American Women Writers and other Gale, Oxford and UXL encyclopedias; page read in full). CANONICAL SIGNIFICANCE SOURCE: places the Little Women series at the centre of her reputation (published 1868-1869, translated into more than thirty languages), records that she wrote lurid sensational stories under A. M. Barnard and other names for the market, that her anonymous thrillers were tied to her only through Leona Rostenberg's 1943 article, that Hospital Sketches (1863) came from her Georgetown hospital letters, that her earnings supported parents and sisters, that she campaigned for women's suffrage and in 1879 was the first woman in Concord to register to vote for the school committee, and that her early biographer Ednah Cheney stressed her sense of duty to her family. Reference compilation; entries differ on some dates.", url: "https://www.encyclopedia.com/people/literature-and-arts/american-literature-biographies/louisa-may-alcott" }, { id: "src_alcott_womenworld", kind: "biography", title: "Encyclopedia.com, 'Alcott, Louisa May (1832-1888)' (Women in World History reference entry; page read in full). Modern reference biography built largely on her journals and letters: her work as teacher, governess, nursemaid and seamstress during family poverty, her first poem in 1851 and first book in 1854, thrillers written under A. M. Barnard that she considered disreputable, the December 1862 Georgetown hospital post at 40 cents a day, typhoid pneumonia treated with calomel and lasting effects, Hospital Sketches earning about 200 dollars, the rejection of Moods in 1863, the 1867-1868 request from Thomas Niles for a girls' book written, in her words, without enjoying 'this sort of thing', her paying for her parents, May's studies and Anna's family, the paralysed thumb that made her learn to write left-handed, and her complaints about lost privacy after fame.", url: "https://www.encyclopedia.com/women/encyclopedias-almanacs-transcripts-and-maps/alcott-louisa-may-1832-1888" }, { id: "src_alcott_cheney", kind: "biography", title: "Ednah D. Cheney (ed.), 'Louisa May Alcott: Her Life, Letters, and Journals' (Boston: Roberts Brothers, 1889; Project Gutenberg text, searched and read in targeted passages rather than end to end). Early memoir-biography by a friend, built on Alcott's own journals and letters: the Union Hotel Hospital journal entries and the typhoid pneumonia of January 1863, the sensational stories written 'as fast as they were wanted', the 1867-1868 request for a girls' book and the journal entries on writing Little Women, her repeated entries on paying every debt, the 1879 entry on registering to vote and the Concord suffrage meeting that was disrupted by noise. Admiring, and largely carried by her own words, so it is not independent of her self-report.", url: "https://www.gutenberg.org/ebooks/38049" }, { id: "src_alcott_nwhm", kind: "institution", title: "National Women's History Museum, 'Louisa May Alcott' (biography page, read in full). Short museum biography: transcendentalist parents, schooling interrupted by family poverty, work as teacher and laundress, writing for income, first book in 1854, Hospital Sketches from her Union hospital service, Little Women in 1868 at a publisher's request, A. M. Barnard reissues, suffrage and registering to vote in Concord, and recurring illness she blamed on mercury treatment. Gives 1861 for the nursing (other sources give December 1862) and a different day of death, so it is used only for points other sources confirm.", url: "https://www.womenshistory.org/education-resources/biographies/louisa-may-alcott" }, { id: "src_alcott_orchard", kind: "institution", title: "Louisa May Alcott's Orchard House (Louisa May Alcott Memorial Association), 'Louisa May Alcott' (museum biography page, read in full). Says that at fifteen she vowed to do 'something by and by', that she worked as teacher, seamstress, governess or servant, that Hospital Sketches (1863) drew on her letters home from nursing in Washington, and that Thomas Niles asked for a girls' story in 1868 and Part I was written in about three months at a desk her father built at Orchard House. Promotional museum page; its praise is its own characterisation.", url: "https://louisamayalcott.org/louisa-may-alcott" }, { id: "src_alcott_turnquist", kind: "press", title: "Jan Turnquist, 'By Any Other Name: The Pseudonyms of Louisa May Alcott', Discover Concord (15 June 2024; read in full). Tells how Madeleine Stern and Leona Rostenberg, in 1942, followed a collector's hint that Alcott, like her character Jo, had written secret thrillers, and how Rostenberg found at Harvard's Houghton Library an 1865 letter from a publisher offering to buy stories she did not want to 'father', which identified A. M. Barnard and several titles; notes that a possible further pseudonym, E. H. Gould, is unconfirmed. The article does not explain her motives or attitude.", url: "https://www.discoverconcordma.com/articles/142-by-any-other-name-the-pseudonyms-of-louisa-may-alcott" }, { id: "src_alcott_chapnick", kind: "press", title: "Max Chapnick, 'How I identified a probable pen name of Louisa May Alcott', The Conversation (7 December 2023; read in full). A scholar's account: before Little Women she sold melodramatic thrillers to magazines, her family was impoverished so she wrote for money, pseudonyms let her publish in less prestigious venues without damaging her reputation, her early fiction helped pioneer the American 'sensation' genre, she published A Modern Mephistopheles anonymously in the No Name Series and acknowledged it only shortly before her death, and a further pen name ('Gould') is proposed with the explicit admission that it cannot be proved. Independent scholarly voice, but on the pseudonym question only.", url: "https://theconversation.com/how-i-identified-a-probable-pen-name-of-louisa-may-alcott-217628" }],
    rows: {
      // [src_alcott_cheney, src_alcott_womenworld, src_alcott_gale | 1850s-1880s | early memoir-biography built on her journals, modern reference biography, reference compilation] Her journal entries, as printed by Cheney, repeat the aim to pay every debt and keep the family comfortable, and Cheney says she paid every debt her father had incurred even when it had lapsed by time; the modern biographies say her earnings became the family's main support for parents and sisters and, after 1870, for her widowed sister's family, and that she kept writing through serious illness and a paralysed thumb. Years of repeated, specific acts rather than one episode, from more than one reference voice, though the voices share her journals. SELF-CALIBRATION (agent): lowered from 74 / 0.62 documented because the debt-paying and work-through-illness accounts all trace to her own journals (as printed by Cheney and repeated by the modern biographies), so there are about two source families, not several independent ones.
      persistence: [70, 0.54, "s", "A"],
      // [src_alcott_cheney, src_alcott_womenworld | 1860s-1870s | early memoir-biography built on her journals, modern reference biography] Her journal sets a fixed task ('a chapter a day') and speaks of earlier fourteen-hour working days, she cut the long manuscript of her novel Moods by ten chapters on request and finished the 402 pages of Little Women between May and July 1868; her own note on the journal says too much work for one young woman, and the biography links overwork to her breakdowns, so the habit cost her health. SELF-CALIBRATION (agent): lowered from 72 / 0.58 because the work habits are known almost entirely from her own journal.
      discipline: [68, 0.52, "s", "D"],
      // [src_alcott_cheney, src_alcott_orchard, src_alcott_gale | 1862-1868 | early memoir-biography built on her journals, museum biography, reference compilation] She turned her hospital letters into three printed sketches on request, wrote stories 'as fast as they were wanted' for the penny papers, and wrote Part I of Little Women (402 pages) in roughly two to three months (the journal dates it from May to 15 July 1868). Speed is documented, but the sources differ on whether it was two or three months and the pace was driven by money. SELF-CALIBRATION (agent): lowered from 66 / 0.50 because the pace of Little Women and the sketches comes from her journal and sources that retell it, and the sources disagree on two or three months.
      execution_speed: [62, 0.46, "s", "A"],
      // [src_alcott_cheney, src_alcott_gale, src_alcott_womenworld | 1850s-1879 | early memoir-biography built on her journals, reference compilation, modern reference biography] She took up paid work from her teens, volunteered for hospital service in 1862 (her journal records that she was ready when the order came), turned her hospital letters into a book, and got up a suffrage meeting in Concord and in 1879 registered to vote; the supporting accounts rest on her journal, and Cheney's phrasing is admiring. SELF-CALIBRATION (agent): lowered from 68 / 0.56 because the hospital and suffrage episodes are told mainly through her journal and an admiring friend.
      proactive_agency: [66, 0.52, "s", "A"],
      // [src_alcott_womenworld, src_alcott_cheney, src_alcott_chapnick | 1850s-1860s | modern reference biography, early memoir-biography built on her journals, scholar's account] With a poor family she combined teaching, sewing, service work and writing for several markets at once; wrote under different names for different outlets, sold sketches, tales and stories at whatever rates they paid, and Cheney reports she and her sisters regarded her hair as a possible resource in need. Several documented work-arounds of scarcity, though most trace to her own journals. SELF-CALIBRATION (agent): lowered from 70 / 0.56 because the list of makeshift incomes rests mainly on her journal as retold by later biographers, with only the pseudonym practice independently documented.
      resourcefulness: [66, 0.5, "s", "A"],
      // [src_alcott_womenworld, src_alcott_gale, src_alcott_chapnick | 1850s-1870s | modern reference biography, reference compilation, scholar's account] She moved between poems, fairy tales, thrillers under assumed names, wartime sketches, a girls' novel and later children's series as the market and her publishers asked, and the modern biography says she wrote what the public wanted rather than what she preferred. The shifts are documented; the cost to her preferred work is part of the same record.
      adaptability: [66, 0.52, "s", "D"],
      // [src_alcott_cheney, src_alcott_womenworld | 1870s | early memoir-biography built on her journals, modern reference biography] Cheney says Concord's suffrage meeting she helped organise was disrupted by noise and an effort to destroy it, that she disliked public speaking yet put herself on the side of the unpopular cause, and the modern reference biography says she was impatient with people who resisted social change. One episode told by her friend-biographer plus a general statement; hence a modest score.
      conflict_tolerance: [58, 0.42, "i", "A"],
      // [src_alcott_cheney, src_alcott_womenworld | 1862-1863 | early memoir-biography built on her journals, modern reference biography] She chose to nurse at a Union hospital in Georgetown and within weeks fell ill with typhoid pneumonia, which was treated with calomel and left lasting harm. The decision is documented as a personal choice for danger and service, but it is one episode and the harm came from the illness and its treatment, so the reading is modest.
      risk_tolerance: [58, 0.42, "i", "D"],
      // [src_alcott_cheney, src_alcott_gale | 1850s-1860s | early memoir-biography built on her journals, reference compilation] Cheney says that through many trials and failures she had learned her literary art, and the reference compilation calls her a deliberate craftswoman writing for particular audiences; she reworked Moods several times. A biographer's characterisation backed by one revision history, not a series of specific practice instances.
      mastery_orientation: [60, 0.44, "i", "A"],
      // [src_alcott_gale, src_alcott_chapnick | 1860s | reference compilation, scholar's account] The reference compilation says the March sisters' realistic, imperfect characters broke with the sentimental children's books of the period, and the scholar says her early fiction helped pioneer American 'sensation' stories. Both are later critical judgments rather than documented behaviour, and Alcott herself said they 'really lived most of it', so the score is moderate. SELF-CALIBRATION (agent): lowered from 62 / 0.46 because the support is later critical judgment, not documented creative behaviour.
      creative_originality: [58, 0.4, "i", "A"],
    },
  },
  {
    id: "p_mary_putnam_jacobi",
    slug: "mary-putnam-jacobi",
    canonicalName: "Mary Putnam Jacobi",
    aliases: ["Mary Corinna Putnam Jacobi", "Mary Putnam-Jacobi", "Mary Corinna Putnam"],
    birthYear: 1842,
    deathYear: 1906,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["physician", "educator", "writer"],
    fieldIds: ["medicine", "education", "social_reform"],
    impactDomains: ["medical", "educational", "social"],
    tagIds: ["advocate", "organizer"],
    archetypeIds: ["social_influencer", "scholarly_specialist"],
    externalIdentity: { wikidataId: "Q1992420" },
    portrait: {
      url: "/portraits/mary-putnam-jacobi-wilhelm-1897.jpg",
      source: "Halftone portrait of Mary Putnam-Jacobi, captioned 'MARY PUTNAM-JACOBI' and credited 'From Photo by Wilhelm, New York', printed on page 416 of Frances E. Willard and Mary A. Livermore (eds.), American Women: Fifteen Hundred Biographies, vol. 2 (New York: Mast, Crowell and Kirkpatrick, 1897), beside her own biography entry; scan at the Internet Archive (americanwomenfif02live, leaf n13). The file is a crop of the portrait from the 1920 x 2915 page image (738 x 1034 pixels), not resized and not upscaled.",
      license: "Treated as public domain by age (not a conclusive legal determination): first published in the United States in 1897, before 1931; the photographer 'Wilhelm, New York' has no known death date, and the Internet Archive record states no rights of its own, so the basis is the 1897 US publication and not the scan",
      width: 738,
      height: 1034,
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      attribution: "Photograph by Wilhelm, New York (first name and dates unknown), as reproduced in American Women: Fifteen Hundred Biographies, vol. 2, p. 416 (Mast, Crowell and Kirkpatrick, 1897); Internet Archive scan.",
      attributionUrl: "https://archive.org/details/americanwomenfif02live",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_jacobi_wikidata", kind: "wikidata", title: "Mary Corinna Putnam Jacobi (Q1992420), verified live via the Wikidata API (2026-12-13): English label 'Mary Corinna Putnam Jacobi', description 'American physician, writer and suffragist (1842-1906)', human, born 31 August 1842, died 10 June 1906, citizen of the United States, Korean label 메리 코린나 퍼트남 자코비. Orientation only; not used as support for any row.", url: "https://www.wikidata.org/wiki/Q1992420" }, { id: "src_jacobi_nlm", kind: "institution", title: "National Library of Medicine, 'Biography: Dr. Mary Corinna Putnam Jacobi', Changing the Face of Medicine (read in full). CANONICAL SIGNIFICANCE SOURCE: presents her as an esteemed practitioner and teacher, a critic of the exclusion of women from the professions and a social reformer; records her 1864 M.D. at the Female Medical College of Pennsylvania, her move to Paris in 1866, the 1872 Association for the Advancement of the Medical Education of Women (she was president 1874-1903), teaching materia medica and therapeutics at the New York Infirmary's women's college (1873-1889), her election to the Academy of Medicine by one vote, the 1876 Boylston Prize essay with tables, statistics and pulse tracings in answer to Edward Clarke, and the children's ward she opened in 1886. Institutional biography written to honour its subject.", url: "https://nlm.nih.gov/exhibition/changing-the-face-of-medicine/physicians/biography_mary_jacobi.html" }, { id: "src_jacobi_embryo", kind: "institution", title: "Pragalbha Ghatigar and Abel Pena, 'Mary Putnam Jacobi (1842-1906)', Embryo Project Encyclopedia, Arizona State University, 2 July 2026 (read in full). Scholarly encyclopedia entry built on historians Carla Bittel, Cynthia Davis and Regina Morantz: her Paris training and thesis, the Boylston essay (survey of 268 women, vital-sign measurements) and Harvard's reluctance to publish it, her critique of Geddes and Thomson, her 1889 defence of vivisection against Elizabeth Blackwell's opposition, and her suffrage work. Secondary compilation; some of its dates differ from the Library of Medicine's (the Boylston submission is given as 1874, the prize as 1876 elsewhere).", url: "https://embryo.asu.edu/pages/mary-putnam-jacobi-1842-1906" }, { id: "src_jacobi_britannica", kind: "biography", title: "Encyclopaedia Britannica, 'Mary Putnam Jacobi' (read in full). Reference biography: she was refused entry to the Paris Ecole de Medecine until the minister of education forced the faculty to admit her in 1868, graduated with a prizewinning thesis in 1871, organised the Association for the Advancement of the Medical Education of Women in 1872, began a children's dispensary at Mount Sinai in 1873, helped found the Working Women's Society (later the New York Consumers' League) and the League for Political Education, and wrote over a hundred titles. Cooler in tone: says she did little original research and that her chief contribution was to the status of women in medicine.", url: "https://www.britannica.com/biography/Mary-Putnam-Jacobi" }, { id: "src_jacobi_ebsco", kind: "biography", title: "Milton Berman, 'Mary Putnam Jacobi', EBSCO Research Starters, History, 2024 (read, summary and full article). Independent reference article: says her father opposed medicine as a career, that she was denied entry to the Ecole de Medecine until the minister of education intervened, that she passed her examinations with high honours in 1871 and won a bronze medal for her thesis, taught for years at the Women's Medical College of the New York Infirmary, helped found the New York Consumers League, and, when students complained about her demands, questioned how well prepared they were; also discusses her marriage and the death of their son (not used).", url: "https://ebsco.com/research-starters/history/mary-putnam-jacobi" }, { id: "src_jacobi_aw1897", kind: "biography", title: "Frances E. Willard and Mary A. Livermore (eds.), 'American Women: Fifteen Hundred Biographies', New York: Mast, Crowell and Kirkpatrick, 1897, vol. 2, p. 416, entry 'Jacobi, Dr. Mary Putnam' (Internet Archive scan, page read in full). Contemporary reference entry with a captioned portrait: gives the 1876 Boylston Prize, first woman graduate of the New York College of Pharmacy, first woman admitted to the Ecole de Medecine (Britannica says admission was forced by the minister), graduated 1871 with a bronze medal thesis, 1872 paper before the Medical Journal Association, her teaching chair, and her list of writings. Written in her lifetime; admiring and not independent of her own accounts; some dates differ from later sources (association founding 1874).", url: "https://archive.org/details/americanwomenfif02live" }, { id: "src_jacobi_wimlf", kind: "press", title: "Women in Medicine Legacy Foundation, 'Dr. Mary Putnam Jacobi: Releasing Women from the Prison of Their Own Bodies' (blog post, 9 August 2022; read in full). Short popular article citing Elinor Cleghorn's 'Unwell Women': she monitored women's energy and vital signs across the menstrual cycle, wrote a rebuttal of Edward Clarke that said his claims lacked experiment, and gained her Paris place after the minister of education intervened. Popular, non-scholarly retelling; used only where it matches a reference source.", url: "https://www.wimlf.org/blog/dr-mary-putnam-jacobi-releasing-women-from-the-prison-of-their-own-bodies" }],
    rows: {
      // [src_jacobi_britannica, src_jacobi_ebsco, src_jacobi_wimlf, src_jacobi_embryo | 1864-1871 | reference biographies, popular article, institutional biography] Three accounts agree that the Paris Ecole de Medecine had never admitted a woman and that she kept attending lectures and clinics elsewhere until the minister of education forced the faculty to admit her in 1868; the Embryo entry and Berman record that she stayed through the Franco-Prussian War, and Britannica that she graduated in 1871 with a prizewinning thesis. The sequence is documented in outline by independent reference works, but the underlying record is her letters as used by historians, not read here, so it is a strong inference.
      persistence: [70, 0.58, "s", "A"],
      // [src_jacobi_nlm, src_jacobi_embryo, src_jacobi_britannica | 1871-1876 | institutional biography, scholarly encyclopedia, reference biography] The Library of Medicine says the prize essay on menstruation used tables, statistics and pulse tracings, and the Embryo entry adds a survey of 268 women with vital-sign measurements and her criticism of Clarke for lacking experimental evidence; her Paris thesis dealt with the liver and fat in cells. The method is described by two sources drawing on the same historians, and Britannica cautions that she did little original research, so the score is moderate. SELF-CALIBRATION (agent): lowered from 68 / 0.56 because the study design details rest on one scholarly entry and a reference source discounts her original research.
      analytical_rigor: [64, 0.5, "s", "A"],
      // [src_jacobi_embryo, src_jacobi_nlm, src_jacobi_wimlf | 1873-1889 | scholarly encyclopedia, institutional biography, popular article] She publicly contested Edward Clarke's claim that women needed rest during menstruation (Library of Medicine, popular article, scholarly entry), challenged the Geddes and Thomson theory of sex differences, and in 1889 defended vivisection in a Massachusetts Medical Society address against Elizabeth Blackwell's opposition while staying on friendly terms with her (Embryo, citing Bittel and Morantz). The disputes are documented, but the vivisection and Geddes episodes come from one entry. SOURCE-FAMILY CONCENTRATION: lowered from 66 / 0.54.
      conflict_tolerance: [62, 0.5, "s", "A"],
      // [src_jacobi_nlm, src_jacobi_britannica, src_jacobi_embryo | 1872-1893 | institutional biography, reference biography, scholarly encyclopedia] After returning to New York she organised the Association for the Advancement of the Medical Education of Women in 1872 (president 1874-1903), began a children's dispensary at Mount Sinai in 1873, opened a children's ward at the New York Infirmary in 1886, and helped found the Working Women's Society and the League for Political Education (Britannica). Three sources agree on the Association and the pediatric services; the 1872 date and the dispensary details vary slightly between them.
      proactive_agency: [66, 0.52, "s", "A"],
      // [src_jacobi_embryo, src_jacobi_nlm | 1873-1889 | scholarly encyclopedia, institutional biography] She rebutted accepted medical opinion on women's physiology (Library of Medicine) and rejected Geddes and Thomson's theory that male and female cells differ in kind, arguing from cell biology (Embryo, citing Davis). Only one entry documents the cell-biology argument and the other source covers the Clarke dispute, which overlaps with her conflict row. SELF-CALIBRATION (agent): lowered from 62 / 0.48 because the support is one scholarly entry plus a shared episode.
      independent_thinking: [58, 0.4, "s", "A"],
      // [src_jacobi_nlm, src_jacobi_britannica, src_jacobi_ebsco | 1872-1903 | institutional biography, reference biography, reference article] She held the presidency of the Association for the Advancement of the Medical Education of Women from 1874 to 1903 (both sources) and a professorship for sixteen years at the women's medical college; she also set the standards in her teaching, to the point of student complaints (Berman, who adds that she answered by questioning their preparation). Long office-holding is documented, but it shows she held leadership roles rather than how she led, so the score is modest. SELF-CALIBRATION (agent): confidence lowered from 0.44 to 0.40.
      leadership_drive: [58, 0.4, "s", "A"],
    },
  },
  {
    id: "p_motoko_hani",
    slug: "motoko-hani",
    canonicalName: "Motoko Hani",
    aliases: ["Hani Motoko", "Matsuoka Motoko", "羽仁もと子"],
    birthYear: 1873,
    deathYear: 1957,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["educator", "journalist", "editor"],
    fieldIds: ["education", "journalism"],
    impactDomains: ["educational", "social", "cultural"],
    tagIds: ["founder", "organizer", "communicator"],
    archetypeIds: ["institution_builder"],
    externalIdentity: { wikidataId: "Q19560685" },
    portrait: {
      url: "/portraits/motoko-hani-tamura-1953.jpg",
      source: "Photograph of Motoko Hani by Tamura Shigeru reproduced in Gendai Nihon no Hyakunin (Tokyo: Bungei Shunju Shinsha, 1953), NDL Digital Collections item 2996545, frame 81, shown on the National Diet Library site 'Portraits of Modern Japanese Historical Figures' (file 6008_5.jpg, 2325 x 4035). Cropped to head and upper body and downscaled to 750 x 1000; no upscaling.",
      license: "Treated as public domain, not a conclusive determination: photograph published in Japan in 1953 (Japanese protection for photographs of that period is understood to have expired before 1996, so not restored in the United States), and the National Diet Library states that all images in this exhibition are in the public domain and reusable, including commercially, with the source cited",
      width: 750,
      height: 1000,
      licenseUrl: "https://www.ndl.go.jp/portrait/e/about",
      attribution: "Photo by Tamura Shigeru (1953). Source: Portraits of Modern Japanese Historical Figures, National Diet Library, Japan (cropped)",
      attributionUrl: "https://www.ndl.go.jp/portrait/e/datas/6008",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_hanim_wikidata", kind: "wikidata", title: "Motoko Hani (Q19560685): Japanese educator and journalist, 1873-1957. Identity orientation only.", url: "https://www.wikidata.org/wiki/Q19560685" }, { id: "src_hanim_ndl", kind: "institution", title: "National Diet Library, Japan, 'HANI Motoko', Portraits of Modern Japanese Historical Figures (English and Japanese short biographies).", url: "https://www.ndl.go.jp/portrait/e/datas/6008" }, { id: "src_hanim_murakami_youth", kind: "institution", title: "Murakami Tami, 'Christianity and Freedom of Jiyu Gakuen in 1921-1930s (1)', Bulletin of Jiyu Gakuen College of Liberal Arts, vol. 5, 2020 (in Japanese; includes a former newspaper colleague's recollection).", url: "https://www.jstage.jst.go.jp/article/jiyu/5/1/5_22/_pdf/-char/ja" }, { id: "src_hanim_murakami_war1", kind: "institution", title: "Murakami Tami, 'Education of Wartime Jiyu Gakuen (1): Survival Efforts as Miscellaneous Educational Institution', Bulletin of Jiyu Gakuen College of Liberal Arts, vol. 6, 2021 (in Japanese).", url: "https://www.jiyu.ac.jp/documents/pdf/s2021/6_76.pdf" }, { id: "src_hanim_murakami_war2", kind: "institution", title: "Murakami Tami, 'Education of Wartime Jiyu Gakuen (2): Living Education in Wartime', Bulletin of Jiyu Gakuen College of Liberal Arts, vol. 6, 2021 (in Japanese).", url: "https://www.jiyu.ac.jp/documents/pdf/s2021/6_91.pdf" }, { id: "src_hanim_endo", kind: "institution", title: "Endo Kuniko, 'Development of the Settlements for Rural Communities with Jiyu Gakuen, Zenkoku Tomo-no-kai and Fujin no Tomo', Bulletin of Jiyu Gakuen College of Liberal Arts, vol. 6, 2021 (in Japanese).", url: "https://www.jiyu.ac.jp/documents/pdf/s2021/6_129.pdf" }, { id: "src_hanim_fukuhara", kind: "institution", title: "Fukuhara Mitsuru, 'Christian social work and the Hani couple's ideal society: Fujin no Tomo in the early 1930s', Studies in Christian Education no. 31, Rikkyo University repository (in Japanese).", url: "https://rikkyo.repo.nii.ac.jp/record/21157/files/AN10252073_31_04.pdf" }, { id: "src_hanim_yamamoto", kind: "institution", title: "Yamamoto Issei, 'The Role of a Child Care Giver on Civil Life Education: A case study on Jiyu Gakuen Peking Life School', Bulletin of Ueda Women's Junior College no. 40, 2017 (in Japanese).", url: "https://uedawjc.repo.nii.ac.jp/record/1694/files/ueda_kiyo_40_05.pdf" }],
    rows: {
      // [src_hanim_endo, src_hanim_fukuhara, src_hanim_murakami_youth, src_hanim_yamamoto, src_hanim_ndl | 1897-1938 | institutional research, university research, library biography] Across four decades she repeatedly started things: she moved from proofreading into reporting, co-founded magazines and a school, called for readers' groups in 1927, proposed in December 1934 that members help famine-struck Tohoku villages, and set up a school in Beijing in 1938. The school and magazines were shared with Hani Yoshikazu.
      proactive_agency: [78, 0.66, "d", "A"],
      // [src_hanim_fukuhara, src_hanim_endo | 1931-1938 | university research, institutional research] Both studies show her tying school, magazine and readers' groups to a stated aim of remaking society from the household up, including travelling household-rationalisation exhibitions and rural relief in Tohoku. Her aims are partly known from her own words quoted by the authors.
      impact_motivation: [74, 0.6, "s", "A"],
      // [src_hanim_endo, src_hanim_fukuhara, src_hanim_murakami_war2 | 1921-1945 | institutional research, university research] She headed the school, put proposals to graduates and readers' groups that they then carried out, addressed them at assemblies and international education conferences, and led morning gatherings through the war years.
      leadership_drive: [72, 0.6, "d", "A"],
      // [src_hanim_ndl, src_hanim_fukuhara, src_hanim_murakami_war1 | 1921-1937 | library biography, university research, institutional research] She ran a girls' school outside the Education Ministry's school ordinance on her own idea that daily living is education, and presented it as a distinct approach at conferences. It belonged to a wider free-education movement, which limits the score.
      independent_thinking: [68, 0.52, "s", "A"],
      // [src_hanim_endo, src_hanim_fukuhara | 1931-1935 | institutional research, university research] The programmes under her direction treated time, labour, possessions and household money as things to be planned, and the 1935 Tohoku appeal set out a staged path from children's clothing to the ordering of the home.
      planning_orientation: [66, 0.5, "s", "A"],
      // [src_hanim_endo, src_hanim_fukuhara | 1927-1935 | institutional research, university research] Her work was organised through partnership with her husband and through graduates and readers' groups; when a young member proposed surveying poor villages, she backed it and the national association supported it.
      collaboration: [64, 0.48, "s", "A"],
      // [src_hanim_murakami_war1 | 1943-1944 | institutional research] Officials repeatedly asked the school to change the word 'freedom' in its name; later accounts by participants say she went to the ministries to explain her position and said she would close the school rather than rename it. The same study shows accommodation on other points.
      conflict_tolerance: [62, 0.42, "s", "A"],
    },
  },
  {
    id: "p_mustafa_kamil",
    slug: "mustafa-kamil",
    canonicalName: "Mustafa Kamil",
    aliases: ["Mustafa Kamil Pasha", "Mustapha Kamel", "Mustafa Kamel", "مصطفى كامل"],
    birthYear: 1874,
    deathYear: 1908,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["EG"],
    regionCode: "north_africa",
    occupationIds: ["journalist", "lawyer", "political_leader"],
    fieldIds: ["journalism", "politics"],
    impactDomains: ["historical", "social"],
    tagIds: ["founder", "advocate", "communicator", "young_leader"],
    archetypeIds: ["social_influencer"],
    externalIdentity: { wikidataId: "Q2669418" },
    portrait: {
      url: "/portraits/mustafa-kamil-unknown-1911.jpg",
      source: "Photograph (photographer not credited) printed as a plate captioned 'Mustapha Pasha Kamil, Founder of the Egyptian Nationalist Party' in Duse Mohamed, In the Land of the Pharaohs (London: Stanley Paul, 1911); Internet Archive scan of a University of California Libraries copy, leaf n309. Cropped and downscaled from the 2080 x 3776 page image; not upscaled.",
      license: "Treated as public domain on age: published in 1911 (before 1931 in the United States) with no photographer credited; an inference from the publication date, not a conclusive determination for every jurisdiction",
      width: 725,
      height: 1000,
      licenseUrl: "https://archive.org/details/inlandofpharaohs00duserich",
      attribution: "Photographer unknown; plate in Duse Mohamed, In the Land of the Pharaohs (Stanley Paul, 1911); scan via Internet Archive, University of California Libraries",
      attributionUrl: "https://archive.org/details/inlandofpharaohs00duserich/page/n309",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_kamil_wikidata", kind: "wikidata", title: "Wikidata entry for Mustafa Kamil (Q2669418): human, Egyptian politician, born 14 August 1874, died 10 February 1908. Identity and orientation only; supports no score.", url: "https://www.wikidata.org/wiki/Q2669418" }, { id: "src_kamil_britannica", kind: "biography", title: "Encyclopaedia Britannica, 'Mustafa Kamil' (reference biography): lawyer, journalist and founder of the National Party; founded the daily Al-Liwa in 1900; sought French and then Ottoman support; the party was formally founded in October 1907.", url: "https://www.britannica.com/biography/Mustafa-Kamil" }, { id: "src_kamil_duse", kind: "biography", title: "Duse Mohamed, In the Land of the Pharaohs (London: Stanley Paul, 1911), chapters on Mustafa Kamil and the Nationalist movement. A contemporary account openly on the Nationalist side.", url: "https://archive.org/details/inlandofpharaohs00duserich" }, { id: "src_kamil_blunt", kind: "archive", title: "Wilfrid Scawen Blunt, My Diaries, 1888-1914, volume 2: diary entries from 1906 to 1908. Blunt was a political ally who met him several times; the diary also records a less flattering assessment from an Egyptian informant.", url: "https://archive.org/details/mydiariesbeingpe192102blun" }, { id: "src_kamil_alexander", kind: "biography", title: "J. Alexander, The Truth About Egypt (1911), chapters on Mustafa Kamil and the Nationalist party. A contemporary account hostile to him and written from a pro-occupation, colonial point of view.", url: "https://archive.org/details/truthaboutegypt017024mbp" }, { id: "src_kamil_nauriya", kind: "institution", title: "Anil Nauriya, 'Soundings in Kindred Struggles: The Egyptian Voice in Gandhi' (journal article published by CODESRIA), including Gandhi's 1908 tributes to Mustafa Kamil and the 1907 Alexandria speech.", url: "https://journals.codesria.org/index.php/icp/article/download/5139/5434/7861" }],
    rows: {
      // [src_kamil_britannica, src_kamil_duse, src_kamil_alexander | 1895-1907 | reference biography, sympathetic contemporary account, hostile contemporary account] He started the daily Al-Liwa (the hostile account says on his own initiative), set up a school supported by subscriptions, launched French and English editions through a company formed for the purpose, took the Egyptian case to European capitals and joined in founding the National Party. The ventures are documented across admiring and hostile accounts; they also drew on patrons, subscribers and for a time the Khedive, so the score stops short of the top band.
      proactive_agency: [78, 0.7, "d", "A"],
      // [src_kamil_blunt, src_kamil_alexander, src_kamil_duse, src_kamil_nauriya | 1895-1908 | diary, hostile contemporary account, sympathetic contemporary account, journal article] Blunt wrote in 1906 that he had an extraordinary gift of speech with clear ideas behind it; the hostile account concedes a gift for oratory and a leader's magnetism while saying his speeches appealed little to the intellect; large audiences are reported for his 1907 speeches. The same hostile account argues that his party rarely convinced people outside its own following, which keeps the score and confidence below the top band.
      persuasiveness: [76, 0.7, "d", "A"],
      // [src_kamil_blunt, src_kamil_alexander, src_kamil_duse | 1895-1908 | diary, hostile and sympathetic contemporary accounts] He campaigned openly against the British administration and Lord Cromer for more than a decade, answered a pro-occupation speech before a large Alexandria audience and carried on a long public feud with the editor of a rival newspaper. Blunt noted that he did not scruple to disagree in conversation; the hostile account says his attacks could be venomous. The confrontations are well documented, with the cost shown in splits among Egyptian nationalists.
      conflict_tolerance: [78, 0.68, "d", "D"],
      // [src_kamil_duse, src_kamil_blunt, src_kamil_nauriya | 1895-1908 | sympathetic contemporary account, diary, journal article] He kept up the campaign for Egyptian independence from his student years until his death, continuing to travel, write and speak despite failing health, and delivered a last party speech in December 1907 shortly before he died. Mostly admirers describe the steadiness, and the hostile account argues that his policy shifted often, so this concerns persistence in the aim more than in any one method. Self-calibration lowered score and confidence.
      persistence: [72, 0.56, "s", "A"],
      // [src_kamil_britannica, src_kamil_alexander, src_kamil_blunt, src_kamil_duse | 1897-1908 | reference biography, hostile contemporary account, diary, sympathetic contemporary account] He organised demonstrations as a young man, led the Nationalist party in fact before it was formally constituted in 1907, and named a successor from his sickbed. Friends and opponents alike treat him as its chief; the diary records an acquaintance saying he wished to be seen as the one national leader.
      leadership_drive: [76, 0.65, "d", "A"],
      // [src_kamil_duse, src_kamil_blunt, src_kamil_nauriya | 1906-1908 | sympathetic contemporary account, diary, journal article] His work was organised around ending the occupation and widening education; Blunt, after a day of talk, judged his patriotism sincere, and a letter quoted by Duse speaks of spending every minute on that task. Part of this is his own statement and part is admirers' judgment, and the hostile account questions how much was patriotism rather than hostility to foreigners. Self-calibration lowered score and confidence.
      impact_motivation: [74, 0.55, "s", "A"],
      // [src_kamil_duse, src_kamil_alexander, src_kamil_britannica | 1895-1907 | sympathetic and hostile contemporary accounts, reference biography] With limited means of his own he built support from French writers and journalists, public subscriptions, wealthy backers and for some years the Khedive, and turned to Ottoman support after France and Britain reached agreement in 1904. The alliances are documented; several depended on patrons whose backing rose and fell. Self-calibration lowered score and confidence.
      resourcefulness: [68, 0.52, "s", "A"],
      // [src_kamil_blunt, src_kamil_alexander | 1906-1908 | diary, hostile contemporary account] An Egyptian informant recorded by Blunt called him honest and patriotic but vain, impatient of competition and jealous of his standing as national leader; the hostile account describes sensitivity to criticism and quarrels with rivals. Both are assessments from people with reasons to be critical, so this is a weak, modest reading. Self-calibration lowered score and confidence.
      competitiveness: [60, 0.4, "i", "D"],
    },
  },
  {
    id: "p_niko_pirosmani",
    slug: "niko-pirosmani",
    canonicalName: "Niko Pirosmani",
    aliases: ["Niko Pirosmanashvili", "Nikolai Pirosmanashvili", "ნიკო ფიროსმანი"],
    birthYear: 1862,
    deathYear: 1918,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["GE"],
    regionCode: "central_asia",
    occupationIds: ["painter"],
    fieldIds: ["art"],
    impactDomains: ["artistic", "cultural"],
    tagIds: ["self_taught", "independent", "nonconformist", "late_recognition"],
    archetypeIds: ["independent_creator", "creative_creator"],
    externalIdentity: { wikidataId: "Q310896" },
    portrait: {
      url: "/portraits/niko-pirosmani-klar-1916.jpg",
      source: "Photograph of Niko Pirosmani by Eduard Klar, Tiflis, 1916, as shown by the Georgian Museum of Photography (a printed reproduction with a small original size). Used at the holder's file size: not upscaled.",
      license: "Presumed public domain: the photographer Eduard Klar died in 1922 and the photograph dates from 1916. The holder's page carries a general site copyright notice and no statement about this item, so this is not a conclusive determination.",
      width: 265,
      height: 410,
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      attribution: "Eduard Klar, 1916; via the Georgian Museum of Photography",
      attributionUrl: "http://www.photomuseum.org.ge/klar/09_en.htm",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_niko_wikidata", kind: "wikidata", title: "Niko Pirosmani (Q310896), Wikidata: Georgian artist, born 1862, died 1918. Identity check only; not used as support for any rating.", url: "https://www.wikidata.org/wiki/Q310896" }, { id: "src_niko_tretyakov", kind: "press", title: "The Tretyakov Gallery Magazine, no. 1 (22), 2009, 'Niko Pirosmani: Glory to this right hand' (an admiring essay that also gives his dates as uncertain)", url: "https://www.tretyakovgallerymagazine.com/node/5309" }, { id: "src_niko_artgov", kind: "institution", title: "art.gov.ge, 'Pirosmani Niko', Georgian artist profile summarising contemporaries' recollections", url: "https://art.gov.ge/en/portfolio/niko-pirosmanashvili/" }, { id: "src_niko_artstory", kind: "press", title: "The Art Story, 'Niko Pirosmani: Life and Legacy'", url: "https://www.theartstory.org/artist/pirosmani-niko/life-and-legacy/" }, { id: "src_niko_artnewspaper", kind: "press", title: "Sophia Kishkovsky, 'Niko Pirosmani: the vagabond who inspired the Russian avant-garde', The Art Newspaper, 25 October 2018", url: "https://www.theartnewspaper.com/preview/niko-pirosmani-the-vagabond-who-inspired-the-russian-avant-garde" }, { id: "src_niko_encyclopedia", kind: "biography", title: "Georgian Encyclopedia, 'Zdanevich Kirill and Ilia' (the brothers who found, collected and exhibited Pirosmani)", url: "https://georgianencyclopedia.ge/en/form_eng/31" }, { id: "src_niko_arles", kind: "institution", title: "Fondation Vincent van Gogh Arles, biography of Niko Pirosmani", url: "https://www.fondation-vincentvangogh-arles.org/en/biographie/niko-pirosmani/" }, { id: "src_niko_photomuseum", kind: "archive", title: "Georgian Museum of Photography, 'Masters of Photography: E. Klar', portrait of the painter Nico Pirosmanashvili, Tiflis, 1916", url: "http://www.photomuseum.org.ge/klar/09_en.htm" }],
    rows: {
      // [src_niko_tretyakov, src_niko_artgov, src_niko_artstory | 1890s-1918 | gallery magazine essay, artist profile, art education essay] Three accounts describe a recognisably personal manner developed without any art training: flat, bold figures, often painted on black oilcloth with the dark ground left to work as colour. The works themselves are the primary record. Writers also note debts to Georgian church painting and folk forms, so the originality lies in the synthesis. SELF-CALIBRATION: trimmed because the praise comes from admiring art writing.
      creative_originality: [79, 0.68, "d", "A"],
      // [src_niko_artgov, src_niko_artstory, src_niko_tretyakov | 1890s-1918 | artist profile, art education essay, gallery magazine essay] For roughly the last twenty to twenty-five years of his life painting was his main occupation, continued through poverty, lack of a home of his own and the closing of the taverns that paid him. The accounts agree on the continuity; how much was choice and how much the absence of another livelihood is not settled. SELF-CALIBRATION: lowered because continuing may partly reflect having no other livelihood.
      persistence: [72, 0.57, "s", "A"],
      // [src_niko_tretyakov, src_niko_artstory, src_niko_arles | 1900-1916 | gallery magazine essay, art education essay, foundation biography] A remembered reply refusing a merchant's offer of a permanent job because he did not want to be shackled, a break with the Society of Georgian Artists after a mocking cartoon, and a foundation biography describing a chosen wandering life. The reply is a single anecdote and the break has another cause as well. SELF-CALIBRATION: lowered because the refusal is one remembered remark.
      autonomy_need: [70, 0.5, "s", "D"],
      // [src_niko_tretyakov, src_niko_artstory | 1890s-1918 | gallery magazine essay, art education essay] With little money he painted on black oilcloth made for industrial use, on cardboard and on tin plates, made shop signs, and painted for tavern keepers in exchange for food, drink or lodging.
      resourcefulness: [72, 0.58, "s", "A"],
      // [src_niko_artnewspaper, src_niko_artstory | 1890s-1918 | newspaper preview, art education essay] An exhibition curator describes a fast and concise painting style shaped by direct work for tavern owners, and the essay says sign commissions taught him to work quickly. Both are readings of the paintings and trade rather than timed accounts.
      execution_speed: [64, 0.46, "s", "N"],
      // [src_niko_tretyakov | 1890s-1918 | gallery magazine essay] The essay describes his adoption of an unusual black support and a single thin layer of paint that lets the ground show through. It also says his principles changed very little over his life, so this is one technical innovation rather than continuing trial of new methods.
      experimentation: [64, 0.46, "i", "A"],
      // [src_niko_tretyakov, src_niko_artstory | 1890s-1918 | gallery magazine essay, art education essay] The essay analyses a deliberate, limited colour range built on contrasts of black and light and reports remarks of his explaining what white and flowers were meant to express; the second source describes the same spare palette. The remarks reach us second-hand.
      aesthetic_sensitivity: [72, 0.52, "s", "A"],
      // [src_niko_tretyakov, src_niko_artstory | 1900-1918 | gallery magazine essay, art education essay] He kept to his own way of painting while professional artists around him followed academic training, and did not adjust it after members of the artists' society mocked it. This is read from the consistency of the work, not from recorded argument.
      independent_thinking: [66, 0.48, "i", "A"],
    },
  },
  {
    id: "p_sadayakko",
    slug: "sadayakko",
    canonicalName: "Sadayakko",
    aliases: ["Kawakami Sadayakko", "Sada Yacco", "Sadayakko Kawakami", "川上貞奴"],
    birthYear: 1871,
    deathYear: 1946,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["actor", "entrepreneur", "teacher"],
    fieldIds: ["theater", "performing_arts", "business"],
    impactDomains: ["artistic", "cultural", "educational"],
    tagIds: ["founder", "innovator", "career_changer"],
    archetypeIds: ["visionary_pioneer", "institution_builder"],
    externalIdentity: { wikidataId: "Q2554845" },
    portrait: {
      url: "/portraits/sadayakko-unknown-1912.jpg",
      source: "Photograph of Kawakami Sadayakko (photographer not named), oval profile portrait published in Joyu Kagami, edited by Iguchi Masaharu (Tokyo: Engei Gahosha, 1912), as shown on the National Diet Library site 'Portraits of Modern Japanese Historical Figures' (source item 923448). Site file used as is: not resized, not upscaled.",
      license: "Public domain according to the National Diet Library exhibition statement; published in Japan in 1912 (published before 1931 for the United States)",
      width: 560,
      height: 929,
      licenseUrl: "https://www.ndl.go.jp/portrait/e/about",
      attribution: "Photographer unknown; Joyu Kagami (Engei Gahosha, 1912); National Diet Library, Japan, Portraits of Modern Japanese Historical Figures",
      attributionUrl: "https://www.ndl.go.jp/portrait/e/datas/600.html",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_sada_wikidata", kind: "wikidata", title: "Sada Yacco (Q2554845), checked via the Wikidata API: a human, Japanese actress, born 1871, died 1946; Korean label 가와카미 사다얏코. Orientation only; not used as support for any row.", url: "https://www.wikidata.org/wiki/Q2554845" }, { id: "src_sada_ndl", kind: "institution", title: "National Diet Library, Japan, 'Sadayakko', Portraits of Modern Japanese Historical Figures (short biography). Canonical significance source.", url: "https://www.ndl.go.jp/portrait/e/datas/600.html" }, { id: "src_sada_tanaka", kind: "institution", title: "Tanaka Mieko, 'Kawakami Sadayakko's Life on the Stage: Her Pioneering Efforts in the Theater', doctoral dissertation, International Christian University, 2019 (in Japanese; life, actress-training, children's theatre and conclusion sections read)", url: "https://icu.repo.nii.ac.jp/record/4915/files/%E7%94%B2216_Mieko%2CTanaka.pdf%20%E6%9C%AC%E6%96%87.pdf" }, { id: "src_sada_futabakan", kind: "institution", title: "Cultural Path Futaba Museum, Nagoya City (former Kawakami Sadayakko residence), profiles of people and places connected with the house (in Japanese)", url: "https://www.futabakan.jp/data/yukari.html" }, { id: "src_sada_fukuda", kind: "press", title: "Fukuda Kazuya, 'The first actress of modern Japan', Gendai Business series on actresses (in Japanese)", url: "https://gendai.media/articles/-/32378" }, { id: "src_sada_waraku", kind: "press", title: "Waraku web, article on the first actresses of Japan, Kawakami Sadayakko and Matsui Sumako (in Japanese)", url: "https://intojapanwaraku.com/culture/83323/" }],
    rows: {
      // [src_sada_tanaka, src_sada_fukuda, src_sada_futabakan | 1899-1920s | doctoral dissertation, essay, city museum] A former geisha who had not set out to act, she took the stage when the touring company needed her in the United States, later moved into straight drama in Japan, and after leaving the stage ran a silk company.
      adaptability: [76, 0.62, "s", "A"],
      // [src_sada_tanaka, src_sada_ndl | 1903-1933 | doctoral dissertation, library biography] She initiated a run of projects: fairy-tale plays for children with the writer Iwaya Sazanami, an actress training institute, a children's music-drama school she paid for herself, and a temple.
      proactive_agency: [76, 0.62, "s", "A"],
      // [src_sada_tanaka | 1900-1924 | doctoral dissertation citing speeches and press] After seeing how performers were regarded in America and Europe she told actresses in New York she would work to give Japanese actresses a comparable standing, and then trained actresses and staged work for children.
      impact_motivation: [70, 0.54, "s", "A"],
      // [src_sada_tanaka, src_sada_waraku | 1908-1932 | doctoral dissertation, magazine article] The training institute opened amid press ridicule, she led her own company for nearly seven years after her husband's death, and she returned to training young performers years later. The dissertation also finds that she withdrew from several projects before they were complete.
      persistence: [68, 0.52, "s", "A"],
      // [src_sada_tanaka, src_sada_futabakan | 1908-1932 | doctoral dissertation, city museum] She headed an actress institute, a theatre company, a silk firm and a children's school in turn.
      leadership_drive: [68, 0.52, "s", "A"],
      // [src_sada_tanaka | 1900-1907 | doctoral dissertation] On tour she visited a New York drama school and women's organisations, and in 1907 went to France to study how performers were trained at the Conservatoire.
      curiosity: [62, 0.44, "i", "A"],
      // [src_sada_tanaka | 1918-1926 | doctoral dissertation] She started a silk company and a privately run children's school, and at about fifty-five volunteered to descend by construction cable into the Kiso River gorge.
      risk_tolerance: [62, 0.44, "i", "A"],
      // [src_sada_tanaka | 1903-1930 | doctoral dissertation] The dissertation concludes that her theatre projects were carried out with well-chosen partners such as Iwaya Sazanami, Shibusawa Eiichi's circle and Kurushima Takehiko, though she later parted from Kurushima over a theatre plan.
      collaboration: [58, 0.4, "i", "A"],
    },
  },
  {
    id: "p_sven_hedin",
    slug: "sven-hedin",
    canonicalName: "Sven Hedin",
    aliases: ["Sven Anders Hedin", "Sven Anders von Hedin"],
    birthYear: 1865,
    deathYear: 1952,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["SE"],
    regionCode: "western_europe",
    occupationIds: ["explorer", "writer"],
    fieldIds: ["exploration", "natural_science", "literature"],
    impactDomains: ["scientific", "historical", "literary"],
    tagIds: ["explorer", "field_researcher", "prolific", "independent", "detail_oriented"],
    archetypeIds: ["scientific_explorer"],
    externalIdentity: { wikidataId: "Q154759" },
    portrait: {
      url: "/portraits/sven-hedin-florman-1889.jpg",
      source: "Studio photograph by Gosta Florman, Stockholm, signed and dated by the sitter 31 May 1889; National Library of Norway (Nasjonalbiblioteket), item 'Portrett av Sven Anders Hedin' (URN:NBN:no-nb_digifoto_20210407_00018_bldsa_1c004). Cropped to the photograph, removing the card mount, and downscaled; not upscaled.",
      license: "Public domain, as marked in the National Library of Norway item record (photographer Gosta Florman, 1831-1900).",
      width: 649,
      height: 1000,
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      attribution: "Gosta Florman; National Library of Norway",
      attributionUrl: "https://urn.nb.no/URN:NBN:no-nb_digifoto_20210407_00018_bldsa_1c004",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_hedin_wikidata", kind: "wikidata", title: "Sven Hedin (Q154759), Wikidata: Swedish geographer and explorer, born 1865, died 1952. Identity check only; not used as support for any rating.", url: "https://www.wikidata.org/wiki/Q154759" }, { id: "src_hedin_iranica", kind: "institution", title: "Håkan Wahlquist, 'Hedin, Sven', Encyclopaedia Iranica, vol. XII (published 2003)", url: "https://www.iranicaonline.org/articles/hedin-sven/" }, { id: "src_hedin_foundation", kind: "institution", title: "Sven Hedin Foundation, 'Sven Hedin: biography' (the foundation that holds his estate; frank about his politics)", url: "https://svenhedinfoundation.org/biography/sven-hedin-biography/" }, { id: "src_hedin_reference", kind: "biography", title: "Encyclopedia.com, 'Hedin, Sven Anders': entries from the Complete Dictionary of Scientific Biography, the Encyclopedia of World Biography and Explorers, Travelers, and Conquerors", url: "https://www.encyclopedia.com/people/history/explorers-travelers-and-conquerors-biographies/sven-hedin" }, { id: "src_hedin_lex", kind: "biography", title: "Niels Finn Christiansen and Anne Hedeager Krag, 'Sven Hedin', Lex (Danish national encyclopedia)", url: "https://lex.dk/Sven_Hedin" }, { id: "src_hedin_lemo", kind: "institution", title: "Deutsches Historisches Museum, LeMO, 'Sven Hedin 1865-1952' (chronological biography, in German)", url: "https://www.dhm.de/lemo/biografie/sven-hedin" }, { id: "src_hedin_snl", kind: "biography", title: "Store norske leksikon, 'Sven Anders Hedin' (in Norwegian)", url: "https://snl.no/Sven_Anders_Hedin" }, { id: "src_hedin_luo", kind: "institution", title: "Feng Luo, 'Explorers and Patriots: The Creation of the Sino-Swedish Expedition to Northwest China', Bulletin of the Institute of History and Philology, Academia Sinica 95:2 (2024): abstract page only", url: "https://www1.ihp.sinica.edu.tw/en/Publications/Bulletin/1169/Article/2102" }],
    rows: {
      // [src_hedin_reference, src_hedin_iranica, src_hedin_lex | 1893-1908 | reference biographies, scholarly encyclopedia] On his own journeys he kept continuous route maps by measured compass traverses with astronomical control and drew panoramas of the surrounding landscape from points along the way; one encyclopedia says his maps still very nearly agree with modern surveys, and another calls the panoramas remarkably exact.
      detail_orientation: [80, 0.7, "d", "A"],
      // [src_hedin_iranica, src_hedin_reference, src_hedin_foundation | 1893-1952 | scholarly encyclopedia, reference biography, foundation biography] He spent almost twenty years in Asia across four long expeditions, carried on in Tibet despite the opposition of three governments, and spent his last years raising money and seeing some thirty-five volumes of expedition reports into print. SELF-CALIBRATION: trimmed because the main accounts are close to the institution that holds his estate.
      persistence: [79, 0.68, "d", "A"],
      // [src_hedin_reference, src_hedin_iranica | 1895-1908 | reference biographies, scholarly encyclopedia] A crossing of the Taklamakan Desert in 1895 nearly proved fatal to the whole party and cost at least one guide his life; he later tried to reach Lhasa, closed to Westerners, in disguise, and pushed into Tibet against official opposition. The same readiness for danger exposed the people travelling with him.
      risk_tolerance: [80, 0.68, "d", "D"],
      // [src_hedin_iranica, src_hedin_reference | 1880-1908 | scholarly encyclopedia, reference biography] From adolescence he read about exploration and practised map drawing, learned several languages while a tutor in Baku, and kept returning to unmapped regions to study rivers, lakes, ranges and buried sites. Ambition for fame ran alongside the interest in knowledge.
      curiosity: [74, 0.6, "s", "A"],
      // [src_hedin_iranica | 1880-1894 | scholarly encyclopedia] Iranica describes deliberate preparation: map drawing as a boy, intensive language study in Baku, a long Persian journey used to learn expedition travel, and later university study of geography and geology. The same article notes he cut his doctorate short against his teacher's advice in order to leave. SELF-CALIBRATION: lowered because it rests on one article.
      mastery_orientation: [66, 0.52, "s", "A"],
      // [src_hedin_iranica | 1880-1893 | scholarly encyclopedia] By his own account, reported by Iranica, at fifteen he resolved to come home from expeditions to the same welcome given to the explorer Nordenskiold; he then chose a dissertation subject he could finish quickly so as to start his first expedition. The resolve is his own later telling. SELF-CALIBRATION: lowered because the resolve rests on his own later telling, relayed by one article.
      achievement_drive: [72, 0.5, "s", "D"],
      // [src_hedin_iranica, src_hedin_reference | 1890-1952 | scholarly encyclopedia, reference biography] Iranica says he never held an official or academic position although offered professorships, living from books and lectures; a reference biography says he preferred to travel with small parties.
      autonomy_need: [70, 0.52, "s", "N"],
      // [src_hedin_iranica, src_hedin_lex | 1886-1952 | scholarly encyclopedia, national encyclopedia] He combined surveying, geology and geography with archaeological and ethnographic collecting, skilled drawing, popular travel writing and political writing.
      cross_domain_range: [70, 0.6, "s", "A"],
      // [src_hedin_foundation, src_hedin_luo, src_hedin_lemo | 1897-1927 | foundation biography, journal abstract, museum biography] He drew large lecture audiences and secured backing from private sponsors and governments; in 1927 he negotiated an agreement with Chinese authorities and scholars, which the abstract of a 2024 study says he shaped, sometimes by hard bargaining. Only the abstract of that study was read. SELF-CALIBRATION: lowered because backing and agreements have several causes and only an abstract was read.
      persuasiveness: [68, 0.52, "s", "A"],
      // [src_hedin_foundation, src_hedin_luo, src_hedin_iranica | 1927-1935 | foundation biography, journal abstract, scholarly encyclopedia] He organised, financed and coordinated a large team from several countries; the abstract of a 2024 study concludes that he dominated the expedition's aims and course. SELF-CALIBRATION: lowered because the strongest claim comes from an abstract only.
      leadership_drive: [68, 0.52, "s", "A"],
      // [src_hedin_foundation, src_hedin_reference | 1927-1935 | foundation biography, reference biography] The last expedition set out joint programmes with Chinese and European scientists and institutions, and he went on raising funds so that younger members could write up their results. The picture is tempered by a 2024 study's view that he held the controlling hand.
      collaboration: [60, 0.48, "s", "A"],
      // [src_hedin_foundation, src_hedin_lemo, src_hedin_snl | 1905-1945 | foundation biography, museum biography, national encyclopedia] He campaigned in the press against Norway's position when the union with Sweden broke up, fought a public feud with August Strindberg, and kept up his pro-German advocacy although it estranged colleagues abroad and led to his removal from the Royal Geographical Society.
      conflict_tolerance: [76, 0.66, "d", "D"],
      // [src_hedin_foundation, src_hedin_lemo, src_hedin_reference | 1905-1952 | foundation biography, museum biography, reference biography] The foundation biography says he rarely changed his opinions: his faith in German leadership lasted from before the First World War past 1945, when he still defended Hitler. The museum biography records a self-justifying book about his Berlin visits. This concerns political convictions; it is less clear how he treated contrary evidence in his geography.
      belief_updating: [24, 0.58, "d", "R"],
    },
  },
  {
    id: "p_tamaki_miura",
    slug: "tamaki-miura",
    canonicalName: "Tamaki Miura",
    aliases: ["Miura Tamaki", "Tamaki Shibata", "三浦環"],
    birthYear: 1884,
    deathYear: 1946,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["singer", "teacher"],
    fieldIds: ["music", "performing_arts"],
    impactDomains: ["artistic", "cultural"],
    tagIds: ["nonconformist", "sustained_excellence", "communicator"],
    archetypeIds: ["competitive_performer", "visionary_pioneer"],
    externalIdentity: { wikidataId: "Q866095" },
    portrait: {
      url: "/portraits/tamaki-miura-unknown-1926.jpg",
      source: "Signed, hand-coloured photographic portrait of Miura Tamaki (photographer not named) published in Fujin Graph (The Ladies' Graphic) vol. 3, no. 1, January 1926, as shown on the National Diet Library site 'Portraits of Modern Japanese Historical Figures' (source item 2799508). Downscaled from 2784 x 3661; not cropped, not upscaled.",
      license: "Public domain according to the National Diet Library exhibition statement; published in Japan in January 1926 (published before 1931 for the United States)",
      width: 761,
      height: 1000,
      licenseUrl: "https://www.ndl.go.jp/portrait/e/about",
      attribution: "Photographer unknown; Fujin Graph 3(1), 1926; National Diet Library, Japan, Portraits of Modern Japanese Historical Figures",
      attributionUrl: "https://www.ndl.go.jp/portrait/e/datas/6007.html",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_miura_wikidata", kind: "wikidata", title: "Tamaki Miura (Q866095), checked via the Wikidata API: a human, Japanese singer, born 1884, died 1946; Korean label 미우라 다마키. Orientation only; not used as support for any row.", url: "https://www.wikidata.org/wiki/Q866095" }, { id: "src_miura_ndl", kind: "institution", title: "National Diet Library, Japan, 'MIURA Tamaki', Portraits of Modern Japanese Historical Figures (short biography). Canonical significance source.", url: "https://www.ndl.go.jp/portrait/e/datas/6007.html" }, { id: "src_miura_uk", kind: "institution", title: "Hayasaka Makiko, 'Miura Tamaki in Britain: a survey of her reception in 1914-1915 using digital newspaper archives', research bulletin of Tokyo College of Music (in Japanese)", url: "https://tokyo-ondai.repo.nii.ac.jp/record/1319/files/157-hayasaka.pdf" }, { id: "src_miura_tempo", kind: "institution", title: "Hayasaka Makiko, 'Miura Tamaki's Madama Butterfly: tempo analysis of her 1917 recording of Un bel di', Tokyo College of Music research bulletin 44, 2020 (in Japanese)", url: "https://tokyo-ondai.repo.nii.ac.jp/record/1395/files/113%20hayasaka.pdf" }, { id: "src_miura_playbill", kind: "press", title: "Mary Jane Phillips-Matz, 'Capturing Butterfly', Playbill (article on Tamaki Miura's career)", url: "https://playbill.com/article/capturing-butterfly" }, { id: "src_miura_oishi", kind: "biography", title: "Oishi Michiko, excerpt from her biography of Miura Tamaki (KADOKAWA), Gendai Business, part one: the 1915 move to the United States (in Japanese; draws on Miura's posthumous memoir)", url: "https://gendai.media/articles/-/101865" }, { id: "src_miura_oishi2", kind: "biography", title: "Oishi Michiko, excerpt from the same biography, Gendai Business, part two: the American years (in Japanese; draws on the memoir and family letters)", url: "https://gendai.media/articles/-/102199" }, { id: "src_miura_koreatimes", kind: "press", title: "The Korea Times, 'Miura's Flight as Japanese Butterfly', 20 March 2009 (draws on Mari Yoshihara, Musicians from a Different Shore)", url: "https://www.koreatimes.co.kr/lifestyle/arts-theater/20090320/miuras-flight-as-japanese-butterfly" }],
    rows: {
      // [src_miura_uk, src_miura_oishi2 | 1914-1918 | scholarly reception study, biography excerpt] As a stranger in wartime London she wrote repeatedly to the conductor Henry Wood until she obtained an audition, and in the United States she wrote to the wife of the Secretary of War to arrange concerts for soldiers. Both episodes come largely through her own later telling.
      proactive_agency: [72, 0.55, "s", "A"],
      // [src_miura_koreatimes, src_miura_uk, src_miura_oishi2 | 1914-1920s | newspaper feature drawing on a scholar, reception study, biography excerpt] She pursued study and a stage career abroad after a divorce and remarriage that drew scandal, and is reported to have mostly ignored Japanese press attacks that she was not behaving as a proper woman should; her husband's trailing her tours also drew talk that she dismissed.
      autonomy_need: [70, 0.52, "s", "D"],
      // [src_miura_uk, src_miura_playbill, src_miura_oishi | 1914-1915 | reception study, magazine article, biography excerpt] When war ended her study plans in Germany she moved to London with little money, found concert work, took up a title role she had not planned on, and then moved to an American company and its publicity demands within months.
      adaptability: [70, 0.55, "s", "A"],
      // [src_miura_uk, src_miura_playbill, src_miura_oishi2 | 1914-1930s | reception study, magazine article, biography excerpt] She kept writing for an audition when letters went unanswered and then sustained a long touring career built around one demanding role.
      persistence: [66, 0.5, "s", "A"],
      // [src_miura_uk | 1911-1915 | reception study quoting her memoir] The study records her wish to study at the source of European music and quotes her saying she felt she had to pass the London audition for Japan's reputation.
      achievement_drive: [66, 0.42, "i", "A"],
      // [src_miura_oishi2, src_miura_uk | 1915-1920s | biography excerpt, reception study] She followed set habits to protect her voice on tour, and her memoir says she memorised the long Butterfly score at a fixed number of pages a day.
      discipline: [62, 0.4, "i", "A"],
      // [src_miura_koreatimes | 1915-1920s | newspaper feature drawing on a scholar] She is quoted calling parts of the opera's first act absurd to Japanese eyes, and is reported to have changed costumes that looked Chinese and suggested Japanese details for the staging.
      independent_thinking: [62, 0.44, "i", "A"],
    },
  },
  {
    id: "p_tawfiq_canaan",
    slug: "tawfiq-canaan",
    canonicalName: "Tawfiq Canaan",
    aliases: ["Taufik Canaan", "Taufiq Canaan", "Tewfik Canaan", "Tawfiq Kan'an", "توفيق كنعان"],
    birthYear: 1882,
    deathYear: 1964,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["PS"],
    regionCode: "west_asia",
    occupationIds: ["physician", "medical_researcher", "anthropologist"],
    fieldIds: ["medicine", "anthropology"],
    impactDomains: ["medical", "cultural", "scientific"],
    tagIds: ["field_researcher", "organizer", "cross_disciplinary"],
    archetypeIds: ["cross_disciplinary_generalist"],
    externalIdentity: { wikidataId: "Q2917383" },
    portrait: {
      url: "/portraits/tawfiq-canaan-krikorian-1915.jpg",
      source: "Studio portrait in uniform by G. Krikorian, Jerusalem (imprint on the mount), dated by the Library of Congress between 1905 and 1920; Library of Congress LC-DIG-ppmsca-18896, John D. Whiting papers, LOT 13872 no. 3. The sitter is named in a title devised by Library staff. Cropped from the mount and downscaled from the 1787 x 2680 scan; not upscaled.",
      license: "Library of Congress rights advisory: no known restrictions on publication",
      width: 774,
      height: 1000,
      licenseUrl: "https://www.loc.gov/rr/print/res/258_mats.html",
      attribution: "G. Krikorian studio, Jerusalem; Library of Congress, Prints and Photographs Division, LC-DIG-ppmsca-18896",
      attributionUrl: "https://www.loc.gov/pictures/item/2007675292/",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_canaan_wikidata", kind: "wikidata", title: "Wikidata entry for Tawfiq Canaan (Q2917383): human, Palestinian physician and author, born 24 September 1882, died 15 January 1964. Identity and orientation only; supports no score.", url: "https://www.wikidata.org/wiki/Q2917383" }, { id: "src_canaan_jstory", kind: "institution", title: "Jerusalem Story, 'Tawfiq Canaan' (biography): medical career, leprosy hospital, medical associations, amulet collection and folklore studies. Quotes his memoirs at length.", url: "https://www.jerusalemstory.com/en/bio/tawfiq-canaan" }, { id: "src_canaan_irving", kind: "institution", title: "Sarah R. Irving, 'Intellectual Networks, Language and Knowledge under Colonialism: the Work of Stephan Stephan, Elias Haddad and Tawfiq Canaan in Palestine, 1909-1948' (PhD thesis, University of Edinburgh, 2017). Independent and critical scholarly treatment.", url: "https://era.ed.ac.uk/handle/1842/31179" }, { id: "src_canaan_memoir1", kind: "archive", title: "'The Taufiq Canaan Memoirs, Part 1: The Formative Years, 1882-1918', Jerusalem Quarterly 74 (2018). His own account, written after 1957.", url: "https://ps.boell.org/sites/default/files/2020-09/Jerusalem%20Quarterly%20%28Issue%2074%29.pdf" }, { id: "src_canaan_memoir2", kind: "archive", title: "'The Taufiq Canaan Memoirs, Part 2', Jerusalem Quarterly 75 (2018). His own account of the interwar years and the medical associations.", url: "https://ps.boell.org/sites/default/files/uploads/2018/11/jq_75_-_full_issue_with_covers.pdf" }, { id: "src_canaan_sandalwilson", kind: "institution", title: "Chris Sandal-Wilson, 'The Colonial Clinic in Conflict: Towards a Medical History of the Palestinian Great Revolt, 1936-1939', Culture, Medicine, and Psychiatry (open access): notes his unusually vocal political role among doctors.", url: "https://link.springer.com/content/pdf/10.1007/s11013-022-09779-0.pdf" }, { id: "src_canaan_loc", kind: "archive", title: "Library of Congress, Prints and Photographs: studio portrait of Tawfiq Canaan in uniform by G. Krikorian, Jerusalem, between 1905 and 1920 (John D. Whiting papers).", url: "https://www.loc.gov/pictures/item/2007675292/" }],
    rows: {
      // [src_canaan_jstory, src_canaan_irving, src_canaan_memoir1 | 1905-1962 | biography, doctoral thesis, memoir] While working as a hospital doctor he began asking patients how their amulets were thought to work and recorded the answers; over about four decades he gathered more than 1,400 amulets and related objects and published studies of folk belief from 1912 into the 1960s. The collection and publications are documented facts; the account of how the interest began is his own. Self-calibration lowered score and confidence slightly.
      curiosity: [80, 0.68, "d", "A"],
      // [src_canaan_jstory, src_canaan_irving, src_canaan_sandalwilson | 1905-1962 | biography, doctoral thesis, journal article] He sustained work in clinical medicine, bacteriology and tropical disease alongside ethnography of Palestinian village life, and in 1936 added political pamphlets. Several accounts record published work in these separate fields; the thesis cautions that he was part of a wider circle and should not be treated as unique. Self-calibration lowered score and confidence slightly.
      cross_domain_range: [80, 0.7, "d", "A"],
      // [src_canaan_irving, src_canaan_jstory, src_canaan_memoir2 | 1913-1944 | doctoral thesis, biography, memoir] He opened his own clinic in 1913, which the thesis calls the first by a local physician in Jerusalem, organised the Jerusalem Arab Medical Association and in 1944 established the Palestine Arab Medical Association. The ventures are documented; how much of the organising was his alone rests partly on his memoir. Self-calibration lowered score and confidence.
      proactive_agency: [74, 0.62, "d", "A"],
      // [src_canaan_jstory, src_canaan_irving | 1919-1955 | biography quoting his memoirs, doctoral thesis] He headed the leprosy hospital from 1919 to the end of the Mandate and kept practising and directing hospitals through the 1948 war and after, although his house, library and unpublished manuscripts were lost. Long service is documented; the detail of how he carried on after the losses comes largely from his own memoir. Self-calibration lowered score and confidence.
      persistence: [70, 0.52, "s", "A"],
      // [src_canaan_irving, src_canaan_jstory | 1905-1947 | doctoral thesis, biography] His ethnography is described as detailed study of material and oral culture, his early book on folk medicine as systematic description, and he recorded information about the objects he gathered. This rests on scholars' characterisation of the work more than on observed habits. Self-calibration lowered score and confidence.
      detail_orientation: [66, 0.48, "s", "A"],
      // [src_canaan_irving, src_canaan_jstory | 1920-1939 | doctoral thesis, biography] He served the Palestine Oriental Society as secretary and journal editor, worked within a circle of Palestinian and foreign scholars and with Jewish and European medical colleagues, and was known for a wide network of contacts. These show sustained joint institutional work; there is little detail on how he shared particular tasks. Self-calibration lowered score and confidence.
      collaboration: [68, 0.58, "s", "A"],
      // [src_canaan_irving, src_canaan_sandalwilson, src_canaan_jstory | 1936-1939 | doctoral thesis, journal article, biography] During the 1936 to 1939 revolt he published pamphlets against British policy and Zionism and signed a petition, was arrested in 1939 and held for weeks without charge. The thesis reads his stance as restrained in tone and notes he kept British and Jewish friendships, and that direct political writing was a short phase, so the score is moderate. Self-calibration lowered score and confidence.
      conflict_tolerance: [64, 0.48, "d", "D"],
      // [src_canaan_irving, src_canaan_jstory | 1923-1948 | doctoral thesis, biography] He argued publicly that health was a foundation of national life, drew attention to infant mortality, infectious disease and rural poverty, and put effort into Arab medical organisations. The thesis also describes a paternalistic, modernising outlook; motives are read from speeches and publications. Self-calibration lowered score and confidence.
      impact_motivation: [68, 0.5, "s", "A"],
    },
  },
  {
    id: "p_tjong_a_fie",
    slug: "tjong-a-fie",
    canonicalName: "Tjong A Fie",
    aliases: ["Chang Hung Nan", "Zhang Hongnan", "张鸿南", "Tjong Fung Nam"],
    birthYear: 1860,
    deathYear: 1921,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["CN", "ID"],
    regionCode: "south_asia",
    occupationIds: ["entrepreneur", "philanthropist"],
    fieldIds: ["business", "agriculture"],
    impactDomains: ["entrepreneurial", "wealth_creation", "social"],
    tagIds: ["founder", "leader", "organizer"],
    archetypeIds: ["entrepreneurial_builder", "institution_builder"],
    externalIdentity: { wikidataId: "Q717107" },
    portrait: {
      url: "/portraits/tjong-a-fie-kleingrothe-1902.jpg",
      source: "Studio portrait of Tjong A Fie by Carl Josef Kleingrothe, dated 4 August 1902, Wereldmuseum (Nationaal Museum van Wereldculturen), inventory TM-FV-0451-32; file from Wikimedia Commons (TM-60039304, 1035 x 1500), cropped to the upper figure, not upscaled.",
      license: "CC0 1.0 Universal Public Domain Dedication, as stated on the Wereldmuseum item record",
      width: 660,
      height: 880,
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      attribution: "Carl Josef Kleingrothe; Collection Wereldmuseum (Nationaal Museum van Wereldculturen), TM-FV-0451-32",
      attributionUrl: "https://hdl.handle.net/20.500.11840/495264",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_tjong_wikidata", kind: "wikidata", title: "Wikidata entry for Tjong A Fie (Q717107): businessman in the Dutch East Indies, 1860-1921. Identity check only.", url: "https://www.wikidata.org/wiki/Q717107" }, { id: "src_tjong_buiskool", kind: "institution", title: "Dirk A. Buiskool, 'Prominent Chinese During the Rise of a Colonial City: Medan 1890-1942', doctoral dissertation, Utrecht University (2019)", url: "https://dspace.library.uu.nl/bitstream/handle/1874/386003/8-prominentchinese.pdf" }, { id: "src_tjong_sukardi", kind: "institution", title: "Devin Sukardi, 'Deli Bank: The Tjong Brothers and Chinese Overseas Banking in the East Coast of Sumatra', TALENTA Conference Series, Universitas Sumatera Utara (2020)", url: "https://talentaconfseries.usu.ac.id/index.php/lwsa/article/download/1387/1149/1260" }, { id: "src_tjong_budiman", kind: "press", title: "Budiman BM, 'Chinese officers of the Dutch East Indies', online history article", url: "https://budimanbm.medium.com/chinese-officers-of-the-dutch-east-indies-ca2632d94641" }, { id: "src_tjong_wereldmuseum", kind: "archive", title: "Wereldmuseum Amsterdam, collection record 'Studio portrait of Tjong A Fie, Major of the Chinese in Medan', photograph by C. J. Kleingrothe, 1902, with a short biography", url: "https://hdl.handle.net/20.500.11840/495264" }],
    rows: {
      // [src_tjong_buiskool, src_tjong_sukardi | 1880s-1917 | doctoral dissertation, conference paper] He moved step by step from small trade and supplying workers into state revenue concessions, city markets and property, a bank, and from 1906 plantations, before the concessions were abolished. Buiskool notes that his official post gave him advance knowledge of city planning, so part of this advantage came from position.
      opportunity_sensing: [78, 0.62, "s", "D"],
      // [src_tjong_buiskool, src_tjong_sukardi | 1880s-1917 | doctoral dissertation, conference paper] His ventures were repeatedly built with others: his brother, his relative Tio Tiauw Siat, Penang partners, and later a Dutch manager who ran many of his businesses for years. Family firms and partnerships were also the ordinary form of business in that setting.
      collaboration: [70, 0.56, "s", "A"],
      // [src_tjong_buiskool, src_tjong_sukardi | 1905-1918 | doctoral dissertation, conference paper] He helped set up a way for plantation workers to send wages and letters home (a bureau recommended by a Dutch official), lobbied against the penal labour clause, initiated a bank in Batavia in 1917 and put his employees to cleaning the Chinese quarter during a plague outbreak. Several of these were shared efforts.
      proactive_agency: [68, 0.52, "s", "A"],
      // [src_tjong_buiskool, src_tjong_budiman | 1890s-1916 | doctoral dissertation, online article] He kept working relations with sultans, Dutch officials and several communities, and his appearance often calmed unrest on plantations; a newspaper of 1912 and a Dutch governor praised his diplomatic gifts. His official power and wealth also account for this influence, and the online article largely follows the dissertation.
      persuasiveness: [66, 0.5, "s", "A"],
      // [src_tjong_buiskool, src_tjong_sukardi | 1880s-1920 | doctoral dissertation, conference paper] He was active in trade, concessions, property, plantations, hotels, banking, a railway partnership in China and public office. These are mostly neighbouring fields of commerce and administration, and managers ran many of them.
      cross_domain_range: [70, 0.58, "d", "A"],
      // [src_tjong_buiskool | 1875-1912 | doctoral dissertation] He arrived as a teenager, built a position in a society of several languages and rulers, shifted his business as the concession system ended and cut his queue after the Chinese revolution, aligning himself with the new order. This rests on one study.
      adaptability: [64, 0.46, "i", "A"],
      // [src_tjong_buiskool, src_tjong_wereldmuseum | 1893-1921 | doctoral dissertation, museum record] He gave repeatedly to hospitals, schools, houses of worship of several religions and the poor, and his 1920 will provided for education and relief regardless of race or religion. Buiskool also explains such giving as a way to earn standing and to make concession money respectable; the museum record draws on the same author.
      impact_motivation: [64, 0.5, "s", "A"],
      // [src_tjong_buiskool | 1875-1882 | doctoral dissertation] Family accounts reported by Buiskool describe him arriving with a few coins, taking varied jobs and saving enough to open his own shop. His elder brother was already established there, and the early story is told differently by different witnesses.
      resourcefulness: [60, 0.4, "i", "A"],
      // [src_tjong_buiskool | 1906-1919 | doctoral dissertation] He lobbied to end the penal sanction that bound plantation workers and did not use it on his own estates, against the general interest of planters. This rests on one study and does not show conditions on those estates in detail.
      independent_thinking: [60, 0.42, "i", "A"],
    },
  },
  {
    id: "p_tomitaro_makino",
    slug: "tomitaro-makino",
    canonicalName: "Tomitaro Makino",
    aliases: ["Makino Tomitaro", "Makino Tomitarō", "牧野富太郎"],
    birthYear: 1862,
    deathYear: 1957,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["scientist", "naturalist", "writer"],
    fieldIds: ["biology", "natural_science", "education"],
    impactDomains: ["scientific", "educational", "cultural"],
    tagIds: ["self_taught", "field_researcher", "prolific", "nonconformist"],
    archetypeIds: ["scientific_explorer", "independent_creator"],
    externalIdentity: { wikidataId: "Q729955" },
    portrait: {
      url: "/portraits/tomitaro-makino-unknown-1923.jpg",
      source: "Photograph of Makino Tomitaro (photographer not named) from the Journal of Japanese Botany (Shokubutsu Kenkyu Zasshi) vol. 3, no. 1, August 1923, as shown on the National Diet Library site 'Portraits of Modern Japanese Historical Figures' (second portrait; source item 3347658). Site file used as is: not resized, not upscaled.",
      license: "Public domain according to the National Diet Library exhibition statement; photograph published in Japan in 1923 (Japanese term expired; published before 1931 for the United States)",
      width: 692,
      height: 968,
      licenseUrl: "https://www.ndl.go.jp/portrait/e/about",
      attribution: "Photographer unknown; Journal of Japanese Botany 3(1), 1923; National Diet Library, Japan, Portraits of Modern Japanese Historical Figures",
      attributionUrl: "https://www.ndl.go.jp/portrait/e/datas/328.html",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_makino_wikidata", kind: "wikidata", title: "Tomitaro Makino (Q729955), checked via the Wikidata API: a human, Japanese botanist, born 1862, died 1957; Korean label 마키노 도미타로. Orientation only; not used as support for any row.", url: "https://www.wikidata.org/wiki/Q729955" }, { id: "src_makino_ndl", kind: "institution", title: "National Diet Library, Japan, 'MAKINO Tomitaro', Portraits of Modern Japanese Historical Figures (short biography, Japanese and English). Canonical significance source.", url: "https://www.ndl.go.jp/portrait/e/datas/328.html" }, { id: "src_makino_kochi", kind: "institution", title: "Kochi Prefectural Makino Botanical Garden, 'Makino Tomitaro' (profile and dated chronology, in Japanese)", url: "https://www.makino.or.jp/dr_makino/" }, { id: "src_makino_kochiwork", kind: "institution", title: "Kochi Prefectural Makino Botanical Garden, 'Gyoseki' (account of his six main areas of work, in Japanese)", url: "https://www.makino.or.jp/fixed/?page_key=dr_makino-results" }, { id: "src_makino_nerima", kind: "institution", title: "Makino Memorial Garden, Nerima City, 'About Tomitaro Makino' (life narrative, in Japanese)", url: "https://www.makinoteien.jp/makino/" }, { id: "src_makino_tawara", kind: "biography", title: "Tawara Kozo, excerpts from 'The Riddle of Makino's Illustrated Flora' (Chikuma Bunko), republished in PRESIDENT Online, 2023, on his relations with professors Yatabe and Matsumura (in Japanese)", url: "https://president.jp/articles/-/74000" }, { id: "src_makino_tawaraearly", kind: "biography", title: "Tawara Kozo, further excerpt from the same book in PRESIDENT Online, 2023, on the 1890 break with Professor Yatabe and what followed (in Japanese)", url: "https://president.jp/articles/-/73998" }, { id: "src_makino_kondo", kind: "press", title: "Kondo Masataka, 'Was Makino Tomitaro really barred from the University of Tokyo?', Gendai Business, 26 July 2023 (in Japanese; weighs Makino's late account against Professor Yatabe's diary and later scholarship)", url: "https://gendai.media/articles/-/113830" }],
    rows: {
      // [src_makino_kochi, src_makino_nerima, src_makino_kochiwork, src_makino_ndl | 1876-1955 | garden chronology, garden narrative, library biography] After leaving primary school at about fourteen he learned plant names from a herbal compendium and collected on his own, sought out a teacher in Kochi and museum staff in Tokyo for newer botany, and went on collecting across the country for decades; the memorial garden reports that in his nineties he still observed plants in his own garden.
      curiosity: [80, 0.66, "s", "A"],
      // [src_makino_kochi, src_makino_tawaraearly, src_makino_tawara, src_makino_nerima | 1890-1940 | garden chronology, biographer excerpt, garden narrative] After losing access to the university botany room in 1890 he continued at the agricultural college through a colleague's goodwill; he stayed at the university for decades despite poor relations and money trouble, and finished his illustrated flora in 1940 after nearly ten years of editing. Some of his earlier serial works were left unfinished.
      persistence: [82, 0.7, "d", "A"],
      // [src_makino_kochi, src_makino_tawara | 1876-1920s | garden chronology, biographer excerpt quoting his autobiography and a former student of Matsumura] He left school by his own choice, and as an assistant said he saw no need to defer to Professor Matsumura, who in turn was remembered complaining in lectures that he did not do what he was asked. The independence kept his research his own and strained his position.
      autonomy_need: [76, 0.6, "s", "D"],
      // [src_makino_kochi, src_makino_tawara, src_makino_ndl | 1887-1916 | garden chronology, biographer excerpt, library biography] Without a formal post he joined colleagues to start a botanical journal in 1887, began an illustrated flora at his own expense in 1888, and in 1916, in deep financial difficulty, started a second research journal.
      proactive_agency: [78, 0.66, "d", "A"],
      // [src_makino_kochiwork, src_makino_tawara, src_makino_nerima | 1888-1940 | garden account of his work, biographer excerpt, garden narrative] His plant drawings combine the whole plant with enlarged parts and growth stages so as to show the typical form of a species; Professor Matsumura praised the early plates when they appeared.
      detail_orientation: [76, 0.6, "s", "A"],
      // [src_makino_nerima, src_makino_kochi | 1888-1916 | garden narrative, garden chronology] He put family money into research and self-publishing until the family business declined, and the household was in severe hardship by 1905 and 1916. The spending is documented; how he weighed the risk is not.
      risk_tolerance: [72, 0.56, "s", "D"],
      // [src_makino_tawaraearly, src_makino_tawara, src_makino_kondo | 1890-1930s | biographer excerpt, article weighing diary evidence] He kept publishing corrections to plant names listed by his own professor and went on criticising Yatabe's botanical terms after Yatabe's death. Much of the story of these quarrels rests on his own later telling.
      conflict_tolerance: [64, 0.5, "s", "D"],
      // [src_makino_kochiwork, src_makino_nerima, src_makino_ndl | 1909-1950s | garden account of his work, garden narrative, library biography] He led plant societies, held field meetings and lectures around the country, answered enquiries from amateurs and wrote popular books, aiming plant knowledge beyond the university.
      impact_motivation: [70, 0.6, "s", "A"],
      // [src_makino_kochi, src_makino_tawaraearly, src_makino_tawara | 1886-1916 | garden chronology, biographer excerpt] He learned lithographic printing before issuing his own plates, and when barred in 1890 found working space at the agricultural college and planned a move to a botanist in Russia; backing from a private patron came in 1916 after newspapers reported his plight.
      resourcefulness: [64, 0.5, "s", "A"],
      // [src_makino_nerima, src_makino_tawara | 1884-1955 | garden narrative, biographer excerpt] He is described as absorbed in the university's books and specimens on arrival, and as working on plants and writing late into old age at the cost of sleep.
      deep_focus: [70, 0.45, "i", "A"],
      // [src_makino_kochi, src_makino_tawara | 1889-1900s | garden chronology, biographer excerpt] With Okubo Saburo he named a new Japanese plant in 1889 rather than leaving the judgement to specialists abroad, and he later disputed names listed by his professor.
      independent_thinking: [64, 0.44, "i", "A"],
    },
  },
  {
    id: "p_upendranath_brahmachari",
    slug: "upendranath-brahmachari",
    canonicalName: "Upendranath Brahmachari",
    aliases: ["U. N. Brahmachari", "Upendra Nath Brahmachari", "Sir Upendranath Brahmachari"],
    birthYear: 1873,
    deathYear: 1946,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["IN"],
    regionCode: "south_asia",
    occupationIds: ["physician", "medical_researcher", "chemist"],
    fieldIds: ["medicine", "chemistry"],
    impactDomains: ["medical", "scientific", "innovation"],
    tagIds: ["innovator", "field_researcher", "cross_disciplinary"],
    archetypeIds: ["scientific_explorer", "technical_innovator"],
    externalIdentity: { wikidataId: "Q7898254" },
    portrait: {
      url: "/portraits/upendranath-brahmachari-unknown-1912.jpg",
      source: "Photograph captioned 'R. B. Upendranath Brahmachari (94)', lower left of a four-portrait plate in the Supplement to Who's Who in India (Lucknow, Newul Kishore Press, 1912). Cropped from the Internet Archive scan supplementtowhos00luckrich (University of California Libraries copy) and downscaled from 1001 x 1502 to 666 x 1000 pixels.",
      license: "Public domain by age: published in Lucknow in 1912 (before 1931 for the United States); photographer not credited, and a photograph of this date is treated as out of copyright in India. The Internet Archive record marks the book not in copyright.",
      width: 666,
      height: 1000,
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      attribution: "Unknown photographer, portrait from Supplement to Who's Who in India, 1912 (Internet Archive / University of California Libraries; cropped and downscaled).",
      attributionUrl: "https://archive.org/details/supplementtowhos00luckrich",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_brahma_wikidata", kind: "wikidata", title: "Wikidata entry for Upendranath Brahmachari (Q7898254): Indian physician, 1873-1946. Used only to confirm identity and dates.", url: "https://www.wikidata.org/wiki/Q7898254" }, { id: "src_brahma_singhroy", kind: "institution", title: "Rajinder Singh and Syamal Roy, 'U N Brahmachari: Scientific Achievements and Nomination for the Nobel Prize and the Fellowship of the Royal Society of London', Indian Journal of History of Science 54.1 (2019). Includes critical assessments by Royal Society referees.", url: "https://insa.nic.in/writereaddata/UpLoadedFiles/IJHS/Vol54_1_2019__Art04.pdf" }, { id: "src_brahma_napier1926", kind: "archive", title: "L. Everard Napier, letter 'Urea-Stibamine', The Indian Medical Gazette, April 1926. A contemporary clinician's trial report; names Brahmachari and Judhistir Das as introducers of the preparation.", url: "https://europepmc.org/articles/PMC5231934" }, { id: "src_brahma_review1941", kind: "press", title: "Review of U. N. Brahmachari, Gleanings from My Researches, volume I, The Indian Medical Gazette, 1941. Admiring contemporary review.", url: "https://europepmc.org/articles/PMC5185075" }, { id: "src_brahma_tropparasitol", kind: "institution", title: "P. Saha, A. Chaudhury and A. K. Maji, 'Sir U.N. Brahmachari and his battle against Kala-Azar', Tropical Parasitology 11 (2021).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8579769/" }, { id: "src_brahma_cureus", kind: "institution", title: "U. Kawalkar and colleagues, 'Dr. Upendranath Brahmachari: The Unsung Hero of Indian Medical Research', Cureus 16 (2024).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11372334/" }, { id: "src_brahma_whoswho1912", kind: "biography", title: "Supplement to Who's Who in India: recipients of honours, 12 December 1911 (Lucknow, Newul Kishore Press, 1912), entry on Upendra Nath Brahmachari.", url: "https://archive.org/details/supplementtowhos00luckrich" }],
    rows: {
      // [src_brahma_singhroy, src_brahma_review1941, src_brahma_tropparasitol | 1915-1921 | history of science article, contemporary review, medical history article] He worked through a long series of antimony preparations for kala-azar, from a sodium salt and colloidal metal to organic compounds modelled on Ehrlich's arsenical work, testing them in treatment until urea stibamine. The underlying record is largely his own published papers, as reprinted and summarised by others.
      experimentation: [80, 0.7, "d", "A"],
      // [src_brahma_review1941, src_brahma_singhroy, src_brahma_cureus | 1915-1927 | contemporary review, history of science article, medical review] Research on the same disease continued over many years of partial results, and the accounts describe poor laboratory conditions. The description of the conditions goes back mainly to his own recollection.
      persistence: [78, 0.66, "s", "A"],
      // [src_brahma_singhroy, src_brahma_whoswho1912 | 1902-1922 | history of science article, 1912 reference entry] He investigated red-cell destruction and mosquito breeding as well as kala-azar, and followed up skin eruptions in recovered patients by examining scrapings, finding the parasite. The 1912 entry already notes an aptitude for research.
      curiosity: [70, 0.55, "s", "A"],
      // [src_brahma_tropparasitol, src_brahma_singhroy, src_brahma_whoswho1912 | 1893-1940 | medical history article, history of science article, 1912 reference entry] Degrees in mathematics and chemistry were followed by medicine and a doctorate in physiology, and his drug work joined chemistry with clinical practice. The range stays within science and medicine.
      cross_domain_range: [68, 0.58, "s", "A"],
      // [src_brahma_singhroy, src_brahma_review1941 | 1919-1922 | history of science article, contemporary review] He put antimony in place of arsenic in a known compound type and chose a urea salt in the hope of a less painful injection. The approach followed Ehrlich's lead, and later chemical referees thought chance played a large part in the success.
      creative_originality: [66, 0.5, "s", "A"],
      // [src_brahma_review1941, src_brahma_singhroy | 1915-1921 | contemporary review, history of science article] The work was done in an outhouse without gas or running water, and he obtained research association funding in 1919 to widen the trials of antimony salts.
      resourcefulness: [68, 0.5, "s", "A"],
      // [src_brahma_singhroy | 1917-1944 | history of science article] He checked a simple blood test for kala-azar against several other diseases, but a Royal Society referee in 1944 found his statements about the chemical composition of urea stibamine inconsistent and not adequately supported, and the article says early drug trials were limited because of urgency.
      analytical_rigor: [58, 0.45, "s", "D"],
      // [src_brahma_singhroy, src_brahma_napier1926 | 1919-1927 | history of science article, contemporary clinical letter] He sought research funding, supplied samples to other clinicians for trial, publicised the drug for wide use and set up a research institute of his own in 1924-25.
      proactive_agency: [66, 0.5, "s", "A"],
      // [src_brahma_singhroy | 1939-1940 | history of science article] When Leonard Rogers criticised the drug's disclosure, patent status and price, he answered in two letters to Nature. The letters themselves were not read.
      conflict_tolerance: [60, 0.4, "i", "N"],
      // [src_brahma_singhroy, src_brahma_tropparasitol | 1920s-1943 | history of science article, medical history article] He gave financial support to scientific bodies and a science journal in Calcutta and endowed a chemistry studentship. He also earned from selling the drug, and giving by a wealthy man is only a weak sign of motive.
      impact_motivation: [60, 0.42, "i", "A"],
    },
  },
  {
    id: "p_vicente_huidobro",
    slug: "vicente-huidobro",
    canonicalName: "Vicente Huidobro",
    aliases: ["Vicente García-Huidobro Fernández", "Vicente García Huidobro"],
    birthYear: 1893,
    deathYear: 1948,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["CL"],
    regionCode: "latin_america",
    occupationIds: ["poet", "writer"],
    fieldIds: ["literature", "journalism"],
    impactDomains: ["literary", "cultural", "artistic"],
    tagIds: ["innovator", "founder", "nonconformist", "prolific"],
    archetypeIds: ["creative_creator", "independent_creator"],
    externalIdentity: { wikidataId: "Q117018" },
    portrait: {
      url: "/portraits/vicente-huidobro-unknown-1911.jpg",
      source: "Photograph of Vicente Huidobro, about 1911 (photographer not named), reproduced on page 294 of the anthology Selva lírica (first published 1917) and digitised by Memoria Chilena, National Library of Chile (MC0010312). Holder file used unaltered, not upscaled.",
      license: "Patrimonio cultural común (common cultural heritage) according to the National Library of Chile item record: free use and reproduction, respecting authorship and integrity",
      width: 506,
      height: 550,
      licenseUrl: "https://www.memoriachilena.gob.cl/602/w3-article-123838.html",
      attribution: "Photographer unknown, 'Vicente Huidobro, hacia 1911', from Selva lírica; Colección Biblioteca Nacional de Chile, available at Memoria Chilena",
      attributionUrl: "https://www.memoriachilena.gob.cl/602/w3-article-69262.html",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_huid_wikidata", kind: "wikidata", title: "Wikidata entry for Vicente Huidobro (Q117018): Chilean poet, born 10 January 1893, died 2 January 1948. Identity check only.", url: "https://www.wikidata.org/wiki/Q117018" }, { id: "src_huid_goic", kind: "biography", title: "Cedomil Goic, 'Huidobro Fernández, Vicente (1893-1948)', Encyclopedia of Latin American History and Culture (read at Encyclopedia.com)", url: "https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/huidobro-fernandez-vicente-1893-1948" }, { id: "src_huid_schopf", kind: "institution", title: "Federico Schopf, 'Introduction to Vicente Huidobro', essay on the University of Chile culture site", url: "https://uchile.cl/cultura/huidobro/ensayo_federico_schopf.htm" }, { id: "src_huid_mc_bio", kind: "institution", title: "Memoria Chilena (National Library of Chile), 'Vicente Huidobro (1893-1948)', presentation and chronology", url: "https://www.memoriachilena.gob.cl/602/w3-article-7676.html" }, { id: "src_huid_mc_creacionismo", kind: "institution", title: "Memoria Chilena (National Library of Chile), 'Creationism', including the dispute with Pierre Reverdy", url: "https://www.memoriachilena.gob.cl/602/w3-article-100872.html" }, { id: "src_huid_mc_spain", kind: "institution", title: "Memoria Chilena (National Library of Chile), 'Vicente Huidobro in Spain', with recollections of Juan Larrea and Rafael Cansinos Assens", url: "https://www.memoriachilena.gob.cl/602/w3-article-543915.html" }, { id: "src_huid_mc_periodicals", kind: "institution", title: "Memoria Chilena (National Library of Chile), 'Periodicals directed by Vicente Huidobro'", url: "https://www.memoriachilena.gob.cl/602/w3-article-100874.html" }, { id: "src_huid_astorga", kind: "press", title: "Luz María Astorga, 'Human traits of a great poet', recollections of relatives and friends first published in El Mercurio (1983) and reprinted in part in the journal Atenea", url: "https://revistas.udec.cl/index.php/atenea/article/download/17632/15836/45075" }],
    rows: {
      // [src_huid_goic, src_huid_schopf, src_huid_mc_creacionismo | 1914-1931 | reference biography, scholarly essay, national library] He formulated creationism, a poetics in which the poem builds its own reality instead of copying nature, and wrote books using blank space, no punctuation and broken verse columns that the two scholars treat as new in Spanish-language poetry. Pierre Reverdy claimed priority and accused him of backdating a book; a 1916 edition later answered the dating charge according to the library.
      creative_originality: [82, 0.7, "d", "A"],
      // [src_huid_schopf, src_huid_goic | 1913-1931 | scholarly essay, reference biography] Both record repeated trials of new forms: visual poems from 1913, spatial poetry in Paris, garment poems with Sonia Delaunay, a film script, a film-novel and the progressive breakdown of language in Altazor.
      experimentation: [80, 0.68, "d", "A"],
      // [src_huid_goic, src_huid_schopf | 1911-1945 | reference biography, scholarly essay] Alongside poetry he wrote manifestos, novels, plays, essays and a film script, edited periodicals, took part in electoral politics and worked as a war correspondent in 1944-45. Not every venture was equally developed.
      cross_domain_range: [76, 0.66, "d", "A"],
      // [src_huid_mc_periodicals, src_huid_schopf, src_huid_mc_bio | 1912-1944 | national library, scholarly essay] He repeatedly started his own outlets, from Musa Joven and Azul to Creación, Total and Actual, helped finance Nord-Sud, and moved to Paris to work among the avant-garde. Family wealth and his mother's support helped, especially at the start.
      proactive_agency: [76, 0.64, "s", "A"],
      // [src_huid_schopf, src_huid_mc_creacionismo | 1914-1947 | scholarly essay, national library] He attacked the Jesuits who had taught him, broke with inherited literary models, rejected the surrealists' automatic writing and later explained in print why he was not a communist. Part of this record is his own manifesto writing.
      independent_thinking: [72, 0.58, "s", "D"],
      // [src_huid_mc_creacionismo, src_huid_mc_periodicals, src_huid_schopf, src_huid_astorga | 1914-1940s | national library, scholarly essay, recollections] He sustained long public quarrels, with Reverdy over the origin of creationism and with Pablo Neruda and Pablo de Rokha in print, which the library says reached into private lives; a friend recalls that he argued with everyone daily and often made it up soon after.
      conflict_tolerance: [76, 0.66, "d", "D"],
      // [src_huid_schopf, src_huid_astorga | 1920-1940s | scholarly essay, recollections] The essay describes a struggle among Huidobro, de Rokha and Neruda for first place in Chilean avant-garde poetry, and the recollections mention rivalry and a wish for fame. The quarrels were mutual and had political causes too.
      competitiveness: [66, 0.48, "s", "D"],
      // [src_huid_mc_spain, src_huid_goic | 1918-1935 | national library, reference biography] A Spanish writer recalled him passing new ideas to young poets in walks and gatherings, and poets such as Gerardo Diego and Juan Larrea took up his approach. Others in the Ultra movement soon distanced themselves.
      persuasiveness: [62, 0.48, "s", "A"],
      // [src_huid_schopf | 1925-1944 | scholarly essay] He ran a denunciatory newspaper and a long-shot presidential candidacy, during which he was physically attacked, and later went to the war front as a correspondent. This rests on one essay and was cushioned by family means.
      risk_tolerance: [64, 0.46, "i", "D"],
    },
  },
  {
    id: "p_yamei_kin",
    slug: "yamei-kin",
    canonicalName: "Yamei Kin",
    aliases: ["Kin Yamei", "Jin Yunmei", "Y. May King", "金韻梅"],
    birthYear: 1864,
    deathYear: 1934,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["CN"],
    regionCode: "east_asia",
    occupationIds: ["physician", "educator", "writer"],
    fieldIds: ["medicine", "education"],
    impactDomains: ["medical", "educational", "cultural"],
    tagIds: ["cross_disciplinary", "communicator", "mentor"],
    archetypeIds: ["cross_disciplinary_generalist"],
    externalIdentity: { wikidataId: "Q10564067" },
    portrait: {
      url: "/portraits/yamei-kin-bain-news-service-undated.jpg",
      source: "Studio portrait 'Dr. Yamei Kin', Bain News Service glass negative, George Grantham Bain Collection, Library of Congress (LC-DIG-ggbain-01696; call number LC-B22-353-12). Name lettered on the negative. Cropped from the 789 x 1024 reference JPEG; not resized or upscaled.",
      license: "No known restrictions on publication (Library of Congress item record, George Grantham Bain Collection); this is the holder's statement, not a conclusive copyright determination",
      width: 525,
      height: 700,
      licenseUrl: "https://www.loc.gov/pictures/item/2014681691/",
      attribution: "Bain News Service, George Grantham Bain Collection, Library of Congress (cropped)",
      attributionUrl: "https://www.loc.gov/pictures/item/2014681691/",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_yameik_wikidata", kind: "wikidata", title: "Kin Yamei (Q10564067): doctor, hospital administrator and educator, 1864-1934. Identity orientation only.", url: "https://www.wikidata.org/wiki/Q10564067" }, { id: "src_yameik_roth", kind: "press", title: "Matthew Roth, 'The Chinese-Born Doctor Who Brought Tofu to America', Smithsonian Magazine (via Zocalo Public Square).", url: "https://www.smithsonianmag.com/history/chinese-born-doctor-who-brought-tofu-america-180969977/" }, { id: "src_yameik_nyt", kind: "press", title: "Mike Ives, 'Overlooked No More: Yamei Kin, the Chinese Doctor Who Introduced Tofu to the West', The New York Times, 2018.", url: "https://www.nytimes.com/2018/10/17/obituaries/yamei-kin-overlooked.html" }, { id: "src_yameik_macgregor", kind: "press", title: "James Kay MacGregor, 'Yamei Kin and Her Mission to the Chinese People', The Craftsman, November 1905 (contemporary profile).", url: "https://archive.org/details/craftsman9190unse" }, { id: "src_yameik_soyinfo", kind: "biography", title: "William Shurtleff and Akiko Aoyagi, 'Biography of Yamei Kin M.D. (1864-1934)', Soyinfo Center, 2016 (compiled chronology quoting contemporary letters, reports and recollections).", url: "http://www.soyinfocenter.com/pdf/192/Kin.pdf" }, { id: "src_yameik_exclusion", kind: "press", title: "Chinese Exclusion Act Case Files (research blog), note on the National Archives file recording Yamei Kin's 1917 return from China.", url: "https://chineseexclusionfiles.com/tag/mr-hansen/" }],
    rows: {
      // [src_yameik_soyinfo, src_yameik_roth, src_yameik_macgregor | 1889-1917 | compiled chronology, magazine history, contemporary profile] After leaving a mission post she ran her own clinic in Kobe, later built a lecturing career across the United States, and in China surveyed sites and organised nurse training. Some later work came by official appointment.
      proactive_agency: [74, 0.6, "d", "A"],
      // [src_yameik_roth, src_yameik_nyt, src_yameik_soyinfo | 1887-1918 | magazine history, newspaper profile, compiled chronology] Her documented work spans medical photomicrography, clinical practice, hospital and school administration, a published short story, public lecturing on Asian culture and food research for the US government.
      cross_domain_range: [74, 0.6, "d", "A"],
      // [src_yameik_roth, src_yameik_macgregor | 1880-1918 | magazine history, contemporary profile] She moved repeatedly among China, Japan, Hawaii and the United States, changed the content of her talks toward what audiences wanted to examine, and argued soy foods had to be made to suit American taste.
      adaptability: [72, 0.54, "s", "A"],
      // [src_yameik_macgregor, src_yameik_roth | 1903-1918 | contemporary profile, magazine history] Audiences in many cities sought her talks, a contemporary writer credits her with tact and with giving Americans a better appreciation of Chinese civilisation, and a 1918 reporter found the people around her laboratory won over to soybeans.
      persuasiveness: [66, 0.46, "s", "A"],
      // [src_yameik_macgregor, src_yameik_roth | 1903-1911 | contemporary profile, magazine history] She argued that China should choose carefully what to take from the West and keep its own philosophy, and told American audiences that Asian ways offered models to them, at a time of strong anti-Chinese prejudice.
      independent_thinking: [66, 0.48, "s", "A"],
      // [src_yameik_soyinfo, src_yameik_roth, src_yameik_nyt | 1907-1915 | compiled chronology, magazine history, newspaper profile] She directed a government women's hospital and medical school in Tianjin with a nurse training programme, taught there, and brought students to the United States for further training.
      leadership_drive: [66, 0.5, "d", "A"],
      // [src_yameik_soyinfo, src_yameik_nyt | 1888-1917 | compiled chronology, newspaper profile] She resumed medical work in Japan after her first China posting collapsed, and promoted soy foods over many years, from earlier talks and seed gifts to the 1917 government mission.
      persistence: [62, 0.44, "i", "A"],
    },
  },
  {
    id: "p_zhang_boling",
    slug: "zhang-boling",
    canonicalName: "Zhang Boling",
    aliases: ["Chang Po-ling", "張伯苓", "张伯苓"],
    birthYear: 1876,
    deathYear: 1951,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["CN"],
    regionCode: "east_asia",
    occupationIds: ["educator"],
    fieldIds: ["education"],
    impactDomains: ["educational", "social", "historical"],
    tagIds: ["founder", "leader", "organizer"],
    archetypeIds: ["organizational_leader", "institution_builder"],
    externalIdentity: { wikidataId: "Q5975131" },
    portrait: {
      url: "/portraits/zhang-boling-chevalier-1929.jpg",
      source: "Autochrome portrait by Georges Chevalier, 13 July 1929, Archives de la Planete, Musee departemental Albert-Kahn, inventory A 60 358 S; holder open-data file (593 x 800), cropped at the plate edges, not upscaled.",
      license: "CC BY 4.0, as stated in the holder's open-data record for this item",
      width: 550,
      height: 733,
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      attribution: "Georges Chevalier, Archives de la Planete, Musee departemental Albert-Kahn / Departement des Hauts-de-Seine (A 60 358 S), CC BY 4.0; cropped",
      attributionUrl: "https://opendata.hauts-de-seine.fr/explore/dataset/archives-de-la-planete/",
      kind: "likeness",
      
    },
    directoryVisible: true,
    sources: [{ id: "src_zhang_wikidata", kind: "wikidata", title: "Zhang Boling (Q5975131), checked live through the Wikidata API: human, 'Chinese educator and politician', born 1876 (1874 also listed), died 1951, Korean label 장보링. Orientation only; supports no row.", url: "https://www.wikidata.org/wiki/Q5975131" }, { id: "src_zhang_bdcc", kind: "biography", title: "John Barwick, 'Zhang Boling (1876-1951)', Biographical Dictionary of Chinese Christianity (read in full). CANONICAL SIGNIFICANCE SOURCE: one of the most influential private educators in China, builder of the Nankai schools and university; also covers the YMCA, athletics, war and his last years. Written from a Christian biographical project.", url: "https://bdcconline.net/en/stories/zhang-boling" }, { id: "src_zhang_whoswho", kind: "biography", title: "'Dr. Chang Po-ling', Who's Who in China, 3rd edition (Shanghai: The China Weekly Review, 1925; entry read in a University of Toronto scan). Contemporary outline of his naval training, private teaching, study tours and the founding of the school and college.", url: "https://archive.org/details/whoswhoinchinaco00poweuoft" }, { id: "src_zhang_houli", kind: "institution", title: "侯杰, 李净昉, '张伯苓与中国人心灵重建再探析' (Hou Jie and Li Jingfang, historians; read on Aisixiang, in Chinese, relevant sections). Study of his moral-education talks, discipline system, student self-government and the 1927 school disturbance. Largely sympathetic.", url: "https://www.aisixiang.com/data/122032.html" }, { id: "src_zhang_bi", kind: "press", title: "毕唐书, '南开大学的张伯苓时代' (essay on Nankai under Zhang Boling, read on Aisixiang, in Chinese, relevant sections): fundraising methods, personal frugality, expansion and teacher recruitment, quoting contemporaries. Admiring.", url: "https://www.aisixiang.com/data/95152.html" }, { id: "src_zhang_memorial", kind: "press", title: "'怀念：南开之父张伯苓：我不是魔术师，我是不倒翁' (commemorative article on The Paper's media platform, in Chinese; read): school system, the Chongqing school, a 1924 student critique and the later turn to China-centred study, refusals of office. Commemorative and admiring.", url: "https://www.thepaper.cn/newsDetail_forward_6851083" }],
    rows: {
      // [src_zhang_bdcc, src_zhang_whoswho, src_zhang_bi | 1904-1948 | dictionary biography, contemporary who's who, essay] He headed the Nankai schools and then the university for more than four decades, building a middle school into a system with a university, girls' and primary schools and a Chongqing branch; Barwick calls him a highly adept administrator and the essay quotes Hu Shih crediting the growth mainly to his leadership. Shared with Yan Xiu in the early years. SELF-CALIBRATION (agent): Slightly lowered: the praise of his leadership is partly from admirers and the school's own circle.
      leadership_drive: [82, 0.7, "d", "A"],
      // [src_zhang_bdcc, src_zhang_houli, src_zhang_memorial, src_zhang_bi | 1898-1948 | dictionary biography, historians' study, commemorative article, essay] He left a naval career to train new citizens as a way to strengthen China, kept to schooling for the rest of his life and is reported to have declined government posts in the 1920s. SELF-CALIBRATION (agent): Lowered because stated aims are repeated by commemorative writers.
      impact_motivation: [78, 0.66, "s", "A"],
      // [src_zhang_bdcc, src_zhang_bi, src_zhang_memorial | 1919-1946 | dictionary biography, essay, commemorative article] He kept raising money through years of shortfall, continued despite being turned away by prospective donors, and after the 1937 destruction of the Tianjin campus carried on in Chongqing and sought funds to rebuild. SELF-CALIBRATION (agent): Fundraising detail relies on admiring accounts.
      persistence: [78, 0.66, "s", "A"],
      // [src_zhang_bdcc, src_zhang_whoswho, src_zhang_memorial | 1898-1936 | dictionary biography, contemporary who's who, commemorative article] He turned to teaching after the navy, travelled to study foreign school systems before each major expansion, and set up the Chongqing school before war reached Tianjin. SELF-CALIBRATION (agent): Founding steps were shared with Yan Xiu and local backers.
      proactive_agency: [78, 0.66, "d", "A"],
      // [src_zhang_bi, src_zhang_whoswho | 1904-1930 | essay, contemporary who's who] A private school with no state budget drew on local gentry, officials of several regimes, industrialists and foreign and Chinese foundations, named buildings for donors and ran a small chemical works. The detail comes mainly from one admiring essay. SELF-CALIBRATION (agent): Mostly one essay family.
      resourcefulness: [74, 0.54, "s", "A"],
      // [src_zhang_bdcc, src_zhang_memorial, src_zhang_whoswho | 1903-1937 | dictionary biography, commemorative article, contemporary who's who] Study tours preceded the high school and the university, the system was extended level by level, and the Chongqing branch was planned partly as a precaution against Japanese attack.
      planning_orientation: [74, 0.62, "s", "A"],
      // [src_zhang_bdcc, src_zhang_whoswho | 1898-1929 | dictionary biography, contemporary who's who] He worked with Yan Xiu for three decades, with YMCA colleagues on school and city work, and with the Peking YMCA and Tsinghua on a regional athletic association.
      collaboration: [74, 0.62, "s", "A"],
      // [src_zhang_bi, src_zhang_houli | 1919-1937 | essay, historians' study] He won repeated donations from people of very different standing and his patriotic talks are described as deeply moving to students. Both accounts are admiring. SELF-CALIBRATION (agent): Donations are outcomes; direct description of how he persuaded is thin.
      persuasiveness: [70, 0.5, "s", "A"],
      // [src_zhang_memorial, src_zhang_houli | 1924-1928 | commemorative article, historians' study] After a student attacked Nankai's imported style of education in 1924 he is said to have sped up reform, declaring in 1928 for study grounded in Chinese history and society; after the 1927 disturbance he acknowledged that he had been too busy to talk with students. The link between the critique and the new policy is the writer's reading. SELF-CALIBRATION (agent): Causal link between the critique and the 1928 policy rests on a commemorative writer.
      belief_updating: [60, 0.42, "i", "A"],
      // [src_zhang_houli, src_zhang_bdcc | 1908-1927 | historians' study, dictionary biography] He offered to resign rather than keep taking part in required Confucian ceremonies after his conversion, and in the 1927 disturbance openly condemned the student union and had participants disciplined. SELF-CALIBRATION (agent): Two separate episodes with little detail on each.
      conflict_tolerance: [60, 0.42, "s", "D"],
      // [src_zhang_bi | 1920s-1930s | essay] Unable to match national universities on pay, he is described as building economics and applied research around Tianjin's industry. One essay. SELF-CALIBRATION (agent): Single essay.
      opportunity_sensing: [62, 0.38, "i", "A"],
    },
  },
];

export const ROSTER_74: readonly Person[] = seeds.map(build);
