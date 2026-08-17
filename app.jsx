// ===== App Root =====

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [languages, setLanguages] = useState(window.APP_DATA.INITIAL_LANGUAGES);
  const [dailyGoal, setDailyGoal] = useState(30);
  const [todayDone, setTodayDone] = useState(12);
  const [learningLangId, setLearningLangId] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  // Global TTS failure listener — shows helpful toast when no engine can play
  useEffect(() => {
    const handler = (e) => {
      const d = e.detail || {};
      const langName = d.langName || d.langId || '';
      if (d.reason === 'no-voice-pack') {
        showToast(`⚠️ 当前系统未安装${langName}语音包，发音可能不准确`);
      } else if (d.reason === 'browser-unsupported') {
        showToast('⚠️ 浏览器不支持语音合成');
      } else if (d.reason === 'synth-error') {
        showToast('⚠️ 语音播放失败');
      }
    };
    document.addEventListener('tts-failure', handler);
    return () => document.removeEventListener('tts-failure', handler);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setLearningLangId(null);
  };

  const handleStartLearning = (langId) => {
    setLearningLangId(langId);
    setActiveTab('learn');
  };

  const handleAddLanguage = (langId) => {
    const lib = window.APP_DATA.LANGUAGE_LIBRARY.find(l => l.id === langId);
    if (!lib) return;
    const newLang = {
      id: langId,
      priority: 'secondary',
      level: lib.levels?.[0] || 'A1',
      dailyGoalMin: 5,
      progress: 0,
      status: '新加入',
    };
    setLanguages(prev => [...prev, newLang]);
    showToast(`已添加 ${lib.name}`);
  };

  const handleBackFromLearn = () => {
    setLearningLangId(null);
    // update progress
    setTodayDone(prev => Math.min(dailyGoal, prev + 5));
    setActiveTab('home');
  };

  const renderPage = () => {
    // Special: learn page with language context
    if (activeTab === 'learn' && learningLangId) {
      return (
        <LearnPage
          languageId={learningLangId}
          onBack={handleBackFromLearn}
          onFinish={handleBackFromLearn}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomePage
            languages={languages}
            onStartLearning={handleStartLearning}
            onOpenLanguage={handleStartLearning}
            todayDone={todayDone}
            todayGoal={dailyGoal}
            onAddLanguage={handleAddLanguage}
            showToast={showToast}
          />
        );
      case 'learn':
        // default learn view: show primary language
        const primary = languages.find(l => l.priority === 'primary') || languages[0];
        return (
          <LearnPage
            languageId={primary?.id || 'en'}
            onBack={() => setActiveTab('home')}
            onFinish={() => setActiveTab('home')}
          />
        );
      case 'compare':
        return <ComparePage languages={languages} />;
      case 'stats':
        return <StatsPage languages={languages} />;
      case 'profile':
        return (
          <ProfilePage
            languages={languages}
            setLanguages={setLanguages}
            dailyGoal={dailyGoal}
            setDailyGoal={setDailyGoal}
            totalDays={window.APP_DATA.TOTAL_STATS.totalDays}
            showToast={showToast}
          />
        );
      default:
        return null;
    }
  };

  // Determine which tab to highlight
  const highlightTab = activeTab;

  return (
    <div className="app-container">
      <StatusBar />
      <div className="page-container">
        {renderPage()}
      </div>
      <TabBar activeTab={highlightTab} onTabChange={handleTabChange} />
      <Toast message={toast} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
