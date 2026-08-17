// ===== Shared Components =====

const { useState, useEffect, useRef, useMemo } = React;

// Icon components
const Icon = {
  Home: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1V9.5z"/>
    </svg>
  ),
  Book: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 4.5A2.5 2.5 0 016.5 2H20v18H6.5A2.5 2.5 0 004 22.5v-18z"/>
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
    </svg>
  ),
  Compare: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8 3H5a2 2 0 00-2 2v14a2 2 0 002 2h3"/>
      <path d="M16 3h3a2 2 0 012 2v14a2 2 0 01-2 2h-3"/>
      <path d="M12 3v18"/>
    </svg>
  ),
  Chart: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 3v18h18"/>
      <path d="M7 15l4-4 3 3 5-6"/>
    </svg>
  ),
  User: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 21a8 8 0 0116 0"/>
    </svg>
  ),
  Back: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 18l-6-6 6-6"/>
    </svg>
  ),
  ChevronRight: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 6l6 6-6 6"/>
    </svg>
  ),
  Settings: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
    </svg>
  ),
  Bell: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 01-3.46 0"/>
    </svg>
  ),
  Info: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 16v-4M12 8h.01"/>
    </svg>
  ),
  Globe: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10"/>
      <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
    </svg>
  ),
  Clock: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v6l4 2"/>
    </svg>
  ),
  Flame: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/>
    </svg>
  ),
  Check: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  ),
  X: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 6L6 18M6 6l12 12"/>
    </svg>
  ),
  Plus: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 5v14M5 12h14"/>
    </svg>
  ),
  Drag: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <circle cx="9" cy="6" r="1.5"/>
      <circle cx="15" cy="6" r="1.5"/>
      <circle cx="9" cy="12" r="1.5"/>
      <circle cx="15" cy="12" r="1.5"/>
      <circle cx="9" cy="18" r="1.5"/>
      <circle cx="15" cy="18" r="1.5"/>
    </svg>
  ),
  Play: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M8 5v14l11-7z"/>
    </svg>
  ),
  Rotate: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M1 4v6h6M23 20v-6h-6"/>
      <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15"/>
    </svg>
  ),
  Trophy: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM17 4h4v3a3 3 0 01-3 3M7 4H3v3a3 3 0 003 3"/>
    </svg>
  ),
  Target: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  ),
};

// Status Bar
function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="right-icons">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <rect x="0" y="4" width="3" height="8" rx="1" opacity="0.6"/>
          <rect x="5" y="2" width="3" height="10" rx="1" opacity="0.8"/>
          <rect x="10" y="0" width="3" height="12" rx="1"/>
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M1 4.5C4 1.5 13 1.5 16 4.5"/>
          <path d="M3.5 7C6 5 11 5 13.5 7"/>
          <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" stroke="none"/>
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none" stroke="currentColor" strokeWidth="1" rx="2">
          <rect x="0.5" y="0.5" width="21" height="11" rx="2.5"/>
          <rect x="2.5" y="2.5" width="15" height="7" rx="1" fill="currentColor" stroke="none"/>
          <rect x="22.5" y="3.5" width="2" height="5" rx="1" fill="currentColor" stroke="none"/>
        </svg>
      </div>
    </div>
  );
}

// Progress Ring
function ProgressRing({ value, max, size = 120, strokeWidth = 10, color = '#E8734A' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / max) * circumference;

  return (
    <div className="ring-container" style={{ width: size, height: size }}>
      <svg className="ring-svg" width={size} height={size}>
        <defs>
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="1"/>
            <stop offset="100%" stopColor={color} stopOpacity="0.7"/>
          </linearGradient>
        </defs>
        <circle className="ring-bg" cx={size/2} cy={size/2} r={radius} strokeWidth={strokeWidth}/>
        <circle className="ring-fg" cx={size/2} cy={size/2} r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ stroke: color }}
        />
      </svg>
      <div className="ring-inner">
        <span className="ring-value">{value}</span>
        <span className="ring-unit">/ {max} 分钟</span>
      </div>
    </div>
  );
}

