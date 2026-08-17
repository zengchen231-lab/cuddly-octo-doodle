// ===== Learn Page =====

function LearnPage({ languageId, onBack, onFinish }) {
  const meta = getLangMeta(languageId);
  const wordBank = window.APP_DATA.WORD_BANKS[languageId] || [];
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCount, setKnownCount] = useState(0);
  const [unknownCount, setUnknownCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [startTime] = useState(Date.now());

  const totalCards = Math.min(8, wordBank.length);
  const currentWord = wordBank[cardIndex];

  const handleKnow = () => {
    setKnownCount(k => k + 1);
    nextCard();
  };

  const handleUnknown = () => {
    setUnknownCount(u => u + 1);
    nextCard();
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      if (cardIndex + 1 >= totalCards) {
        setFinished(true);
      } else {
        setCardIndex(i => i + 1);
      }
    }, 150);
  };

  const handleRestart = () => {
    setCardIndex(0);
    setIsFlipped(false);
    setKnownCount(0);
    setUnknownCount(0);
    setFinished(false);
  };

  const studyMinutes = Math.max(3, Math.round((Date.now() - startTime) / 60000));
  const accuracy = totalCards > 0 ? Math.round((knownCount / totalCards) * 100) : 0;

  if (finished) {
    return (
      <div className="page-content">
        <div className="learn-header">
          <div className="learn-back" onClick={onBack}>
            <Icon.Back width={18} height={18} />
          </div>
          <div className="learn-title">
            <h3>学习完成</h3>
            <p>{meta?.name} · 今日练习</p>
          </div>
        </div>

        <div className="summary-wrap">
          <div className="summary-icon">
            <Icon.Trophy width={36} height={36} style={{ color: '#fff' }} />
          </div>
          <h2 className="summary-title">太棒了！</h2>
          <p className="summary-sub">完成了一组 {meta?.name} 单词学习</p>

          <div className="summary-stats">
            <div className="summary-stat">
              <div className="summary-stat-num">{studyMinutes}</div>
              <div className="summary-stat-label">学习分钟</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-num">{totalCards}</div>
              <div className="summary-stat-label">新学单词</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-num">{accuracy}%</div>
              <div className="summary-stat-label">正确率</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn-secondary" style={{ flex: 1 }} onClick={handleRestart}>
              <Icon.Rotate width={16} height={16} />
              &nbsp;再来一组
            </button>
            <button className="btn-primary" style={{ flex: 1 }} onClick={onBack}>
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="learn-header">
        <div className="learn-back" onClick={onBack}>
          <Icon.Back width={18} height={18} />
        </div>
        <div className="learn-title">
          <h3>{meta?.name} · 核心词汇</h3>
          <p>第 {cardIndex + 1} 词 / 共 {totalCards} 词</p>
        </div>
      </div>

      {/* Lesson progress dots */}
      <div className="lesson-progress">
        {Array.from({ length: totalCards }).map((_, i) => (
          <div
            key={i}
            className={`lesson-dot ${i < cardIndex ? 'done' : i === cardIndex ? 'current' : ''}`}
          />
        ))}
      </div>

      {/* Word Card */}
      <div className="word-card-wrap">
        <div
          className={`word-card ${isFlipped ? 'flipped' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className="word-card-face word-card-front">
            <span className="word-lang-tag">{meta?.name}</span>
            <div style={{ position: 'absolute', top: 14, right: 18 }}>
              <SpeakerBtn langId={languageId} text={currentWord.word} size={18} color="#2D4C7E" />
            </div>
            <div className="word-title">{currentWord.word}</div>
            <div className="word-phonetic">{currentWord.phonetic}</div>
            <div className="tap-hint">
              <Icon.Rotate width={14} height={14} />
              点击卡片查看释义
            </div>
          </div>
          <div className="word-card-face word-card-back">
            <span className="word-lang-tag">释义</span>
            <div style={{ position: 'absolute', top: 14, right: 18 }}>
              <SpeakerBtn langId={languageId} text={currentWord.example.replace(/[（(].*[）)]/g, '')} size={18} color="#E8734A" />
            </div>
            <div className="word-meaning">{currentWord.meaning}</div>
            <div className="word-example">
              <strong>例句：</strong><br/>
              {currentWord.example}
            </div>
            <div className="tap-hint">
              <Icon.Rotate width={14} height={14} />
              点击翻回正面
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="learn-actions">
        <button className="btn-unknown" onClick={handleUnknown}>
          <Icon.X width={18} height={18} />
          不认识
        </button>
        <button className="btn-know" onClick={handleKnow}>
          <Icon.Check width={18} height={18} />
          认识
        </button>
      </div>

      <p style={{ textAlign: 'center', fontSize: 12, color: '#9B9BB0', marginTop: 14 }}>
        左右滑动或点击按钮切换下一张
      </p>
    </div>
  );
}

window.LearnPage = LearnPage;
