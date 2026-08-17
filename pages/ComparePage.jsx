// ===== Compare Page =====

function ComparePage({ languages }) {
  const [selectedLangs, setSelectedLangs] = useState(() => {
    return languages.slice(0, Math.min(2, languages.length)).map(l => l.id);
  });

  const toggleLang = (langId) => {
    setSelectedLangs(prev => {
      if (prev.includes(langId)) {
        if (prev.length <= 2) return prev;
        return prev.filter(id => id !== langId);
      }
      if (prev.length >= 3) return prev;
      return [...prev, langId];
    });
  };

  const langColors = {};
  languages.forEach(l => {
    const meta = getLangMeta(l.id);
    langColors[l.id] = meta?.color || '#2D4C7E';
  });

  const mixedCards = useMemo(() => {
    const cards = [];

    // Cognate cards (type: cognate)
    window.APP_DATA.COGNATE_GROUPS.forEach((group, idx) => {
      if (selectedLangs.every(langId => group.words[langId])) {
        cards.push({
          type: 'cognate',
          key: `cog-${idx}`,
          data: group,
        });
      }
    });

    // False friend cards (type: falseFriend)
    window.APP_DATA.FALSE_FRIENDS.forEach((group, idx) => {
      if (group.pairs.every(p => selectedLangs.includes(p.lang))) {
        cards.push({
          type: 'falseFriend',
          key: `ff-${idx}`,
          data: group,
        });
      }
    });

    // Grammar cards (type: grammar)
    window.APP_DATA.GRAMMAR_COMPARISONS.forEach((group, idx) => {
      const filteredSentences = group.sentences.filter(s => selectedLangs.includes(s.lang));
      if (filteredSentences.length >= 2) {
        cards.push({
          type: 'grammar',
          key: `gr-${idx}`,
          data: { ...group, sentences: filteredSentences },
        });
      }
    });

    // Interleave: alternate types for visual rhythm
    // Simple approach: cognate, falseFriend, grammar, cognate, ...
    const byType = { cognate: [], falseFriend: [], grammar: [] };
    cards.forEach(c => byType[c.type].push(c));

    const result = [];
    const maxLen = Math.max(byType.cognate.length, byType.falseFriend.length, byType.grammar.length);
    const order = ['cognate', 'falseFriend', 'grammar'];
    for (let i = 0; i < maxLen; i++) {
      order.forEach(t => {
        if (byType[t][i]) result.push(byType[t][i]);
      });
    }
    return result;
  }, [selectedLangs]);

  const typeLabels = {
    cognate: { label: '同源词', color: '#2D4C7E', bg: 'rgba(45, 76, 126, 0.1)' },
    falseFriend: { label: '假朋友', color: '#E85050', bg: 'rgba(232, 80, 80, 0.1)' },
    grammar: { label: '语法对比', color: '#1F8A5B', bg: 'rgba(31, 138, 91, 0.1)' },
  };

  const renderCard = (card) => {
    const { type, key, data } = card;
    const style = typeLabels[type];

    if (type === 'cognate') {
      return (
        <div key={key} className="compare-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <span className="type-tag" style={{ background: style.bg, color: style.color }}>
              {style.label}
            </span>
          </div>
          <div className="compare-card-title">{data.title}</div>
          <div className="compare-card-sub">{data.sub} · 含义：{data.meaning}</div>
          <div className="compare-words">
            {selectedLangs.map(langId => {
              const meta = getLangMeta(langId);
              return (
                <div key={langId} className="compare-word-row" style={{ '--row-color': meta?.color }}>
                  <span className="compare-word-lang">{meta?.flag} {meta?.name}</span>
                  <span className="compare-word-text">{data.words[langId]}</span>
                  <SpeakerBtn langId={langId} text={data.words[langId]} size={16} color={meta?.color} />
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (type === 'falseFriend') {
      return (
        <div key={key} className="compare-card" style={{ borderColor: 'rgba(232, 80, 80, 0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <span className="type-tag" style={{ background: style.bg, color: style.color }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 2 }}>
                <path d="M12 9v4M12 17h.01"/>
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
              </svg>
              {style.label}
            </span>
          </div>
          <div className="compare-card-title">{data.title}</div>
          <div className="compare-card-sub">{data.sub}</div>
          <div className="compare-words">
            {data.pairs.map((pair, pidx) => {
              const meta = getLangMeta(pair.lang);
              return (
                <div key={pidx} className="compare-word-row" style={{ '--row-color': meta?.color }}>
                  <span className="compare-word-lang">{meta?.flag} {meta?.name}</span>
                  <span className="compare-word-text" style={{ color: '#E85050' }}>{pair.word}</span>
                  <span className="compare-word-meaning">= {pair.meaning}</span>
                  <SpeakerBtn langId={pair.lang} text={pair.word} size={16} color="#E85050" />
                </div>
              );
            })}
          </div>
          <div style={{
            marginTop: 12, padding: '10px 14px', borderRadius: 10,
            background: 'rgba(232, 80, 80, 0.08)',
            fontSize: 12, color: '#E85050', fontWeight: 500
          }}>
            ⚠️ {data.warning}
          </div>
        </div>
      );
    }

    if (type === 'grammar') {
      return (
        <div key={key} className="compare-card" style={{ borderColor: 'rgba(31, 138, 91, 0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <span className="type-tag" style={{ background: style.bg, color: style.color }}>
              {style.label}
            </span>
          </div>
          <div className="compare-card-title">{data.title}</div>
          <div className="compare-card-sub">{data.sub}</div>
          <div>
            {data.sentences.map((s, sidx) => {
              const meta = getLangMeta(s.lang);
              return (
                <div key={sidx} className="grammar-sentence-row" style={{ '--row-color': meta?.color }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: 18 }}>{meta?.flag}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: meta?.color }}>{meta?.name}</span>
                  </div>
                  <div className="grammar-sentence">{s.sentence}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <SpeakerBtn langId={s.lang} text={s.sentence} size={16} color={meta?.color} />
                    <span style={{ fontSize: 11, color: '#9B9BB0' }}>听例句</span>
                  </div>
                  <div className="grammar-structure">
                    {s.tags.map((tag, tidx) => (
                      <span key={tidx} className="tag">{tag}</span>
                    ))}
                    <span style={{ marginLeft: 8, opacity: 0.7 }}>{s.structure}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="page-content">
      <div style={{ padding: '6px 0 4px' }}>
        <h2 style={{ fontSize: 24, marginBottom: 4 }}>跨语言对比</h2>
        <p style={{ fontSize: 13, color: '#6B6B80' }}>上下滑动，发现语言的关联与差异</p>
      </div>

      {/* Language selector */}
      <div style={{ fontSize: 13, color: '#6B6B80', marginBottom: 8, marginTop: 16 }}>
        选择对比语言（2-3 门）
      </div>
      <div className="lang-selector-chips">
        {languages.map(lang => {
          const meta = getLangMeta(lang.id);
          const selected = selectedLangs.includes(lang.id);
          return (
            <div
              key={lang.id}
              className={`lang-chip ${selected ? 'selected' : ''}`}
              style={{ '--chip-color': meta?.color }}
              onClick={() => toggleLang(lang.id)}
            >
              <span className="chip-flag">{meta?.flag}</span>
              <span>{meta?.name}</span>
            </div>
          );
        })}
      </div>

      {/* Type legend */}
      <div style={{ display: 'flex', gap: 8, marginTop: 4, marginBottom: 16, flexWrap: 'wrap' }}>
        {Object.entries(typeLabels).map(([key, val]) => (
          <span key={key} className="type-tag" style={{ background: val.bg, color: val.color, fontSize: 11 }}>
            {val.label}
          </span>
        ))}
      </div>

      {/* Mixed cards feed */}
      <div>
        {mixedCards.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#9B9BB0' }}>
            <Icon.Compare width={48} height={48} style={{ opacity: 0.25, marginBottom: 12 }} />
            <p style={{ fontSize: 13 }}>所选语言暂无对比内容</p>
            <p style={{ fontSize: 12, marginTop: 4 }}>试试添加更多语言组合</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {mixedCards.map(card => renderCard(card))}
          </div>
        )}
      </div>
    </div>
  );
}

window.ComparePage = ComparePage;
