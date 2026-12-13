export const BRAND_NAME = 'TWV';
export const BRAND_FULL_NAME = 'tradewaves';

export const TICKER_CASES = [
  {
    asset: 'ASTER',
    tag: 'Early Alpha',
    roi: '+1.018%',
    detail: 'Entry $0.17 → $1.90',
    timeframe: '14 Minggu',
  },
  {
    asset: 'PENDLE',
    tag: 'DeFi Yield',
    roi: '+1.552%',
    detail: 'Entry $0.42 → $6.94',
    timeframe: '8 Bulan',
  },
  {
    asset: 'HYPE',
    tag: 'Perp DEX',
    roi: '+15.000%',
    detail: 'Genesis → $34.20',
    timeframe: 'Cycle Call',
  },
  {
    asset: 'SOL',
    tag: 'L1 Conviction',
    roi: '+1.840%',
    detail: 'Entry $12.50 → $242.50',
    timeframe: '16 Bulan',
  },
  {
    asset: 'SUI',
    tag: 'Swing Setup',
    roi: '+710%',
    detail: 'Entry $0.58 → $4.70',
    timeframe: '5 Bulan',
  },
  {
    asset: 'BTC',
    tag: 'Macro Bottom',
    roi: '+324%',
    detail: 'Entry $21.400 → $90.800',
    timeframe: '22 Bulan',
  },
];

export const MASTERY_PATHS = {
  trading: {
    label: 'Trading Path',
    subtitle: 'Fokus eksekusi jangka pendek–menengah, price action & risk-reward.',
    levels: [
      {
        level: 'Level 1',
        title: 'Market Structure & Orderflow Dasar',
        duration: '6 Video · 1 Kuis',
        status: 'Selesai',
      },
      {
        level: 'Level 2',
        title: 'Liquidity Sweep, FVG & Entry Trigger',
        duration: '9 Video · 2 Kuis',
        status: 'Aktif',
      },
      {
        level: 'Level 3',
        title: 'Position Sizing & Anti-Liquidasi Framework',
        duration: '7 Video · 1 Kuis',
        status: 'Terkunci',
      },
      {
        level: 'Level 4',
        title: 'Live Execution & Trading Journal Audit',
        duration: '5 Studi Kasus',
        status: 'Terkunci',
      },
    ],
  },
  investing: {
    label: 'Investing Path',
    subtitle: 'Fokus akumulasi aset high-conviction, tokenomics & siklus makro.',
    levels: [
      {
        level: 'Level 1',
        title: 'Siklus Likuiditas Global & Bitcoin Halving',
        duration: '5 Video · 1 Kuis',
        status: 'Selesai',
      },
      {
        level: 'Level 2',
        title: 'Bedah Tokenomics, Vesting & FDV Valuation',
        duration: '8 Video · 2 Kuis',
        status: 'Aktif',
      },
      {
        level: 'Level 3',
        title: 'On-Chain Smart Money & Whale Tracking',
        duration: '6 Video · 1 Kuis',
        status: 'Terkunci',
      },
      {
        level: 'Level 4',
        title: 'Portfolio Allocation & Exit Strategy Cycle',
        duration: '4 Blueprint',
        status: 'Terkunci',
      },
    ],
  },
};

export const QUIZ_DATA = {
  module: 'Modul 2.4 · Technical Structure',
  question: 'Pola chart manakah yang mengindikasikan potensi pembalikan arah tren ke atas (bullish reversal) setelah fase downtrend?',
  options: [
    { id: 'A', label: 'Double Top Pattern di area resistance', correct: false },
    { id: 'B', label: 'Higher Low + Break of Structure (BOS) di atas swing high', correct: true },
    { id: 'C', label: 'Bearish Flag dengan volume menurun saat breakdown', correct: false },
    { id: 'D', label: 'Dead Cat Bounce tanpa konfirmasi volume', correct: false },
  ],
  explanation:
    'Tepat! Terbentuknya Higher Low diikuti Break of Structure (BOS) menandakan seller melemah dan buyer mulai mengambil alih kontrol struktur market.',
};

export const CURRICULUM_MODULES = [
  { name: 'Fundamental & Tokenomics', count: '14 Modul' },
  { name: 'Technical Analysis', count: '18 Modul' },
  { name: 'Risk Management', count: '9 Modul' },
  { name: 'Macroeconomics', count: '11 Modul' },
  { name: 'On-Chain Data', count: '12 Modul' },
  { name: 'Orderflow & Liquidity', count: '10 Modul' },
  { name: 'DeFi & Yield Strategy', count: '8 Modul' },
  { name: 'Narrative Rotation', count: '7 Modul' },
  { name: 'Portfolio Rebalancing', count: '6 Modul' },
  { name: 'Trading Psychology', count: '9 Modul' },
];

