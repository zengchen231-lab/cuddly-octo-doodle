// ===== Mock Data =====

const LANGUAGE_LIBRARY = [
  { id: 'en', name: '英语', flag: '🇬🇧', color: '#2D4C7E', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  { id: 'ja', name: '日语', flag: '🇯🇵', color: '#E85050', levels: ['N5', 'N4', 'N3', 'N2', 'N1'] },
  { id: 'ko', name: '韩语', flag: '🇰🇷', color: '#3D7A7A', levels: ['初级1', '初级2', '中级1', '中级2', '高级'] },
  { id: 'fr', name: '法语', flag: '🇫🇷', color: '#4A7FC4', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  { id: 'es', name: '西班牙语', flag: '🇪🇸', color: '#D4692A', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  { id: 'de', name: '德语', flag: '🇩🇪', color: '#FFD43B', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  { id: 'it', name: '意大利语', flag: '🇮🇹', color: '#2A7A3D', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  { id: 'pt', name: '葡萄牙语', flag: '🇵🇹', color: '#3D5A8E', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  { id: 'ru', name: '俄语', flag: '🇷🇺', color: '#B02A3D', levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
  { id: 'zh-HK', name: '粤语', flag: '🇭🇰', color: '#D42B2B', levels: ['入门', '初级', '中级', '高级'] },
  { id: 'ar', name: '阿拉伯语', flag: '🇸🇦', color: '#0A6E3A', levels: ['初级', '中级', '高级'] },
];

const INITIAL_LANGUAGES = [
  { id: 'en', priority: 'primary', level: 'A2', dailyGoalMin: 18, progress: 0.35, status: '今日待学' },
  { id: 'ja', priority: 'secondary', level: 'N5', dailyGoalMin: 7, progress: 0.15, status: '今日轮换' },
  { id: 'fr', priority: 'secondary', level: 'A1', dailyGoalMin: 5, progress: 0.6, status: '复习中' },
];

// Word banks per language (simplified)
const WORD_BANKS = {
  en: [
    { word: 'water', phonetic: '/ˈwɔːtər/', meaning: '水', example: 'I drink a glass of water every morning.' },
    { word: 'gift', phonetic: '/ɡɪft/', meaning: '礼物', example: 'She gave me a beautiful gift.' },
    { word: 'kind', phonetic: '/kaɪnd/', meaning: '善良的；种类', example: 'He is a very kind person.' },
    { word: 'time', phonetic: '/taɪm/', meaning: '时间', example: 'Time flies when you are having fun.' },
    { word: 'book', phonetic: '/bʊk/', meaning: '书', example: 'I read a book before bed.' },
    { word: 'friend', phonetic: '/frend/', meaning: '朋友', example: 'She is my best friend.' },
    { word: 'school', phonetic: '/skuːl/', meaning: '学校', example: 'I walk to school every day.' },
    { word: 'happy', phonetic: '/ˈhæpi/', meaning: '快乐的', example: 'I am very happy today.' },
    { word: 'travel', phonetic: '/ˈtrævəl/', meaning: '旅行', example: 'I love to travel the world.' },
    { word: 'morning', phonetic: '/ˈmɔːrnɪŋ/', meaning: '早晨', example: 'Good morning, everyone!' },
  ],
  ja: [
    { word: '水 (mizu)', phonetic: '/みず/', meaning: '水', example: '水を一杯ください。(请给我一杯水。)' },
    { word: '贈り物 (okurimono)', phonetic: '/おくりもの/', meaning: '礼物', example: '彼女に贈り物をあげた。(我给了她礼物。)' },
    { word: '親切 (shinsetsu)', phonetic: '/しんせつ/', meaning: '亲切', example: '彼はとても親切です。(他很亲切。)' },
    { word: '時間 (jikan)', phonetic: '/じかん/', meaning: '时间', example: '時間がありません。(没时间了。)' },
    { word: '本 (hon)', phonetic: '/ほん/', meaning: '书', example: '本を読みます。(我读书。)' },
    { word: '友達 (tomodachi)', phonetic: '/ともだち/', meaning: '朋友', example: '彼は私の友達です。(他是我朋友。)' },
    { word: '学校 (gakkou)', phonetic: '/がっこう/', meaning: '学校', example: '学校に行きます。(我去学校。)' },
    { word: '嬉しい (ureshii)', phonetic: '/うれしい/', meaning: '高兴的', example: 'とても嬉しいです。(非常高兴。)' },
    { word: '旅行 (ryokou)', phonetic: '/りょこう/', meaning: '旅行', example: '日本を旅行します。(在日本旅行。)' },
    { word: '朝 (asa)', phonetic: '/あさ/', meaning: '早晨', example: '朝ごはんを食べます。(吃早饭。)' },
  ],
  fr: [
    { word: 'eau', phonetic: '/o/', meaning: '水', example: 'Je bois un verre d\'eau.' },
    { word: 'cadeau', phonetic: '/kado/', meaning: '礼物', example: 'Elle m\'a fait un cadeau.' },
    { word: 'gentil', phonetic: '/ʒɑ̃ti/', meaning: '善良的', example: 'Il est très gentil.' },
    { word: 'temps', phonetic: '/tɑ̃/', meaning: '时间；天气', example: 'Je n\'ai pas le temps.' },
    { word: 'livre', phonetic: '/livʁ/', meaning: '书', example: 'Je lis un livre.' },
    { word: 'ami', phonetic: '/ami/', meaning: '朋友', example: 'C\'est mon meilleur ami.' },
    { word: 'école', phonetic: '/ekɔl/', meaning: '学校', example: 'Je vais à l\'école.' },
    { word: 'heureux', phonetic: '/œʁø/', meaning: '快乐的', example: 'Je suis très heureux.' },
    { word: 'voyage', phonetic: '/vwajaʒ/', meaning: '旅行', example: 'J\'aime voyager.' },
    { word: 'matin', phonetic: '/matɛ̃/', meaning: '早晨', example: 'Bonjour, bon matin!' },
  ],
  de: [
    { word: 'Wasser', phonetic: '/ˈvasɐ/', meaning: '水', example: 'Ich trinke ein Glas Wasser.' },
    { word: 'Gift', phonetic: '/ɡɪft/', meaning: '毒药', example: 'Das ist Gift! (这是毒药！)' },
    { word: 'freundlich', phonetic: '/ˈfʁɔʏntlɪç/', meaning: '友好的', example: 'Er ist sehr freundlich.' },
    { word: 'Zeit', phonetic: '/tsaɪt/', meaning: '时间', example: 'Ich habe keine Zeit.' },
    { word: 'Buch', phonetic: '/buːx/', meaning: '书', example: 'Ich lese ein Buch.' },
    { word: 'Freund', phonetic: '/fʁɔʏnt/', meaning: '朋友', example: 'Er ist mein bester Freund.' },
    { word: 'Schule', phonetic: '/ˈʃuːlə/', meaning: '学校', example: 'Ich gehe zur Schule.' },
    { word: 'glücklich', phonetic: '/ˈɡlʏklɪç/', meaning: '快乐的', example: 'Ich bin sehr glücklich.' },
    { word: 'Reise', phonetic: '/ˈʁaɪzə/', meaning: '旅行', example: 'Ich reise gern.' },
    { word: 'Morgen', phonetic: '/ˈmɔʁɡn̩/', meaning: '早晨', example: 'Guten Morgen!' },
  ],
  ko: [
    { word: '물 (mul)', phonetic: '/물/', meaning: '水', example: '물 한 잔 주세요.' },
    { word: '선물 (seonmul)', phonetic: '/선물/', meaning: '礼物', example: '선물을 받았어요.' },
    { word: '친절한 (chinjeolhan)', phonetic: '/친절한/', meaning: '亲切的', example: '그는 아주 친절해요.' },
    { word: '시간 (sigan)', phonetic: '/시간/', meaning: '时间', example: '시간이 없어요.' },
    { word: '책 (chaek)', phonetic: '/책/', meaning: '书', example: '책을 읽어요.' },
    { word: '친구 (chingu)', phonetic: '/친구/', meaning: '朋友', example: '그는 제 친구예요.' },
    { word: '학교 (hakgyo)', phonetic: '/학교/', meaning: '学校', example: '학교에 가요.' },
    { word: '행복한 (haengbokhan)', phonetic: '/행복한/', meaning: '幸福的', example: '아주 행복해요.' },
    { word: '여행 (yeohaeng)', phonetic: '/여행/', meaning: '旅行', example: '여행을 좋아해요.' },
    { word: '아침 (achim)', phonetic: '/아침/', meaning: '早晨', example: '안녕하세요, 좋은 아침!' },
  ],
  'zh-HK': [
    { word: '水', phonetic: 'seoi2', meaning: '水', example: '我每日都飲一杯水。(我每天都喝一杯水。)' },
    { word: '禮物', phonetic: 'lai5 mat6', meaning: '礼物', example: '佢送咗份禮物俾我。(他送了一份礼物给我。)' },
    { word: '友善', phonetic: 'jau5 sin6', meaning: '友善；亲切', example: '佢個人好友善。(他这个人很友善。)' },
    { word: '時間', phonetic: 'si4 gaan3', meaning: '时间', example: '我冇時間。(我没时间。)' },
    { word: '書', phonetic: 'syu1', meaning: '书', example: '我鐘意睇書。(我喜欢看书。)' },
    { word: '朋友', phonetic: 'pang4 jau5', meaning: '朋友', example: '佢係我最好嘅朋友。(他是我最好的朋友。)' },
    { word: '學校', phonetic: 'hok6 haau6', meaning: '学校', example: '我每日返學。(我每天上学。)' },
    { word: '開心', phonetic: 'hoi1 sam1', meaning: '开心；快乐', example: '今日好開心。(今天很开心。)' },
    { word: '旅行', phonetic: 'leoi5 hang4', meaning: '旅行', example: '我鐘意去旅行。(我喜欢去旅行。)' },
    { word: '朝早', phonetic: 'ziu1 zou2', meaning: '早晨；早上', example: '早晨！食咗早餐未？(早上好！吃早餐了吗？)' },
  ],
  es: [
    { word: 'agua', phonetic: '/ˈaɣwa/', meaning: '水', example: 'Bebo un vaso de agua.' },
    { word: 'regalo', phonetic: '/reˈɣalo/', meaning: '礼物', example: 'Me dio un regalo bonito.' },
    { word: 'amable', phonetic: '/aˈmaβle/', meaning: '亲切的', example: 'Él es muy amable.' },
    { word: 'tiempo', phonetic: '/ˈtjempo/', meaning: '时间；天气', example: 'No tengo tiempo.' },
    { word: 'libro', phonetic: '/ˈliβɾo/', meaning: '书', example: 'Leo un libro.' },
    { word: 'amigo', phonetic: '/aˈmiɣo/', meaning: '朋友', example: 'Es mi mejor amigo.' },
    { word: 'escuela', phonetic: '/esˈkwela/', meaning: '学校', example: 'Voy a la escuela.' },
    { word: 'feliz', phonetic: '/feˈliθ/', meaning: '快乐的', example: 'Estoy muy feliz.' },
    { word: 'viaje', phonetic: '/ˈbjaχe/', meaning: '旅行', example: 'Me gusta viajar.' },
    { word: 'mañana', phonetic: '/maˈɲana/', meaning: '早晨；明天', example: 'Buenos días, buena mañana!' },
  ],
};

// Compare data
const COGNATE_GROUPS = [
  {
    title: '「水」的同源演变',
    sub: '印欧语系 *wódr̥ → 各语言',
    words: { en: 'water', de: 'Wasser', fr: 'eau', es: 'agua', it: 'acqua', pt: 'água', ru: 'вода', 'zh-HK': '水', ja: '水' },
    meaning: '水',
  },
  {
    title: '「书」的同源演变',
    sub: '拉丁语 liber → 罗曼语族',
    words: { en: 'book', de: 'Buch', fr: 'livre', es: 'libro', it: 'libro', pt: 'livro', 'zh-HK': '書', ja: '本', ko: '책' },
    meaning: '书',
  },
  {
    title: '「朋友」的同源演变',
    sub: '不同语族的表达对比',
    words: { en: 'friend', de: 'Freund', fr: 'ami', es: 'amigo', it: 'amico', ja: '友達', ko: '친구', 'zh-HK': '朋友' },
    meaning: '朋友',
  },
  {
    title: '「时间」的同源演变',
    sub: '日耳曼语与拉丁语源对比',
    words: { en: 'time', de: 'Zeit', fr: 'temps', es: 'tiempo', it: 'tempo', pt: 'tempo', 'zh-HK': '時間', ja: '時間' },
    meaning: '时间',
  },
  {
    title: '「旅行」的同源演变',
    sub: '拉丁语 viaticum → 各语言',
    words: { en: 'travel', fr: 'voyage', es: 'viaje', it: 'viaggio', de: 'Reise', pt: 'viagem', 'zh-HK': '旅行', ja: '旅行', ko: '여행' },
    meaning: '旅行',
  },
];

const FALSE_FRIENDS = [
  {
    title: 'gift / Gift',
    sub: '英语 vs 德语 — 完全相反的含义',
    pairs: [
      { lang: 'en', word: 'gift', meaning: '礼物' },
      { lang: 'de', word: 'Gift', meaning: '毒药' },
    ],
    warning: '看似同源，含义天差地别！',
  },
  {
    title: 'actual / actual',
    sub: '英语 vs 西班牙语',
    pairs: [
      { lang: 'en', word: 'actual', meaning: '实际的；真实的' },
      { lang: 'es', word: 'actual', meaning: '当前的；现在的' },
    ],
    warning: '形似但语义范围不同',
  },
  {
    title: 'libra / livre',
    sub: '西班牙语 vs 法语',
    pairs: [
      { lang: 'es', word: 'libra', meaning: '磅；天秤座' },
      { lang: 'fr', word: 'livre', meaning: '书' },
    ],
    warning: '拼写相近，意思无关',
  },
  {
    title: 'embarrassed / embarazada',
    sub: '英语 vs 西班牙语',
    pairs: [
      { lang: 'en', word: 'embarrassed', meaning: '尴尬的' },
      { lang: 'es', word: 'embarazada', meaning: '怀孕的' },
    ],
    warning: '用错会闹出大误会！',
  },
];

const GRAMMAR_COMPARISONS = [
  {
    title: '「我每天早上喝咖啡」语序对比',
    sub: 'SVO / SOV / 主宾谓结构差异',
    sentences: [
      { lang: 'en', sentence: 'I drink coffee every morning.', structure: '主语 + 动词 + 宾语 + 状语', tags: ['S', 'V', 'O', 'Adv'] },
      { lang: 'zh-HK', sentence: '我每日朝早都飲咖啡。', structure: '主语 + 状语 + 副词 + 动词 + 宾语', tags: ['S', 'Adv', 'Adv', 'V', 'O'] },
      { lang: 'ja', sentence: '私は毎朝コーヒーを飲みます。', structure: '主语 + 状语 + 宾语 + 动词', tags: ['S', 'Adv', 'O', 'V'] },
      { lang: 'ko', sentence: '저는 매일 아침 커피를 마셔요.', structure: '主语 + 状语 + 宾语 + 动词', tags: ['S', 'Adv', 'O', 'V'] },
      { lang: 'fr', sentence: 'Je bois du café tous les matins.', structure: '主语 + 动词 + 宾语 + 状语', tags: ['S', 'V', 'O', 'Adv'] },
    ],
  },
  {
    title: '「这是我的书」所属表达对比',
    sub: '所有格 vs 助词 vs 介词结构',
    sentences: [
      { lang: 'en', sentence: 'This is my book.', structure: '指示词 + be动词 + 所有格 + 名词', tags: ['Dem', 'V', 'Poss', 'N'] },
      { lang: 'zh-HK', sentence: '呢本係我嘅書。', structure: '指示词 + 量词 + 係 + 所有格 + 名词', tags: ['Dem', 'Cl', 'Cop', 'Poss', 'N'] },
      { lang: 'ja', sentence: 'これは私の本です。', structure: '指示词 + の + 名词 + です', tags: ['Dem', 'Poss', 'N', 'Cop'] },
      { lang: 'fr', sentence: 'C\'est mon livre.', structure: '指示词 + être + 所有格 + 名词', tags: ['Dem', 'V', 'Poss', 'N'] },
      { lang: 'de', sentence: 'Das ist mein Buch.', structure: '指示词 + sein + 所有格 + 名词', tags: ['Dem', 'V', 'Poss', 'N'] },
    ],
  },
];

// Weekly stats data
const WEEKLY_DATA = [
  { day: '周一', minutes: 22 },
  { day: '周二', minutes: 35 },
  { day: '周三', minutes: 18 },
  { day: '周四', minutes: 28 },
  { day: '周五', minutes: 12 },
  { day: '周六', minutes: 40 },
  { day: '周日', minutes: 15 },
];

const LANG_TIME_DISTRIBUTION = [
  { id: 'en', name: '英语', minutes: 92 },
  { id: 'ja', name: '日语', minutes: 45 },
  { id: 'fr', name: '法语', minutes: 33 },
];

const TOTAL_STATS = {
  totalDays: 47,
  totalWords: 586,
  totalMinutes: 1287,
  streak: 12,
};

// Expose to window
window.APP_DATA = {
  LANGUAGE_LIBRARY,
  INITIAL_LANGUAGES,
  WORD_BANKS,
  COGNATE_GROUPS,
  FALSE_FRIENDS,
  GRAMMAR_COMPARISONS,
  WEEKLY_DATA,
  LANG_TIME_DISTRIBUTION,
  TOTAL_STATS,
};
