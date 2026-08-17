// ===== Stats Page =====

function StatsPage({ languages }) {
  const barChartRef = useRef(null);
  const pieChartRef = useRef(null);
  const { WEEKLY_DATA, LANG_TIME_DISTRIBUTION, TOTAL_STATS } = window.APP_DATA;

  const totalWeekMin = WEEKLY_DATA.reduce((s, d) => s + d.minutes, 0);

  useEffect(() => {
    if (!barChartRef.current) return;
    const chart = echarts.init(barChartRef.current);
    chart.setOption({
      grid: { top: 20, right: 10, bottom: 24, left: 30 },
      xAxis: {
        type: 'category',
        data: WEEKLY_DATA.map(d => d.day),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#6B6B80', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        show: false,
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#1A1A2E',
        borderWidth: 0,
        textStyle: { color: '#fff', fontSize: 12 },
        formatter: (params) => `${params[0].name}：${params[0].value} 分钟`,
      },
      series: [{
        type: 'bar',
        data: WEEKLY_DATA.map((d, i) => ({
          value: d.minutes,
          itemStyle: {
            color: i === WEEKLY_DATA.length - 1
              ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: '#E8734A' },
                  { offset: 1, color: '#F0A57D' },
                ])
              : new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: '#2D4C7E' },
                  { offset: 1, color: '#6B8AB8' },
                ]),
            borderRadius: [6, 6, 0, 0],
          },
        })),
        barWidth: 18,
        label: {
          show: true,
          position: 'top',
          color: '#2D4C7E',
          fontSize: 11,
          fontWeight: 600,
          formatter: '{c}',
        },
      }],
    });

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);
    return () => {
      chart.dispose();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!pieChartRef.current) return;
    const chart = echarts.init(pieChartRef.current);

    const pieData = LANG_TIME_DISTRIBUTION.map(d => {
      const meta = getLangMeta(d.id);
      return { name: meta?.name || d.name, value: d.minutes, itemStyle: { color: meta?.color } };
    });

    chart.setOption({
      tooltip: {
        trigger: 'item',
        backgroundColor: '#1A1A2E',
        borderWidth: 0,
        textStyle: { color: '#fff', fontSize: 12 },
        formatter: '{b}：{c} 分钟 ({d}%)',
      },
      series: [{
        type: 'pie',
        radius: ['55%', '78%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: 'center',
          formatter: () => `{total|${totalWeekMin}}\n{label|本周总分钟}`,
          rich: {
            total: {
              fontSize: 28,
              fontWeight: 'bold',
              color: '#1A1A2E',
              fontFamily: 'DM Serif Display, serif',
              lineHeight: 34,
            },
            label: {
              fontSize: 11,
              color: '#6B6B80',
              lineHeight: 18,
            },
          },
        },
        labelLine: { show: false },
        data: pieData,
        itemStyle: {
          borderRadius: 4,
          borderColor: '#fff',
          borderWidth: 3,
        },
      }],
    });

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);
    return () => {
      chart.dispose();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="page-content">
      <div style={{ padding: '6px 0 14px' }}>
        <h2 style={{ fontSize: 24, marginBottom: 4 }}>学习统计</h2>
        <p style={{ fontSize: 13, color: '#6B6B80' }}>你的多语言精进足迹</p>
      </div>

      {/* Streak */}
      <div className="streak-big">
        <div className="streak-icon">
          <Icon.Flame width={28} height={28} style={{ color: '#fff' }} />
        </div>
        <div className="streak-text">
          <div className="streak-num">{TOTAL_STATS.streak} 天</div>
          <div className="streak-label">连续学习 · 保持住这股劲！</div>
        </div>
      </div>

      {/* Key Stats Grid */}
      <div className="stats-grid">
        <div className="stats-tile">
          <div className="stats-tile-num">{TOTAL_STATS.totalDays}</div>
          <div className="stats-tile-label">累计学习天数</div>
        </div>
        <div className="stats-tile">
          <div className="stats-tile-num">{TOTAL_STATS.totalWords}</div>
          <div className="stats-tile-label">累计单词量</div>
        </div>
      </div>

      {/* Weekly Bar Chart */}
      <div className="stats-card">
        <div className="stats-card-title">本周学习时长</div>
        <div id="bar-chart" ref={barChartRef}></div>
      </div>

      {/* Language Distribution */}
      <div className="stats-card">
        <div className="stats-card-title">各语言占比</div>
        <div id="pie-chart" ref={pieChartRef}></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
          {LANG_TIME_DISTRIBUTION.map(d => {
            const meta = getLangMeta(d.id);
            const pct = Math.round((d.minutes / totalWeekMin) * 100);
            return (
              <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                <span style={{ fontSize: 16 }}>{meta?.flag}</span>
                <span style={{ flex: 1, color: '#1A1A2E', fontWeight: 500 }}>{meta?.name}</span>
                <span style={{ color: '#6B6B80' }}>{d.minutes} 分钟</span>
                <span style={{ color: meta?.color, fontWeight: 600, minWidth: 40, textAlign: 'right' }}>{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

window.StatsPage = StatsPage;