export const DISCORD_CHANNELS = [
  {
    id: 'analisa-chart',
    name: 'analisa-chart',
    badge: 'LIVE',
    topic: 'Setup teknikal harian BTC, ETH & Altcoin high-momentum dengan invalidasi jelas.',
    messages: [
      {
        author: 'Suli · Lead Strategist',
        role: 'MENTOR',
        time: 'Hari ini 14:20 WIB',
        content:
          'Update $SOL / USDT (4H): Harga baru saja melakukan liquidity sweep di bawah $138.40 dan reclaim EMA-50 dengan lonjakan CVD spot. Area akumulasi valid selama tidak close 4H di bawah invalidasi.',
        setup: {
          pair: 'SOL/USDT · Spot & Swing',
          entry: '$139.20 – $142.00',
          target: '$194.50 (+38.5%)',
          invalidation: '$132.80',
          rr: 'R:R 1 : 4.8',
          multiplier: '+385% Margin Target',
        },
      },
    ],
  },
  {
    id: 'pengumuman',
    name: 'pengumuman',
    badge: 'PIN',
    topic: 'Jadwal Townhall mingguan, rilis laporan riset makro, dan update kurikulum baru.',
    messages: [
      {
        author: 'Tim Riset TRADEW',
        role: 'ADMIN',
        time: 'Hari ini 09:00 WIB',
        content:
          'Laporan Q4 Macro & Liquidity Outlook (32 Halaman PDF) sudah diunggah ke portal member. Malam ini pukul 20:00 WIB kita bedah rotasi sektor AI x DePIN bersama seluruh member.',
        setup: {
          pair: 'Riset Eksklusif #48',
          entry: 'Sektor Fokus: AI, RWA, L1',
          target: '12 Watchlist Utama',
          invalidation: 'Update FOMC Minggu Ini',
          rr: 'Townhall 20:00 WIB',
          multiplier: 'PDF + Video Recap',
        },
      },
    ],
  },
  {
    id: 'live-update',
    name: 'live-update',
    badge: '24/7',
    topic: 'Notifikasi pergerakan whale on-chain, data CPI/FOMC real-time, dan alert funding rate.',
    messages: [
      {
        author: 'On-Chain Sentinel Bot',
        role: 'BOT',
        time: 'Baru saja · 15:02 WIB',
        content:
          'Deteksi akumulasi Smart Money: 3 wallet institusional menarik 420.000 $PENDLE dari CEX ke cold wallet dalam 2 jam terakhir. Netflow exchange turun -18.4%.',
        setup: {
          pair: 'ON-CHAIN ALERT · PENDLE',
          entry: 'Outflow: $2.41M',
          target: 'Exchange Reserve -18.4%',
          invalidation: 'Funding Neutral 0.01%',
          rr: 'Conviction: Tinggi',
          multiplier: 'Whale Accumulation',
        },
      },
    ],
  },
  {
    id: 'diskusi-member',
    name: 'diskusi-member',
    badge: '1.2K',
    topic: 'Ruang diskusi aktif sesama trader, review jurnal trading, dan networking Web3.',
    messages: [
      {
        author: 'Rizky A. · Pro Member',
        role: 'MEMBER',
        time: 'Hari ini 13:45 WIB',
        content:
          'Terima kasih feedback risk-management kemarin bang! Setelah disiplin cut loss 1% per posisi sesuai template Excel TRADEW, winrate bulan ini naik ke 68% tanpa overtrade.',
        setup: {
          pair: 'Journal Audit · Oktober',
          entry: 'Max Risk / Trade: 1.0%',
          target: 'Monthly Return: +24.6%',
          invalidation: 'Max Drawdown: -3.2%',
          rr: 'Profit Factor: 2.94',
          multiplier: '+24.6% Terverifikasi',
        },
      },
    ],
  },
];