// Language Card
function LanguageCard({ lang, langMeta, onClick }) {
  const isPrimary = lang.priority === 'primary';
  const color = langMeta?.color || '#2D4C7E';
  const progressPct = Math.round(lang.progress * 100);

  return (
    <div className="lang-card" onClick={onClick} style={{ '--lang-color': color }}>
      <div className="lang-flag" style={{ background: color }}>
        <span className="flag-emoji">{langMeta?.flag}</span>
      </div>
      <div className="lang-info">
        <div className="lang-name-row">
          <span className="lang-name">{langMeta?.name}</span>
          <span className={`lang-level-badge ${isPrimary ? 'primary' : ''}`}>
            {isPrimary ? '主语言' : lang.level}
          </span>
        </div>
        <div className="lang-status">{lang.status}</div>
        <div className="lang-progress-bar">
          <div className="lang-progress-fill" style={{ width: `${progressPct}%` }}></div>
        </div>
      </div>
    </div>
  );
}

// Bottom Tab Bar
function TabBar({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'home', label: '首页', icon: Icon.Home },
    { id: 'learn', label: '学习', icon: Icon.Book },
    { id: 'compare', label: '对比', icon: Icon.Compare },
    { id: 'stats', label: '统计', icon: Icon.Chart },
    { id: 'profile', label: '我的', icon: Icon.User },
  ];

  return (
    <div className="tab-bar">
      {tabs.map(tab => {
        const IconComp = tab.icon;
        return (
          <button
            key={tab.id}
            className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            <IconComp />
            <span className="tab-label">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// Toast
function Toast({ message }) {
  if (!message) return null;
  return <div className="toast">{message}</div>;
}

// Bottom Sheet
function BottomSheet({ title, subtitle, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="bottom-sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet-handle"></div>
        {title && <h3 className="sheet-title">{title}</h3>}
        {subtitle && <p className="sheet-sub">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}

// Helper: find language meta
function getLangMeta(id) {
  return window.APP_DATA.LANGUAGE_LIBRARY.find(l => l.id === id);
}

// ===== Speech Engine (multi-engine chain) =====
// Engine priority: 百度 → 有道 → Google → browser SpeechSynthesis

// Baidu Translate TTS (fanyi.baidu.com/gettts)
const BAIDU_LANG_MAP = {
  'en': 'en',
  'ja': 'jp',
  'ko': 'kor',
  'fr': 'fra',
  'es': 'spa',
  'de': 'de',
  'it': 'it',
  'pt': 'pt',
  'ru': 'ru',
  'ar': 'ara',
  'zh-CN': 'zh',
  'zh-HK': 'yue', // Cantonese
  'zh': 'zh',
};

// Youdao TTS (dict.youdao.com/dictvoice)
const YOUDAO_LANG_MAP = {
  'en': 'eng',
  'ja': 'jap',
  'ko': 'kor',
  'fr': 'fra',
  'es': 'spa',
  'de': 'de',
  'ru': 'ru',
  'zh-CN': 'zh-CHS',
  'zh-HK': 'zh-CHS', // youdao doesn't have native Cantonese, fallback to zh
  'zh': 'zh-CHS',
};

// Google Translate TTS (fallback)
const GOOGLE_LANG_MAP = {
  'en': 'en',
  'ja': 'ja',
  'ko': 'ko',
  'fr': 'fr',
  'es': 'es',
  'de': 'de',
  'it': 'it',
  'pt': 'pt',
  'ru': 'ru',
  'ar': 'ar',
  'zh-CN': 'zh-CN',
  'zh-HK': 'zh-HK',
  'zh': 'zh-CN',
};

// BCP-47 codes for browser speechSynthesis (last resort)
const SPEECH_LANG_MAP = {
  'en': 'en-US',
  'ja': 'ja-JP',
  'ko': 'ko-KR',
  'fr': 'fr-FR',
  'es': 'es-ES',
  'de': 'de-DE',
  'it': 'it-IT',
  'pt': 'pt-PT',
  'ru': 'ru-RU',
  'ar': 'ar-SA',
  'zh-HK': 'zh-HK',
  'zh-CN': 'zh-CN',
};

// Pretty engine name map for UI
const ENGINE_NAMES = {
  baidu: '百度真人发音',
  youdao: '有道真人发音',
  google: 'Google真人发音',
  synth: '系统合成音',
};

// Extract phonetic reading for fallback when native voice unavailable
function getSpeechText(text, langId, preferPhonetic = false) {
  if (!text) return '';
  const t = text.trim();
  if (preferPhonetic && (langId === 'ja' || langId === 'ko')) {
    const m = t.match(/[（(]([^）)]+)[）)]/);
    if (m) return m[1].trim();
  }
  if (langId !== 'zh-CN' && langId !== 'zh-HK') {
    return t.replace(/[（(][^）)]*[）)]\s*$/, '').trim();
  }
  return t;
}

// Test connectivity for a TTS endpoint (returns {ok, error, durationMs})
async function testTTS(url) {
  const start = performance.now();
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.preload = 'auto';
    let done = false;
    const finish = (ok, error = '') => {
      if (done) return;
      done = true;
      try { audio.src = ''; } catch(e) {}
      resolve({ ok, error, durationMs: Math.round(performance.now() - start) });
    };
    audio.addEventListener('canplaythrough', () => finish(true), { once: true });
    audio.addEventListener('error', (e) => {
      const code = audio.error?.code ?? 0;
      const msg = audio.error?.message ?? 'unknown';
      const MEDIA_ERR = {
        1: 'MEDIA_ERR_ABORTED (用户中止)',
        2: 'MEDIA_ERR_NETWORK (网络错误)',
        3: 'MEDIA_ERR_DECODE (解码失败)',
        4: 'MEDIA_ERR_SRC_NOT_SUPPORTED (格式不支持/CORS/404/403)',
      };
      finish(false, MEDIA_ERR[code] || `${msg} (code=${code})`);
    }, { once: true });
    setTimeout(() => finish(false, 'timeout (5s)'), 5000);
    audio.src = url;
    audio.load();
  });
}

// ==== Global audio manager ====
const _audioMgr = {
  audio: null,
  currentId: null,
  status: 'idle',
  engine: 'baidu',
  listeners: new Set(),
  // Cache of engine availability, so we don't retry known-broken engines
  engineStatus: { baidu: 'unknown', youdao: 'unknown', google: 'unknown' },

  _setStatus(s, engine) {
    this.status = s;
    if (engine) this.engine = engine;
    this.listeners.forEach(fn => fn(s, this.currentId, this.engine));
  },

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  },

  _emitTTSFailure(detail) {
    // Dispatch custom event so app can show a toast
    document.dispatchEvent(new CustomEvent('tts-failure', { detail }));
  },

  stop() {
    if (this.audio) {
      try { this.audio.pause(); } catch(e) {}
      try { this.audio.src = ''; } catch(e) {}
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch(e) {}
    }
    this._setStatus('idle', 'baidu');
    this.currentId = null;
  },

  play(text, langId) {
    if (!text || !text.trim()) return;
    const playId = `${langId}:${text}:${Date.now()}`;
    this.stop();
    this.currentId = playId;
    this._setStatus('loading', 'baidu');

    const tryNext = (engineList, idx) => {
      if (this.currentId !== playId) return;
      if (idx >= engineList.length) {
        // All online engines failed → try browser synth
        console.warn('[TTS] 所有在线TTS引擎均失败，尝试系统合成音');
        this._trySynth(text, langId, playId);
        return;
      }
      const { name, fn } = engineList[idx];
      fn(text, langId, playId, () => {
        console.warn(`[TTS] ⚠️ ${name} 失败，尝试下一个引擎...`);
        tryNext(engineList, idx + 1);
      });
    };

    // Build engine list dynamically based on known availability
    const engineList = [];
    if (BAIDU_LANG_MAP[langId]) {
      engineList.push({ name: '百度', fn: this._tryBaidu.bind(this) });
    }
    if (YOUDAO_LANG_MAP[langId]) {
      engineList.push({ name: '有道', fn: this._tryYoudao.bind(this) });
    }
    if (GOOGLE_LANG_MAP[langId]) {
      engineList.push({ name: 'Google', fn: this._tryGoogle.bind(this) });
    }

    tryNext(engineList, 0);
  },

  // Play audio with detailed error logging
  _playAudio(url, playId, engineName, engKey, onFail) {
    if (this.currentId !== playId) return;
    const audio = new Audio();
    audio.preload = 'auto';
    // Do NOT set crossOrigin — some TTS servers (like Baidu) don't support CORS,
    // and audio can still play fine without it (just no detailed error info).
    this.audio = audio;

    let resolved = false;
    const fail = (reason, detail = '') => {
      if (resolved) return;
      resolved = true;
      this.engineStatus[engKey] = 'failed';
      const full = detail ? `${reason} — ${detail}` : reason;
      console.warn(`[TTS] ❌ ${engineName} 失败: ${full}`);
      onFail();
    };

    audio.addEventListener('canplaythrough', () => {
      if (this.currentId !== playId) return;
      if (resolved) return;
      resolved = true;
      this.engineStatus[engKey] = 'ok';
      console.log(`[TTS] ✅ ${engineName} 加载成功，开始播放`);
      this._setStatus('playing', engKey);
      audio.play().catch(err => {
        console.warn(`[TTS] ${engineName} play() 被拦截:`, err);
        fail('play-blocked', err.message || err.name || '');
      });
    }, { once: true });

    audio.addEventListener('ended', () => {
      if (this.currentId !== playId) return;
      console.log(`[TTS] ✅ 播放结束`);
      this._setStatus('idle', 'baidu');
      this.currentId = null;
    });

    audio.addEventListener('error', (e) => {
      const err = audio.error;
      const code = err?.code ?? 0;
      const msg = err?.message ?? '';
      const MEDIA_ERR = {
        1: 'MEDIA_ERR_ABORTED (用户中止)',
        2: 'MEDIA_ERR_NETWORK (网络错误/连接失败)',
        3: 'MEDIA_ERR_DECODE (解码失败)',
        4: 'MEDIA_ERR_SRC_NOT_SUPPORTED (资源不可用 — 可能是CORS/403/404/防盗链)',
      };
      const errText = MEDIA_ERR[code] || `code=${code} ${msg}`;
      console.error(`[TTS] 🚨 ${engineName} onerror — ${errText}`);
      console.error(`[TTS]    URL: ${url}`);
      console.error(`[TTS]    event:`, e);
      console.error(`[TTS]    audio.error:`, err);
      fail('audio-error', errText);
    });

    // Timeout
    setTimeout(() => {
      if (this.currentId === playId && this.status === 'loading' && !resolved) {
        fail('timeout', '6秒内未加载完成');
      }
    }, 6000);

    audio.src = url;
    audio.load();
  },

  _tryBaidu(text, langId, playId, onFail) {
    const baiduCode = BAIDU_LANG_MAP[langId];
    if (!baiduCode) { onFail(); return; }
    const speechText = getSpeechText(text, langId, false);
    // Add re=1 and a random token to bypass potential anti-hotlinking
    const url = `https://fanyi.baidu.com/gettts?lan=${baiduCode}&text=${encodeURIComponent(speechText)}&spd=3&source=web&re=1&_=${Date.now()}`;
    console.log(`[TTS] 🔊 百度真人发音 | lan=${baiduCode} | langId=${langId}`);
    console.log(`[TTS]    朗读文本: "${speechText}"`);
    console.log(`[TTS]    URL: ${url}`);
    this._playAudio(url, playId, '百度', 'baidu', onFail);
  },

  _tryYoudao(text, langId, playId, onFail) {
    const youdaoCode = YOUDAO_LANG_MAP[langId];
    if (!youdaoCode) { onFail(); return; }
    const speechText = getSpeechText(text, langId, false);
    const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(speechText)}&le=${youdaoCode}&_=${Date.now()}`;
    console.log(`[TTS] 🔊 有道真人发音 | le=${youdaoCode} | langId=${langId}`);
    console.log(`[TTS]    朗读文本: "${speechText}"`);
    console.log(`[TTS]    URL: ${url}`);
    this._playAudio(url, playId, '有道', 'youdao', onFail);
  },

  _tryGoogle(text, langId, playId, onFail) {
    const googleCode = GOOGLE_LANG_MAP[langId];
    if (!googleCode) { onFail(); return; }
    const speechText = getSpeechText(text, langId, false);
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(speechText)}&tl=${googleCode}&client=tw-ob&_=${Date.now()}`;
    console.log(`[TTS] 🔊 Google 真人发音 | tl=${googleCode} | langId=${langId}`);
    console.log(`[TTS]    朗读文本: "${speechText}"`);
    console.log(`[TTS]    URL: ${url}`);
    this._playAudio(url, playId, 'Google', 'google', onFail);
  },

  _hasVoiceFor(langCode) {
    if (!('speechSynthesis' in window)) return false;
    const voices = window.speechSynthesis.getVoices();
    const prefix = langCode.split('-')[0];
    return voices.some(v => v.lang && (v.lang === langCode || v.lang.startsWith(prefix)));
  },

  _findVoice(langCode) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const prefix = langCode.split('-')[0];
    return voices.find(v => v.lang && (v.lang === langCode || v.lang.startsWith(prefix))) || null;
  },

  _trySynth(text, langId, playId) {
    if (!('speechSynthesis' in window)) {
      console.warn('[TTS] 浏览器不支持 speechSynthesis');
      this._emitTTSFailure({ langId, reason: 'browser-unsupported', text });
      this._setStatus('idle', 'baidu');
      this.currentId = null;
      return;
    }
    const langCode = SPEECH_LANG_MAP[langId] || 'en-US';
    const voice = this._findVoice(langCode);
    const hasVoice = !!voice;

    // If no native voice, use phonetic reading with default voice
    const speechText = getSpeechText(text, langId, !hasVoice);
    const voiceLabel = hasVoice
      ? `${voice.name} (${voice.lang})`
      : '无匹配语音包，用默认语音读罗马音/拼音';

    console.log(`[TTS] 🔉 系统合成音 | langId=${langId} | target=${langCode} | ${voiceLabel}`);
    console.log(`[TTS]    朗读文本: "${speechText}"`);

    if (!hasVoice) {
      this._emitTTSFailure({
        langId,
        reason: 'no-voice-pack',
        langName: getLangMeta(langId)?.name || langId,
        text,
      });
    }

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(speechText);
      utter.lang = hasVoice ? langCode : 'en-US';
      utter.rate = 0.9;
      utter.pitch = 1;
      if (voice) utter.voice = voice;
      this._setStatus('playing', 'synth');
      utter.onend = () => {
        this._setStatus('idle', 'baidu');
        this.currentId = null;
      };
      utter.onerror = (e) => {
        console.error('[TTS] speechSynthesis onerror:', e);
        this._setStatus('idle', 'baidu');
        this.currentId = null;
      };
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.error('[TTS] speechSynthesis 异常:', e);
      this._emitTTSFailure({ langId, reason: 'synth-error', error: e.message, text });
      this._setStatus('idle', 'baidu');
      this.currentId = null;
    }
  },

  // Diagnostic API: run all engine tests for a given text+lang and return results
  async diagnose(langId, sampleText = 'hello') {
    const text = sampleText;
    const results = {};

    // Test Baidu
    if (BAIDU_LANG_MAP[langId]) {
      const url = `https://fanyi.baidu.com/gettts?lan=${BAIDU_LANG_MAP[langId]}&text=${encodeURIComponent(text)}&spd=3&source=web`;
      results.baidu = await testTTS(url);
    } else {
      results.baidu = { ok: false, error: '不支持该语言', durationMs: 0 };
    }

    // Test Youdao
    if (YOUDAO_LANG_MAP[langId]) {
      const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&le=${YOUDAO_LANG_MAP[langId]}`;
      results.youdao = await testTTS(url);
    } else {
      results.youdao = { ok: false, error: '不支持该语言', durationMs: 0 };
    }

    // Test Google
    if (GOOGLE_LANG_MAP[langId]) {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${GOOGLE_LANG_MAP[langId]}&client=tw-ob`;
      results.google = await testTTS(url);
    } else {
      results.google = { ok: false, error: '不支持该语言', durationMs: 0 };
    }

    // System voices
    const langCode = SPEECH_LANG_MAP[langId] || '';
    const voice = this._findVoice(langCode);
    results.synth = {
      available: !!voice,
      voiceName: voice?.name || null,
      voiceLang: voice?.lang || null,
    };

    return results;
  },

  getSystemVoices() {
    if (!('speechSynthesis' in window)) return [];
    return window.speechSynthesis.getVoices().map(v => ({
      name: v.name,
      lang: v.lang,
      default: v.default,
      localService: v.localService,
      voiceURI: v.voiceURI,
    }));
  },
};

