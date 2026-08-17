// ===== Profile Page =====

function ProfilePage({ languages, setLanguages, dailyGoal, setDailyGoal, totalDays, showToast }) {
  const [showLangSettings, setShowLangSettings] = useState(false);
  const [showAddLang, setShowAddLang] = useState(false);
  const [showGoalSettings, setShowGoalSettings] = useState(false);
  const [showVoiceDiagnostics, setShowVoiceDiagnostics] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [tempLanguages, setTempLanguages] = useState(languages);
  const [diagResults, setDiagResults] = useState({}); // { [langId]: { baidu, youdao, google, synth } }
  const [diagRunning, setDiagRunning] = useState(false);

  useEffect(() => {
    setTempLanguages(languages);
  }, [languages, showLangSettings]);

  const { LANGUAGE_LIBRARY, TOTAL_STATS } = window.APP_DATA;

  const primaryLang = tempLanguages.find(l => l.priority === 'primary');
  const secondaryLangs = tempLanguages.filter(l => l.priority === 'secondary');

  const allocationPreview = useMemo(() => {
    const primaryMin = Math.round(dailyGoal * 0.6);
    const secondaryCount = secondaryLangs.length;
    const secondaryEach = secondaryCount > 0 ? Math.round((dailyGoal * 0.4) / secondaryCount) : 0;
    return {
      primary: { minutes: primaryMin, pct: 60 },
      secondary: { minutes: secondaryEach, pct: secondaryCount > 0 ? 40 / secondaryCount : 0 },
    };
  }, [dailyGoal, secondaryLangs.length]);

  const handleSaveLanguages = () => {
    // Ensure first is primary, others secondary
    const updated = tempLanguages.map((l, i) => ({
      ...l,
      priority: i === 0 ? 'primary' : 'secondary',
    }));
    setLanguages(updated);
    setShowLangSettings(false);
    showToast('语言设置已保存');
  };

  const handleAddLanguage = (langId) => {
    if (tempLanguages.length >= 5) {
      showToast('最多添加 5 门语言');
      return;
    }
    if (tempLanguages.find(l => l.id === langId)) return;

    const lib = LANGUAGE_LIBRARY.find(l => l.id === langId);
    const newLang = {
      id: langId,
      priority: 'secondary',
      level: lib?.levels[0] || 'A1',
      dailyGoalMin: 5,
      progress: 0,
      status: '新加入',
    };
    setTempLanguages([...tempLanguages, newLang]);
    setShowAddLang(false);
    showToast(`已添加 ${lib?.name}`);
  };

  const handleRemoveLang = (langId) => {
    if (tempLanguages.length <= 1) {
      showToast('至少保留 1 门语言');
      return;
    }
    setTempLanguages(tempLanguages.filter(l => l.id !== langId));
  };

  // Simple tap-based reorder (swap up/down for touch-friendly)
  const moveLang = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= tempLanguages.length) return;
    const arr = [...tempLanguages];
    [arr[index], arr[newIndex]] = [arr[newIndex], arr[index]];
    setTempLanguages(arr);
  };

  const changeLevel = (index, delta) => {
    const lang = tempLanguages[index];
    const meta = getLangMeta(lang.id);
    const levels = meta?.levels || ['A1', 'A2'];
    const currentIdx = levels.indexOf(lang.level);
    const newIdx = Math.max(0, Math.min(levels.length - 1, currentIdx + delta));
    const arr = [...tempLanguages];
    arr[index] = { ...lang, level: levels[newIdx] };
    setTempLanguages(arr);
  };

  return (
    <div className="page-content">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">鲨</div>
        <div className="profile-info">
          <h2>小鲨</h2>
          <p>多语言探索者 · 已学习 {totalDays} 天</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid">
        <div className="stats-tile">
          <div className="stats-tile-num">{TOTAL_STATS.totalWords}</div>
          <div className="stats-tile-label">总单词量</div>
        </div>
        <div className="stats-tile">
          <div className="stats-tile-num">{TOTAL_STATS.streak}</div>
          <div className="stats-tile-label">连续天数</div>
        </div>
      </div>

      {/* Menu */}
      <div style={{ fontSize: 12, color: '#9B9BB0', margin: '8px 0 8px 4px', letterSpacing: 0.5 }}>
        设置
      </div>

      <div className="menu-list">
        <div className="menu-item" onClick={() => setShowLangSettings(true)}>
          <div className="menu-icon"><Icon.Globe width={18} height={18} /></div>
          <div className="menu-text">
            <div className="menu-title">语言设置</div>
            <div className="menu-subtitle">{languages.length} 门语言 · 主语言：{getLangMeta(languages[0]?.id)?.name}</div>
          </div>
          <Icon.ChevronRight width={18} height={18} className="menu-arrow" />
        </div>
        <div className="menu-item" onClick={() => setShowGoalSettings(true)}>
          <div className="menu-icon"><Icon.Target width={18} height={18} /></div>
          <div className="menu-text">
            <div className="menu-title">每日目标</div>
            <div className="menu-subtitle">每日总学习 {dailyGoal} 分钟</div>
          </div>
          <Icon.ChevronRight width={18} height={18} className="menu-arrow" />
        </div>
        <div className="menu-item">
          <div className="menu-icon"><Icon.Bell width={18} height={18} /></div>
          <div className="menu-text">
            <div className="menu-title">提醒设置</div>
            <div className="menu-subtitle">每天 20:00 提醒学习</div>
          </div>
          <Icon.ChevronRight width={18} height={18} className="menu-arrow" />
        </div>
        <div className="menu-item" onClick={() => setShowVoiceDiagnostics(true)}>
          <div className="menu-icon" style={{ background: 'rgba(31, 138, 91, 0.12)', color: '#1F8A5B' }}><Icon.Bell width={18} height={18} /></div>
          <div className="menu-text">
            <div className="menu-title">语音诊断</div>
            <div className="menu-subtitle">测试各发音引擎可用性 · 查看系统语音包</div>
          </div>
          <Icon.ChevronRight width={18} height={18} className="menu-arrow" />
        </div>
        <div className="menu-item">
          <div className="menu-icon"><Icon.Info width={18} height={18} /></div>
          <div className="menu-text">
            <div className="menu-title">关于 Polyglot</div>
            <div className="menu-subtitle">版本 1.0.0</div>
          </div>
          <Icon.ChevronRight width={18} height={18} className="menu-arrow" />
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: 12, color: '#C0C0D0', marginTop: 24 }}>
        Made with ♥ for polyglots
      </p>

      {/* Language Settings Sheet */}
      {showLangSettings && (
        <BottomSheet
          title="语言设置"
          subtitle={`${tempLanguages.length}/5 门语言 · 第一位为主语言`}
          onClose={() => setShowLangSettings(false)}
        >
          <div style={{ marginBottom: 14 }}>
            {tempLanguages.map((lang, idx) => {
              const meta = getLangMeta(lang.id);
              const isFirst = idx === 0;
              return (
                <div key={lang.id} className={`lang-setting-item ${isFirst ? 'primary' : ''}`}>
                  <div className="drag-handle">
                    <Icon.Drag width={16} height={16} />
                  </div>
                  <div className="lang-flag" style={{ width: 38, height: 38, borderRadius: 10, background: meta?.color, fontSize: 18 }}>
                    <span className="flag-emoji">{meta?.flag}</span>
                  </div>
                  <div className="lang-setting-info">
                    <div className="lang-setting-name">
                      {meta?.name}
                      {isFirst && <span className="primary-badge">主语言</span>}
                    </div>
                    <div className="lang-setting-meta">
                      等级：{lang.level} · 每日 {isFirst ? allocationPreview.primary.minutes : allocationPreview.secondary.minutes} 分钟
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <button
                      className="btn-ghost"
                      style={{ padding: '2px 8px', fontSize: 16, color: idx === 0 ? '#C0C0D0' : '#2D4C7E' }}
                      onClick={() => moveLang(idx, -1)}
                      disabled={idx === 0}
                    >↑</button>
                    <button
                      className="btn-ghost"
                      style={{ padding: '2px 8px', fontSize: 16, color: idx === tempLanguages.length - 1 ? '#C0C0D0' : '#2D4C7E' }}
                      onClick={() => moveLang(idx, 1)}
                      disabled={idx === tempLanguages.length - 1}
                    >↓</button>
                  </div>
                </div>
              );
            })}
          </div>

          {tempLanguages.length < 5 && (
            <button
              className="btn-secondary"
              style={{ width: '100%', marginBottom: 12 }}
              onClick={() => setShowAddLang(true)}
            >
              <Icon.Plus width={16} height={16} />
              &nbsp;添加语言
            </button>
          )}

          {tempLanguages.length > 1 && (
            <div style={{ marginBottom: 12, fontSize: 12, color: '#6B6B80' }}>
              提示：上下箭头调整优先级，排第一的为主语言
            </div>
          )}

          <button className="btn-primary" onClick={handleSaveLanguages}>
            保存设置
          </button>
        </BottomSheet>
      )}

      {/* Add Language Sheet */}
      {showAddLang && (
        <BottomSheet
          title="添加语言"
          subtitle={`还可添加 ${5 - tempLanguages.length} 门`}
          onClose={() => setShowAddLang(false)}
        >
          <div className="lang-grid">
            {LANGUAGE_LIBRARY.map(lang => {
              const added = tempLanguages.some(l => l.id === lang.id);
              return (
                <div
                  key={lang.id}
                  className={`lang-option ${added ? 'disabled' : ''}`}
                  onClick={() => !added && handleAddLanguage(lang.id)}
                >
                  <span className="lang-option-flag">{lang.flag}</span>
                  <span className="lang-option-name">{lang.name}</span>
                </div>
              );
            })}
          </div>
        </BottomSheet>
      )}

      {/* Daily Goal Sheet */}
      {showGoalSettings && (
        <BottomSheet
          title="每日学习目标"
          subtitle="按优先级自动分配给各语言"
          onClose={() => setShowGoalSettings(false)}
        >
          <div className="slider-container">
            <div className="slider-header">
              <span style={{ fontSize: 14, color: '#6B6B80' }}>每日总时长</span>
              <span>
                <span className="slider-value">{dailyGoal}</span>
                <span className="slider-unit">分钟</span>
              </span>
            </div>
            <input
              type="range"
              className="time-slider"
              min="10"
              max="120"
              step="5"
              value={dailyGoal}
              onChange={e => setDailyGoal(Number(e.target.value))}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#9B9BB0', marginTop: 6 }}>
              <span>10 分钟</span>
              <span>120 分钟</span>
            </div>
          </div>

          <div className="allocation-preview">
            <div className="allocation-title">时间分配预览</div>
            <div className="allocation-bar">
              <div
                className="allocation-seg"
                style={{
                  width: '60%',
                  background: getLangMeta(tempLanguages[0]?.id)?.color || '#2D4C7E',
                }}
              />
              {secondaryLangs.map(l => (
                <div
                  key={l.id}
                  className="allocation-seg"
                  style={{
                    width: `${40 / secondaryLangs.length}%`,
                    background: getLangMeta(l.id)?.color || '#6B6B80',
                  }}
                />
              ))}
            </div>
            <div className="allocation-list">
              <div className="allocation-row">
                <div className="allocation-dot" style={{ background: getLangMeta(tempLanguages[0]?.id)?.color }}></div>
                <span className="allocation-lang">{getLangMeta(tempLanguages[0]?.id)?.name}（主语言 · 60%）</span>
                <span className="allocation-min">{allocationPreview.primary.minutes} 分钟</span>
              </div>
              {secondaryLangs.map(l => {
                const meta = getLangMeta(l.id);
                return (
                  <div key={l.id} className="allocation-row">
                    <div className="allocation-dot" style={{ background: meta?.color }}></div>
                    <span className="allocation-lang">{meta?.name}（辅语言）</span>
                    <span className="allocation-min">{allocationPreview.secondary.minutes} 分钟</span>
                  </div>
                );
              })}
            </div>
          </div>

           <button
             className="btn-primary"
             style={{ marginTop: 20 }}
             onClick={() => {
               setShowGoalSettings(false);
               showToast('目标已更新');
             }}
           >
             确认
           </button>
         </BottomSheet>
       )}

      {/* Voice Diagnostics Sheet */}
      {showVoiceDiagnostics && (
        <BottomSheet
          title="语音诊断"
          subtitle="测试各引擎可用性，排查发音问题"
          onClose={() => setShowVoiceDiagnostics(false)}
        >
          <div style={{ marginBottom: 14, display: 'flex', gap: 8 }}>
            <button
              className="btn-primary"
              style={{ flex: 1 }}
              disabled={diagRunning}
              onClick={async () => {
                setDiagRunning(true);
                const results = {};
                for (const lang of languages) {
                  const sample = window.APP_DATA.WORD_BANKS[lang.id]?.[0]?.word || 'hello';
                  results[lang.id] = await window.SPEECH_ENGINE.diagnose(lang.id, sample);
                }
                setDiagResults(results);
                setDiagRunning(false);
              }}
            >
              {diagRunning ? '测试中…' : '🔊 测试所有语言发音'}
            </button>
          </div>

          {Object.keys(diagResults).length === 0 && !diagRunning && (
            <div style={{ textAlign: 'center', padding: '30px 16px', color: '#9B9BB0', fontSize: 13 }}>
              点击上方按钮测试各引擎可用性<br/>帮助排查为什么没声音
            </div>
          )}

          {diagRunning && (
            <div style={{ textAlign: 'center', padding: '24px 16px', color: '#6B6B80', fontSize: 13 }}>
              正在测试各TTS引擎，请稍候…
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {languages.map(lang => {
              const meta = getLangMeta(lang.id);
              const r = diagResults[lang.id];
              if (!r) return null;
              return (
                <div key={lang.id} style={{ background: '#FAF8F4', borderRadius: 14, padding: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <span style={{ fontSize: 20 }}>{meta?.flag}</span>
                    <span style={{ fontWeight: 600, color: '#1A1A2E', fontSize: 15 }}>{meta?.name}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
                    {[{ key: 'baidu', label: '百度TTS' },
                       { key: 'youdao', label: '有道TTS' },
                       { key: 'google', label: 'Google TTS' }].map(({ key, label }) => (
                      <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 72, color: '#6B6B80' }}>{label}</span>
                        {r[key]?.ok ? (
                          <>
                            <span style={{ color: '#1F8A5B', fontWeight: 600 }}>✓ 可用</span>
                            <span style={{ color: '#9B9BB0' }}>{r[key].durationMs}ms</span>
                          </>
                        ) : (
                          <>
                            <span style={{ color: '#E85050', fontWeight: 500 }}>✗ 不可用</span>
                            <span style={{ color: '#9B9BB0', fontSize: 11 }}>{r[key].error}</span>
                          </>
                        )}
                      </div>
                    ))}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 72, color: '#6B6B80' }}>系统语音</span>
                      {r.synth?.available ? (
                        <>
                          <span style={{ color: '#1F8A5B', fontWeight: 600 }}>✓ 已安装</span>
                          <span style={{ color: '#9B9BB0', fontSize: 11 }}>{r.synth.voiceName} ({r.synth.voiceLang})</span>
                        </>
                      ) : (
                        <span style={{ color: '#E85050' }}>✗ 未安装对应语音包</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* System voice list */}
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1A2E', marginBottom: 8 }}>系统已安装语音包</div>
            <div style={{ background: '#FAF8F4', borderRadius: 12, padding: '10px 12px', maxHeight: 160, overflowY: 'auto', fontSize: 11, color: '#6B6B80', fontFamily: 'monospace' }}>
              {(() => {
                const voices = window.SPEECH_ENGINE.getSystemVoices();
                if (!voices || voices.length === 0) return <div>（语音列表尚未加载，点击任意喇叭后刷新）</div>;
                return voices.map((v, i) => (
                  <div key={i} style={{ padding: '3px 0' }}>
                    {v.default && <span style={{ color: '#1F8A5B' }}>★ </span>}
                    {v.name} <span style={{ color: '#9B9BB0' }}>[{v.lang}]</span>
                  </div>
                ));
              })()}
            </div>
          </div>

          <div style={{ marginTop: 14, fontSize: 11, color: '#9B9BB0', lineHeight: 1.6 }}>
            💡 小贴士：真人发音需要联网。在线引擎失败时会自动降级到系统合成音。
            如系统没有对应语音包，可在设置 → 时间和语言 → 语音 → 添加语音 中安装。
          </div>
        </BottomSheet>
      )}
    </div>
  );
}

window.ProfilePage = ProfilePage;