export const VERIFIED_CASE_STUDIES = [
  {
    token: 'ASTER',
    category: 'Microcap Alpha',
    entryPrice: '$0.17',
    exitPrice: '$1.90',
    roi: '+1.018%',
    callDate: '12 Jan 2025 · #analisa-chart',
    note: 'Identifikasi akumulasi developer & lonjakan TVL sebelum listing CEX tier-1.',
  },
  {
    token: 'PENDLE',
    category: 'DeFi Narrative',
    entryPrice: '$0.42',
    exitPrice: '$6.94',
    roi: '+1.552%',
    callDate: '04 Nov 2024 · #riset-fundamental',
    note: 'Tesis restaking yield & adopsi LRT yang mendorong fee protokol naik 12x.',
  },
  {
    token: 'SUI',
    category: 'L1 Breakout',
    entryPrice: '$0.58',
    exitPrice: '$4.70',
    roi: '+710%',
    callDate: '19 Agu 2024 · #analisa-chart',
    note: 'Reclaim struktur mingguan disertai migrasi likuiditas USDC native.',
  },
  {
    token: 'ONDO',
    category: 'RWA Leader',
    entryPrice: '$0.24',
    exitPrice: '$1.98',
    roi: '+725%',
    callDate: '28 Feb 2024 · #alpha-watchlist',
    note: 'Katalis institusional BlackRock BUIDL dan ekspansi treasury on-chain.',
  },
];

export const BACKTEST_PORTFOLIOS = [
  {
    name: 'Long-Term Conviction',
    tag: 'CORE WEALTH',
    description: 'Alokasi aset blue-chip & layer-1 dominan untuk pertumbuhan siklus multi-tahun dengan frekuensi rebalancing kuartalan.',
    allocation: '60% BTC · 25% ETH · 15% SOL',
    metrics: [
      { label: 'Backtest Since', value: 'Jan 2019' },
      { label: 'CAGR', value: '+64.8%', positive: true },
      { label: 'Max Drawdown', value: '-31.4%', negative: true },
      { label: 'Sharpe Ratio', value: '1.92', positive: true },
    ],
    curve: 'M 0 46 Q 22 44 38 36 T 74 28 T 110 18 T 145 14 T 180 6',
  },
  {
    name: 'All-Season Barbell',
    tag: 'LOW VOLATILITY',
    description: 'Kombinasi stablecoin yield, Bitcoin, dan hedging volatilitas untuk menjaga kurva ekuitas tetap stabil di market bearish maupun bullish.',
    allocation: '40% Yield · 40% BTC · 20% Gold/RWA',
    metrics: [
      { label: 'Backtest Since', value: 'Jan 2020' },
      { label: 'CAGR', value: '+38.4%', positive: true },
      { label: 'Max Drawdown', value: '-14.2%', negative: true },
      { label: 'Sharpe Ratio', value: '2.41', positive: true },
    ],
    curve: 'M 0 44 Q 30 39 55 34 T 100 26 T 140 19 T 180 12',
  },
  {
    name: 'Momentum Trend',
    tag: 'HIGH ALPHA',
    description: 'Model rotasi sistematis berbasis kekuatan relatif (RS) dan moving average mingguan untuk menangkap aset pemimpin narasi baru.',
    allocation: 'Dynamic Top-5 Narrative Rotation',
    metrics: [
      { label: 'Backtest Since', value: 'Mar 2021' },
      { label: 'CAGR', value: '+91.2%', positive: true },
      { label: 'Max Drawdown', value: '-26.8%', negative: true },
      { label: 'Sharpe Ratio', value: '2.18', positive: true },
    ],
    curve: 'M 0 48 Q 20 46 42 32 T 82 29 T 118 14 T 152 16 T 180 4',
  },
];

export const AI_PROMPTS = [
  {
    id: 'news',
    pill: 'Berita market hari ini',
    userMsg: 'Rangkum berita market crypto paling berdampak hari ini dan sentimen makro.',
    aiResponse:
      'Ringkasan Market Hari Ini (Update 15:00 WIB): ETF Spot Bitcoin mencatat net inflow +$412 Juta selama 3 hari beruntun. Sementara itu, data klaim pengangguran AS lebih lunak dari ekspektasi, menjaga peluang pemangkasan suku bunga tetap terbuka. Sektor AI dan Layer-1 mencatat rotasi volume tertinggi (+28% vs rata-rata 7 hari).',
    highlights: ['BTC Dominance: 56.4%', 'Fear & Greed: 64 (Greed)', 'Top Sector: AI & DeFi'],
  },
  {
    id: 'tech',
    pill: 'Analisa teknikal',
    userMsg: 'Bagaimana struktur teknikal BTC di timeframe 4H dan level kunci minggu ini?',
    aiResponse:
      'Analisa Teknikal BTC/USDT (4H): Harga bertahan di atas support dinamis EMA-50 dan area demand $88.200 – $89.400. Selama struktur Higher Low terjaga, target likuiditas terdekat berada di $94.800. Skenario invalidasi aktif apabila candle 4H close tegas di bawah $87.500.',
    highlights: ['Support Kunci: $88.200', 'Resistance: $94.800', 'Bias: Bullish Terukur'],
  },
  {
    id: 'beginner',
    pill: 'Strategi pemula',
    userMsg: 'Saya baru mulai dengan modal Rp 10 juta, strategi alokasi apa yang paling aman?',
    aiResponse:
      'Framework Pemula TRADEW (Modal Rp 10 Juta): Terapkan aturan 70/20/10 — 70% untuk DCA aset inti (BTC/ETH), 20% cadangan stablecoin untuk buy-the-dip saat koreksi 15–25%, dan maksimal 10% untuk belajar eksekusi swing altcoin dengan batas risiko maksimal 1% dari total modal per transaksi.',
    highlights: ['70% Core Asset', '20% Cash Reserve', 'Max Risk: Rp 100rb/trade'],
  },
];

