/* ==========================================================================
   KAWADU PRECISION CO., LTD. — Bilingual (JP/EN) & UI Interactions
   ========================================================================== */

(function () {
  'use strict';

  const translations = {
    ja: {
      'meta.title': '株式会社河津精機製作所 | 図面支給による精密機械加工・ステンレス溶接・組立',
      'brand.name': '株式会社河津精機製作所',
      'nav.company': '会社概要・強み',
      'nav.capabilities': '加工能力・設備',
      'nav.samples': '加工実績',
      'nav.process': '納品までの流れ',
      'nav.contact': 'お問い合わせ・見積',

      'hero.eyebrow': '図面支給による精密機械加工 ｜ PRECISION CNC MACHINING IN JAPAN',
      'hero.title': '図面1枚から、ミクロンの精度を。<br>試作1個から中量産まで一貫対応。',
      'hero.subtitle': 'SUS・アルミ・真鍮・鋼材の精密切削加工から、熱処理・表面処理・ステンレス溶接構造・組立まで。1948年創業の技術力で最短24時間以内にお見積り回答。',
      'hero.ctaPrimary': 'お見積り・図面送付はこちら',
      'hero.ctaSecondary': '加工能力・保有設備を見る',
      'hero.metric1': '最小加工公差',
      'hero.metric2': '対応ロット（試作〜中量産）',
      'hero.metric3': '標準お見積り回答',
      'hero.metric4': '創業75年以上の実績（東京・狛江）',

      'company.heading': '会社概要・選ばれる4つの強み',
      'company.lead': '株式会社河津精機製作所は、1948年創業以来、東京都狛江市の2工場体制で精密機械加工・ステンレス溶接構造・組立まで一貫対応する受託加工メーカーです。',
      'company.s1Title': 'ミクロン単位の高精度加工',
      'company.s1Desc': '同時5軸マシニングセンタおよび複合加工機・専用治具製作により、幾何公差や真円度・同軸度が求められる難削材・複雑形状部品を安定して±0.005mm精度で仕上げます。',
      'company.s2Title': '試作1個〜中量産・短納期対応',
      'company.s2Desc': '研究開発用の単品試作から1,000個規模の中量産まで柔軟に対応。「常に考え、常にカイゼン」の現場力で、厳守された納期と迅速な見積回答を実現します。',
      'company.s3Title': '徹底した品質管理・検査体制',
      'company.s3Desc': '恒温検査室（20℃±1℃）に三次元測定機（CMM）と画像寸法測定器を完備。全数検査・抜取検査および検査成績書（ミルシート含む）の発行に対応します。',
      'company.s4Title': '熱処理・溶接・組立まで一貫対応',
      'company.s4Desc': '切削加工にとどまらず、熱処理・表面処理・ステンレス溶接構造・ユニット組立までワンストップで対応。図面段階からのVA/VE提案もお任せください。',
      'company.profileTitle': '企業概要',
      'company.pNameLabel': '会社名',
      'company.pNameVal': '株式会社河津精機製作所（KAWADU SEIKI SEISAKUSHO CO., LTD.）',
      'company.pHqLabel': '本社工場（岩戸工場）',
      'company.pHqVal': '〒201-0004 東京都狛江市岩戸北 1-2-14 ／ TEL 03-3489-5181 ／ FAX 03-3489-5184',
      'company.pIzumiLabel': '和泉工場（電話窓口）',
      'company.pIzumiVal': '〒201-0012 東京都狛江市中和泉 5-31-11 ／ TEL 03-3489-4448 ／ FAX 03-3430-4666',
      'company.pEstLabel': '創業・設立',
      'company.pEstVal': '創業 1948年9月（東京・恵比寿） ／ 設立 1962年9月27日',
      'company.pOffLabel': '役員',
      'company.pOffVal': '代表取締役 飯田延嗣 ／ 専務取締役 飯田芳昭 ／ 常務取締役 伊藤重雄',
      'company.pScaleLabel': '社員数・資本金',
      'company.pScaleVal': '社員 23名 ／ 資本金 1,000万円',
      'company.pScopeLabel': '事業内容',
      'company.pScopeVal': '図面支給による精密機械加工、専用治具製作、熱処理、表面処理、ステンレス溶接構造、組立',
      'company.pBankLabel': '取引銀行',
      'company.pBankVal': '日本政策金融公庫（立川支店）、多摩信用金庫（立川支店）、三菱UFJ銀行（登戸支店）、三井住友銀行（成城支店）、きらぼし銀行（狛江支店）',
      'company.photoCaption': '現場での図面確認と精密測定。常に考え、常にカイゼンを習慣化し、お客様にとことん寄り添うものづくりを実践しています。',
      'company.philTitle': '河津精機と従業員〜これからの動向『理念』',
      'company.phil1': '従業員の幸福を第一に考える、全員参加の経営を目指します',
      'company.phil2': 'お客様にとことん寄り添い、一生おつきあいできる環境にします',
      'company.phil3': '私たちは仕事の全プロセスに携わり、積極的に行動、進化していきます',
      'company.phil4': '私たちは常に謙虚に、常に感謝し、共に学び能力を磨き続けます',
      'company.phil5': '私たちは序列化しない、人が『育つ』環境整備に取り組みます',
      'company.phil6': '誰も排除されない職場環境にします',
      'company.phil7': '硬直的な組織ではなく、相手を尊重して仲間と助け合う組織になります',
      'company.phil8': '私たちは会社全体のことを優先し、『利他』の心を持って行動します',
      'company.philMore': 'すべて見る（全8項目）',
      'company.histTitle': 'これまでの歩み',
      'company.h1': '東京・恵比寿で創業',
      'company.h2': '有限会社河津精機製作所を資本金50万円で設立',
      'company.h3': '資本金300万円に増資し、株式会社河津精機製作所に改組',
      'company.h4': '和泉工場 建設',
      'company.h5': '岩戸工場 建設',
      'company.h6': '資本金600万円に増資',
      'company.h7': '資本金1,000万円に増資',
      'company.h8': '本社を東京・恵比寿より狛江市岩戸工場に移転',
      'company.histMore': 'すべて見る（全8件）',

      'cap.heading': '加工能力・保有設備',
      'cap.lead': '難削材を含む多様な金属材料に対応。最新の国産NC工作機械と精密測定設備により、図面通りの高品質を保証します。',
      'cap.specTitle': '加工対応仕様',
      'cap.colItem': '項目',
      'cap.colDetail': '対応範囲・仕様',
      'cap.r1Label': '対応材料',
      'cap.r1Val': '<strong>ステンレス（SUS）：</strong>SUS303, SUS304, SUS316L, SUS440C<br><strong>鉄鋼・炭素鋼（S45C / Steel）：</strong>S45C, SS400, SCM435, SKD11<br><strong>鋳鉄（FC / FCD）：</strong>FC250, FCD450 等<br><strong>硬質クロム・高硬度材（HC）：</strong>HC（硬質クロムめっき仕上・高硬度シャフト/ブッシュ）<br><strong>アルミニウム・真鍮：</strong>A5052, A6061, A7075, C3604, C1100<br><strong>樹脂（Engineering Plastics）：</strong>POM, PEEK, MCナイロン 等',
      'cap.r2Label': '加工公差',
      'cap.r2Val': '一般公差 ±0.02 mm ／ 精密公差 <strong>±0.005 mm</strong>（形状・材質によりご相談）',
      'cap.r3Label': '最大加工サイズ',
      'cap.r3Val': 'マシニング加工：最大 800 × 500 × 450 mm ／ 旋盤・複合加工：最大 Ø320 × L600 mm',
      'cap.r4Label': '対応ロット数',
      'cap.r4Val': '試作1個 〜 中量産 1,000個（リピート定期生産にも対応）',
      'cap.r5Label': '表面処理・熱処理・溶接組立',
      'cap.r5Val': '熱処理、表面処理（アルマイト・メッキ・黒染め・不動態化等）、ステンレス溶接構造、ユニット組立まで一貫対応',
      'cap.r6Label': '対応図面データ',
      'cap.equipTitle': '主要保有設備一覧',
      'cap.equipLead': 'Mazak・Okuma・Makino・DMG MORI・Brother・Nakamura-Tomeなど主要国産NC工作機械に加え、研削盤・ねじ研削盤・各種汎用機を多数保有しています。',
      'cap.otherEquipTitle': 'その他の保有設備（研削・ねじ加工・汎用機・溶接検査）',
      'cap.eqCat': '設備区分',
      'cap.eqMaker': 'メーカー・型式',
      'cap.eqSpec': '主な仕様・加工範囲',
      'cap.eqQty': '台数',
      'cap.eq1Cat': '同時5軸マシニングセンタ',
      'cap.eq1Spec': '500 × 450 × 400 mm / 同時5軸制御',
      'cap.eq2Cat': '複合加工機',
      'cap.eq2Spec': '最大加工径 Ø658 mm / 旋削・ミーリング工程集約',
      'cap.eq3Cat': '立形マシニングセンタ',
      'cap.eq3Spec': '600 × 400 × 350 mm / 高速・高精度仕上げ',
      'cap.eq4Cat': 'CNC旋盤（ミーリング付）',
      'cap.eq4Spec': '最大加工径 Ø340 × L500 mm / Y軸仕様',
      'cap.eq5Cat': 'スイス型CNC自動旋盤',
      'cap.eq5Spec': '最大加工径 Ø20 mm / 微細シャフト・小径部品',
      'cap.eq6Cat': '三次元測定機（CMM）',
      'cap.eq6Spec': '測定範囲 700 × 1000 × 600 mm / 恒温室設置',
      'cap.eq7Cat': '画像寸法測定器',
      'cap.eq7Spec': '高速非接触測定・検査成績書自動出力',

      'samples.heading': '加工実績・製品サンプル',
      'samples.lead': '図面支給にて製作した代表的な精密加工品の一例です。（守秘義務に配慮したサンプル仕様を掲載しています）',
      'samples.filterAll': 'すべて',
      'samples.filterAl': 'アルミ',
      'samples.filterBrass': '真鍮',
      'samples.filterSteel': '鋼材',
      'samples.lblMat': '材質',
      'samples.lblMethod': '加工方法',
      'samples.lblTol': '要求公差',
      'samples.lblSize': '外形寸法',
      'samples.p1Title': '精密多穴フランジ・ハウジング部品（実物加工例）',
      'samples.p1Method': '複合旋盤＋マシニング精密穴あけ',
      'samples.p1Size': 'Ø150 mm クラス',
      'samples.sus2Title': '半導体装置用 精密バルブハウジング',
      'samples.sus2Method': '複合旋盤＋5軸マシニング',
      'samples.sus3Title': 'ステンレス溶接構造 真空チャンバーフレーム',
      'samples.sus3Method': 'TIG溶接構造＋溶接後マシニング仕上げ',
      'samples.s45c1Title': '産業ロボット用 軸受リテーナーフランジ',
      'samples.s45c1Method': 'CNC旋盤・内径研磨・黒染め',
      'samples.s45c2Title': '動力伝達用 精密段付きドライブシャフト',
      'samples.s45c2Method': 'CNC旋盤・キー溝加工・円筒研削',
      'samples.s45c3Title': '自動機向け T溝付 精密ガイドブロック',
      'samples.s45c3Method': 'マシニング加工・リーマ穴・平面研削',
      'samples.p4Title': '専用治具製作・異形鋳物ハウジング精密加工（実物加工例）',
      'samples.p4Method': '自社製専用治具＋精密マシニング',
      'samples.p4Size': '治具設計製作〜高精度量産',
      'samples.fc2Title': '減速機・ポンプ用 鋳鉄ギヤボックスハウジング',
      'samples.fc2Method': 'マシニング精密ボーリング・端面加工',
      'samples.fc3Title': '工作機械用 アリ溝精密スライドテーブル',
      'samples.fc3Method': 'アリ溝切削・摺動面精密研削',
      'samples.hc1Title': '油圧・直動装置用 硬質クロム精密ピストンロッド',
      'samples.hc1Method': '旋削・硬質クロムめっき・鏡面円筒研削',
      'samples.hc2Title': 'フィルム搬送用 鏡面ハードクロムロール',
      'samples.hc2Method': '複合旋盤・硬質クロムめっき・外径研磨',
      'samples.hc3Title': '耐摩耗 油溝付 精密ブッシュ・スリーブ',
      'samples.hc3Method': '精密旋削・油溝加工・硬質クロム仕上げ',
      'samples.p2Title': '光学機器向け 多ポートマニホールドブロック',
      'samples.p2Method': '5軸マシニング・白アルマイト',
      'samples.p3Title': '計測機器用 微細段付きシャフト・スリーブ',
      'samples.p3Method': 'スイス型CNC自動旋盤',
      'samples.showMore': 'もっと見る',
      'samples.showLess': '折りたたむ',
      'lightbox.hint': 'クリックまたはスクロールで拡大・縮小 ／ ドラッグで移動 ／ ESCで閉じる',

      'process.heading': 'ご依頼から納品までの流れ',
      'process.lead': '図面データをお送りいただくだけで、お見積りから精密加工・品質検査・納品まで一貫してサポートいたします。',
      'process.s1Title': '図面のご送付',
      'process.s1Desc': 'PDF・DXF・STEP・IGES形式の図面と希望数量・材質・納期をお送りください。',
      'process.s2Title': 'お見積り回答',
      'process.s2Desc': '技術担当者が図面を確認し、原則24営業時間以内に価格・納期をご提示します。',
      'process.s3Title': '精密加工',
      'process.s3Desc': '最適な工作機械と加工プログラムを選定し、材料手配から切削加工まで実施します。',
      'process.s4Title': '品質検査（QC）',
      'process.s4Desc': '恒温検査室にて三次元測定機等による厳密な寸法検査・外観検査を行います。',
      'process.s5Title': '厳重梱包・納品',
      'process.s5Desc': '防錆・衝撃対策を施した梱包にて、ご指定の納期・場所へ確実にお届けします。',

      'contact.heading': 'お問い合わせ・お見積り依頼',
      'contact.lead': '図面データをお持ちの方は下記メールアドレスへ直接お送りいただくか、フォームよりお気軽にご連絡ください。NDA（秘密保持契約）の締結も対応可能です。',
      'contact.boxBadge': 'DIRECT DRAWING SUBMISSION',
      'contact.boxTitle': '図面データの直接送付先',
      'contact.boxDesc': '2D・3D図面ファイルを添付のうえ、下記の見積専用メールアドレスまでお送りください。',
      'contact.emailLabel': '見積・図面受付メールアドレス',
      'contact.copyBtn': 'メールアドレスをコピー',
      'contact.copiedBtn': 'コピーしました',
      'contact.copiedMsg': 'クリップボードにコピーしました。図面を添付してご送付ください。',
      'contact.formatsLabel': '対応ファイル形式',
      'contact.checkTitle': 'メール記載のお願い',
      'contact.check1': 'ご希望の材質・表面処理の有無',
      'contact.check2': '製作数量（試作・量産予定数）',
      'contact.check3': 'ご希望納期および納品先エリア',
      'contact.telLabel': 'お電話窓口（和泉工場）：',
      'contact.faxLabel': 'FAX（和泉工場）：',
      'contact.hoursLabel': '受付時間：',
      'contact.hoursVal': '平日 8:30 – 17:30（日本時間 JST）',
      'contact.formTitle': 'お問い合わせフォーム',
      'contact.fCompany': '貴社名',
      'contact.fPerson': 'ご担当者名',
      'contact.fEmail': 'メールアドレス',
      'contact.fDetails': 'お問い合わせ・加工内容',
      'contact.required': '必須',
      'contact.pCompany': '例：株式会社〇〇製作所',
      'contact.pPerson': '例：山田 太郎',
      'contact.pEmail': 'example@company.co.jp',
      'contact.pDetails': 'ご希望の材質、数量、公差、納期、その他ご質問などをご記入ください。',
      'contact.submitBtn': 'お問い合わせを送信する',
      'contact.sendingBtn': '送信中...',
      'contact.errRequired': '必須項目をすべて入力し、有効なメールアドレスをご記入ください。',
      'contact.errSend': '送信中にエラーが発生しました。お手数ですが ngochaitrandinh@gmail.com 宛てに直接メールをご送付ください。',
      'contact.successMsg': 'お問い合わせを送信しました。内容を確認のうえ、1営業日以内に担当者よりご連絡いたします。（図面ファイルがある場合は ngochaitrandinh@gmail.com 宛てにご送付ください）',
      'footer.hq': '本社工場：〒201-0004 東京都狛江市岩戸北 1-2-14（TEL 03-3489-5181）',
      'footer.izumi': '和泉工場：〒201-0012 東京都狛江市中和泉 5-31-11（TEL 03-3489-4448）'
    },

    en: {
      'meta.title': 'Kawadu Seiki Seisakusho Co., Ltd. | Precision CNC Machining in Tokyo, Japan',
      'brand.name': 'Kawadu Seiki Seisakusho',
      'nav.company': 'Company & Strengths',
      'nav.capabilities': 'Capabilities & Equipment',
      'nav.samples': 'Sample Parts',
      'nav.process': 'Process',
      'nav.contact': 'Contact / RFQ',

      'hero.eyebrow': 'CUSTOM CNC MACHINING TO DRAWING ｜ MADE IN JAPAN',
      'hero.title': 'Micron-Level CNC Machining<br>from Your Drawings. 1 pc to Mid-Volume.',
      'hero.subtitle': 'From precision machining of SUS, Aluminum, Brass, and Steel to heat treatment, surface finishing, stainless steel welding, and assembly. Over 75 years of Japanese Monozukuri heritage.',
      'hero.ctaPrimary': 'Request a Quote (RFQ)',
      'hero.ctaSecondary': 'View Capabilities & Equipment',
      'hero.metric1': 'Minimum Tolerance',
      'hero.metric2': 'Lot Size (Prototype to Batch)',
      'hero.metric3': 'Standard Quote Turnaround',
      'hero.metric4': '75+ Years Heritage (Tokyo, Japan)',

      'company.heading': 'Company Overview & Core Strengths',
      'company.lead': 'Founded in 1948, Kawadu Seiki Seisakusho Co., Ltd. operates two precision manufacturing plants in Komae, Tokyo, delivering turnkey CNC machining, stainless steel welded structures, and assembly.',
      'company.s1Title': 'Micron-Level Precision & Custom Jigs',
      'company.s1Desc': 'Simultaneous 5-axis machining centers, multi-tasking mill-turn machines, and in-house custom jig design consistently hold tight geometric tolerances down to ±0.005 mm.',
      'company.s2Title': '1-Off to Mid-Volume & Fast Lead Times',
      'company.s2Desc': 'Flexible production from single prototypes to 1,000-piece batches. Guided by continuous Kaizen improvement, we deliver disciplined scheduling and fast RFQ responses.',
      'company.s3Title': 'Rigorous QC & Inspection',
      'company.s3Desc': 'Our 20°C ±1°C temperature-controlled inspection room houses CMM and optical measuring systems. Full inspection reports and material certificates (Mill Sheets) are available.',
      'company.s4Title': 'Turnkey Finishing, Welding & Assembly',
      'company.s4Desc': 'Beyond CNC machining, we provide heat treatment, surface finishing, stainless steel welded structures, and mechanical assembly—plus practical DFM/VA/VE support.',
      'company.profileTitle': 'Corporate Profile',
      'company.pNameLabel': 'Company Name',
      'company.pNameVal': 'KAWADU SEIKI SEISAKUSHO CO., LTD.',
      'company.pHqLabel': 'Headquarters (Iwato Plant)',
      'company.pHqVal': '1-2-14 Iwatokita, Komae-shi, Tokyo 201-0004, Japan / TEL +81-3-3489-5181 / FAX +81-3-3489-5184',
      'company.pIzumiLabel': 'Izumi Plant (Inquiry Desk)',
      'company.pIzumiVal': '5-31-11 Nakaizumi, Komae-shi, Tokyo 201-0012, Japan / TEL +81-3-3489-4448 / FAX +81-3-3430-4666',
      'company.pEstLabel': 'Founded / Incorporated',
      'company.pEstVal': 'Founded Sep 1948 (Ebisu, Tokyo) / Incorporated Sep 27, 1962',
      'company.pOffLabel': 'Executive Officers',
      'company.pOffVal': 'President: Nobutsugu Iida / Senior Managing Director: Yoshiaki Iida / Managing Director: Shigeo Ito',
      'company.pScaleLabel': 'Employees / Capital',
      'company.pScaleVal': '23 Employees / JPY 10,000,000',
      'company.pScopeLabel': 'Business Scope',
      'company.pScopeVal': 'Custom Precision Machining to Drawing, Custom Jigs & Fixtures, Heat Treatment, Surface Finishing, Stainless Steel Welded Structures, Assembly',
      'company.pBankLabel': 'Banking Partners',
      'company.pBankVal': 'Japan Finance Corporation, Tama Shinkin Bank, MUFG Bank, Sumitomo Mitsui Banking Corporation, Kiraboshi Bank',
      'company.photoCaption': 'On-site drawing verification and precision metrology on our Tokyo shop floor—driven by continuous Kaizen and close customer partnership.',
      'company.philTitle': 'Corporate Philosophy (8 Core Principles)',
      'company.phil1': 'Participatory management that prioritizes employee well-being.',
      'company.phil2': 'Standing close beside every customer to build lifelong partnerships.',
      'company.phil3': 'Owning every stage of our work with proactive action and continuous evolution.',
      'company.phil4': 'Remaining humble and grateful, learning together to sharpen our skills.',
      'company.phil5': 'Building an environment without rigid hierarchy where people grow.',
      'company.phil6': 'Maintaining an inclusive workplace where no one is left behind.',
      'company.phil7': 'Fostering a flexible organization built on mutual respect and teamwork.',
      'company.phil8': 'Putting the whole team first and acting with a spirit of altruism.',
      'company.philMore': 'Show All (8 Principles)',
      'company.histTitle': 'Company History',
      'company.h1': 'Founded in Ebisu, Tokyo',
      'company.h2': 'Established Kawadu Seiki Seisakusho Limited Company (Capital: JPY 500,000)',
      'company.h3': 'Increased capital to JPY 3M and reorganized as Kawadu Seiki Seisakusho Co., Ltd.',
      'company.h4': 'Built Izumi Plant',
      'company.h5': 'Built Iwato Plant',
      'company.h6': 'Increased capital to JPY 6,000,000',
      'company.h7': 'Increased capital to JPY 10,000,000',
      'company.h8': 'Relocated Headquarters from Ebisu to Iwato Plant in Komae, Tokyo',
      'company.histMore': 'Show Full History (8)',

      'cap.heading': 'Capabilities & Equipment',
      'cap.lead': 'Equipped with modern Japanese CNC machine tools and precision metrology instruments to handle diverse metals and demanding drawing specifications.',
      'cap.specTitle': 'Machining Specifications',
      'cap.colItem': 'Specification',
      'cap.colDetail': 'Capability & Range',
      'cap.r1Label': 'Supported Materials',
      'cap.r1Val': '<strong>Stainless Steel (SUS):</strong> SUS303, SUS304, SUS316L, SUS440C<br><strong>Carbon &amp; Alloy Steel (S45C):</strong> S45C, SS400, SCM435, SKD11<br><strong>Cast Iron (FC / FCD):</strong> FC250, FCD450, etc.<br><strong>Hard Chrome / High-Hardness (HC):</strong> HC Hard-Chrome Plated Shafts, Rollers &amp; Bushings<br><strong>Aluminum &amp; Brass:</strong> A5052, A6061, A7075, C3604, C1100<br><strong>Engineering Plastics:</strong> POM, PEEK, MC Nylon, etc.',
      'cap.r2Label': 'Machining Tolerance',
      'cap.r2Val': 'Standard ±0.02 mm / Precision <strong>±0.005 mm</strong> (subject to geometry and material)',
      'cap.r3Label': 'Max Machining Size',
      'cap.r3Val': 'Milling: up to 800 × 500 × 450 mm / Turning &amp; Mill-Turn: up to Ø320 × L600 mm',
      'cap.r4Label': 'Production Volume',
      'cap.r4Val': '1 pc (Prototype) to 1,000 pcs (Mid-Volume &amp; Repeat Batch Production)',
      'cap.r5Label': 'Finishing, Welding & Assembly',
      'cap.r5Val': 'Heat Treatment, Surface Finishing (Anodizing, Plating, Black Oxide, Passivation), Stainless Steel Welded Structures, and Unit Assembly',
      'cap.r6Label': 'Accepted CAD Formats',
      'cap.equipTitle': 'Featured CNC Machinery & Equipment',
      'cap.equipLead': 'Our two Tokyo plants operate flagship Japanese CNC machine tools from Mazak, Okuma, Makino, DMG MORI, Brother, and Nakamura-Tome alongside dedicated grinding, threading, and conventional equipment.',
      'cap.otherEquipTitle': 'Additional Equipment (Grinding, Threading, Conventional & Welding/QC)',
      'cap.eqCat': 'Category',
      'cap.eqMaker': 'Manufacturer / Model',
      'cap.eqSpec': 'Key Specifications',
      'cap.eqQty': 'Units',
      'cap.eq1Cat': '5-Axis Machining Center',
      'cap.eq1Spec': '500 × 450 × 400 mm / Simultaneous 5-Axis',
      'cap.eq2Cat': 'Multi-Tasking Mill-Turn Center',
      'cap.eq2Spec': 'Max Swing Ø658 mm / Integrated Turning & Milling',
      'cap.eq3Cat': 'Vertical Machining Center',
      'cap.eq3Spec': '600 × 400 × 350 mm / High-Speed Precision Finish',
      'cap.eq4Cat': 'CNC Lathe (Live Tooling)',
      'cap.eq4Spec': 'Max Turning Ø340 × L500 mm / Y-Axis Control',
      'cap.eq5Cat': 'Swiss-Type CNC Automatic Lathe',
      'cap.eq5Spec': 'Max Bar Ø20 mm / Micro-Shafts & Precision Pins',
      'cap.eq6Cat': 'Coordinate Measuring Machine (CMM)',
      'cap.eq6Spec': '700 × 1000 × 600 mm / Temperature-Controlled Room',
      'cap.eq7Cat': 'Image Dimension Measurement System',
      'cap.eq7Spec': 'High-Speed Non-Contact Inspection & Auto Reporting',

      'samples.heading': 'Sample Machined Parts',
      'samples.lead': 'Representative precision components manufactured to customer drawings. (Specifications shown protect client confidentiality.)',
      'samples.filterAll': 'All',
      'samples.filterAl': 'Aluminum',
      'samples.filterBrass': 'Brass',
      'samples.filterSteel': 'Steel',
      'samples.lblMat': 'Material',
      'samples.lblMethod': 'Process',
      'samples.lblTol': 'Tolerance',
      'samples.lblSize': 'Dimensions',
      'samples.p1Title': 'Precision Multi-Hole Flange Housing (Actual Work)',
      'samples.p1Method': 'Mill-Turn + Precision CNC Drilling',
      'samples.p1Size': 'Ø150 mm class',
      'samples.sus2Title': 'Semiconductor Precision Valve Housing',
      'samples.sus2Method': 'Mill-Turn + 5-Axis Milling',
      'samples.sus3Title': 'TIG-Welded SUS304 Vacuum Chamber Frame',
      'samples.sus3Method': 'TIG Welding + Post-Weld CNC Milling',
      'samples.s45c1Title': 'Robotics Bearing Retainer Flange',
      'samples.s45c1Method': 'CNC Turning + ID Grinding + Black Oxide',
      'samples.s45c2Title': 'Precision Stepped Drive Shaft with Keyway',
      'samples.s45c2Method': 'CNC Turning + Keyway Milling + Cylindrical Grinding',
      'samples.s45c3Title': 'T-Slotted Precision Machine Guide Block',
      'samples.s45c3Method': 'CNC Milling + Reaming + Surface Grinding',
      'samples.p4Title': 'Custom Jig & Cast Iron Housing Machining (Actual Work)',
      'samples.p4Method': 'In-House Custom Fixture + Precision Milling',
      'samples.p4Size': 'Fixture Design to Precision Batch',
      'samples.fc2Title': 'FC250 Cast Iron Pump / Gearbox Housing',
      'samples.fc2Method': 'Precision CNC Boring & Face Milling',
      'samples.fc3Title': 'FC250 Dovetail Precision Slide Table Base',
      'samples.fc3Method': 'Dovetail Milling + Slideway Precision Grinding',
      'samples.hc1Title': 'HC Hard-Chrome Hydraulic Piston Rods',
      'samples.hc1Method': 'CNC Turning + Hard Chrome + Mirror Grinding',
      'samples.hc2Title': 'Mirror-Finish Hard-Chrome Industrial Feed Roller',
      'samples.hc2Method': 'Mill-Turn + Hard Chrome Plating + OD Grinding',
      'samples.hc3Title': 'HC High-Hardness Wear Bushings with Oil Grooves',
      'samples.hc3Method': 'Precision Turning + Oil Grooving + Hard Chrome',
      'samples.p2Title': 'Optical Multi-Port Manifold Block',
      'samples.p2Method': '5-Axis Milling + Clear Anodizing',
      'samples.p3Title': 'Metrology Micro-Stepped Shafts & Sleeves',
      'samples.p3Method': 'Swiss-Type CNC Turning',
      'samples.showMore': 'Show More',
      'samples.showLess': 'Show Less',
      'lightbox.hint': 'Click or scroll to Zoom In/Out / Drag to Pan / ESC to Close',

      'process.heading': 'Order Process',
      'process.lead': 'A streamlined, transparent workflow from initial drawing review to precision machining, CMM inspection, and delivery.',
      'process.s1Title': 'Submit Drawings',
      'process.s1Desc': 'Send your 2D/3D drawings (PDF, DXF, STEP, IGES) with material, quantity, and target delivery date.',
      'process.s2Title': 'Quotation',
      'process.s2Desc': 'Our engineers review manufacturability and provide pricing and lead time within 24 business hours.',
      'process.s3Title': 'CNC Machining',
      'process.s3Desc': 'Material procurement, CAM programming, and precision machining on optimal CNC equipment.',
      'process.s4Title': 'QC Inspection',
      'process.s4Desc': 'Strict dimensional and visual verification in our climate-controlled inspection room.',
      'process.s5Title': 'Packaging & Delivery',
      'process.s5Desc': 'Anti-rust, shock-protected packaging with reliable domestic and international shipping.',

      'contact.heading': 'Contact & Request for Quotation (RFQ)',
      'contact.lead': 'Email your CAD drawings directly to our engineering desk or use the inquiry form below. Mutual NDAs are gladly accommodated.',
      'contact.boxBadge': 'DIRECT DRAWING SUBMISSION',
      'contact.boxTitle': 'Send Drawings Directly via Email',
      'contact.boxDesc': 'Attach your 2D/3D drawing files and send them directly to our dedicated RFQ inbox:',
      'contact.emailLabel': 'Dedicated RFQ & Drawing Email',
      'contact.copyBtn': 'Copy Email Address',
      'contact.copiedBtn': 'Copied!',
      'contact.copiedMsg': 'Email address copied to clipboard. Ready to attach your drawings.',
      'contact.formatsLabel': 'Supported File Formats',
      'contact.checkTitle': 'Helpful Information to Include',
      'contact.check1': 'Material grade & required surface/heat treatment',
      'contact.check2': 'Order quantity (prototype or batch volume)',
      'contact.check3': 'Desired lead time & shipping destination',
      'contact.telLabel': 'Phone (Izumi Plant): ',
      'contact.faxLabel': 'FAX (Izumi Plant): ',
      'contact.hoursLabel': 'Business Hours: ',
      'contact.hoursVal': 'Mon – Fri, 8:30 – 17:30 (JST)',
      'contact.formTitle': 'Online Inquiry Form',
      'contact.fCompany': 'Company Name',
      'contact.fPerson': 'Contact Person',
      'contact.fEmail': 'Email Address',
      'contact.fDetails': 'Project / Inquiry Details',
      'contact.required': 'Required',
      'contact.pCompany': 'e.g., Acme Robotics Inc.',
      'contact.pPerson': 'e.g., Taro Yamada',
      'contact.pEmail': 'name@company.com',
      'contact.pDetails': 'Please describe material, quantity, tolerances, target lead time, or any technical questions.',
      'contact.submitBtn': 'Send Inquiry',
      'contact.sendingBtn': 'Sending...',
      'contact.errRequired': 'Please complete all required fields with a valid email address.',
      'contact.errSend': 'Failed to send via web form. Please email your inquiry directly to ngochaitrandinh@gmail.com.',
      'contact.successMsg': 'Your inquiry has been sent. Our engineering team will respond within 1 business day. (To send CAD files directly, email ngochaitrandinh@gmail.com.)',
      'footer.hq': 'HQ (Iwato Plant): 1-2-14 Iwatokita, Komae-shi, Tokyo 201-0004 (TEL +81-3-3489-5181)',
      'footer.izumi': 'Izumi Plant: 5-31-11 Nakaizumi, Komae-shi, Tokyo 201-0012 (TEL +81-3-3489-4448)'
    }
  };

  let currentLang = 'ja';

  const langButtons = document.querySelectorAll('.lang-btn');
  const i18nElements = document.querySelectorAll('[data-i18n]');
  const i18nPlaceholders = document.querySelectorAll('[data-i18n-placeholder]');

  function applyLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = translations[lang];
    document.title = dict['meta.title'];

    i18nElements.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    i18nPlaceholders.forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Reset transient status messages on language switch
    const copyFeedback = document.getElementById('copy-feedback');
    if (copyFeedback) copyFeedback.textContent = '';

    if (typeof renderEquipmentSection === 'function') {
      renderEquipmentSection();
    }

    if (typeof renderSamplesSection === 'function') {
      renderSamplesSection();
    }

    if (typeof syncInlineToggles === 'function') {
      syncInlineToggles();
    }

    try {
      localStorage.setItem('kawadu_lang', lang);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  });

  // Inline Show More / Show Less Toggles (Philosophy & History)
  const inlineToggleButtons = document.querySelectorAll('.btn-inline-toggle');

  function syncInlineToggles() {
    const dict = translations[currentLang];
    inlineToggleButtons.forEach((btn) => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const labelSpan = btn.querySelector('.toggle-text');
      const key = expanded ? btn.getAttribute('data-less-key') : btn.getAttribute('data-more-key');
      if (labelSpan && key && dict[key]) {
        labelSpan.textContent = dict[key];
      }
    });
  }

  inlineToggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-target');
      const container = targetId ? document.getElementById(targetId) : null;
      if (!container) return;

      const nextExpanded = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(nextExpanded));
      container.querySelectorAll('.is-collapsible').forEach((item) => {
        item.classList.toggle('is-collapsed', !nextExpanded);
      });
      syncInlineToggles();
    });
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================================
  // Data-Driven Featured Equipment Showcase (renders from js/equipment-data.js)
  // =========================================================================
  const equipConfig = window.EQUIPMENT_CONFIG || {
    initialVisibleAll: 6,
    categories: [],
    machines: [],
    otherGroups: []
  };

  const equipFilterGroup = document.getElementById('equip-filter-group');
  const equipGrid = document.getElementById('equipment-grid');
  const equipMoreWrap = document.getElementById('equip-more-wrap');
  const equipToggleBtn = document.getElementById('equip-toggle-btn');
  const equipToggleLabel = document.getElementById('equip-toggle-label');
  const otherEquipGrid = document.getElementById('other-equip-grid');

  let activeEquipCategory = 'all';
  let isEquipExpanded = false;

  function renderEquipmentFilters() {
    if (!equipFilterGroup) return;
    const isJa = currentLang === 'ja';
    equipFilterGroup.innerHTML = equipConfig.categories
      .map((cat) => {
        const label = isJa ? cat.labelJa : (cat.labelEn || cat.labelJa);
        const activeClass = activeEquipCategory === cat.id ? ' active' : '';
        return `<button type="button" class="filter-btn${activeClass}" data-equip-cat="${escapeHtml(cat.id)}">${escapeHtml(label)}</button>`;
      })
      .join('');
  }

  function renderEquipmentCards() {
    if (!equipGrid) return;
    const isJa = currentLang === 'ja';
    equipGrid.innerHTML = equipConfig.machines
      .map((m) => {
        const type = isJa ? m.typeJa : (m.typeEn || m.typeJa);
        const highlight = isJa ? m.highlightJa : (m.highlightEn || m.highlightJa);
        const fitClass = m.fit === 'contain' ? ' fit-contain' : '';
        const specsHtml = (m.specs || [])
          .map((s) => {
            const label = isJa ? s.kJa : (s.kEn || s.kJa);
            const val = isJa ? s.v : (s.vEn || s.v);
            return `<div><dt>${escapeHtml(label)}</dt><dd class="mono">${escapeHtml(val)}</dd></div>`;
          })
          .join('');
        const tagsHtml = (m.tags || []).map((t) => `<span class="mono">${escapeHtml(t)}</span>`).join('');
        return `
          <article class="equip-card" data-equip-cat="${escapeHtml(m.category)}">
            <div class="equip-media${fitClass}">
              <img src="${escapeHtml(m.image)}" alt="${escapeHtml(m.brand + ' ' + m.model)}" loading="lazy">
              <span class="equip-brand-pill mono">${escapeHtml(m.brand)}</span>
            </div>
            <div class="equip-body">
              <h4 class="equip-model mono">${escapeHtml(m.model)}</h4>
              <div class="equip-type">${escapeHtml(type)}</div>
              ${specsHtml ? `<dl class="equip-specs">${specsHtml}</dl>` : ''}
              <p class="equip-desc">${escapeHtml(highlight)}</p>
              <div class="equip-tags">${tagsHtml}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderOtherEquipment() {
    if (!otherEquipGrid) return;
    const isJa = currentLang === 'ja';
    otherEquipGrid.innerHTML = (equipConfig.otherGroups || [])
      .map((g) => {
        const title = isJa ? g.titleJa : (g.titleEn || g.titleJa);
        const desc = isJa ? g.descJa : (g.descEn || g.descJa);
        return `
          <div class="other-equip-card">
            <span class="other-equip-code mono">${escapeHtml(g.code)}</span>
            <h5>${escapeHtml(title)}</h5>
            <p>${escapeHtml(desc)}</p>
          </div>
        `;
      })
      .join('');
  }

  function updateEquipmentVisibility() {
    const cards = Array.from(document.querySelectorAll('#equipment-grid .equip-card'));
    const matching = cards.filter((c) => {
      const cat = c.getAttribute('data-equip-cat');
      return activeEquipCategory === 'all' || cat === activeEquipCategory;
    });

    const limit = activeEquipCategory === 'all' ? (equipConfig.initialVisibleAll || 6) : matching.length;
    const hasExtra = matching.length > limit;
    const visibleSet = new Set(isEquipExpanded ? matching : matching.slice(0, limit));

    cards.forEach((c) => c.classList.toggle('is-hidden', !visibleSet.has(c)));

    if (equipMoreWrap && equipToggleBtn && equipToggleLabel) {
      if (!hasExtra) {
        equipMoreWrap.hidden = true;
      } else {
        equipMoreWrap.hidden = false;
        equipToggleBtn.setAttribute('aria-expanded', String(isEquipExpanded));
        const dict = translations[currentLang];
        const remaining = matching.length - limit;
        equipToggleLabel.textContent = isEquipExpanded
          ? dict['samples.showLess']
          : currentLang === 'ja'
            ? `${dict['samples.showMore']}（残り${remaining}機種）`
            : `${dict['samples.showMore']} (+${remaining})`;
      }
    }
  }

  function renderEquipmentSection() {
    renderEquipmentFilters();
    renderEquipmentCards();
    renderOtherEquipment();
    updateEquipmentVisibility();
  }

  if (equipFilterGroup) {
    equipFilterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeEquipCategory = btn.getAttribute('data-equip-cat') || 'all';
      isEquipExpanded = false;
      equipFilterGroup.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      updateEquipmentVisibility();
    });
  }

  if (equipToggleBtn) {
    equipToggleBtn.addEventListener('click', () => {
      isEquipExpanded = !isEquipExpanded;
      updateEquipmentVisibility();
    });
  }

  // =========================================================================
  // Data-Driven Sample Parts Gallery (renders from js/samples-data.js)
  // =========================================================================
  const samplesConfig = window.SAMPLES_CONFIG || {
    initialVisibleAll: 4,
    initialVisibleMaterial: 3,
    materials: [],
    parts: []
  };

  const filterGroup = document.getElementById('samples-filter-group');
  const samplesGrid = document.getElementById('samples-grid');
  const samplesMoreWrap = document.getElementById('samples-more-wrap');
  const samplesToggleBtn = document.getElementById('samples-toggle-btn');
  const samplesToggleLabel = document.getElementById('samples-toggle-label');

  let activeFilter = 'all';
  let isSamplesExpanded = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getInitialLimit(filter) {
    return filter === 'all'
      ? (samplesConfig.initialVisibleAll || 4)
      : (samplesConfig.initialVisibleMaterial || 3);
  }

  function renderFilterButtons() {
    if (!filterGroup) return;
    const isJa = currentLang === 'ja';
    const allLabel = translations[currentLang]['samples.filterAll'];

    const buttonsHtml = [
      `<button type="button" class="filter-btn${activeFilter === 'all' ? ' active' : ''}" data-filter="all">${escapeHtml(allLabel)}</button>`,
      ...samplesConfig.materials.map((m) => {
        const label = isJa ? m.labelJa : (m.labelEn || m.labelJa);
        const activeClass = activeFilter === m.id ? ' active' : '';
        return `<button type="button" class="filter-btn${activeClass}" data-filter="${escapeHtml(m.id)}">${escapeHtml(label)}</button>`;
      })
    ].join('');

    filterGroup.innerHTML = buttonsHtml;
  }

  function renderSampleCards() {
    if (!samplesGrid) return;
    const isJa = currentLang === 'ja';
    const dict = translations[currentLang];

    samplesGrid.innerHTML = samplesConfig.parts
      .map((part) => {
        const title = isJa ? part.titleJa : (part.titleEn || part.titleJa);
        const method = isJa ? part.methodJa : (part.methodEn || part.methodJa);
        const sizeVal = isJa ? part.sizeJa : (part.sizeEn || part.sizeJa);
        const sizeLbl = isJa
          ? (part.sizeLabelJa || dict['samples.lblSize'])
          : (part.sizeLabelEn || dict['samples.lblSize']);
        const badge = part.badge || String(part.material || '').toUpperCase();

        return `
          <article class="sample-card" data-material="${escapeHtml(part.material)}">
            <div class="sample-media">
              <img src="${escapeHtml(part.image)}" alt="${escapeHtml(title)}" loading="lazy">
              <span class="material-badge mono">${escapeHtml(badge)}</span>
            </div>
            <div class="sample-body">
              <h3 class="sample-title">${escapeHtml(title)}</h3>
              <dl class="sample-specs">
                <div><dt>${escapeHtml(dict['samples.lblMat'])}</dt><dd class="mono">${escapeHtml(part.materialSpec)}</dd></div>
                <div><dt>${escapeHtml(dict['samples.lblMethod'])}</dt><dd>${escapeHtml(method)}</dd></div>
                <div><dt>${escapeHtml(dict['samples.lblTol'])}</dt><dd class="mono">${escapeHtml(part.tolerance)}</dd></div>
                <div><dt>${escapeHtml(sizeLbl)}</dt><dd class="mono">${escapeHtml(sizeVal)}</dd></div>
              </dl>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function updateSamplesVisibility() {
    if (samplesGrid) {
      samplesGrid.classList.toggle('is-compact', activeFilter === 'all');
    }

    const sampleCards = Array.from(document.querySelectorAll('#samples-grid .sample-card'));
    const matchingCards = sampleCards.filter((card) => {
      const mat = card.getAttribute('data-material');
      return activeFilter === 'all' || mat === activeFilter;
    });

    const limit = getInitialLimit(activeFilter);
    const hasExtra = matchingCards.length > limit;
    const visibleSet = new Set(isSamplesExpanded ? matchingCards : matchingCards.slice(0, limit));

    sampleCards.forEach((card) => {
      card.classList.toggle('is-hidden', !visibleSet.has(card));
    });

    if (samplesMoreWrap && samplesToggleBtn && samplesToggleLabel) {
      if (!hasExtra) {
        samplesMoreWrap.hidden = true;
      } else {
        samplesMoreWrap.hidden = false;
        samplesToggleBtn.setAttribute('aria-expanded', String(isSamplesExpanded));
        const dict = translations[currentLang];
        const remaining = matchingCards.length - limit;
        if (isSamplesExpanded) {
          samplesToggleLabel.textContent = dict['samples.showLess'];
        } else {
          samplesToggleLabel.textContent =
            currentLang === 'ja'
              ? `${dict['samples.showMore']}（残り${remaining}件）`
              : `${dict['samples.showMore']} (+${remaining})`;
        }
      }
    }
  }

  function renderSamplesSection() {
    renderFilterButtons();
    renderSampleCards();
    updateSamplesVisibility();
  }

  if (filterGroup) {
    filterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeFilter = btn.getAttribute('data-filter') || 'all';
      isSamplesExpanded = false;
      filterGroup.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      updateSamplesVisibility();
    });
  }

  if (samplesToggleBtn) {
    samplesToggleBtn.addEventListener('click', () => {
      isSamplesExpanded = !isSamplesExpanded;
      updateSamplesVisibility();
    });
  }

  // Copy Email Button with Clipboard API + Fallback
  const copyBtn = document.getElementById('copy-email-btn');
  const copyBtnText = document.getElementById('copy-email-text');
  const copyFeedback = document.getElementById('copy-feedback');
  let copyTimer = null;

  function showCopiedState() {
    const dict = translations[currentLang];
    if (copyBtn) copyBtn.classList.add('copied');
    if (copyBtnText) copyBtnText.textContent = dict['contact.copiedBtn'];
    if (copyFeedback) copyFeedback.textContent = dict['contact.copiedMsg'];

    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      const activeDict = translations[currentLang];
      if (copyBtn) copyBtn.classList.remove('copied');
      if (copyBtnText) copyBtnText.textContent = activeDict['contact.copyBtn'];
      if (copyFeedback) copyFeedback.textContent = '';
    }, 3000);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.getAttribute('data-email') || 'ngochaitrandinh@gmail.com';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(showCopiedState).catch(() => {
          fallbackCopy(email);
        });
      } else {
        fallbackCopy(email);
      }
    });
  }

  function fallbackCopy(text) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showCopiedState();
    } catch (_) {
      // Clipboard blocked
    }
    document.body.removeChild(temp);
  }

  // Inquiry Form Validation & Reliable Email Delivery
  // Khuyên dùng Web3Forms (ổn định 99.9%): lấy Access Key miễn phí tại https://web3forms.com/#start
  // rồi dán vào WEB3FORMS_ACCESS_KEY bên dưới. Nếu để trống sẽ tự dùng FormSubmit.
  const TARGET_EMAIL = 'ngochaitrandinh@gmail.com';
  const WEB3FORMS_ACCESS_KEY = '';
  const rfqForm = document.getElementById('rfq-form');
  const formError = document.getElementById('form-error');
  const formSuccess = document.getElementById('form-success');

  if (rfqForm) {
    const submitBtn = rfqForm.querySelector('.btn-submit');

    rfqForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const dict = translations[currentLang];

      const company = rfqForm.company.value.trim();
      const person = rfqForm.person.value.trim();
      const email = rfqForm.email.value.trim();
      const details = rfqForm.details.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!company || !person || !emailPattern.test(email) || !details) {
        formSuccess.hidden = true;
        formError.textContent = dict['contact.errRequired'];
        formError.hidden = false;
        return;
      }

      formError.hidden = true;
      formSuccess.hidden = true;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = dict['contact.sendingBtn'];
      }

      try {
        let response;
        let result;

        if (WEB3FORMS_ACCESS_KEY) {
          response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: `[Website RFQ] ${company} - ${person}`,
              from_name: `${company} (${person})`,
              replyto: email,
              Company: company,
              ContactPerson: person,
              Email: email,
              Details: details
            })
          });
          result = await response.json();
          if (response.ok && result.success) {
            formSuccess.textContent = dict['contact.successMsg'];
            formSuccess.hidden = false;
            rfqForm.reset();
          } else {
            throw new Error(result.message || 'Web3Forms submission failed');
          }
        } else {
          // Fallback: FormSubmit official JSON AJAX format
          response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              name: `${company} / ${person}`,
              email: email,
              _subject: `[Website RFQ] ${company} - ${person}`,
              _template: 'table',
              Company: company,
              ContactPerson: person,
              Details: details
            })
          });

          result = await response.json();
          const msg = String(result.message || '');

          if (response.ok && (result.success === 'true' || result.success === true)) {
            formSuccess.textContent = dict['contact.successMsg'];
            formSuccess.hidden = false;
            rfqForm.reset();
          } else if (/activation|activate/i.test(msg)) {
            formSuccess.textContent =
              currentLang === 'ja'
                ? `初回設定の確認メールを ${TARGET_EMAIL} へ送信しました。受信箱（または迷惑メール）内の「Activate Form」をクリック後、再度送信してください。`
                : `A one-time activation email has been sent to ${TARGET_EMAIL}. Please click "Activate Form" in your inbox (or Spam folder) and submit again.`;
            formSuccess.hidden = false;
          } else {
            throw new Error(msg || 'Submission failed');
          }
        }
      } catch (err) {
        // Fallback: open mailto link pre-filled with inquiry details if offline or blocked
        const subject = encodeURIComponent(`[Website RFQ] ${company} - ${person}`);
        const body = encodeURIComponent(
          `Company: ${company}\nContact Person: ${person}\nEmail: ${email}\n\nInquiry Details:\n${details}`
        );
        const detailNote = err && err.message ? ` (${err.message})` : '';
        formError.innerHTML = `${dict['contact.errSend']}${detailNote} <a href="mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}" style="text-decoration:underline;font-weight:600;">mailto:${TARGET_EMAIL}</a>`;
        formError.hidden = false;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = translations[currentLang]['contact.submitBtn'];
        }
      }
    });
  }

  // =========================================================================
  // Image Zoom Lightbox (Click any content photo to enlarge, zoom & pan)
  // =========================================================================
  const lightbox = document.getElementById('image-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbZoomReset = document.getElementById('lb-zoom-reset');
  const lbZoomIn = document.getElementById('lb-zoom-in');
  const lbZoomOut = document.getElementById('lb-zoom-out');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const lbStage = document.getElementById('lightbox-stage');

  let zoomScale = 1;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let movedDuringDrag = false;
  let activeImages = [];
  let activeIndex = 0;

  function getZoomableImagesFor(clickedImg) {
    if (clickedImg.closest('.sample-media')) {
      return Array.from(document.querySelectorAll('.sample-media img')).filter((img) => {
        const card = img.closest('.sample-card');
        return !card || !card.classList.contains('is-hidden');
      });
    }
    if (clickedImg.closest('.equip-media')) {
      return Array.from(document.querySelectorAll('.equip-media img')).filter((img) => {
        const card = img.closest('.equip-card');
        return !card || !card.classList.contains('is-hidden');
      });
    }
    if (clickedImg.closest('.heritage-photo-wrap')) {
      return Array.from(document.querySelectorAll('.heritage-photo-wrap img'));
    }
    return [clickedImg];
  }

  function getImageCaption(img) {
    const card = img.closest('.sample-card');
    if (card) {
      const title = card.querySelector('.sample-title');
      const badge = card.querySelector('.material-badge');
      const titleText = title ? title.textContent.trim() : img.alt;
      const badgeText = badge ? `[${badge.textContent.trim()}] ` : '';
      return badgeText + titleText;
    }
    const equip = img.closest('.equip-card');
    if (equip) {
      const brand = equip.querySelector('.equip-brand-pill');
      const model = equip.querySelector('.equip-model');
      const type = equip.querySelector('.equip-type');
      return `[${brand ? brand.textContent.trim() : ''}] ${model ? model.textContent.trim() : ''} — ${type ? type.textContent.trim() : ''}`;
    }
    const heritage = img.closest('.heritage-photo-card');
    if (heritage) {
      const p = heritage.querySelector('.heritage-photo-caption p');
      return p ? p.textContent.trim() : img.alt;
    }
    return img.alt || '';
  }

  function applyTransform() {
    if (!lbImg) return;
    lbImg.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomScale})`;
    lbImg.classList.toggle('is-zoomed', zoomScale > 1);
    if (lbZoomReset) {
      lbZoomReset.textContent = `${Math.round(zoomScale * 100)}%`;
    }
  }

  function setZoom(nextScale) {
    zoomScale = Math.min(3.5, Math.max(1, Number(nextScale.toFixed(2))));
    if (zoomScale === 1) {
      panX = 0;
      panY = 0;
    }
    applyTransform();
  }

  function showLightboxAt(index) {
    if (!activeImages.length || !lbImg) return;
    activeIndex = (index + activeImages.length) % activeImages.length;
    const target = activeImages[activeIndex];
    lbImg.src = target.currentSrc || target.src;
    lbImg.alt = target.alt || '';
    if (lbCaption) lbCaption.textContent = getImageCaption(target);
    zoomScale = 1;
    panX = 0;
    panY = 0;
    applyTransform();
  }

  function openLightbox(img) {
    if (!lightbox) return;
    activeImages = getZoomableImagesFor(img);
    const hasMultiple = activeImages.length > 1;
    if (lbPrev) lbPrev.hidden = !hasMultiple;
    if (lbNext) lbNext.hidden = !hasMultiple;

    const idx = activeImages.indexOf(img);
    if (idx === -1) {
      activeImages = [img];
      showLightboxAt(0);
    } else {
      showLightboxAt(idx);
    }
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    zoomScale = 1;
    panX = 0;
    panY = 0;
    applyTransform();
  }

  // Event delegation so dynamically rendered sample/equipment photos & static workshop photos all open Lightbox
  document.addEventListener('click', (e) => {
    const img = e.target.closest('.sample-media img, .equip-media img, .heritage-photo-wrap img');
    if (img) {
      openLightbox(img);
    }
  });

  if (lbZoomIn) lbZoomIn.addEventListener('click', () => setZoom(zoomScale + 0.5));
  if (lbZoomOut) lbZoomOut.addEventListener('click', () => setZoom(zoomScale - 0.5));
  if (lbZoomReset) lbZoomReset.addEventListener('click', () => setZoom(1));
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => showLightboxAt(activeIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightboxAt(activeIndex + 1));

  if (lbStage) {
    lbStage.addEventListener('click', (e) => {
      if (e.target === lbStage) closeLightbox();
    });

    lbStage.addEventListener(
      'wheel',
      (e) => {
        if (lightbox && !lightbox.hidden) {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.25 : -0.25;
          setZoom(zoomScale + delta);
        }
      },
      { passive: false }
    );
  }

  if (lbImg) {
    lbImg.addEventListener('click', (e) => {
      e.stopPropagation();
      if (movedDuringDrag) {
        movedDuringDrag = false;
        return;
      }
      setZoom(zoomScale > 1 ? 1 : 2);
    });

    lbImg.addEventListener('mousedown', (e) => {
      if (zoomScale <= 1) return;
      isDragging = true;
      movedDuringDrag = false;
      dragStartX = e.clientX - panX;
      dragStartY = e.clientY - panY;
      lbImg.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      movedDuringDrag = true;
      panX = e.clientX - dragStartX;
      panY = e.clientY - dragStartY;
      applyTransform();
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      lbImg.classList.remove('is-dragging');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') showLightboxAt(activeIndex + 1);
    else if (e.key === 'ArrowLeft') showLightboxAt(activeIndex - 1);
    else if (e.key === '+' || e.key === '=') setZoom(zoomScale + 0.5);
    else if (e.key === '-') setZoom(zoomScale - 0.5);
    else if (e.key === '0') setZoom(1);
  });

  // Footer dynamic year & default JP language initialization
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Default to Japanese as requested
  applyLanguage('ja');
})();