// Public speak function
function speak(text, langId) {
  if (!text || !text.trim()) return;
  _audioMgr.play(text.trim(), langId);
}

// Speaker button with loading / playing state, and engine indicator
function SpeakerBtn({ langId, text, size = 20, color = '#6B6B80' }) {
  const playId = `${langId}:${text}`;
  const [status, setStatus] = useState('idle');
  const [engine, setEngine] = useState('baidu');

  useEffect(() => {
    const unsub = _audioMgr.subscribe((s, curId, eng) => {
      if (curId && curId.split(':').slice(0, 2).join(':') === playId) {
        setStatus(s);
        if (eng) setEngine(eng);
      } else if (s === 'idle') {
        setStatus('idle');
        setEngine('baidu');
      }
    });
    return unsub;
  }, [playId]);

  const isActive = status === 'loading' || status === 'playing';
  const isSynth = status !== 'idle' && engine === 'synth';
  const isGoogle = status !== 'idle' && engine === 'google';
  const isYoudao = status !== 'idle' && engine === 'youdao';

  let btnColor = color;
  let btnBg = 'rgba(45, 76, 126, 0.08)';
  if (isActive) {
    if (isSynth) {
      btnColor = '#E8734A';
      btnBg = 'rgba(232, 115, 74, 0.18)';
    } else if (isGoogle) {
      btnColor = '#2D4C7E';
      btnBg = 'rgba(45, 76, 126, 0.18)';
    } else if (isYoudao) {
      btnColor = '#8B5CF6';
      btnBg = 'rgba(139, 92, 246, 0.18)';
    } else {
      btnColor = '#1F8A5B';
      btnBg = 'rgba(31, 138, 91, 0.18)';
    }
  }

  const handleClick = (e) => {
    e.stopPropagation();
    speak(text, langId);
  };

  let titleText = '真人发音';
  let dotColor = '#1F8A5B';
  if (isSynth) { titleText = '系统合成发音（在线不可用）'; dotColor = '#E8734A'; }
  else if (isGoogle) { titleText = 'Google 真人发音'; dotColor = '#2D4C7E'; }
  else if (isYoudao) { titleText = '有道真人发音'; dotColor = '#8B5CF6'; }
  else { titleText = '百度真人发音'; dotColor = '#1F8A5B'; }

  return (
    <button
      onClick={handleClick}
      style={{
        width: size + 12,
        height: size + 12,
        borderRadius: '50%',
        background: btnBg,
        border: 'none',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: btnColor,
        transition: 'all 0.2s ease',
        padding: 0,
        flexShrink: 0,
        position: 'relative',
      }}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      aria-label="播放发音"
      title={titleText}
    >
      {status === 'loading' ? (
        <svg width={size} height={size} viewBox="0 0 24 24" style={{ animation: 'spin 0.8s linear infinite' }}>
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.2"/>
          <path d="M21 12a9 9 0 00-9-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      ) : status === 'playing' ? (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1">
            <animate attributeName="height" values="14;6;14" dur="0.8s" repeatCount="indefinite"/>
            <animate attributeName="y" values="5;9;5" dur="0.8s" repeatCount="indefinite"/>
          </rect>
          <rect x="14" y="5" width="4" height="14" rx="1">
            <animate attributeName="height" values="8;14;8" dur="0.8s" repeatCount="indefinite"/>
            <animate attributeName="y" values="8;5;8" dur="0.8s" repeatCount="indefinite"/>
          </rect>
        </svg>
      ) : (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M15.54 8.46a5 5 0 010 7.07"/>
          <path d="M19.07 4.93a10 10 0 010 14.14"/>
        </svg>
      )}
      {/* Tiny dot indicator for engine type */}
      {isActive && (
        <span style={{
          position: 'absolute',
          bottom: -2,
          right: -2,
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: dotColor,
          border: '1.5px solid #fff',
        }} />
      )}
    </button>
  );
}

// Expose to window
Object.assign(window, {
  StatusBar,
  ProgressRing,
  LanguageCard,
  TabBar,
  Toast,
  BottomSheet,
  Icon,
  SpeakerBtn,
  speak,
  getLangMeta,
  ENGINE_NAMES,
  SPEECH_ENGINE: _audioMgr,
  BAIDU_LANG_MAP,
  YOUDAO_LANG_MAP,
  GOOGLE_LANG_MAP,
  SPEECH_LANG_MAP,
  useState,
  useEffect,
  useRef,
  useMemo,
});
