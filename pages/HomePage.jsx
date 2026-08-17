// ===== Home Page =====

function HomePage({ languages, onStartLearning, onOpenLanguage, todayDone, todayGoal, onAddLanguage, showToast }) {
  const [showAddSheet, setShowAddSheet] = useState(false);
  const { LANGUAGE_LIBRARY } = window.APP_DATA;
  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 6) return '凌晨好';
    if (h < 12) return '早上好';
    if (h < 14) return '中午好';
    if (h < 18) return '下午好';
    return '晚上好';
  })();

  const primaryLang = languages.find(l => l.priority === 'primary') || languages[0];
  const primaryMeta = getLangMeta(primaryLang?.id);

  return (
    <div className="page-content">
      {/* Greeting */}
      <div className="greeting-header">
        <div className="greeting-text">
          <h2>{greeting}，小鲨</h2>
          <p>今天也要多语言精进哦 ✦</p>
        </div>
        <div className="avatar-small">鲨</div>
      </div>

      {/* Today Progress Widget */}
      <div className="today-widget">
        <div className="today-widget-text">
          <h3>今日学习</h3>
          <p>已完成 {todayDone} / {todayGoal} 分钟<br/>保持节奏，继续加油</p>
        </div>
        <ProgressRing value={todayDone} max={todayGoal} size={96} strokeWidth={8} color="#E8734A" />
      </div>

      {/* Language List */}
      <div className="section-header">
        <span className="section-title">我的语言</span>
        <span className="section-link" onClick={() => alert('去语言管理')}>管理</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {languages.map(lang => {
          const meta = getLangMeta(lang.id);
          return (
            <LanguageCard
              key={lang.id}
              lang={lang}
              langMeta={meta}
              onClick={() => onOpenLanguage(lang.id)}
            />
          );
        })}
        {languages.length < 5 && (
          <div
            className="add-lang-card"
            onClick={() => setShowAddSheet(true)}
          >
            <div className="add-lang-icon">
              <Icon.Plus width={22} height={22} />
            </div>
            <div className="add-lang-text">
              <span className="add-lang-title">添加语言</span>
              <span className="add-lang-sub">最多可学 5 门</span>
            </div>
            <Icon.ChevronRight width={18} height={18} style={{ color: '#C0C0D0' }} />
          </div>
        )}
      </div>

      {/* Start Button */}
      <div style={{ marginTop: 24 }}>
        <button className="btn-primary accent" onClick={() => onStartLearning(primaryLang.id)}>
          <Icon.Play width={18} height={18} />
          开始今日学习 · {primaryMeta?.name}
        </button>
      </div>

      {/* Daily tip */}
      <div style={{
        marginTop: 20, padding: 14, borderRadius: 14,
        background: '#fff', fontSize: 12, color: '#6B6B80',
        border: '1px solid rgba(26,26,46,0.04)',
        display: 'flex', gap: 10, alignItems: 'flex-start'
      }}>
        <Icon.Info width={18} height={18} style={{ color: '#E8734A', flexShrink: 0, marginTop: 1 }} />
        <span>💡 <strong style={{ color: '#1A1A2E' }}>多语言小贴士：</strong>主语言每天深度学，辅语言轮流轻量复习，避免混淆。今天该复习 <strong style={{ color: '#2D4C7E' }}>{getLangMeta(languages[1]?.id)?.name}</strong> 啦。</span>
      </div>
      <p style={{ textAlign: 'center', fontSize: 12, color: '#C0C0D0', marginTop: 24 }}>
        Made with ♥ for polyglots
      </p>

      {/* Add Language Sheet */}
      {showAddSheet && (
        <BottomSheet
          title="添加语言"
          subtitle={`还可添加 ${5 - languages.length} 门`}
          onClose={() => setShowAddSheet(false)}
        >
          <div className="lang-grid">
            {LANGUAGE_LIBRARY.map(lang => {
              const added = languages.some(l => l.id === lang.id);
              const full = languages.length >= 5;
              const disabled = added || full;
              return (
                <div
                  key={lang.id}
                  className={`lang-option ${disabled ? 'disabled' : ''}`}
                  onClick={() => {
                    if (added) return;
                    if (full) {
                      showToast('最多添加 5 门语言');
                      return;
                    }
                    onAddLanguage(lang.id);
                    setShowAddSheet(false);
                  }}
                >
                  <span className="lang-option-flag">{lang.flag}</span>
                  <span className="lang-option-name">{lang.name}</span>
                </div>
              );
            })}
          </div>
        </BottomSheet>
      )}
    </div>
  );
}

window.HomePage = HomePage;