export const JOB_OPPORTUNITIES_ROW1 = [
  { role: 'On-Chain Research Analyst', company: 'Hyperion Labs', badge: 'Web3 Fund', salary: '$4,500 – $6,500/bln', type: 'Full Remote' },
  { role: 'DeFi Quantitative Trader', company: 'Aether Capital', badge: 'Prop Desk', salary: '$6,000 – $9,500/bln', type: 'Remote + Bonus' },
  { role: 'Community & Growth Lead', company: 'Nebula Protocol', badge: 'Layer-2', salary: '$3,200 – $4,800/bln', type: 'Full Remote' },
  { role: 'Tokenomics Strategist', company: 'Vanguard Ventures', badge: 'VC Advisory', salary: '$5,000 – $7,500/bln', type: 'Remote Global' },
];

export const JOB_OPPORTUNITIES_ROW2 = [
  { role: 'Crypto Market Content Lead', company: 'BlockPulse Media', badge: 'Media', salary: 'Rp 22jt – 35jt/bln', type: 'Hybrid / Remote' },
  { role: 'Junior Smart Contract Auditor', company: 'SentinelSec', badge: 'Security', salary: '$4,000 – $6,800/bln', type: 'Full Remote' },
  { role: 'Institutional OTC Desk Associate', company: 'Meridian Digital', badge: 'Exchange', salary: 'Rp 28jt – 45jt/bln', type: 'Jakarta / Remote' },
  { role: 'Ecosystem BD Manager (SEA)', company: 'Kinetix Chain', badge: 'L1 Foundation', salary: '$4,200 – $6,000/bln', type: 'Full Remote' },
];

export const FOUNDER_TIMELINE = [
  {
    year: '2018 · Usia 19',
    title: 'Memulai Dari Modal Terbatas & Riset Mandiri',
    type: 'milestone',
    metric: 'Modal Awal Rp 8 Juta',
    summary:
      'Mempelajari dasar orderbook, fundamental aset digital, dan mencatat setiap kesalahan transaksi secara manual di spreadsheet.',
    proofTitle: 'Arsip Jurnal Transaksi Pertama (2018)',
    proofTag: 'LOG TERARSIP',
  },
  {
    year: '2019 · Usia 20',
    title: 'Menemukan Keunggulan di Siklus Makro & On-Chain',
    type: 'milestone',
    metric: '+185% YoY',
    summary:
      'Mulai menggabungkan analisis likuiditas bank sentral dengan metrik pergerakan wallet exchange untuk menghindari jebakan retail.',
    proofTitle: 'Sertifikasi & Model Riset Likuiditas v1',
    proofTag: 'DOKUMEN RISET',
  },
  {
    year: '2020–2021 · Usia 21–22',
    title: 'Menangkap Bull Cycle DeFi & Layer-1 Lebih Awal',
    type: 'milestone',
    metric: 'Portofolio Tembus Miliaran',
    summary:
      'Berhasil mengidentifikasi rotasi awal ekosistem DeFi Summer dan Solana di fase akumulasi sebelum masuk arus utama media.',
    proofTitle: 'Snapshot Ekuitas Terverifikasi Q4 2021',
    proofTag: 'AUDITED PNL',
  },
  {
    year: '2022 · Usia 23',
    title: 'Transparansi Setback: Menghadapi Bear Market Brutal',
    type: 'setback',
    metric: '-40% Market Drawdown',
    summary:
      'Mengalami koreksi tajam saat krisis LUNA & FTX. Momen ini melahirkan protokol Risk Management ketat dan sistem hedging All-Season yang kini wajib dipelajari semua member.',
    proofTitle: 'Post-Mortem Drawdown & Aturan Cut-Loss 2022',
    proofTag: 'TRANSPARANSI RISIKO',
  },
  {
    year: '2023 · Usia 24',
    title: 'Recovery Total & Lahirnya Framework Backtest',
    type: 'milestone',
    metric: '+214% Recovery',
    summary:
      'Mengubah pendekatan diskresioner menjadi sistem kuantitatif berbasis data historis, Sharpe Ratio, dan invalidasi struktur yang terukur.',
    proofTitle: 'Laporan Backtest 3 Strategi Inti (2019–2023)',
    proofTag: 'BACKTEST REPORT',
  },
  {
    year: '2024 · Usia 25',
    title: 'Membangun Komunitas & Tim Analis Penuh Waktu',
    type: 'milestone',
    metric: '6.500+ Member Awal',
    summary:
      'Mendirikan TRADEW bersama 4 analis on-chain & makro untuk mendemokratisasi riset kelas institusional bagi investor ritel Indonesia.',
    proofTitle: 'Dokumentasi Jakarta Investor Summit 2024',
    proofTag: 'COMMUNITY EVENT',
  },
  {
    year: '2025–2026 · Usia 26',
    title: 'Ekosistem Terintegrasi dengan AI & Kurikulum Mastery',
    type: 'milestone',
    metric: '12.400+ Member Aktif',
    summary:
      'Meluncurkan TRADEW AI Assistant, jalur belajar bertingkat dengan Quiz Gate, serta jalur karier ke berbagai perusahaan Web3 global.',
    proofTitle: 'Dashboard Ekosistem & Audit Kepuasan Member 4.9/5',
    proofTag: 'LIVE PLATFORM',
  },
];

