/* ==========================================================================
   DANH SÁCH MÁY MÓC & THIẾT BỊ NỔI BẬT (主要保有設備一覧)
   - Sử dụng ảnh thực tế của từng hãng + đầy đủ thông số kỹ thuật & chức năng.
   ========================================================================== */

window.EQUIPMENT_CONFIG = {
  initialVisibleAll: 6,

  categories: [
    { id: 'all', labelJa: 'すべて', labelEn: 'All Equipment' },
    { id: 'turn', labelJa: '複合加工・CNC旋盤', labelEn: 'Mill-Turn & CNC Lathes' },
    { id: 'mill', labelJa: 'マシニングセンタ', labelEn: 'Machining Centers' }
  ],

  machines: [
    {
      category: 'turn',
      brand: 'MAZAK',
      model: 'INTEGREX i-200H',
      typeJa: '同時5軸 複合加工機（Done-in-One）',
      typeEn: '5-Axis Multi-Tasking Mill-Turn Center',
      image: 'assets/images/machines/real-mazak-i200h.png',
      fit: 'contain',
      specs: [
        { kJa: '最大加工径', kEn: 'Max Machining Ø', v: 'Ø600 mm (8" Chuck)' },
        { kJa: '主軸 / ミル回転', kEn: 'Main / Mill Spindle', v: '5,000 / 12,000 min⁻¹' },
        { kJa: 'Y軸 / 制御', kEn: 'Y-Axis / CNC', v: '210 mm / SmoothAi' }
      ],
      highlightJa: '旋削・同時5軸ミーリング・斜め穴・割出し加工を1回のチャッキングで完結。同軸度・直角度をミクロン精度で安定保持します。',
      highlightEn: 'Completes turning, simultaneous 5-axis milling, and angled hole machining in a single setup for superior concentricity and perpendicularity.',
      tags: ['5-Axis', 'HSK-A63', 'Done-in-One']
    },
    {
      category: 'turn',
      brand: 'NAKAMURA-TOME',
      model: 'Super NTJX',
      typeJa: 'ATC付 B軸複合加工機（対向2主軸・下刃物台Y軸）',
      typeEn: 'ATC B-Axis Multi-Tasking Center (Twin-Spindle + Lower Y-Axis)',
      image: 'assets/images/machines/real-nakamura-super-ntjx.jpg',
      fit: 'contain',
      specs: [
        { kJa: '最大加工径 / 加工長', kEn: 'Max Turning Ø / L', v: 'Ø245 × L1,090 mm (Bar Ø51/65)' },
        { kJa: '主軸 / 上部工具主軸', kEn: 'Spindles / Tool Sp.', v: '6,000 / 8,000–12,000 min⁻¹ (C軸 0.001°)', vEn: '6,000 / 8,000–12,000 min⁻¹ (0.001° C)' },
        { kJa: 'B軸 / ATC・下刃物台', kEn: 'B-Axis / ATC & Lower', v: '190° (±95°) / ATC 40本・下Y軸70mm', vEn: '190° (±95°) / 40-Tool ATC & 70mm Y' }
      ],
      highlightJa: '上部B軸工具主軸（±95°・ATC40本〜）＋下部Y軸付タレット（12角回転工具）＋左右対向2主軸（C軸0.001°割出し）を搭載。複雑5軸複合形状の表裏完全加工を1台で完結します。',
      highlightEn: 'Combines an upper B-axis ATC tool spindle (±95°, 40+ tools), lower 12-station live Y-axis turret, and opposed twin spindles (0.001° C-axis) for complete 5-axis front/back machining.',
      tags: ['B-Axis ±95°', '40-Tool ATC', 'Twin-Spindle', 'Lower Y-Axis']
    },
    {
      category: 'turn',
      brand: 'OKUMA',
      model: 'LB4000 EX II',
      typeJa: '高剛性・重切削 CNC旋盤（SPACE TURN）',
      typeEn: 'Heavy-Duty High-Rigidity CNC Lathe',
      image: 'assets/images/machines/real-okuma-lb4000.jpg',
      fit: 'cover',
      specs: [
        { kJa: '最大加工径 / 振り', kEn: 'Max Turning / Swing', v: 'Ø480 mm / Ø670 mm' },
        { kJa: '主軸回転速度', kEn: 'Spindle Speed', v: '42 – 4,200 min⁻¹ (10")' },
        { kJa: '主軸貫通穴', kEn: 'Spindle Bore', v: 'Ø91 mm (JIS A2-8)' }
      ],
      highlightJa: 'サーモフレンドリーコンセプトによる熱変位制御と高剛性スラントベッドを採用。大径フランジやSUS・FC250の重切削を安定仕上げ。',
      highlightEn: 'Thermo-Friendly Concept thermal control and high-rigidity slant bed deliver rock-solid accuracy on large flanges, SUS, and FC250 castings.',
      tags: ['Heavy Duty', 'Large Ø480', 'Thermo-Friendly']
    },
    {
      category: 'turn',
      brand: 'OKUMA',
      model: 'LB2000 EX II',
      typeJa: '高精度コンパクト CNC旋盤（SPACE TURN）',
      typeEn: 'Compact High-Precision CNC Lathe',
      image: 'assets/images/machines/real-okuma-lb2000.jpg',
      fit: 'contain',
      specs: [
        { kJa: '最大加工径 / 振り', kEn: 'Max Turning / Swing', v: 'Ø430 mm / Ø580 mm' },
        { kJa: '主軸回転速度', kEn: 'Spindle Speed', v: '50 – 6,000 min⁻¹ (6")' },
        { kJa: '最大加工長', kEn: 'Max Turning Length', v: '300 / 500 mm' }
      ],
      highlightJa: '高速6,000回転主軸と優れた経時寸法安定性により、小〜中径の精密シャフト・ブッシュ・継手部品を±0.005mm精度で安定加工。',
      highlightEn: '6,000 rpm high-speed spindle and superior dimensional stability achieve consistent ±0.005 mm accuracy on precision shafts, bushings, and fittings.',
      tags: ['6,000 RPM', '±0.005 mm', 'OSP Control']
    },
    {
      category: 'turn',
      brand: 'MORI SEIKI',
      model: 'SL-150Y',
      typeJa: 'Y軸・回転工具付 精密CNC旋盤',
      typeEn: 'Y-Axis Live-Tooling CNC Turning Center',
      image: 'assets/images/machines/real-mori-sl150y.webp',
      fit: 'cover',
      specs: [
        { kJa: '移動量 (X / Z)', kEn: 'Travel (X / Z)', v: '230 × 520 mm' },
        { kJa: 'Y軸ストローク', kEn: 'Y-Axis Travel', v: '±35 – 50 mm (12 Stations)' },
        { kJa: '主軸 / 棒材径', kEn: 'Spindle / Bar Cap.', v: '5,000 min⁻¹ / Ø45 mm' }
      ],
      highlightJa: '12角タレットの回転工具とY軸制御により、偏心穴・平面フライス・キー溝加工まで旋盤上でワンチャッキング完結。',
      highlightEn: '12-station live-tooling turret with Y-axis control handles off-center holes, flats, and keyway milling in one setup without secondary fixtures.',
      tags: ['Y-Axis', '12-Station', 'Live Tooling']
    },
    {
      category: 'turn',
      brand: 'DMG MORI',
      model: 'A 150Y (WASINO)',
      typeJa: '超高精度 Y軸複合ターニングセンタ',
      typeEn: 'Ultra-Precision Y-Axis Turning Center',
      image: 'assets/images/machines/real-dmg-a150y.jpg',
      fit: 'contain',
      specs: [
        { kJa: '加工精度 / 真円度', kEn: 'Accuracy / Roundness', v: '4.0 µm / 0.8 µm' },
        { kJa: 'タレット刃物台', kEn: 'Turret Stations', v: '18角タレット (クラス最大級)', vEn: '18-Station (Class-Leading)' },
        { kJa: 'Y軸ストローク', kEn: 'Y-Axis Travel', v: '100 mm (±50 mm)' }
      ],
      highlightJa: '冷機起動時からミクロン精度（真円度0.8µm）を発揮するワシノ系高精度機。クラス最大級の18角タレットとY軸100mmで複雑精密部品に最適。',
      highlightEn: 'Cold-start ultra-precision turning (0.8 µm circularity) with class-leading 18-station turret and 100 mm Y-axis travel for complex micro-tolerance parts.',
      tags: ['0.8 µm Roundness', '18-Station', 'Y-Axis 100mm']
    },
    {
      category: 'mill',
      brand: 'MAKINO',
      model: 'a51',
      typeJa: '高速・高精度 横形マシニングセンタ（フル4軸・高圧クーラント）',
      typeEn: 'High-Speed Horizontal Machining Center (Full 4th Axis, HPC)',
      image: 'assets/images/machines/real-makino-a51.jpg',
      fit: 'cover',
      specs: [
        { kJa: '移動量 (X×Y×Z)', kEn: 'Travel (X×Y×Z)', v: '560 × 560 × 600 mm' },
        { kJa: 'パレット / 割出し', kEn: 'Pallet / Indexing', v: '400×400 mm × 2面 (0.001° フル4軸)', vEn: '400×400 mm × 2 APC (0.001° 4th Axis)' },
        { kJa: '主軸 / クーラント', kEn: 'Spindle / Coolant', v: '12,000 min⁻¹ (40番・25HP) / センタースルー高圧', vEn: '12,000 min⁻¹ (40 Taper, 25 HP) / Thru-Spindle HPC' }
      ],
      highlightJa: '0.001°フル4軸割出し・2面パレットチェンジャ（APC）・主軸貫通高圧クーラントを搭載。深穴加工やFC250鋳物ハウジング・S45C多面ブロックの高精度連続加工に威力を発揮します。',
      highlightEn: 'Equipped with 0.001° full 4th-axis indexing, 2-station 400 mm APC, and high-pressure coolant through spindle—excelling at deep-hole drilling and multi-face FC250/S45C machining.',
      tags: ['Full 4th Axis 0.001°', '12,000 RPM', 'Thru-Spindle HPC', '2-Pallet APC']
    },
    {
      category: 'mill',
      brand: 'BROTHER',
      model: 'SPEEDIO R650X1',
      typeJa: '高速2面パレット コンパクトマシニングセンタ',
      typeEn: 'High-Speed Compact Machining Center (QT Table)',
      image: 'assets/images/machines/real-brother-r650x1.jpg',
      fit: 'contain',
      specs: [
        { kJa: '移動量 (X×Y×Z)', kEn: 'Travel (X×Y×Z)', v: '650 × 400 × 305 mm' },
        { kJa: 'QTテーブル / 積載', kEn: 'QT Table / Load', v: '800×400 mm × 2面 / 200 kg', vEn: '800×400 mm × 2-Face / 200 kg' },
        { kJa: '主軸 / ATC交換', kEn: 'Spindle / Tool Change', v: '10,000–16,000 min⁻¹ / 0.8s' }
      ],
      highlightJa: '独自QTテーブルによるノンストップ連続加工と0.8秒の超高速ツールチェンジ。アルミ・鋼材の多数個取り中量産や高速タップ加工を圧倒的短納期で実現。',
      highlightEn: 'Quick-Turn 2-face pallet changer and 0.8s tool-to-tool ATC enable non-stop high-speed drilling, tapping, and mid-volume batch machining.',
      tags: ['QT 2-Pallet', 'BT30', '0.8s ATC']
    },
    {
      category: 'mill',
      brand: 'MORI SEIKI',
      model: 'SV-403',
      typeJa: '高速・高剛性 立形マシニングセンタ',
      typeEn: 'High-Speed Vertical Machining Center',
      image: 'assets/images/machines/real-mori-sv403.jpg',
      fit: 'cover',
      specs: [
        { kJa: '移動量 (X×Y×Z)', kEn: 'Travel (X×Y×Z)', v: '600 × 430 × 460 mm' },
        { kJa: '主軸 / テーパ', kEn: 'Spindle / Taper', v: '12,000 min⁻¹ / BT40 (22 kW)' },
        { kJa: '工具収納本数', kEn: 'Tool Magazine', v: '30本 (ATC)', vEn: '30 Tools (ATC)' }
      ],
      highlightJa: '高出力22kW主軸と30本ATCを備え、ステンレス・鋼材の精密ポケット加工、リーマ穴加工、自社専用治具の製作まで幅広く対応。',
      highlightEn: 'High-output 22 kW BT40 spindle and 30-tool ATC handle stainless & steel pocket milling, precision reaming, and in-house custom fixture fabrication.',
      tags: ['Vertical MC', 'BT40 22kW', '30-Tool ATC']
    },
    {
      category: 'mill',
      brand: 'OKUMA',
      model: 'MILLAC 468V',
      typeJa: '高精度 立形マシニングセンタ（BIG-PLUS・FANUC 31i-A）',
      typeEn: 'Precision Vertical Machining Center (BIG-PLUS, FANUC 31i-A)',
      image: 'assets/images/machines/real-okuma-millac468v.jpg',
      fit: 'cover',
      specs: [
        { kJa: '制御装置 / 移動量', kEn: 'Control / Travel', v: 'FANUC 31i-A / 820×460×450 mm' },
        { kJa: '主軸 / インターフェース', kEn: 'Spindle / Interface', v: '12,000 min⁻¹ / BT40 (BIG-PLUS)' },
        { kJa: 'ATC / 冷却・仕様', kEn: 'ATC / Cooling', v: '20本 / 主軸オイルコントローラ・エアーブロー', vEn: '20 Tools / Oil Controller & Air Purge' }
      ],
      highlightJa: 'FANUC 31i Model A制御、BIG-PLUS（二面拘束）12,000回転主軸、主軸オイルコントローラ冷却・ATCエアーブロー・主軸内エアーパージを搭載。長時間の連続稼働でも安定した高精度切削を実現します。',
      highlightEn: 'Equipped with FANUC 31i Model A control, 12,000 rpm BT40 BIG-PLUS dual-contact spindle, oil-controller head cooling, ATC air blow, and spindle internal air purge for thermally stable precision milling.',
      tags: ['FANUC 31i-A', '12,000 RPM', 'BT40 BIG-PLUS', '20-Tool ATC']
    }
  ],

  otherGroups: [
    {
      code: 'GRINDING',
      titleJa: '研削加工設備（円筒・内面・平面）',
      titleEn: 'Precision Grinding Machines',
      descJa: '円筒研削盤・内面研削盤・平面研削盤を保有。焼入れ後やHC硬質クロムめっき後のミクロン仕上げ・鏡面仕上げ（Ra 0.2）に対応。',
      descEn: 'Cylindrical, internal (ID), and surface grinders for post-hardening & hard-chrome mirror finishes (Ra 0.2).'
    },
    {
      code: 'THREADING',
      titleJa: 'ねじ研削・ねじ切り専用設備',
      titleEn: 'Thread Grinding & Thread Cutting',
      descJa: '精密ねじ研削盤・各種ねじ切り盤により、高精度リード・特殊ピッチ・焼入れ鋼や難削材の精密ねじ加工を実現。',
      descEn: 'Dedicated thread grinding and thread cutting machines for tight-pitch, hardened steel & precision lead threads.'
    },
    {
      code: 'CONVENTIONAL',
      titleJa: '汎用旋盤・汎用フライス・穴あけ機',
      titleEn: 'Conventional Lathes & Milling',
      descJa: '試作1個の追加工・専用治具の微調整・小ロット部品の迅速な段取りに即応できる汎用旋盤・フライス・ラジアルボール盤を多数完備。',
      descEn: 'Manual lathes, vertical/horizontal mills, and radial drills for rapid 1-off modifications and fixture adjustments.'
    },
    {
      code: 'WELD & QC',
      titleJa: 'ステンレス溶接・精密測定設備',
      titleEn: 'Stainless Welding & Metrology',
      descJa: 'TIGステンレス溶接設備および三次元測定機・マイクロメータ・シリンダゲージ等の精密検査機器一式を整備。',
      descEn: 'In-house TIG stainless welding stations plus CMM and full precision dimensional inspection instruments.'
    }
  ]
};
