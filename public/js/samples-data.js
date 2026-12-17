/* ==========================================================================
   CẤU HÌNH DANH SÁCH VẬT LIỆU & SẢN PHẨM MẪU (加工実績・製品サンプル)
   --------------------------------------------------------------------------
   HƯỚNG DẪN CHỈNH SỬA NHANH:
   1. Thêm vật liệu mới: thêm 1 dòng vào mảng `materials` bên dưới.
   2. Thêm sản phẩm mới: chép ảnh vào thư mục `images/` (VD: images/skd11-01.jpg)
      rồi copy-paste 1 khối `{ ... }` trong mảng `parts` và sửa thông tin.
   3. Đổi số lượng hiển thị mặc định: sửa `initialVisibleAll` / `initialVisibleMaterial`.
   ========================================================================== */

window.SAMPLES_CONFIG = {
  // Số lượng sản phẩm hiển thị mặc định trước khi bấm "Xem thêm"
  initialVisibleAll: 4,
  initialVisibleMaterial: 3,

  // Danh sách các tab lọc vật liệu (tab "すべて / All" được tự động tạo đầu tiên)
  materials: [
    { id: 'sus', labelJa: 'SUS', labelEn: 'SUS' },
    { id: 's45c', labelJa: 'S45C', labelEn: 'S45C' },
    { id: 'fc250', labelJa: 'FC250', labelEn: 'FC250' },
    { id: 'hc', labelJa: 'HC', labelEn: 'HC' },
    { id: 'aluminum', labelJa: 'アルミ', labelEn: 'Aluminum' },
    { id: 'brass', labelJa: '真鍮', labelEn: 'Brass' }
  ],

  // Danh sách sản phẩm mẫu (trường `material` phải khớp với `id` trong `materials` ở trên)
  parts: [
    // ==================== SUS ====================
    {
      material: 'sus',
      image: 'images/1.jpg',
      badge: 'SUS / ACTUAL',
      titleJa: '精密多穴フランジ・ハウジング部品（実物加工例）',
      titleEn: 'Precision Multi-Hole Flange Housing (Actual Work)',
      materialSpec: 'SUS304',
      methodJa: '複合旋盤＋マシニング精密穴あけ',
      methodEn: 'Mill-Turn + Precision CNC Drilling',
      tolerance: '±0.005 mm',
      sizeJa: 'Ø150 mm クラス',
      sizeEn: 'Ø150 mm class'
    },
    {
      material: 'sus',
      image: 'assets/images/part-sus-housing.jpg',
      badge: 'SUS304',
      titleJa: '半導体装置用 精密バルブハウジング',
      titleEn: 'Semiconductor Precision Valve Housing',
      materialSpec: 'SUS304',
      methodJa: '複合旋盤＋5軸マシニング',
      methodEn: 'Mill-Turn + 5-Axis Milling',
      tolerance: '±0.005 mm (H6)',
      sizeJa: 'Ø85 × 42 mm',
      sizeEn: 'Ø85 × 42 mm'
    },
    {
      material: 'sus',
      image: 'assets/images/part-sus-welded.jpg',
      badge: 'SUS304 / WELD',
      titleJa: 'ステンレス溶接構造 真空チャンバーフレーム',
      titleEn: 'TIG-Welded SUS304 Vacuum Chamber Frame',
      materialSpec: 'SUS304',
      methodJa: 'TIG溶接構造＋溶接後マシニング仕上げ',
      methodEn: 'TIG Welding + Post-Weld CNC Milling',
      tolerance: '±0.015 mm',
      sizeJa: '260 × 180 × 75 mm',
      sizeEn: '260 × 180 × 75 mm'
    },

    // ==================== S45C ====================
    {
      material: 's45c',
      image: 'assets/images/part-steel-flange.jpg',
      badge: 'S45C',
      titleJa: '産業ロボット用 軸受リテーナーフランジ',
      titleEn: 'Robotics Bearing Retainer Flange',
      materialSpec: 'S45C',
      methodJa: 'CNC旋盤・内径研磨・黒染め',
      methodEn: 'CNC Turning + ID Grinding + Black Oxide',
      tolerance: '±0.008 mm (Ra 0.8)',
      sizeJa: 'Ø110 × 28 mm',
      sizeEn: 'Ø110 × 28 mm'
    },
    {
      material: 's45c',
      image: 'assets/images/part-s45c-shaft.jpg',
      badge: 'S45C',
      titleJa: '動力伝達用 精密段付きドライブシャフト',
      titleEn: 'Precision Stepped Drive Shaft with Keyway',
      materialSpec: 'S45C',
      methodJa: 'CNC旋盤・キー溝加工・円筒研削',
      methodEn: 'CNC Turning + Keyway Milling + Cylindrical Grinding',
      tolerance: '±0.005 mm (g6)',
      sizeJa: 'Ø38 × L220 mm',
      sizeEn: 'Ø38 × L220 mm'
    },
    {
      material: 's45c',
      image: 'assets/images/part-s45c-block.jpg',
      badge: 'S45C',
      titleJa: '自動機向け T溝付 精密ガイドブロック',
      titleEn: 'T-Slotted Precision Machine Guide Block',
      materialSpec: 'S45C',
      methodJa: 'マシニング加工・リーマ穴・平面研削',
      methodEn: 'CNC Milling + Reaming + Surface Grinding',
      tolerance: '±0.01 mm',
      sizeJa: '180 × 120 × 65 mm',
      sizeEn: '180 × 120 × 65 mm'
    },

    // ==================== FC250 ====================
    {
      material: 'fc250',
      image: 'images/2.jpg',
      badge: 'FC250 / ACTUAL',
      titleJa: '専用治具製作・異形鋳物ハウジング精密加工（実物加工例）',
      titleEn: 'Custom Jig & Cast Iron Housing Machining (Actual Work)',
      materialSpec: 'FC250 (Cast Iron)',
      methodJa: '自社製専用治具＋精密マシニング',
      methodEn: 'In-House Custom Fixture + Precision Milling',
      tolerance: '±0.008 mm',
      sizeLabelJa: '対応内容',
      sizeLabelEn: 'Scope',
      sizeJa: '治具設計製作〜高精度量産',
      sizeEn: 'Fixture Design to Precision Batch'
    },
    {
      material: 'fc250',
      image: 'assets/images/part-fc250-gearbox.jpg',
      badge: 'FC250',
      titleJa: '減速機・ポンプ用 鋳鉄ギヤボックスハウジング',
      titleEn: 'FC250 Cast Iron Pump / Gearbox Housing',
      materialSpec: 'FC250',
      methodJa: 'マシニング精密ボーリング・端面加工',
      methodEn: 'Precision CNC Boring & Face Milling',
      tolerance: '±0.01 mm (H7)',
      sizeJa: '210 × 165 × 140 mm',
      sizeEn: '210 × 165 × 140 mm'
    },
    {
      material: 'fc250',
      image: 'assets/images/part-fc250-table.jpg',
      badge: 'FC250',
      titleJa: '工作機械用 アリ溝精密スライドテーブル',
      titleEn: 'FC250 Dovetail Precision Slide Table Base',
      materialSpec: 'FC250',
      methodJa: 'アリ溝切削・摺動面精密研削',
      methodEn: 'Dovetail Milling + Slideway Precision Grinding',
      tolerance: '±0.008 mm',
      sizeJa: '240 × 150 × 55 mm',
      sizeEn: '240 × 150 × 55 mm'
    },

    // ==================== HC ====================
    {
      material: 'hc',
      image: 'assets/images/part-hc-rod.jpg',
      badge: 'HC',
      titleJa: '油圧・直動装置用 硬質クロム精密ピストンロッド',
      titleEn: 'HC Hard-Chrome Hydraulic Piston Rods',
      materialSpec: 'HC (Hard Chrome)',
      methodJa: '旋削・硬質クロムめっき・鏡面円筒研削',
      methodEn: 'CNC Turning + Hard Chrome + Mirror Grinding',
      tolerance: '±0.005 mm (Ra 0.2)',
      sizeJa: 'Ø25 × L280 mm',
      sizeEn: 'Ø25 × L280 mm'
    },
    {
      material: 'hc',
      image: 'assets/images/part-hc-roller.jpg',
      badge: 'HC',
      titleJa: 'フィルム搬送用 鏡面ハードクロムロール',
      titleEn: 'Mirror-Finish Hard-Chrome Industrial Feed Roller',
      materialSpec: 'HC (Hard Chrome)',
      methodJa: '複合旋盤・硬質クロムめっき・外径研磨',
      methodEn: 'Mill-Turn + Hard Chrome Plating + OD Grinding',
      tolerance: '±0.005 mm',
      sizeJa: 'Ø80 × L320 mm',
      sizeEn: 'Ø80 × L320 mm'
    },
    {
      material: 'hc',
      image: 'assets/images/part-hc-bushing.jpg',
      badge: 'HC',
      titleJa: '耐摩耗 油溝付 精密ブッシュ・スリーブ',
      titleEn: 'HC High-Hardness Wear Bushings with Oil Grooves',
      materialSpec: 'HC (Hard Chrome)',
      methodJa: '精密旋削・油溝加工・硬質クロム仕上げ',
      methodEn: 'Precision Turning + Oil Grooving + Hard Chrome',
      tolerance: '±0.005 mm',
      sizeJa: 'Ø45 × 52 mm',
      sizeEn: 'Ø45 × 52 mm'
    },

    // ==================== Aluminum ====================
    {
      material: 'aluminum',
      image: 'assets/images/part-al-manifold.jpg',
      badge: 'A5052',
      titleJa: '光学機器向け 多ポートマニホールドブロック',
      titleEn: 'Optical Multi-Port Manifold Block',
      materialSpec: 'A5052',
      methodJa: '5軸マシニング・白アルマイト',
      methodEn: '5-Axis Milling + Clear Anodizing',
      tolerance: '±0.01 mm',
      sizeJa: '140 × 95 × 50 mm',
      sizeEn: '140 × 95 × 50 mm'
    },

    // ==================== Brass ====================
    {
      material: 'brass',
      image: 'assets/images/part-brass-shaft.jpg',
      badge: 'C3604',
      titleJa: '計測機器用 微細段付きシャフト・スリーブ',
      titleEn: 'Metrology Micro-Stepped Shafts & Sleeves',
      materialSpec: 'C3604 (Brass)',
      methodJa: 'スイス型CNC自動旋盤',
      methodEn: 'Swiss-Type CNC Turning',
      tolerance: '±0.005 mm',
      sizeJa: 'Ø12 × L68 mm',
      sizeEn: 'Ø12 × L68 mm'
    }
  ]
};