export const PRICING_DATA = {
  planName: 'TRADEW All-Access Membership',
  badge: 'BATCH AKSES TERBATAS',
  totalBonusValue: 'Rp 59.100.000+',
  actualPrice: 'Rp 2.490.000',
  period: '/ Tahun',
  dailyCost: 'Setara Rp 6.800 / hari — lebih murah dari segelas kopi.',
  features: [
    'Akses Penuh 100+ Video Kurikulum Terstruktur (Trading & Investing Path)',
    'Akses Discord Komunitas Eksklusif 24/7 (#analisa-chart, #live-update, #diskusi-member)',
    'Bonus #1: Arsip Verified Case Studies & Setup Breakdown (Senilai Rp 14.700.000)',
    'Bonus #2: 3 Template Portofolio Backtested & Risk Calculator (Senilai Rp 24.700.000)',
    'Bonus #3: Akses TRADEW AI Assistant 24 Jam Nonstop (Senilai Rp 19.700.000)',
    'Bonus #4: Sesi Konsultasi Live 1-on-1 & Papan Peluang Karier Web3 (Priceless)',
    'Update Riset Makro Mingguan & On-Chain Alert Real-Time',
  ],
};

export const FAQ_ITEMS = [
  {
    q: 'Apa fokus utama di komunitas tradewaves (TWV)?',
    a: 'Di sini kita sama-sama belajar memahami cara kerja market saham dan crypto secara sehat. Fokus utama kami murni pada edukasi, berbagi sudut pandang riset, dan membangun pola pikir yang lebih tenang saat menghadapi market.',
  },
  {
    q: 'Apakah belajar di sini menjanjikan hasil yang instan?',
    a: 'Tentu tidak. Kami percaya perjalanan memahami market butuh waktu, latihan, dan kesabaran. Di komunitas ini, kita saling mengingatkan untuk selalu mendahulukan manajemen risiko dan konsistensi jangka panjang.',
  },
  {
    q: 'Apa saja yang biasa dipelajari dan didiskusikan bersama?',
    a: 'Kita membahas dunia Crypto maupun Saham Indonesia dengan bahasa yang membumi—mulai dari cara membaca struktur harga, memahami kondisi makro, hingga saling berbagi catatan belajar dan evaluasi bersama.',
  },
  {
    q: 'Saya benar-benar pemula dan sibuk bekerja/kuliah, apakah bisa mengikuti?',
    a: 'Tentu bisa. Pembahasannya dirangkai bertahap dan santai agar kamu tetap bisa belajar pelan-pelan di waktu luang, tanpa tekanan dan tetap mengikuti ritme keseharianmu.',
  },
  {
    q: 'Bagaimana suasana belajar di dalam komunitas ini?',
    a: 'Terbuka, ramah, dan saling mendukung. Tidak ada pertanyaan yang terlalu dasar—kita semua di sini sama-sama belajar, bertukar perspektif, dan bertumbuh bareng di satu lingkungan yang positif.',
  },
];
