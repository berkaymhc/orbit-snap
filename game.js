(() => {
  'use strict';

  // --- DOM ---
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const bestLabel = document.getElementById('bestLabel');
  const bestVal = document.getElementById('bestVal');
  const targetBadge = document.getElementById('targetBadge');
  const topSkinBtn = document.getElementById('topSkinBtn');
  const lbBtn = document.getElementById('lbBtn');
  const langBtn = document.getElementById('langBtn');
  const muteBtn = document.getElementById('muteBtn');
  const soundOnIcon = document.getElementById('soundOnIcon');
  const soundOffIcon = document.getElementById('soundOffIcon');

  const scoreDisplay = document.getElementById('scoreDisplay');
  const streakDisplay = document.getElementById('streakDisplay');

  const startPrompt = document.getElementById('startPrompt');
  const miniTag = document.getElementById('miniTag');
  const gameSub = document.getElementById('gameSub');
  const installBtn = document.getElementById('installBtn');
  const iosInstallHint = document.getElementById('iosInstallHint');
  const skinBtn = document.getElementById('skinBtn');
  const tapCta = document.getElementById('tapCta');
  const gameOverOverlay = document.getElementById('gameOverOverlay');
  const newRecordBadge = document.getElementById('newRecordBadge');
  const medalBadge = document.getElementById('medalBadge');
  const deathReasonEl = document.getElementById('deathReason');
  const goScoreLabel = document.getElementById('goScoreLabel');
  const goBestLabel = document.getElementById('goBestLabel');
  const goStreakLabel = document.getElementById('goStreakLabel');
  const finalScore = document.getElementById('finalScore');
  const finalBest = document.getElementById('finalBest');
  const finalStreak = document.getElementById('finalStreak');
  const goInlineLb = document.getElementById('goInlineLb');
  const goNameInput = document.getElementById('goNameInput');
  const goSaveScoreBtn = document.getElementById('goSaveScoreBtn');
  const goSkinBtn = document.getElementById('goSkinBtn');
  const goOpenLbBtn = document.getElementById('goOpenLbBtn');
  const continueAdBtn = document.getElementById('continueAdBtn');
  const shareBtn = document.getElementById('shareBtn');
  const restartBtn = document.getElementById('restartBtn');
  const lbStatus = document.getElementById('lbStatus');
  const instantHint = document.getElementById('instantHint');

  const lbOverlay = document.getElementById('lbOverlay');
  const lbTitle = document.getElementById('lbTitle');
  const lbCloseBtn = document.getElementById('lbCloseBtn');
  const playerNameInput = document.getElementById('playerNameInput');
  const saveNameBtn = document.getElementById('saveNameBtn');
  const lbNameMsg = document.getElementById('lbNameMsg');
  const lbTabToday = document.getElementById('lbTabToday');
  const lbTabAll = document.getElementById('lbTabAll');
  const lbList = document.getElementById('lbList');

  // --- Supabase Online Liderlik Yapılandırması ---
  const SUPABASE_URL = 'https://fzgaqpussxjmnuhumrcp.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ6Z2FxcHVzc3hqbW51aHVtcmNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NzI1MjcsImV4cCI6MjExNDA0ODUyN30.UsI_Reb4acZy_if4jdega5mHYHdMIGQplNS7Gx-55Jg';

  // --- Sabitler & Temalar ---
  const BEST_KEY = 'orbit_snap_best';
  const SKIN_KEY = 'orbit_snap_skin';
  const LANG_KEY = 'orbit_snap_lang';
  const NAME_KEY = 'orbit_snap_player_name';
  const DEVICE_KEY = 'orbit_snap_device_id';
  const PENDING_SCORE_KEY = 'orbit_snap_pending_score';
  const SUBMITTED_BEST_KEY = 'orbit_snap_submitted_best';
  const BEST_META_KEY = 'orbit_snap_best_meta';
  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

  const I18N = {
    tr: {
      best: 'EN İYİ',
      miniTag: 'TEK DOKUNUŞ • OFFLINE',
      sub: 'DOKUN VE FIRLA, YÖRÜNGEDEN YÖRÜNGEYE ATLA',
      tapStart: 'BAŞLAMAK İÇİN DOKUN',
      aimAndTap: 'HİZALA VE DOKUN!',
      score: 'SKOR',
      streak: 'MÜKEMMEL SERİ',
      newRecord: '★ YENİ REKOR! ★',
      challenge: 'MEYDAN OKU',
      copied: 'KOPYALANDI!',
      replay: 'TEKRAR OYNA',
      instantHint: 'Hemen yeniden başlamak için herhangi bir yere dokun',
      target: (n) => `HEDEF: ${n}`,
      targetBeaten: (n) => `HEDEF GEÇİLDİ! (${n})`,
      targetPopup: 'HEDEF GEÇİLDİ!',
      skinBtn: (name, next) => (next ? `SKİN: ${name} (Sonraki: ${next})` : `SKİN: ${name}`),
      newSkin: (name) => `YENİ SKİN: ${name}!`,
      feverStreak: (n) => `ATEŞ SERİSİ x${n}!`,
      perfectStreak: (n) => `MÜKEMMEL x${n}`,
      feverPopup: (pts) => `ATEŞ! +${pts}`,
      perfectPopup: (pts) => `MÜKEMMEL! +${pts}`,
      doubleJump: (pts) => `ÇİFT ATLAYIŞ! +${pts}`,
      closeCall: 'KIL PAYI! +2',
      goldenRing: 'ALTIN HALKA! +3',
      shareTitle: 'ORBIT SNAP Meydan Okuma',
      shareText: (s) => `ORBIT SNAP'te ${s} yaptım! Geçebilir misin?`,
      copyPrompt: 'Linki kopyala:',
      avoidRed: 'KIRMIZIDAN KAÇ!',
      ringShrinking: 'HALKA KÜÇÜLÜYOR! HIZLI ATLA!',
      deathRedArc: 'KIRMIZI YAYA ÇARPTIN!',
      deathShrunk: 'SÜRE DOLDU!',
      deathMissed: 'YÖRÜNGEYİ KAÇIRDIN!',
      lbTitle: '🏆 LİDERLİK TABLOSU',
      lbToday: 'BUGÜN',
      lbAll: 'TÜM ZAMANLAR',
      lbPlaceholder: 'Takma ad (2-14)',
      lbSave: 'KAYDET',
      lbSaved: 'KAYDEDİLDİ',
      lbLoading: 'Yükleniyor...',
      lbEmpty: 'Henüz skor yok. İlk sıraya sen otur!',
      lbOffline: 'Bağlantı yok. Skorun kaydedildi, internet gelince gönderilecek.',
      lbSoon: 'Online liderlik tablosu bağlanıyor...',
      lbNeedName: 'Global tabloya girmek için 🏆 simgesinden takma ad kaydet!',
      lbSent: (s) => `Rekorun global tabloya kaydedildi! (${s})`,
      lbAlreadyBest: (s) => `En iyi skorun tabloda: ${s}`,
      lbQueued: 'Çevrimdışı: bağlantı gelince gönderilecek.',
      lbNameTaken: 'Bu ad zaten alınmış, başka bir ad seç.',
      lbNameSaved: 'Takma ad kaydedildi.',
      lbInvalidName: '2 ile 14 karakter arası bir ad gir.',
      lbQuickAdd: 'TABLOYA EKLE',
      lbQuickPlaceholder: (b) => `Adını yaz (en iyi: ${b})`,
      lbViewBoard: '🏆 Liderlik Tablosunu Gör',
      continueAd: '1 KEZ DEVAM ET (REKLAM)',
      continueErr: 'Reklam yüklenemedi, tekrar dene.',
      installBtn: 'UYGULAMAYI YÜKLE',
      iosHint: 'Alt ortadaki Paylaş butonuna dokun ve "Ana Ekrana Ekle" seç',
      skins: {
        neon: 'NEON',
        bird: 'NEON KUŞ',
        cat: 'SİBER KEDİ',
        gold: 'ALTIN KUYRUK',
        alien: 'UZAYLI',
        ghost: 'HAYALET',
        volt: 'YILDIRIM',
        rage: 'SİNİRLİ KAFA',
        nova: 'SÜPERNOVA',
      },
      medals: {
        legend: 'EFSANE MADALYA',
        diamond: 'ELMAS MADALYA',
        gold: 'ALTIN MADALYA',
        silver: 'GÜMÜŞ MADALYA',
        bronze: 'BRONZ MADALYA',
      },
      queryKey: 'hedef',
    },
    en: {
      best: 'BEST',
      miniTag: 'ONE TAP • OFFLINE',
      sub: 'TAP TO LAUNCH, SNAP FROM ORBIT TO ORBIT',
      tapStart: 'TAP TO START',
      aimAndTap: 'AIM & TAP!',
      score: 'SCORE',
      streak: 'PERFECT STREAK',
      newRecord: '★ NEW RECORD! ★',
      challenge: 'CHALLENGE',
      copied: 'COPIED!',
      replay: 'PLAY AGAIN',
      instantHint: 'Tap anywhere to restart instantly',
      target: (n) => `TARGET: ${n}`,
      targetBeaten: (n) => `TARGET BEATEN! (${n})`,
      targetPopup: 'TARGET BEATEN!',
      skinBtn: (name, next) => (next ? `SKIN: ${name} (Next: ${next})` : `SKIN: ${name}`),
      newSkin: (name) => `NEW SKIN: ${name}!`,
      feverStreak: (n) => `FEVER STREAK x${n}!`,
      perfectStreak: (n) => `PERFECT x${n}`,
      feverPopup: (pts) => `FEVER! +${pts}`,
      perfectPopup: (pts) => `PERFECT! +${pts}`,
      doubleJump: (pts) => `DOUBLE JUMP! +${pts}`,
      closeCall: 'CLOSE CALL! +2',
      goldenRing: 'GOLDEN RING! +3',
      shareTitle: 'ORBIT SNAP Challenge',
      shareText: (s) => `I scored ${s} in ORBIT SNAP! Can you beat it?`,
      copyPrompt: 'Copy link:',
      avoidRed: 'AVOID RED!',
      ringShrinking: 'RING SHRINKING! JUMP FAST!',
      deathRedArc: 'HIT RED ARC!',
      deathShrunk: 'RING COLLAPSED!',
      deathMissed: 'MISSED ORBIT!',
      lbTitle: '🏆 LEADERBOARD',
      lbToday: 'TODAY',
      lbAll: 'ALL TIME',
      lbPlaceholder: 'Nickname (2-14)',
      lbSave: 'SAVE',
      lbSaved: 'SAVED',
      lbLoading: 'Loading...',
      lbEmpty: 'No scores yet. Claim #1!',
      lbOffline: 'Offline. Your score is saved and will sync later.',
      lbSoon: 'Global leaderboard is connecting...',
      lbNeedName: 'Tap 🏆 to set a nickname and join the leaderboard!',
      lbSent: (s) => `New best saved to leaderboard! (${s})`,
      lbAlreadyBest: (s) => `Your best is on the board: ${s}`,
      lbQueued: 'Offline: will submit when back online.',
      lbNameTaken: 'That name is taken, pick another.',
      lbNameSaved: 'Nickname saved.',
      lbInvalidName: 'Enter 2 to 14 characters.',
      lbQuickAdd: 'SUBMIT',
      lbQuickPlaceholder: (b) => `Nickname (best: ${b})`,
      lbViewBoard: '🏆 View Leaderboard',
      continueAd: 'CONTINUE ONCE (AD)',
      continueErr: 'Ad unavailable, try again.',
      installBtn: 'INSTALL APP',
      iosHint: 'Tap Share at the bottom and choose "Add to Home Screen"',
      skins: {
        neon: 'NEON',
        bird: 'NEON BIRD',
        cat: 'CYBER CAT',
        gold: 'GOLD TAIL',
        alien: 'ALIEN',
        ghost: 'GHOST',
        volt: 'VOLT',
        rage: 'RAGE FACE',
        nova: 'SUPERNOVA',
      },
      medals: {
        legend: 'LEGEND MEDAL',
        diamond: 'DIAMOND MEDAL',
        gold: 'GOLD MEDAL',
        silver: 'SILVER MEDAL',
        bronze: 'BRONZE MEDAL',
      },
      queryKey: 'target',
    },
  };

  function detectLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'tr' || saved === 'en') return saved;
    } catch {
      // Yoksay
    }
    const nav = (navigator.language || 'en').toLowerCase();
    return nav.startsWith('tr') ? 'tr' : 'en';
  }

  let lang = detectLang();
  function t() {
    return I18N[lang];
  }

  const SKINS = [
    { id: 'neon', req: 0 },
    { id: 'bird', req: 0 },
    { id: 'cat', req: 10 },
    { id: 'gold', req: 15 },
    { id: 'alien', req: 20 },
    { id: 'ghost', req: 30 },
    { id: 'volt', req: 45 },
    { id: 'rage', req: 50 },
    { id: 'nova', req: 65 },
  ];

  const MASCOT_SKINS = new Set(['bird', 'cat', 'alien', 'rage']);

  const PALETTES = [
    { bgTop: '#060814', bgBot: '#0f1636', primary: '#00f5d4', secondary: '#4cc9f0', ring: '#9b5de5' },
    { bgTop: '#12071e', bgBot: '#210b36', primary: '#ff2a85', secondary: '#ffd166', ring: '#c77dff' },
    { bgTop: '#160a08', bgBot: '#2d120a', primary: '#ffd166', secondary: '#ff6b6b', ring: '#ff9f1c' },
    { bgTop: '#051715', bgBot: '#0a2b26', primary: '#38ef7d', secondary: '#00f5d4', ring: '#4cc9f0' },
    { bgTop: '#120d04', bgBot: '#291c05', primary: '#ffd166', secondary: '#ffffff', ring: '#ff9f1c' },
  ];

  // --- Ses Motoru ---
  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    canPlay() {
      return !this.muted && this.ctx && this.ctx.state === 'running';
    }

    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }

    playTone({ type = 'triangle', start = 440, end = null, dur = 0.14, gain = 0.14, delay = 0 }) {
      if (!this.canPlay()) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(start, now);
      if (end !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(25, end), now + dur);
      }
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gain, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    playLaunch() {
      this.playTone({ type: 'sine', start: 290, end: 580, dur: 0.12, gain: 0.11 });
    }

    playSnap(perfect, streak) {
      const idx = Math.min(PENTATONIC.length - 1, Math.max(0, streak));
      const base = PENTATONIC[idx];
      if (perfect) {
        this.playTone({ type: 'triangle', start: base, end: base * 1.03, dur: 0.22, gain: 0.16 });
        this.playTone({ type: 'sine', start: base * 1.5, dur: 0.18, gain: 0.09, delay: 0.03 });
        this.playTone({ type: 'sine', start: base * 2, dur: 0.15, gain: 0.06, delay: 0.06 });
      } else {
        this.playTone({ type: 'triangle', start: base * 0.85, end: base, dur: 0.14, gain: 0.12 });
      }
    }

    playStar() {
      [880, 1174.66, 1567.98].forEach((f, i) => {
        this.playTone({ type: 'sine', start: f, dur: 0.16, gain: 0.09, delay: i * 0.035 });
      });
    }

    playFail() {
      this.playTone({ type: 'sawtooth', start: 200, end: 48, dur: 0.42, gain: 0.18 });
      this.playTone({ type: 'triangle', start: 130, end: 40, dur: 0.5, gain: 0.15, delay: 0.06 });
    }
  }

  const audio = new AudioEngine();

  // --- Yardımcılar ---
  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function angleDiff(a, b) {
    let d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function vibrate(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch {
      // Yoksay
    }
  }

  function loadBest() {
    try {
      const v = parseInt(localStorage.getItem(BEST_KEY) || '0', 10);
      return Number.isFinite(v) && v > 0 ? v : 0;
    } catch {
      return 0;
    }
  }

  function saveBest(v) {
    try {
      localStorage.setItem(BEST_KEY, String(Math.floor(v)));
    } catch {
      // Yoksay
    }
  }

  function loadSkin() {
    try {
      return localStorage.getItem(SKIN_KEY) || 'neon';
    } catch {
      return 'neon';
    }
  }

  function saveSkin(id) {
    try {
      localStorage.setItem(SKIN_KEY, id);
    } catch {
      // Yoksay
    }
  }

  // --- CrazyGames SDK v3 (Opsiyonel: sadece CrazyGames üzerinde aktif olur) ---
  let cgSdk = null;
  let cgReady = false;
  let cgPlaying = false;
  let usedContinue = false;

  async function initCrazyGames() {
    try {
      if (!window.CrazyGames || !window.CrazyGames.SDK) return;
      await window.CrazyGames.SDK.init();
      const env = window.CrazyGames.SDK.environment;
      if (env && env !== 'disabled') {
        cgSdk = window.CrazyGames.SDK;
        cgReady = true;

        // CrazyGames inceleme şartı: kullanıcı açıkça dil seçmediyse varsayılan İngilizce aç
        let savedLang = null;
        try {
          savedLang = localStorage.getItem(LANG_KEY);
        } catch {
          savedLang = null;
        }
        if (savedLang !== 'tr' && savedLang !== 'en') {
          lang = 'en';
          applyLanguage();
        }

        // CrazyGames host mute ayarını senkronize et
        const applyCgSettings = (settings) => {
          if (settings && typeof settings.muteAudio === 'boolean') {
            audio.muted = settings.muteAudio;
            updateSoundIcons();
          }
        };
        if (cgSdk.game && cgSdk.game.settings) {
          applyCgSettings(cgSdk.game.settings);
        }
        if (cgSdk.game && typeof cgSdk.game.addSettingsChangeListener === 'function') {
          cgSdk.game.addSettingsChangeListener(applyCgSettings);
        }
      }
    } catch {
      cgReady = false;
      cgSdk = null;
    }
  }

  function cgGameplayStart() {
    if (!cgReady || cgPlaying) return;
    cgPlaying = true;
    try {
      cgSdk.game.gameplayStart();
    } catch {
      // Yoksay
    }
  }

  function cgGameplayStop() {
    if (!cgReady || !cgPlaying) return;
    cgPlaying = false;
    try {
      cgSdk.game.gameplayStop();
    } catch {
      // Yoksay
    }
  }

  function cgHappytime() {
    if (!cgReady) return;
    try {
      cgSdk.game.happytime();
    } catch {
      // Yoksay
    }
  }

  function trackEvent(name, params = {}) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', name, params);
      }
    } catch {
      // Analitik engellense de oyun akmaya devam etsin
    }
  }

  function getMedal(val) {
    const m = t().medals;
    if (val >= 100) return { label: m.legend, cls: 'medal-legend' };
    if (val >= 60) return { label: m.diamond, cls: 'medal-diamond' };
    if (val >= 40) return { label: m.gold, cls: 'medal-gold' };
    if (val >= 25) return { label: m.silver, cls: 'medal-silver' };
    if (val >= 10) return { label: m.bronze, cls: 'medal-bronze' };
    return null;
  }

  function isLeaderboardReady() {
    return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
  }

  function loadPlayerName() {
    try {
      return (localStorage.getItem(NAME_KEY) || '').trim();
    } catch {
      return '';
    }
  }

  function savePlayerName(name) {
    try {
      localStorage.setItem(NAME_KEY, name);
    } catch {
      // Yoksay
    }
  }

  function loadOrCreateDeviceId() {
    try {
      let id = localStorage.getItem(DEVICE_KEY);
      if (!id || id.length < 8) {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') {
          id = window.crypto.randomUUID();
        } else {
          id = `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
        }
        localStorage.setItem(DEVICE_KEY, id);
      }
      return id;
    } catch {
      return `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    }
  }

  function getPendingScore() {
    try {
      const raw = localStorage.getItem(PENDING_SCORE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setPendingScore(payload) {
    try {
      if (payload) localStorage.setItem(PENDING_SCORE_KEY, JSON.stringify(payload));
      else localStorage.removeItem(PENDING_SCORE_KEY);
    } catch {
      // Yoksay
    }
  }

  function loadSubmittedBest() {
    try {
      const v = parseInt(localStorage.getItem(SUBMITTED_BEST_KEY) || '0', 10);
      return Number.isFinite(v) && v > 0 ? v : 0;
    } catch {
      return 0;
    }
  }

  function saveSubmittedBest(v) {
    try {
      localStorage.setItem(SUBMITTED_BEST_KEY, String(Math.floor(v)));
    } catch {
      // Yoksay
    }
  }

  function loadBestRunMeta() {
    try {
      const raw = localStorage.getItem(BEST_META_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Yoksay
    }
    return null;
  }

  function saveBestRunMeta(meta) {
    try {
      localStorage.setItem(BEST_META_KEY, JSON.stringify(meta));
    } catch {
      // Yoksay
    }
  }

  // RFC 1321 pure-JS MD5 (Postgres md5() ile birebir aynı çıktı)
  function md5(str) {
    const bytes = new TextEncoder().encode(str);
    const n = bytes.length;
    const words = [];
    for (let i = 0; i < n; i++) {
      words[i >> 2] = (words[i >> 2] || 0) | (bytes[i] << ((i % 4) * 8));
    }
    words[n >> 2] = (words[n >> 2] || 0) | (0x80 << ((n % 4) * 8));
    const bitLen = n * 8;
    const totalWords = (((n + 8) >> 6) + 1) * 16;
    while (words.length < totalWords) words.push(0);
    words[totalWords - 2] = bitLen >>> 0;
    words[totalWords - 1] = Math.floor(bitLen / 0x100000000);

    const rot = (x, c) => (x << c) | (x >>> (32 - c));
    const add = (x, y) => (x + y) >>> 0;
    const s = [
      7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
    ];
    const k = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);

    let a0 = 0x67452301;
    let b0 = 0xefcdab89;
    let c0 = 0x98badcfe;
    let d0 = 0x10325476;

    for (let off = 0; off < totalWords; off += 16) {
      let a = a0, b = b0, c = c0, d = d0;
      for (let i = 0; i < 64; i++) {
        let f, g;
        if (i < 16) {
          f = (b & c) | (~b & d);
          g = i;
        } else if (i < 32) {
          f = (d & b) | (~d & c);
          g = (5 * i + 1) % 16;
        } else if (i < 48) {
          f = b ^ c ^ d;
          g = (3 * i + 5) % 16;
        } else {
          f = c ^ (b | ~d);
          g = (7 * i) % 16;
        }
        f = add(add(f >>> 0, a), add(k[i], words[off + g] >>> 0));
        a = d;
        d = c;
        c = b;
        b = add(b, rot(f, s[i]));
      }
      a0 = add(a0, a);
      b0 = add(b0, b);
      c0 = add(c0, c);
      d0 = add(d0, d);
    }

    const toHex = (num) => {
      let out = '';
      for (let i = 0; i < 4; i++) {
        out += ((num >>> (i * 8)) & 0xff).toString(16).padStart(2, '0');
      }
      return out;
    };
    return toHex(a0) + toHex(b0) + toHex(c0) + toHex(d0);
  }

  function makeRunMeta(val) {
    const cleanScore = Math.min(250, Math.floor(val));
    const saved = loadBestRunMeta();
    if (saved && saved.score === cleanScore && saved.jumps >= Math.ceil(cleanScore / 9)) {
      return {
        jumps: Math.floor(saved.jumps),
        durationMs: Math.max(Math.floor(saved.jumps) * 430, Math.floor(saved.durationMs || 0)),
      };
    }
    if (cleanScore === score && runJumps >= Math.ceil(cleanScore / 9)) {
      const dur = Math.max(runJumps * 430, Math.floor(performance.now() - runStartMs));
      return { jumps: runJumps, durationMs: dur };
    }
    // Eski yerel rekoru ilk kez kaydeden oyuncular için tutarlı koşu özeti
    const estJumps = Math.max(Math.ceil(cleanScore / 2), 1);
    return { jumps: estJumps, durationMs: estJumps * 850 };
  }

  async function postScoreRow(payload) {
    const jumps = Math.floor(payload.jumps || 1);
    const durationMs = Math.floor(payload.duration_ms || jumps * 850);
    const sig = md5(`${deviceId}:${payload.score}:${jumps}:${durationMs}:osnap9x7k`);
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_player_score`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        p_device_id: deviceId,
        p_player_name: payload.player_name,
        p_score: payload.score,
        p_skin: payload.skin,
        p_max_streak: payload.max_streak,
        p_jumps: jumps,
        p_duration_ms: durationMs,
        p_sig: sig,
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  }

  async function isNameTakenByOther(name) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/check_name_available`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        p_device_id: deviceId,
        p_player_name: name,
      }),
    });
    if (!res.ok) return false;
    const available = await res.json();
    return available === false;
  }

  async function submitScore(val, streakVal = maxStreak, silent = false) {
    const d = t();
    if (!val || val <= 0) return { status: 'skip' };
    if (!isLeaderboardReady()) {
      if (!silent) lbStatus.textContent = d.lbSoon;
      return { status: 'not_ready' };
    }
    if (!playerName || playerName.length < 2) {
      if (!silent) lbStatus.textContent = d.lbNeedName;
      return { status: 'no_name' };
    }
    const cleanVal = Math.min(250, Math.floor(val));
    if (cleanVal <= submittedBest) {
      if (!silent) lbStatus.textContent = d.lbAlreadyBest(submittedBest);
      return { status: 'already_best' };
    }
    const meta = makeRunMeta(cleanVal);
    const payload = {
      player_name: playerName.slice(0, 14),
      score: cleanVal,
      skin: getSkinObj().id,
      max_streak: Math.max(0, Math.floor(streakVal)),
      jumps: meta.jumps,
      duration_ms: meta.durationMs,
    };
    try {
      const result = await postScoreRow(payload);
      if (result && result.status === 'name_taken') {
        if (!silent) lbStatus.textContent = d.lbNameTaken;
        return result;
      }
      if (result && result.status === 'ok') {
        submittedBest = Math.max(cleanVal, Number(result.score) || cleanVal);
        saveSubmittedBest(submittedBest);
        setPendingScore(null);
        if (!silent) lbStatus.textContent = d.lbSent(submittedBest);
        trackEvent('score_submit', { score: submittedBest, lang });
      }
      return result || { status: 'ok' };
    } catch {
      const prev = getPendingScore();
      if (!prev || payload.score > prev.score) {
        setPendingScore(payload);
      }
      if (!silent) lbStatus.textContent = d.lbQueued;
      return { status: 'queued' };
    }
  }

  async function flushPendingScore() {
    if (!isLeaderboardReady() || !playerName || playerName.length < 2) return;
    const pending = getPendingScore();
    if (!pending) return;
    if (pending.score <= submittedBest) {
      setPendingScore(null);
      return;
    }
    try {
      const result = await postScoreRow({ ...pending, player_name: playerName.slice(0, 14) });
      if (result && result.status === 'ok') {
        submittedBest = Math.max(pending.score, Number(result.score) || pending.score);
        saveSubmittedBest(submittedBest);
        setPendingScore(null);
      } else if (result && result.status === 'name_taken') {
        setPendingScore(null);
      }
    } catch {
      // Hala çevrimdışı
    }
  }

  async function fetchLeaderboard(period = lbPeriod) {
    const d = t();
    lbPeriod = period;
    lbTabToday.classList.toggle('active', period === 'today');
    lbTabToday.setAttribute('aria-selected', String(period === 'today'));
    lbTabAll.classList.toggle('active', period === 'all');
    lbTabAll.setAttribute('aria-selected', String(period === 'all'));

    if (!isLeaderboardReady()) {
      lbList.innerHTML = `<div class="lb-empty">${d.lbSoon}</div>`;
      return;
    }
    lbList.innerHTML = `<div class="lb-empty">${d.lbLoading}</div>`;
    try {
      let query = `${SUPABASE_URL}/rest/v1/scores?select=player_name,score,skin,created_at&order=score.desc,created_at.asc&limit=60`;
      if (period === 'today') {
        const start = new Date();
        start.setHours(0, 0, 0, 0);
        query += `&created_at=gte.${encodeURIComponent(start.toISOString())}`;
      }
      const res = await fetch(query, {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawRows = await res.json();
      const seen = new Set();
      const rows = [];
      for (const row of rawRows || []) {
        const key = (row.player_name || '').trim().toLowerCase();
        if (!key || seen.has(key)) continue;
        seen.add(key);
        rows.push(row);
        if (rows.length >= 15) break;
      }
      if (rows.length === 0) {
        lbList.innerHTML = `<div class="lb-empty">${d.lbEmpty}</div>`;
        return;
      }
      lbList.innerHTML = '';
      rows.forEach((row, idx) => {
        const el = document.createElement('div');
        const isMe = playerName && row.player_name.toLowerCase() === playerName.toLowerCase();
        el.className = `lb-row${idx < 3 ? ` top-${idx + 1}` : ''}${isMe ? ' me' : ''}`;

        const rankSpan = document.createElement('span');
        rankSpan.className = 'lb-rank';
        rankSpan.textContent = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'lb-name';
        nameSpan.textContent = row.player_name;

        const scoreSpan = document.createElement('span');
        scoreSpan.className = 'lb-score';
        scoreSpan.textContent = String(row.score);

        el.append(rankSpan, nameSpan, scoreSpan);
        lbList.appendChild(el);
      });
    } catch {
      lbList.innerHTML = `<div class="lb-empty">${d.lbOffline}</div>`;
    }
  }

  async function syncBestFromServer() {
    if (!isLeaderboardReady()) return;
    try {
      const headers = {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      };
      let row = null;
      const byDev = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_my_score`, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_device_id: deviceId }),
      });
      if (byDev.ok) {
        row = await byDev.json();
      }
      if (!row && playerName && playerName.length >= 2) {
        const byName = await fetch(
          `${SUPABASE_URL}/rest/v1/scores?select=player_name,score&player_name=ilike.${encodeURIComponent(playerName)}&limit=1`,
          { headers }
        );
        if (byName.ok) {
          const rows = await byName.json();
          if (Array.isArray(rows) && rows.length > 0) row = rows[0];
        }
      }
      if (row && typeof row.score === 'number') {
        const serverScore = Number(row.score) || 0;
        if (serverScore > best) {
          best = serverScore;
          saveBest(best);
          bestVal.textContent = String(best);
          for (const s of SKINS) {
            if (best >= s.req) unlockedNotified.add(s.id);
          }
          updateSkinButton();
        }
        if (serverScore > submittedBest) {
          submittedBest = serverScore;
          saveSubmittedBest(submittedBest);
        }
      }
    } catch {
      // Çevrimdışıysa yerel skorla devam et
    }
  }

  function openLeaderboard() {
    cgGameplayStop();
    lbOpen = true;
    lbNameMsg.textContent = '';
    lbNameMsg.classList.remove('ok');
    playerNameInput.value = playerName;
    lbOverlay.classList.remove('hidden');
    fetchLeaderboard(lbPeriod);
  }

  function closeLeaderboard() {
    lbOpen = false;
    lbOverlay.classList.add('hidden');
  }

  function applyLanguage() {
    const d = t();
    document.documentElement.lang = lang;
    langBtn.textContent = lang.toUpperCase();
    bestLabel.textContent = d.best;
    miniTag.textContent = d.miniTag;
    gameSub.textContent = d.sub;
    tapCta.textContent = d.tapStart;
    goScoreLabel.textContent = d.score;
    goBestLabel.textContent = d.best;
    goStreakLabel.textContent = d.streak;
    newRecordBadge.textContent = d.newRecord;
    shareBtn.textContent = d.challenge;
    restartBtn.textContent = d.replay;
    goSaveScoreBtn.textContent = d.lbQuickAdd;
    goOpenLbBtn.textContent = d.lbViewBoard;
    continueAdBtn.textContent = d.continueAd;
    installBtn.textContent = d.installBtn;
    iosInstallHint.textContent = d.iosHint;
    goNameInput.placeholder = d.lbQuickPlaceholder(best);
    instantHint.textContent = d.instantHint;
    lbTitle.textContent = d.lbTitle;
    lbTabToday.textContent = d.lbToday;
    lbTabAll.textContent = d.lbAll;
    playerNameInput.placeholder = d.lbPlaceholder;
    saveNameBtn.textContent = d.lbSave;
    updateSkinButton();
    updateTargetHud();
    if (state === 'gameover') {
      const medal = getMedal(score);
      if (medal) {
        medalBadge.textContent = medal.label;
      }
    }
    if (streak >= 2) {
      streakDisplay.textContent = feverMode ? d.feverStreak(streak) : d.perfectStreak(streak);
    }
  }

  // --- Oyun Değişkenleri ---
  let width = 400;
  let height = 760;
  let dpr = 1;

  let state = 'start'; // 'start' | 'orbit' | 'fly' | 'dying' | 'gameover'
  let deathTimer = 0;
  let deathImpact = null; // { x, y, reasonKey }
  let score = 0;
  let best = loadBest();
  let startBest = best;
  let runJumps = 0;
  let runStartMs = performance.now();
  let selectedSkin = loadSkin();
  const deviceId = loadOrCreateDeviceId();
  let playerName = loadPlayerName();
  let submittedBest = loadSubmittedBest();
  let lbOpen = false;
  let lbPeriod = 'today';
  let shownRedTip = false;
  let shownShrinkTip = false;
  let unlockedNotified = new Set(SKINS.filter((s) => best >= s.req).map((s) => s.id));
  let streak = 0;
  let maxStreak = 0;
  let ringIndex = 0;
  let canRestartAt = 0;

  let challengeTarget = 0;
  let challengeBeaten = false;

  let camY = 0;
  let targetCamY = 0;
  let shakeMag = 0;
  let hitStop = 0;
  let flashAlpha = 0;
  let flashColor = '#ffffff';
  let feverMode = false;

  let rings = [];
  let currentRing = null;
  let nextRing = null;
  let stars = []; // Toplanabilir altın yıldızlar
  let bgStars = []; // Arka plan paralaks yıldızları
  let particles = [];
  let shockwaves = [];
  let popups = [];

  const orb = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    r: 10,
    angle: -Math.PI * 0.5,
    minDistToNext: Infinity,
    flyTime: 0,
    trail: [],
  };

  function getPalette() {
    const idx = Math.floor(score / 10) % PALETTES.length;
    return PALETTES[idx];
  }

  function resize() {
    const oldWidth = width;
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.round(rect.width || window.innerWidth || 400);
    const cssH = Math.round(rect.height || window.innerHeight || 760);
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssW * nextDpr);
    const targetH = Math.round(cssH * nextDpr);

    dpr = nextDpr;
    width = cssW;
    height = cssH;

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Mobil adres çubuğu veya yön değişiminde sahneyi yatayda ortada tut
    if (oldWidth > 0 && oldWidth !== width && rings.length > 0) {
      const shiftX = (width - oldWidth) * 0.5;
      for (const r of rings) {
        r.baseX += shiftX;
        r.x += shiftX;
      }
      for (const st of stars) {
        st.x += shiftX;
      }
      orb.x += shiftX;
      for (const pt of orb.trail) {
        pt.x += shiftX;
      }
      if (deathImpact) deathImpact.x += shiftX;
      if (currentRing) {
        targetCamY = currentRing.y - height * 0.72;
        camY = targetCamY;
      }
    }

    initBgStars();
  }

  function initBgStars() {
    bgStars = [];
    const count = Math.min(90, Math.floor((width * height) / 5600));
    for (let i = 0; i < count; i++) {
      bgStars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(0.8, 2.2),
        speed: rand(0.12, 0.45),
        alpha: rand(0.22, 0.78),
        twinkle: rand(0, Math.PI * 2),
      });
    }
  }

  // --- Efektler ---
  function addShake(amount) {
    shakeMag = Math.min(20, Math.max(shakeMag, amount));
  }

  function addFlash(color, alpha = 0.2) {
    flashColor = color;
    flashAlpha = Math.max(flashAlpha, alpha);
  }

  function spawnParticles(x, y, color, count, minS = 50, maxS = 240, size = 3.2) {
    if (particles.length > 260) particles.splice(0, particles.length - 220);
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const s = rand(minS, maxS);
      particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        r: rand(size * 0.5, size * 1.2),
        color,
        life: 1,
        decay: rand(1.6, 3.0),
      });
    }
  }

  function spawnShockwave(x, y, color, maxR = 110, lineW = 4) {
    shockwaves.push({ x, y, r: 10, maxR, color, lineW, life: 1 });
  }

  function spawnPopup(x, y, text, color, scale = 1) {
    popups.push({ x, y, vy: -52, text, color, scale, life: 1 });
  }

  // --- Yörünge Üretici ---
  function createRing(prevRing, index) {
    const playW = Math.min(width, 460);
    const centerOffset = width * 0.5;
    const minX = centerOffset - playW * 0.5 + 72;
    const maxX = centerOffset + playW * 0.5 - 72;

    if (!prevRing) {
      return {
        index: 0,
        baseX: centerOffset,
        x: centerOffset,
        y: 0,
        r: 56,
        baseR: 56,
        dir: 1,
        angSpeed: 2.35,
        moveAmp: 0,
        moveSpeed: 0,
        movePhase: 0,
        hazardArc: null, // { angle, halfSpan, rotSpeed }
        shrinkable: false,
        stayTime: 0,
        maxStay: 4.0,
        captured: true,
        pulse: 0,
      };
    }

    const gapY = clamp(height * 0.34, 210, 290);
    const r = Math.max(38, 56 - Math.min(18, index * 0.45));
    let baseX;
    // Yatay mesafe: ekran sınırları içinde ve her zaman ulaşılabilir
    const minShift = Math.min(130, (maxX - minX) * 0.38);
    if (index === 1) {
      baseX = clamp(prevRing.baseX + (Math.random() < 0.5 ? -80 : 80), minX, maxX);
    } else {
      for (let t = 0; t < 15; t++) {
        baseX = rand(minX, maxX);
        if (Math.abs(baseX - prevRing.baseX) >= minShift * 0.45) break;
      }
    }

    const dir = prevRing.dir * -1;
    const angSpeed = 2.35 + Math.min(2.15, index * 0.048);

    // 8+ Hareketli yörünge
    let moveAmp = 0;
    let moveSpeed = 0;
    if (index >= 8 && Math.random() < clamp(0.28 + index * 0.008, 0.28, 0.65)) {
      moveAmp = Math.min(48, (maxX - minX) * 0.2);
      moveSpeed = rand(1.1, 1.8) + Math.min(0.8, index * 0.015);
    }

    // 14+ Kırmızı kalkan yayı
    let hazardArc = null;
    if (index >= 14 && Math.random() < clamp(0.32 + (index - 14) * 0.012, 0.32, 0.7)) {
      hazardArc = {
        angle: rand(0, Math.PI * 2),
        halfSpan: clamp(0.45 + index * 0.004, 0.45, 0.68),
        rotSpeed: rand(0.55, 1.15) * (Math.random() < 0.5 ? 1 : -1),
      };
    }

    // 20+ Daralan halka
    const shrinkable = index >= 20 && Math.random() < 0.38;

    // 10+ Nadir Altın Halka (%12 şans)
    const isGolden = index >= 10 && Math.random() < 0.12;

    const ring = {
      index,
      baseX,
      x: baseX,
      y: prevRing.y - gapY,
      r,
      baseR: r,
      dir,
      angSpeed,
      moveAmp,
      moveSpeed,
      movePhase: rand(0, Math.PI * 2),
      hazardArc,
      shrinkable,
      isGolden,
      stayTime: 0,
      maxStay: Math.max(2.9, 4.0 - index * 0.012),
      captured: false,
      pulse: 0,
    };

    // 5+ Bonus altın yıldız (iki yörünge arasında ideal çizgide)
    if (index >= 5 && Math.random() < 0.52) {
      const t = rand(0.36, 0.64);
      stars.push({
        x: prevRing.x + (ring.x - prevRing.x) * t + rand(-18, 18),
        y: prevRing.y + (ring.y - prevRing.y) * t,
        r: 10,
        pulse: rand(0, Math.PI * 2),
        collected: false,
      });
    }

    return ring;
  }

  // --- UI Güncellemeleri ---
  function updateSoundIcons() {
    soundOnIcon.classList.toggle('hidden', audio.muted);
    soundOffIcon.classList.toggle('hidden', !audio.muted);
    muteBtn.setAttribute('aria-pressed', String(audio.muted));
  }

  function getSkinObj() {
    let found = SKINS.find((s) => s.id === selectedSkin && best >= s.req);
    if (!found) {
      found = SKINS[0];
      selectedSkin = 'neon';
    }
    return found;
  }

  function updateSkinButton() {
    const cur = getSkinObj();
    const curName = t().skins[cur.id];
    const nextLocked = SKINS.find((s) => best < s.req);
    const label = t().skinBtn(curName, nextLocked ? nextLocked.req : null);
    skinBtn.textContent = label;
    goSkinBtn.textContent = label;
    topSkinBtn.title = curName;
  }

  function cycleSkin(showPopup = false) {
    const unlocked = SKINS.filter((s) => best >= s.req);
    if (unlocked.length <= 1) return;
    const idx = unlocked.findIndex((s) => s.id === selectedSkin);
    const next = unlocked[(idx + 1) % unlocked.length];
    selectedSkin = next.id;
    saveSkin(selectedSkin);
    updateSkinButton();
    audio.playStar();
    vibrate(10);
    if (showPopup && state !== 'gameover' && state !== 'dying') {
      spawnPopup(
        clamp(orb.x, 90, width - 90),
        clamp(orb.y - 34, camY + 90, camY + height - 60),
        t().skins[selectedSkin],
        '#ffd166',
        1.05
      );
    }
  }

  function updateTargetHud() {
    if (challengeTarget <= 0) {
      targetBadge.classList.add('hidden');
      return;
    }
    targetBadge.classList.remove('hidden');
    if (challengeBeaten) {
      targetBadge.textContent = t().targetBeaten(challengeTarget);
      targetBadge.classList.add('beaten');
    } else {
      targetBadge.textContent = t().target(challengeTarget);
      targetBadge.classList.remove('beaten');
    }
  }

  function bumpScoreUi() {
    const d = t();
    scoreDisplay.textContent = String(score);
    scoreDisplay.classList.remove('bump');
    void scoreDisplay.offsetWidth;
    scoreDisplay.classList.add('bump');
    setTimeout(() => scoreDisplay.classList.remove('bump'), 120);

    if (streak >= 2) {
      streakDisplay.textContent = feverMode ? d.feverStreak(streak) : d.perfectStreak(streak);
      streakDisplay.classList.remove('hidden');
    } else {
      streakDisplay.classList.add('hidden');
    }

    if (score > best) {
      best = score;
      bestVal.textContent = String(best);
      // Yeni skin açıldı mı?
      for (const s of SKINS) {
        if (best >= s.req && !unlockedNotified.has(s.id)) {
          unlockedNotified.add(s.id);
          audio.playStar();
          vibrate([20, 15, 30]);
          spawnPopup(width * 0.5, height * 0.2, d.newSkin(d.skins[s.id]), '#ffd166', 1.25);
          updateSkinButton();
          cgHappytime();
          trackEvent('skin_unlock', { skin: s.id, score });
        }
      }
    }

    if (challengeTarget > 0 && !challengeBeaten && score > challengeTarget) {
      challengeBeaten = true;
      audio.playStar();
      vibrate([20, 15, 30]);
      spawnPopup(width * 0.5, height * 0.25, d.targetPopup, '#38ef7d', 1.25);
      updateTargetHud();
    }
  }

  // --- Oyun Başlat / Sıfırla ---
  function resetRun(launchImmediately = false) {
    score = 0;
    startBest = best;
    runJumps = 0;
    runStartMs = performance.now();
    streak = 0;
    maxStreak = 0;
    ringIndex = 0;
    feverMode = false;
    challengeBeaten = false;
    shakeMag = 0;
    hitStop = 0;
    flashAlpha = 0;
    deathTimer = 0;
    deathImpact = null;
    usedContinue = false;
    continueAdBtn.classList.add('hidden');
    deathReasonEl.classList.add('hidden');
    particles = [];
    shockwaves = [];
    popups = [];
    stars = [];
    rings = [];

    currentRing = createRing(null, 0);
    ringIndex = 1;
    nextRing = createRing(currentRing, ringIndex);
    rings.push(currentRing, nextRing);
    const previewRing = createRing(nextRing, ++ringIndex);
    rings.push(previewRing);

    camY = currentRing.y - height * 0.72;
    targetCamY = camY;

    // Orb'u başlangıçta nextRing'e doğru güzel bir açıda tut
    const aimToNext = Math.atan2(nextRing.y - currentRing.y, nextRing.x - currentRing.x);
    // Tanjant açısı (dir=1 için): aim = angle + PI/2 -> angle = aim - PI/2
    orb.angle = aimToNext - Math.PI * 0.5 - 0.8;
    orb.x = currentRing.x + Math.cos(orb.angle) * currentRing.r;
    orb.y = currentRing.y + Math.sin(orb.angle) * currentRing.r;
    orb.vx = 0;
    orb.vy = 0;
    orb.trail = [];
    orb.minDistToNext = Infinity;
    orb.flyTime = 0;

    scoreDisplay.textContent = '0';
    streakDisplay.classList.add('hidden');
    bestVal.textContent = String(best);
    updateTargetHud();

    gameOverOverlay.classList.add('hidden');
    lbStatus.textContent = '';
    shownRedTip = false;
    shownShrinkTip = false;
    shareBtn.textContent = t().challenge;

    if (launchImmediately) {
      startPrompt.classList.add('hidden');
      scoreDisplay.classList.remove('hidden');
      state = 'orbit';
      cgGameplayStart();
      trackEvent('game_start', { lang });
    } else {
      startPrompt.classList.remove('hidden');
      scoreDisplay.classList.add('hidden');
      state = 'start';
    }
  }

  function handleTap() {
    if (lbOpen) return;
    audio.unlock();

    if (state === 'start') {
      startPrompt.classList.add('hidden');
      scoreDisplay.classList.remove('hidden');
      state = 'orbit';
      runStartMs = performance.now();
      cgGameplayStart();
      trackEvent('game_start', { lang });
      spawnPopup(currentRing.x, currentRing.y - currentRing.r - 28, t().aimAndTap, '#ffd166', 1.05);
      return;
    }

    if (state === 'orbit') {
      launchOrb();
      return;
    }

    if (state === 'gameover' && performance.now() >= canRestartAt) {
      resetRun(true);
    }
  }

  function launchOrb() {
    // Çıkışta kırmızı kalkan yayına denk geldi mi kontrol et (kenar sıyırmaları oyuncudan yana)
    if (currentRing.hazardArc) {
      const diff = Math.abs(angleDiff(orb.angle, currentRing.hazardArc.angle));
      if (diff < currentRing.hazardArc.halfSpan - 0.14) {
        triggerDeath(orb.x, orb.y, 'red_arc');
        return;
      } else if (diff < currentRing.hazardArc.halfSpan + 0.24) {
        score += 2;
        bumpScoreUi();
        audio.playStar();
        vibrate(10);
        spawnParticles(orb.x, orb.y, '#ff2a85', 10, 50, 180, 2.8);
        spawnPopup(orb.x, orb.y - 18, t().closeCall, '#ff2a85', 1.05);
      }
    }

    const tx = -Math.sin(orb.angle) * currentRing.dir;
    const ty = Math.cos(orb.angle) * currentRing.dir;
    const launchSpeed = 760 + Math.min(180, score * 2.5);

    orb.vx = tx * launchSpeed;
    orb.vy = ty * launchSpeed;
    orb.minDistToNext = Infinity;
    orb.flyTime = 0;
    state = 'fly';

    audio.playLaunch();
    vibrate(12);
    const pal = getPalette();
    spawnParticles(orb.x, orb.y, feverMode ? '#ffd166' : pal.primary, 10, 40, 180, 2.8);
    spawnShockwave(orb.x, orb.y, feverMode ? '#ffd166' : pal.primary, 42, 3);
  }

  function snapToNextRing(targetRing = nextRing, isDoubleSkip = false) {
    const pal = getPalette();
    const minDist = isDoubleSkip
      ? Math.hypot(orb.x - targetRing.x, orb.y - targetRing.y)
      : orb.minDistToNext;
    const isPerfect = !isDoubleSkip && minDist <= targetRing.r * 0.58;

    // Orb'un yeni yörüngedeki başlangıç açısı
    orb.angle = Math.atan2(orb.y - targetRing.y, orb.x - targetRing.x);

    // Kırmızı kalkan yayına indi mi kontrol et (kenar sıyırmaları oyuncudan yana)
    if (targetRing.hazardArc) {
      const diff = Math.abs(angleDiff(orb.angle, targetRing.hazardArc.angle));
      if (diff < targetRing.hazardArc.halfSpan - 0.14) {
        const hitX = targetRing.x + Math.cos(orb.angle) * targetRing.r;
        const hitY = targetRing.y + Math.sin(orb.angle) * targetRing.r;
        triggerDeath(hitX, hitY, 'red_arc');
        return;
      } else if (diff < targetRing.hazardArc.halfSpan + 0.24) {
        score += 2;
        spawnParticles(orb.x, orb.y, '#ff2a85', 10, 50, 180, 2.8);
        spawnPopup(targetRing.x, targetRing.y - targetRing.r - 36, t().closeCall, '#ff2a85', 1.05);
      }
    }

    if (isDoubleSkip) {
      streak += 1;
      if (streak > maxStreak) maxStreak = streak;
      feverMode = streak >= 3;
      const pts = feverMode ? 7 : 5;
      score += pts;
      hitStop = 0.04;
      addShake(11);
      addFlash('#ffd166', 0.25);
      vibrate([22, 15, 28]);
      spawnShockwave(targetRing.x, targetRing.y, '#ffd166', targetRing.r + 100, 6);
      spawnParticles(orb.x, orb.y, '#ffd166', 28, 90, 320, 4);
      spawnPopup(targetRing.x, targetRing.y - targetRing.r - 20, t().doubleJump(pts), '#ffd166', 1.3);
      audio.playSnap(true, Math.min(8, streak + 2));
      cgHappytime();
    } else if (isPerfect) {
      streak += 1;
      if (streak > maxStreak) maxStreak = streak;
      feverMode = streak >= 3;
      const pts = feverMode ? 2 + Math.min(3, Math.floor(streak / 3)) : 2;
      score += pts;
      hitStop = 0.025;
      addShake(6);
      addFlash('#ffd166', 0.16);
      vibrate([16, 12, 16]);
      spawnShockwave(targetRing.x, targetRing.y, '#ffd166', targetRing.r + 75, 5);
      spawnParticles(orb.x, orb.y, '#ffd166', 20, 70, 280, 3.6);
      spawnPopup(targetRing.x, targetRing.y - targetRing.r - 18, feverMode ? t().feverPopup(pts) : t().perfectPopup(pts), '#ffd166', 1.15);
      audio.playSnap(true, streak);
    } else {
      streak = 0;
      feverMode = false;
      score += 1;
      addShake(2.5);
      vibrate(8);
      spawnShockwave(targetRing.x, targetRing.y, pal.primary, targetRing.r + 36, 3.5);
      spawnParticles(orb.x, orb.y, pal.primary, 10, 50, 170, 2.6);
      audio.playSnap(false, streak);
    }

    // Nadir Altın Halka bonusu
    if (targetRing.isGolden) {
      score += 3;
      audio.playStar();
      spawnShockwave(targetRing.x, targetRing.y, '#ffd166', targetRing.r + 88, 5);
      spawnPopup(targetRing.x, targetRing.y - targetRing.r - 40, t().goldenRing, '#ffd166', 1.18);
    }

    runJumps += isDoubleSkip ? 2 : 1;
    bumpScoreUi();
    if (score >= best && score > 0) {
      saveBestRunMeta({
        score: Math.min(250, score),
        jumps: runJumps,
        durationMs: Math.max(runJumps * 430, Math.floor(performance.now() - runStartMs)),
      });
    }

    targetRing.captured = true;
    targetRing.pulse = 1;
    currentRing = targetRing;

    // Bir sonraki halkayı bul ve yeni önizleme halkası üret
    const currentIdx = rings.indexOf(currentRing);
    nextRing = rings[currentIdx + 1];
    if (!nextRing) {
      nextRing = createRing(currentRing, ++ringIndex);
      rings.push(nextRing);
    }
    while (rings.length < currentIdx + 4) {
      rings.push(createRing(rings[rings.length - 1], ++ringIndex));
    }

    // Eski halkaları temizle
    if (rings.length > 7) {
      rings.splice(0, Math.max(0, currentIdx - 1));
    }

    // İlk kez karşılaşılan engeller için 1 kerelik kısa uyarı
    if (currentRing.shrinkable && !shownShrinkTip) {
      shownShrinkTip = true;
      spawnPopup(currentRing.x, currentRing.y - currentRing.r - 36, t().ringShrinking, '#ff2a85', 1.0);
    } else if (nextRing.hazardArc && !shownRedTip) {
      shownRedTip = true;
      spawnPopup(nextRing.x, nextRing.y - nextRing.r - 30, t().avoidRed, '#ff2a85', 1.05);
    }

    targetCamY = currentRing.y - height * 0.72;
    state = 'orbit';
  }

  function getDeathReasonText(reasonKey) {
    const d = t();
    if (reasonKey === 'red_arc') return d.deathRedArc;
    if (reasonKey === 'shrunk') return d.deathShrunk;
    return d.deathMissed;
  }

  function triggerDeath(x, y, reasonKey = 'missed') {
    state = 'dying';
    deathTimer = 0.65;
    deathImpact = { x, y, reasonKey };
    orb.x = x;
    orb.y = y;

    audio.playFail();
    vibrate([50, 35, 70]);
    addShake(11);
    addFlash('#ff2a85', 0.24);
    spawnParticles(x, y, '#ff2a85', 24, 70, 300, 3.6);
    spawnParticles(x, y, '#ffd166', 14, 50, 220, 3.0);
    spawnShockwave(x, y, '#ff2a85', 110, 5);
    spawnPopup(
      clamp(x, 96, width - 96),
      clamp(y - 34, camY + 80, camY + height - 60),
      getDeathReasonText(reasonKey),
      '#ff7aa2',
      1.12
    );
  }

  function finalizeGameOver() {
    state = 'gameover';
    canRestartAt = performance.now() + 260;
    cgGameplayStop();

    const isNewRecord = score > 0 && score >= best && score > startBest;
    if (isNewRecord) cgHappytime();
    if (score > startBest) saveBest(score);
    trackEvent('game_over', { score, max_streak: maxStreak, best, lang });

    finalScore.textContent = String(score);
    finalBest.textContent = String(best);
    finalStreak.textContent = `x${maxStreak}`;
    newRecordBadge.classList.toggle('hidden', !isNewRecord);

    if (deathImpact) {
      deathReasonEl.textContent = getDeathReasonText(deathImpact.reasonKey);
      deathReasonEl.classList.remove('hidden');
    } else {
      deathReasonEl.classList.add('hidden');
    }

    const medal = getMedal(score);
    if (medal) {
      medalBadge.textContent = medal.label;
      medalBadge.className = `medal-badge ${medal.cls}`;
      medalBadge.classList.remove('hidden');
    } else {
      medalBadge.classList.add('hidden');
    }

    bestVal.textContent = String(best);
    updateSkinButton();
    const canOfferContinue = cgReady && !usedContinue && score >= 10;
    continueAdBtn.classList.toggle('hidden', !canOfferContinue);
    gameOverOverlay.classList.remove('hidden');

    const topScore = Math.max(score, best);
    if (!playerName && topScore >= 5 && isLeaderboardReady()) {
      goNameInput.value = '';
      goNameInput.placeholder = t().lbQuickPlaceholder(topScore);
      goInlineLb.classList.remove('hidden');
      lbStatus.textContent = '';
    } else {
      goInlineLb.classList.add('hidden');
      submitScore(topScore, maxStreak, false);
    }
  }

  // --- Güncelleme ---
  function update(dt) {
    shakeMag = Math.max(0, shakeMag - dt * 36);
    flashAlpha = Math.max(0, flashAlpha - dt * 1.8);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= Math.pow(0.16, dt);
      p.vy *= Math.pow(0.16, dt);
      p.life -= p.decay * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const s = shockwaves[i];
      s.life -= dt * 2.4;
      const t = 1 - Math.max(0, s.life);
      s.r = 10 + (s.maxR - 10) * (1 - Math.pow(1 - t, 3));
      if (s.life <= 0) shockwaves.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y += pop.vy * dt;
      pop.vy *= Math.pow(0.35, dt);
      pop.life -= dt * 1.2;
      if (pop.life <= 0) popups.splice(i, 1);
    }

    if (hitStop > 0) {
      hitStop = Math.max(0, hitStop - dt);
      return;
    }

    // Ölüm anı donuk kare (0.65 sn boyunca neden yandığını net göster)
    if (state === 'dying') {
      deathTimer -= dt;
      if (deathTimer <= 0) {
        finalizeGameOver();
      }
      return;
    }

    // Kamera yumuşak takip
    camY += (targetCamY - camY) * Math.min(1, dt * 7.5);

    // Halkaların hareketi ve dönen kalkanları
    for (const r of rings) {
      if (r.pulse > 0) r.pulse = Math.max(0, r.pulse - dt * 3);
      if (r.moveAmp > 0) {
        r.movePhase += r.moveSpeed * dt;
        r.x = r.baseX + Math.sin(r.movePhase) * r.moveAmp;
      }
      if (r.hazardArc) {
        r.hazardArc.angle += r.hazardArc.rotSpeed * dt;
      }
    }

    // Yıldızlar
    for (let i = stars.length - 1; i >= 0; i--) {
      const st = stars[i];
      st.pulse += dt * 4.5;
      if (st.y - camY > height + 80) {
        stars.splice(i, 1);
        continue;
      }
      if (state === 'fly' && Math.hypot(orb.x - st.x, orb.y - st.y) < orb.r + st.r + 12) {
        score += feverMode ? 5 : 3;
        audio.playStar();
        vibrate(10);
        spawnParticles(st.x, st.y, '#ffd166', 16, 60, 220, 3);
        spawnPopup(st.x, st.y - 10, feverMode ? '+5 ★' : '+3 ★', '#ffd166', 1.1);
        bumpScoreUi();
        stars.splice(i, 1);
      }
    }

    if (state === 'start' || state === 'orbit') {
      orb.angle += currentRing.dir * currentRing.angSpeed * dt;
      orb.x = currentRing.x + Math.cos(orb.angle) * currentRing.r;
      orb.y = currentRing.y + Math.sin(orb.angle) * currentRing.r;

      orb.trail.push({ x: orb.x, y: orb.y });
      if (orb.trail.length > (feverMode ? 18 : 11)) orb.trail.shift();

      // 20+ Daralan halka baskısı
      if (state === 'orbit' && currentRing.shrinkable) {
        currentRing.stayTime += dt;
        const ratio = clamp(1 - currentRing.stayTime / currentRing.maxStay, 0, 1);
        currentRing.r = currentRing.baseR * (0.45 + 0.55 * ratio);
        if (currentRing.stayTime >= currentRing.maxStay) {
          triggerDeath(orb.x, orb.y, 'shrunk');
        }
      }
    } else if (state === 'fly') {
      orb.flyTime += dt;
      orb.x += orb.vx * dt;
      orb.y += orb.vy * dt;

      orb.trail.push({ x: orb.x, y: orb.y });
      if (orb.trail.length > (feverMode ? 24 : 16)) orb.trail.shift();

      const d = Math.hypot(orb.x - nextRing.x, orb.y - nextRing.y);
      if (d < orb.minDistToNext) orb.minDistToNext = d;

      const snapRadius = nextRing.r + (feverMode ? 28 : 22);
      if (d <= snapRadius) {
        snapToNextRing(nextRing, false);
        return;
      }

      // Çift Atlayış (Double-Jump): Bir sonraki halkayı atlayıp 2 üsttekine iniş!
      const nextIdx = rings.indexOf(nextRing);
      const skipRing = nextIdx >= 0 ? rings[nextIdx + 1] : null;
      if (skipRing) {
        const dSkip = Math.hypot(orb.x - skipRing.x, orb.y - skipRing.y);
        if (dSkip <= skipRing.r + 22) {
          snapToNextRing(skipRing, true);
          return;
        }
      }

      // Ekran dışına çıkarsa kaybet
      const screenX = orb.x;
      const screenY = orb.y - camY;
      if (
        screenX < -60 ||
        screenX > width + 60 ||
        screenY < -110 ||
        screenY > height + 90 ||
        orb.flyTime > 1.8
      ) {
        triggerDeath(clamp(screenX, 24, width - 24), clamp(orb.y, camY + 30, camY + height - 30), 'missed');
      }
    }
  }

  // --- Çizim ---
  function drawBackground(pal) {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, pal.bgTop);
    grad.addColorStop(1, pal.bgBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Hafif dikey enerji ışığı
    const glow = ctx.createRadialGradient(width * 0.5, height * 0.36, 20, width * 0.5, height * 0.36, Math.max(width, height) * 0.65);
    glow.addColorStop(0, feverMode ? 'rgba(255, 209, 102, 0.14)' : `${pal.primary}18`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Paralaks yıldız alanı
    for (const s of bgStars) {
      const py = ((s.y - camY * s.speed) % height + height) % height;
      const alpha = s.alpha * (0.7 + 0.3 * Math.sin(performance.now() * 0.002 + s.twinkle));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#eef4ff';
      ctx.beginPath();
      ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function isAimAligned() {
    if (!nextRing || (state !== 'orbit' && state !== 'start')) return false;
    const tx = -Math.sin(orb.angle) * currentRing.dir;
    const ty = Math.cos(orb.angle) * currentRing.dir;
    const dx = nextRing.x - orb.x;
    const dy = nextRing.y - orb.y;
    const d = Math.hypot(dx, dy) || 1;
    const dot = (tx * dx + ty * dy) / d;
    return dot > 0.965;
  }

  function drawRings(pal) {
    const aligned = isAimAligned();

    for (const r of rings) {
      const sy = r.y - camY;
      if (sy < -140 || sy > height + 140) continue;

      const isCurrent = r === currentRing;
      const isNext = r === nextRing;
      const baseColor = r.isGolden
        ? '#ffd166'
        : isNext
        ? aligned
          ? '#ffd166'
          : pal.primary
        : isCurrent
        ? pal.secondary
        : pal.ring;

      ctx.save();
      ctx.translate(r.x, sy);

      // Daralan halka uyarısı
      if (r.shrinkable && isCurrent && state === 'orbit') {
        const urgency = clamp(r.stayTime / r.maxStay, 0, 1);
        ctx.strokeStyle = urgency > 0.65 ? '#ff2a85' : '#ffd166';
        ctx.lineWidth = 3;
        ctx.globalAlpha = 0.4 + urgency * 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, r.baseR + 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Yörünge halkası
      const scale = 1 + r.pulse * 0.14;
      ctx.scale(scale, scale);

      if (isNext) {
        // Yakalama alanı ipucu
        ctx.strokeStyle = aligned ? 'rgba(255, 209, 102, 0.28)' : `${pal.primary}28`;
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.arc(0, 0, r.r + (feverMode ? 28 : 22), 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.shadowColor = baseColor;
      ctx.shadowBlur = isNext || isCurrent ? 18 : 8;
      ctx.strokeStyle = baseColor;
      ctx.globalAlpha = isNext || isCurrent ? 0.95 : 0.45;
      ctx.lineWidth = isNext ? 4.5 : 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, r.r, 0, Math.PI * 2);
      ctx.stroke();

      // Merkez hedef noktası (nextRing için)
      if (isNext) {
        ctx.fillStyle = aligned ? '#ffd166' : pal.primary;
        ctx.globalAlpha = aligned ? 0.9 : 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, aligned ? 7 : 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Kırmızı tehlike yayı
      if (r.hazardArc) {
        ctx.globalAlpha = 1;
        ctx.shadowColor = '#ff2a85';
        ctx.shadowBlur = 18;
        ctx.strokeStyle = '#ff2a85';
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(
          0,
          0,
          r.r,
          r.hazardArc.angle - r.hazardArc.halfSpan,
          r.hazardArc.angle + r.hazardArc.halfSpan
        );
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  function drawStars() {
    for (const st of stars) {
      const sy = st.y - camY;
      if (sy < -40 || sy > height + 40) continue;
      const scale = 1 + Math.sin(st.pulse) * 0.16;
      ctx.save();
      ctx.translate(st.x, sy);
      ctx.scale(scale, scale);
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI * 0.5;
        const rad = i % 2 === 0 ? st.r + 2 : st.r * 0.45;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function drawMascotBody(skinId, r, tNow, isDead, primaryColor) {
    // Hafif nefes alma ve canlılık
    const flap = Math.sin(tNow * 0.022);
    const bob = Math.sin(tNow * 0.014);

    if (skinId === 'bird') {
      const bodyCol = feverMode ? '#ffd166' : '#00f5d4';
      // Kanatlar
      ctx.save();
      ctx.fillStyle = '#ffd166';
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.ellipse(-r * 0.95, flap * 2.6, r * 0.56, r * 0.34, -0.35 + flap * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(r * 0.95, flap * 2.6, r * 0.56, r * 0.34, 0.35 - flap * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Tepe tüyü
      ctx.fillStyle = '#ff2a85';
      ctx.beginPath();
      ctx.moveTo(-3, -r * 0.85);
      ctx.lineTo(0, -r * 1.48);
      ctx.lineTo(4, -r * 0.82);
      ctx.closePath();
      ctx.fill();

      // Yuvarlak kuş gövdesi
      ctx.shadowColor = bodyCol;
      ctx.shadowBlur = feverMode ? 24 : 16;
      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Karın vurgusu
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.ellipse(0, r * 0.38, r * 0.55, r * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gaga
      ctx.fillStyle = '#ff9f1c';
      ctx.beginPath();
      ctx.moveTo(-r * 0.28, r * 0.05);
      ctx.lineTo(r * 0.28, r * 0.05);
      ctx.lineTo(0, r * 0.56);
      ctx.closePath();
      ctx.fill();
    } else if (skinId === 'cat') {
      const bodyCol = feverMode ? '#ffd166' : '#c77dff';
      // Sivri neon kulaklar
      ctx.shadowColor = bodyCol;
      ctx.shadowBlur = feverMode ? 24 : 15;
      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.moveTo(-r * 0.88, -r * 0.15);
      ctx.lineTo(-r * 0.92, -r * 1.28);
      ctx.lineTo(-r * 0.18, -r * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(r * 0.88, -r * 0.15);
      ctx.lineTo(r * 0.92, -r * 1.28);
      ctx.lineTo(r * 0.18, -r * 0.78);
      ctx.closePath();
      ctx.fill();

      // Kafa
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // İç kulak üçgenleri
      ctx.fillStyle = '#00f5d4';
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, -r * 0.44);
      ctx.lineTo(-r * 0.76, -r * 1.02);
      ctx.lineTo(-r * 0.34, -r * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(r * 0.72, -r * 0.44);
      ctx.lineTo(r * 0.76, -r * 1.02);
      ctx.lineTo(r * 0.34, -r * 0.72);
      ctx.closePath();
      ctx.fill();

      // Bıyıklar
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.45, r * 0.18);
      ctx.lineTo(-r * 1.18, r * 0.06);
      ctx.moveTo(-r * 0.45, r * 0.32);
      ctx.lineTo(-r * 1.15, r * 0.4);
      ctx.moveTo(r * 0.45, r * 0.18);
      ctx.lineTo(r * 1.18, r * 0.06);
      ctx.moveTo(r * 0.45, r * 0.32);
      ctx.lineTo(r * 1.15, r * 0.4);
      ctx.stroke();

      // Burun
      ctx.fillStyle = '#ff2a85';
      ctx.beginPath();
      ctx.moveTo(-2.5, r * 0.12);
      ctx.lineTo(2.5, r * 0.12);
      ctx.lineTo(0, r * 0.34);
      ctx.closePath();
      ctx.fill();
    } else if (skinId === 'alien') {
      const bodyCol = feverMode ? '#ffd166' : '#38ef7d';
      // Sallanan anten
      const antX = bob * 3.5;
      ctx.strokeStyle = bodyCol;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.85);
      ctx.quadraticCurveTo(antX * 0.6, -r * 1.35, antX, -r * 1.62);
      ctx.stroke();
      ctx.fillStyle = '#00f5d4';
      ctx.shadowColor = '#00f5d4';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(antX, -r * 1.68, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Hafif uzaylı kafa formu
      ctx.shadowColor = bodyCol;
      ctx.shadowBlur = feverMode ? 24 : 16;
      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.96, r * 1.05, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Hafif alın parlaklığı
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.28, -r * 0.56, r * 0.28, r * 0.14, -0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'rage') {
      const bodyCol = feverMode ? '#ffd166' : '#ff4d4d';
      ctx.shadowColor = '#ff2a85';
      ctx.shadowBlur = feverMode ? 26 : 18;
      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.03, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Kızgın damar işareti (sağ üstte)
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(r * 0.55, -r * 0.85);
      ctx.lineTo(r * 0.72, -r * 0.65);
      ctx.moveTo(r * 0.95, -r * 0.78);
      ctx.lineTo(r * 0.76, -r * 0.58);
      ctx.stroke();

      // Sıkmış dişler / ağız (hayattayken)
      if (!isDead) {
        ctx.fillStyle = '#200606';
        ctx.beginPath();
        ctx.roundRect(-r * 0.5, r * 0.22, r, r * 0.38, 3);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(-r * 0.42, r * 0.27, r * 0.84, r * 0.28, 2);
        ctx.fill();
        ctx.strokeStyle = '#200606';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-r * 0.14, r * 0.27);
        ctx.lineTo(-r * 0.14, r * 0.55);
        ctx.moveTo(r * 0.14, r * 0.27);
        ctx.lineTo(r * 0.14, r * 0.55);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = primaryColor;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gözler ve ifadeler
    if (isDead) {
      // Komik X_X çarpışma yüzü
      ctx.strokeStyle = '#060814';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      const ex = r * 0.36;
      const ey = -r * 0.16;
      const d = 3.1;
      ctx.beginPath();
      ctx.moveTo(-ex - d, ey - d);
      ctx.lineTo(-ex + d, ey + d);
      ctx.moveTo(-ex + d, ey - d);
      ctx.lineTo(-ex - d, ey + d);
      ctx.moveTo(ex - d, ey - d);
      ctx.lineTo(ex + d, ey + d);
      ctx.moveTo(ex + d, ey - d);
      ctx.lineTo(ex - d, ey + d);
      ctx.stroke();

      // Şaşkın ağız
      ctx.fillStyle = '#060814';
      ctx.beginPath();
      ctx.ellipse(0, r * 0.36, 3.6, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    if (skinId === 'bird') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-r * 0.36, -r * 0.2, 3.6, 0, Math.PI * 2);
      ctx.arc(r * 0.36, -r * 0.2, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#060814';
      ctx.beginPath();
      ctx.arc(-r * 0.3, -r * 0.2, 1.8, 0, Math.PI * 2);
      ctx.arc(r * 0.42, -r * 0.2, 1.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'cat') {
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.ellipse(-r * 0.36, -r * 0.16, 3.4, 3.8, 0, 0, Math.PI * 2);
      ctx.ellipse(r * 0.36, -r * 0.16, 3.4, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#060814';
      ctx.beginPath();
      ctx.ellipse(-r * 0.36, -r * 0.16, 1.3, 3.1, 0, 0, Math.PI * 2);
      ctx.ellipse(r * 0.36, -r * 0.16, 1.3, 3.1, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'alien') {
      ctx.fillStyle = '#060814';
      ctx.beginPath();
      ctx.ellipse(-r * 0.38, -r * 0.08, 3.6, 5.1, -0.35, 0, Math.PI * 2);
      ctx.ellipse(r * 0.38, -r * 0.08, 3.6, 5.1, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.beginPath();
      ctx.arc(-r * 0.45, -r * 0.24, 1.3, 0, Math.PI * 2);
      ctx.arc(r * 0.31, -r * 0.24, 1.3, 0, Math.PI * 2);
      ctx.fill();
      // Küçük uzaylı gülümsemesi
      ctx.strokeStyle = '#060814';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, r * 0.34, 3.2, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else if (skinId === 'rage') {
      // Kızgın kaşlar
      ctx.strokeStyle = '#200606';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.62, -r * 0.44);
      ctx.lineTo(-r * 0.12, -r * 0.16);
      ctx.moveTo(r * 0.62, -r * 0.44);
      ctx.lineTo(r * 0.12, -r * 0.16);
      ctx.stroke();
      // Parlayan gözler
      ctx.fillStyle = '#fff4c2';
      ctx.beginPath();
      ctx.arc(-r * 0.36, -r * 0.08, 2.8, 0, Math.PI * 2);
      ctx.arc(r * 0.36, -r * 0.08, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#200606';
      ctx.beginPath();
      ctx.arc(-r * 0.36, -r * 0.08, 1.2, 0, Math.PI * 2);
      ctx.arc(r * 0.36, -r * 0.08, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawOrbAndAim(pal) {
    if (state === 'gameover') return;
    const skinId = getSkinObj().id;
    const isMascot = MASCOT_SKINS.has(skinId);
    const tNow = performance.now();

    if (state === 'dying' && deathImpact) {
      // Çarpışma anında donmuş karakter ve nabız gibi atan hedef halkası
      const ix = deathImpact.x;
      const iy = deathImpact.y - camY;
      const pulse = Math.sin(tNow * 0.025) * 4;
      ctx.save();
      ctx.strokeStyle = '#ff2a85';
      ctx.lineWidth = 4;
      ctx.shadowColor = '#ff2a85';
      ctx.shadowBlur = 22;
      ctx.beginPath();
      ctx.arc(ix, iy, orb.r + (isMascot ? 16 : 12) + pulse, 0, Math.PI * 2);
      ctx.stroke();

      if (isMascot) {
        ctx.translate(ix, iy);
        ctx.shadowBlur = 0;
        drawMascotBody(skinId, orb.r * 1.32, tNow, true, '#ff2a85');
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ix, iy, orb.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ff2a85';
        ctx.lineWidth = 4;
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    const color = feverMode
      ? '#ffd166'
      : skinId === 'gold'
      ? '#ffd166'
      : skinId === 'ghost'
      ? '#e0f7ff'
      : skinId === 'volt'
      ? '#4cc9f0'
      : skinId === 'bird'
      ? '#00f5d4'
      : skinId === 'cat'
      ? '#c77dff'
      : skinId === 'alien'
      ? '#38ef7d'
      : skinId === 'rage'
      ? '#ff4d4d'
      : skinId === 'nova'
      ? `hsl(${(tNow * 0.22) % 360}, 95%, 68%)`
      : pal.primary;

    // İz (trail)
    if (orb.trail.length > 1) {
      for (let i = 1; i < orb.trail.length; i++) {
        const t = i / orb.trail.length;
        let strokeCol;
        if (feverMode || skinId === 'gold') {
          strokeCol = `rgba(255, 209, 102, ${t * 0.65})`;
        } else if (skinId === 'ghost') {
          strokeCol = `rgba(224, 247, 255, ${t * 0.45})`;
        } else if (skinId === 'volt') {
          strokeCol = `rgba(76, 201, 240, ${t * 0.8})`;
        } else if (skinId === 'cat') {
          strokeCol = `rgba(199, 125, 255, ${t * 0.68})`;
        } else if (skinId === 'alien') {
          strokeCol = `rgba(56, 239, 125, ${t * 0.68})`;
        } else if (skinId === 'rage') {
          strokeCol = `rgba(255, 77, 77, ${t * 0.72})`;
        } else if (skinId === 'bird') {
          strokeCol = `rgba(0, 245, 212, ${t * 0.65})`;
        } else if (skinId === 'nova') {
          strokeCol = `hsla(${(tNow * 0.25 + i * 24) % 360}, 95%, 65%, ${t * 0.72})`;
        } else {
          strokeCol = `${pal.primary}${Math.floor(t * 140)
            .toString(16)
            .padStart(2, '0')}`;
        }
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = orb.r * t * (skinId === 'volt' ? 0.9 : 1.4);
        ctx.lineCap = 'round';
        const jx = skinId === 'volt' ? rand(-2.5, 2.5) : 0;
        const jy = skinId === 'volt' ? rand(-2.5, 2.5) : 0;
        ctx.beginPath();
        ctx.moveTo(orb.trail[i - 1].x, orb.trail[i - 1].y - camY);
        ctx.lineTo(orb.trail[i].x + jx, orb.trail[i].y - camY + jy);
        ctx.stroke();
      }
    }

    const sx = orb.x;
    const sy = orb.y - camY;

    // Fırlatma yön oku (tanjant rehber)
    if (state === 'orbit' || state === 'start') {
      const tx = -Math.sin(orb.angle) * currentRing.dir;
      const ty = Math.cos(orb.angle) * currentRing.dir;
      const aligned = isAimAligned();
      const arrowColor = aligned ? '#ffd166' : '#ffffff';

      ctx.save();
      ctx.strokeStyle = arrowColor;
      ctx.globalAlpha = aligned ? 0.92 : 0.42;
      ctx.lineWidth = aligned ? 3 : 2;
      ctx.setLineDash([7, 8]);
      ctx.beginPath();
      ctx.moveTo(sx + tx * 16, sy + ty * 16);
      ctx.lineTo(sx + tx * (aligned ? 140 : 68), sy + ty * (aligned ? 140 : 68));
      ctx.stroke();
      ctx.setLineDash([]);

      const tipX = sx + tx * 24;
      const tipY = sy + ty * 24;
      const ang = Math.atan2(ty, tx);
      ctx.translate(tipX, tipY);
      ctx.rotate(ang);
      ctx.fillStyle = arrowColor;
      ctx.globalAlpha = aligned ? 1 : 0.7;
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-5, -5);
      ctx.lineTo(-5, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Küre veya maskot gövdesi
    ctx.save();
    ctx.translate(sx, sy);
    if (isMascot) {
      drawMascotBody(skinId, orb.r * 1.32, tNow, false, color);
    } else {
      if (skinId === 'ghost') ctx.globalAlpha = 0.78;
      ctx.shadowColor = color;
      ctx.shadowBlur = feverMode || skinId === 'nova' ? 28 : 18;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, orb.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, orb.r * 0.48, 0, Math.PI * 2);
      ctx.fill();

      // Süpernova mini ay uydusu
      if (skinId === 'nova') {
        const ma = tNow * 0.008;
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(Math.cos(ma) * (orb.r + 7), Math.sin(ma) * (orb.r + 7), 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawEffects() {
    for (const s of shockwaves) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life * 0.85);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.lineW * Math.max(0.25, s.life);
      ctx.beginPath();
      ctx.arc(s.x, s.y - camY, s.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y - camY, p.r * Math.max(0.3, p.life), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const pop of popups) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, pop.life * 1.4));
      ctx.font = `900 ${Math.round(16 * pop.scale)}px "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(6, 8, 20, 0.85)';
      ctx.strokeText(pop.text, pop.x, pop.y - camY);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y - camY);
      ctx.restore();
    }
  }

  function render() {
    // Mobil WebView/tarayıcı DPR ve boyut kaymasına karşı her karede kendini düzelt
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.round(rect.width || window.innerWidth || width);
    const cssH = Math.round(rect.height || window.innerHeight || height);
    const curDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (
      cssW !== width ||
      cssH !== height ||
      curDpr !== dpr ||
      canvas.width !== Math.round(cssW * curDpr) ||
      canvas.height !== Math.round(cssH * curDpr)
    ) {
      resize();
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pal = getPalette();
    ctx.save();
    if (shakeMag > 0.2) {
      ctx.translate(rand(-shakeMag, shakeMag), rand(-shakeMag, shakeMag));
    }

    drawBackground(pal);
    drawRings(pal);
    drawStars();
    drawOrbAndAim(pal);
    drawEffects();
    ctx.restore();

    if (flashAlpha > 0.01) {
      ctx.fillStyle = flashColor;
      ctx.globalAlpha = flashAlpha;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
    }
  }

  // --- Döngü ---
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // --- Olaylar ---
  window.addEventListener('resize', resize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resize);
  }
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));

  canvas.addEventListener(
    'touchstart',
    (e) => {
      e.preventDefault();
      handleTap();
    },
    { passive: false }
  );

  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    handleTap();
  });

  gameOverOverlay.addEventListener(
    'touchstart',
    (e) => {
      if (e.target.closest('button, input')) return;
      if (performance.now() >= canRestartAt) {
        e.preventDefault();
        resetRun(true);
      }
    },
    { passive: false }
  );

  gameOverOverlay.addEventListener('mousedown', (e) => {
    if (e.target.closest('button, input')) return;
    if (performance.now() >= canRestartAt) {
      resetRun(true);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp') {
      e.preventDefault();
      if (!e.repeat) handleTap();
    } else if (e.code === 'KeyM') {
      audio.unlock();
      audio.toggleMute();
      updateSoundIcons();
    } else if (e.code === 'KeyR' && state === 'gameover') {
      resetRun(true);
    }
  });

  restartBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    audio.unlock();
    resetRun(true);
  });

  skinBtn.addEventListener('touchstart', (e) => {
    e.stopPropagation();
  }, { passive: true });

  skinBtn.addEventListener('mousedown', (e) => {
    e.stopPropagation();
  });

  skinBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    skinBtn.blur();
    audio.unlock();
    cycleSkin(false);
  });

  topSkinBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  topSkinBtn.addEventListener('mousedown', (e) => e.stopPropagation());
  topSkinBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    topSkinBtn.blur();
    audio.unlock();
    cycleSkin(true);
  });

  goSkinBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  goSkinBtn.addEventListener('mousedown', (e) => e.stopPropagation());
  goSkinBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    goSkinBtn.blur();
    audio.unlock();
    cycleSkin(false);
  });

  // --- Akıllı PWA Yükleme Butonu (Android + iOS) ---
  let deferredInstallPrompt = null;
  const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  function isAppInstalled() {
    try {
      return (
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        window.navigator.standalone === true
      );
    } catch {
      return false;
    }
  }

  function updateInstallUi() {
    if (isAppInstalled()) {
      installBtn.classList.add('hidden');
      iosInstallHint.classList.add('hidden');
      return;
    }
    if (deferredInstallPrompt || isIosDevice) {
      installBtn.classList.remove('hidden');
    } else {
      installBtn.classList.add('hidden');
      iosInstallHint.classList.add('hidden');
    }
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallUi();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installBtn.classList.add('hidden');
    iosInstallHint.classList.add('hidden');
    trackEvent('pwa_install', { lang });
  });

  if (window.matchMedia) {
    try {
      const dm = window.matchMedia('(display-mode: standalone)');
      if (dm && typeof dm.addEventListener === 'function') {
        dm.addEventListener('change', updateInstallUi);
      }
    } catch {
      // Yoksay
    }
  }

  installBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  installBtn.addEventListener('mousedown', (e) => e.stopPropagation());
  installBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    installBtn.blur();
    if (isAppInstalled()) {
      updateInstallUi();
      return;
    }
    if (deferredInstallPrompt) {
      const promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      try {
        promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === 'accepted') {
          installBtn.classList.add('hidden');
          iosInstallHint.classList.add('hidden');
        }
      } catch {
        // Yoksay
      }
      return;
    }
    if (isIosDevice) {
      iosInstallHint.classList.toggle('hidden');
    }
  });

  langBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  langBtn.addEventListener('mousedown', (e) => e.stopPropagation());
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langBtn.blur();
    lang = lang === 'tr' ? 'en' : 'tr';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Yoksay
    }
    applyLanguage();
  });

  lbBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  lbBtn.addEventListener('mousedown', (e) => e.stopPropagation());
  lbBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    lbBtn.blur();
    audio.unlock();
    openLeaderboard();
  });

  lbCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLeaderboard();
  });

  lbOverlay.addEventListener('click', (e) => {
    if (e.target === lbOverlay) closeLeaderboard();
  });

  lbOverlay.addEventListener('touchstart', (e) => {
    e.stopPropagation();
  }, { passive: true });

  lbTabToday.addEventListener('click', (e) => {
    e.stopPropagation();
    fetchLeaderboard('today');
  });

  lbTabAll.addEventListener('click', (e) => {
    e.stopPropagation();
    fetchLeaderboard('all');
  });

  goNameInput.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') goSaveScoreBtn.click();
  });

  goSaveScoreBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    const d = t();
    const cleaned = goNameInput.value.trim().slice(0, 14);
    if (cleaned.length < 2) {
      lbStatus.textContent = d.lbInvalidName;
      goNameInput.focus();
      return;
    }

    const prevName = playerName;
    const prevSubmitted = submittedBest;
    playerName = cleaned;
    submittedBest = 0;

    const topScore = Math.max(score, best);
    const res = await submitScore(topScore, maxStreak, false);
    if (res && res.status === 'name_taken') {
      playerName = prevName;
      submittedBest = prevSubmitted;
      lbStatus.textContent = d.lbNameTaken;
      goNameInput.focus();
      return;
    }

    savePlayerName(playerName);
    goInlineLb.classList.add('hidden');
  });

  continueAdBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    continueAdBtn.blur();
    if (!cgReady || usedContinue) return;
    const prevMuted = audio.muted;
    audio.muted = true;
    updateSoundIcons();
    continueAdBtn.disabled = true;

    const restore = () => {
      audio.muted = prevMuted;
      updateSoundIcons();
      continueAdBtn.disabled = false;
    };

    try {
      cgSdk.ad.requestAd('rewarded', {
        adStarted: () => {
          audio.muted = true;
        },
        adFinished: () => {
          restore();
          usedContinue = true;
          continueAdBtn.classList.add('hidden');
          gameOverOverlay.classList.add('hidden');
          deathReasonEl.classList.add('hidden');
          deathImpact = null;
          if (currentRing) {
            currentRing.stayTime = 0;
            currentRing.r = currentRing.baseR;
            orb.angle = currentRing.hazardArc
              ? currentRing.hazardArc.angle + Math.PI
              : -Math.PI * 0.5;
            orb.x = currentRing.x + Math.cos(orb.angle) * currentRing.r;
            orb.y = currentRing.y + Math.sin(orb.angle) * currentRing.r;
          }
          orb.vx = 0;
          orb.vy = 0;
          orb.trail = [];
          state = 'orbit';
          cgGameplayStart();
          spawnPopup(currentRing.x, currentRing.y - currentRing.r - 28, t().aimAndTap, '#38ef7d', 1.1);
        },
        adError: () => {
          restore();
          lbStatus.textContent = t().continueErr;
        },
      });
    } catch {
      restore();
      lbStatus.textContent = t().continueErr;
    }
  });

  goOpenLbBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    audio.unlock();
    openLeaderboard();
  });

  saveNameBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    const d = t();
    const cleaned = playerNameInput.value.trim().slice(0, 14);
    lbNameMsg.classList.remove('ok');
    if (cleaned.length < 2) {
      lbNameMsg.textContent = d.lbInvalidName;
      playerNameInput.focus();
      return;
    }

    const prevName = playerName;
    const prevSubmitted = submittedBest;
    const nameChanged = cleaned.toLowerCase() !== prevName.toLowerCase();

    if (isLeaderboardReady() && nameChanged) {
      try {
        if (await isNameTakenByOther(cleaned)) {
          lbNameMsg.textContent = d.lbNameTaken;
          playerNameInput.focus();
          return;
        }
      } catch {
        // Çevrimdışı ise lokalde kaydet
      }
    }

    playerName = cleaned;
    if (nameChanged) {
      submittedBest = 0;
    }

    if (best > 0 && isLeaderboardReady()) {
      const res = await submitScore(best, maxStreak, true);
      if (res && res.status === 'name_taken') {
        playerName = prevName;
        submittedBest = prevSubmitted;
        lbNameMsg.textContent = d.lbNameTaken;
        playerNameInput.focus();
        return;
      }
    }

    savePlayerName(playerName);
    if (nameChanged) saveSubmittedBest(submittedBest);
    lbNameMsg.textContent = d.lbNameSaved;
    lbNameMsg.classList.add('ok');
    saveNameBtn.textContent = d.lbSaved;
    setTimeout(() => {
      saveNameBtn.textContent = t().lbSave;
    }, 1500);
    fetchLeaderboard(lbPeriod);
  });

  playerNameInput.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') saveNameBtn.click();
  });

  window.addEventListener('online', () => {
    flushPendingScore();
  });

  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    muteBtn.blur();
    audio.unlock();
    audio.toggleMute();
    updateSoundIcons();
  });

  shareBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    const d = t();
    trackEvent('challenge_share', { score, lang });
    const url = `${window.location.origin}${window.location.pathname}?${d.queryKey}=${score}`;
    const text = d.shareText(score);
    try {
      if (navigator.share) {
        await navigator.share({ title: d.shareTitle, text, url });
        return;
      }
    } catch {
      // Yoksay
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(`${text} ${url}`);
        shareBtn.textContent = d.copied;
        setTimeout(() => {
          shareBtn.textContent = d.challenge;
        }, 1800);
      } else {
        window.prompt(d.copyPrompt, url);
      }
    } catch {
      window.prompt(d.copyPrompt, url);
    }
  });

  // URL hedef parametresi (?hedef= veya ?target=)
  try {
    const params = new URLSearchParams(window.location.search);
    const rawTarget = params.get('hedef') || params.get('target') || '0';
    const parsedTarget = parseInt(rawTarget, 10);
    if (Number.isFinite(parsedTarget) && parsedTarget > 0) challengeTarget = parsedTarget;
  } catch {
    // Yoksay
  }

  // Offline PWA kaydı
  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Başlat
  resize();
  updateSoundIcons();
  applyLanguage();
  updateInstallUi();
  resetRun(false);
  flushPendingScore();
  syncBestFromServer();
  initCrazyGames();
  requestAnimationFrame(loop);
})();
