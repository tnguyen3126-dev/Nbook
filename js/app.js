/* ==========================================================================
   N-Book Kids (Lớp 1 & Lớp 2) | Core Application, Quiz & Vietnamese Teacher TTS
   - 100 Tiết Học (50 Tiết Lớp 1 + 50 Tiết Lớp 2) × 5 Câu Hỏi = 500 Câu Hỏi
   - Giọng Cô Giáo Tiếng Việt Dịu Dàng (Web Speech vi-VN Female + Cloud TTS)
   - Tối ưu mượt mà cho iPad Mini 2 (1024x768 & 768x1024, iOS Safari 12)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'NBOOK_KIDS_STATE_V2';
  const SUPPORTED_GRADES = [1, 2];

  const GRADE_DEFAULTS = {
    1: {
      grade: 1,
      title: 'Lớp 1',
      subtitle: '50 tiết học: Số đếm 0-100, cộng trừ phạm vi 20, ghép vần & tự nhiên',
      mascot: '🐣',
      color: '#FF6B6B'
    },
    2: {
      grade: 2,
      title: 'Lớp 2',
      subtitle: '50 tiết học: Cộng trừ có nhớ 100, bảng nhân chia 2 & 5, đọc hiểu & khám phá',
      mascot: '🐰',
      color: '#FF9F43'
    }
  };

  const AVATAR_LIST = ['🐱', '🐶', '🐼', '🐰', '🦊', '🦁', '🐣', '🐬', '🦄', '🦖'];

  const BADGES_CATALOG = [
    {
      id: 'starter',
      icon: '🐣',
      title: 'Khởi Đầu Ngoan',
      desc: 'Sẵn sàng học tập cùng N-Book Kids Lớp 1 & Lớp 2!',
      check: function () { return true; }
    },
    {
      id: 'first-topic',
      icon: '🎯',
      title: 'Tiết Học Đầu Tiên',
      desc: 'Hoàn thành tiết học đầu tiên đạt ít nhất 1 sao',
      check: function (stats) { return stats.completedTopics >= 1; }
    },
    {
      id: 'topic-10',
      icon: '📖',
      title: 'Chăm Ngoan 10 Tiết',
      desc: 'Hoàn thành từ 10 tiết học trở lên',
      check: function (stats) { return stats.completedTopics >= 10; }
    },
    {
      id: 'star-20',
      icon: '⭐',
      title: 'Ngôi Sao Nhỏ',
      desc: 'Sưu tầm được từ 20 ngôi sao trở lên',
      check: function (stats) { return stats.totalStars >= 20; }
    },
    {
      id: 'star-60',
      icon: '🌟',
      title: 'Siêu Sao Thông Thái',
      desc: 'Sưu tầm được từ 60 ngôi sao trở lên',
      check: function (stats) { return stats.totalStars >= 60; }
    },
    {
      id: 'math-lover',
      icon: '🔢',
      title: 'Thần Đồng Toán Học',
      desc: 'Đạt 3 sao ở ít nhất 3 tiết học môn Toán',
      check: function (stats) { return stats.subjectThreeStars.toan >= 3; }
    },
    {
      id: 'viet-lover',
      icon: '📚',
      title: 'Yêu Tiếng Việt',
      desc: 'Hoàn thành ít nhất 3 tiết học môn Tiếng Việt',
      check: function (stats) { return stats.subjectCompleted['tieng-viet'] >= 3; }
    },
    {
      id: 'science-lover',
      icon: '🌍',
      title: 'Nhà Khoa Học Nhí',
      desc: 'Hoàn thành ít nhất 3 tiết Tự nhiên & Xã hội',
      check: function (stats) { return stats.subjectCompleted['khoa-hoc'] >= 3; }
    },
    {
      id: 'speed-master',
      icon: '⚡',
      title: 'Tia Chớp Tính Nhanh',
      desc: 'Đạt từ 50 điểm trở lên trong Toán Nhanh 60 Giây',
      check: function (stats) { return stats.bestSpeedScore >= 50; }
    }
  ];

  const PRAISE_CORRECT = [
    'Giỏi quá! Chính xác rồi con ơi! 🎉',
    'Tuyệt vời! Con thông minh lắm! 🌟',
    'Chuẩn không cần chỉnh luôn bé ơi! 🏆',
    'Xuất sắc! Cô khen con trả lời đúng rồi! 🚀',
    'Hoan hô! Bé tính nhanh và chuẩn quá! 🥳'
  ];

  const PRAISE_WRONG = [
    'Cố lên nhé, con xem lời giải của cô bên dưới nha! 💪',
    'Gần đúng rồi! Cùng đọc giải thích để nhớ bài hơn nhé! 🌱',
    'Không sao đâu, sai một chút là cách để mình học giỏi hơn! ❤️'
  ];

  // Runtime State
  let CURRICULUM = {};
  let appState = loadState();
  let currentView = 'dashboard'; // 'dashboard' | 'lesson' | 'arcade'
  let activeTopicContext = null; // { grade, subject, topic, topicNum }
  let topicSearchQuery = '';

  let quizSession = {
    questions: [],
    currentIndex: 0,
    score: 0,
    answered: false
  };

  let speedGame = {
    grade: 1,
    running: false,
    timeLeft: 60,
    score: 0,
    correctCount: 0,
    combo: 0,
    timerId: null,
    currentQ: null
  };

  let audioCtx = null;

  /* ========================================================================
     1. STATE MANAGEMENT & CURRICULUM MERGING (GRADES 1 & 2 ONLY)
     ======================================================================== */
  function getDefaultState() {
    return {
      nickname: 'Bé Chăm Học',
      avatar: '🐱',
      selectedGrade: 1,
      selectedSubject: 'all',
      muted: false,
      voiceMode: 'auto', // 'auto' | 'cloud'
      streak: 1,
      bonusStars: 0,
      topicStars: {},
      topicScores: {},
      speedHighScores: { 1: 0, 2: 0 }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const selectedGrade = SUPPORTED_GRADES.indexOf(Number(parsed.selectedGrade)) !== -1
        ? Number(parsed.selectedGrade)
        : 1;
      return Object.assign(getDefaultState(), parsed, {
        selectedGrade: selectedGrade,
        topicStars: Object.assign({}, parsed.topicStars || {}),
        topicScores: Object.assign({}, parsed.topicScores || {}),
        speedHighScores: Object.assign({ 1: 0, 2: 0 }, parsed.speedHighScores || {})
      });
    } catch (e) {
      return getDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      // Ignore storage quota issues
    }
  }

  function mergeCurriculums() {
    const c1 = (typeof window !== 'undefined' && window.CURRICULUM_123) ? window.CURRICULUM_123 : {};
    const c2 = (typeof window !== 'undefined' && window.CURRICULUM_G2) ? window.CURRICULUM_G2 : {};
    const merged = {};

    SUPPORTED_GRADES.forEach(function (g) {
      const source = (g === 1 ? c1[1] : (c2[2] || c1[2])) || {};
      const def = GRADE_DEFAULTS[g];
      merged[g] = {
        grade: g,
        title: source.title || def.title,
        subtitle: source.subtitle || def.subtitle,
        mascot: def.mascot || source.mascot,
        color: source.color || def.color,
        subjects: Array.isArray(source.subjects) && source.subjects.length > 0
          ? source.subjects
          : getFallbackSubjects(g)
      };
    });

    return merged;
  }

  function getFallbackSubjects(grade) {
    return [
      {
        id: 'toan-' + grade,
        name: 'Toán học',
        icon: '🔢',
        color: '#4ECDC4',
        topics: [
          {
            id: 'toan-fallback-' + grade,
            title: 'Ôn tập Toán Lớp ' + grade,
            icon: '🧮',
            description: 'Cùng khởi động với các câu hỏi Toán thú vị!',
            visualAid: '🌟 Toán học giúp bé tư duy nhanh nhạy mỗi ngày!',
            lessonHtml: '<p>Chào mừng bé đến với bài học Toán Lớp ' + grade + '!</p>',
            questions: [
              {
                id: 'fb-q1',
                type: 'multiple-choice',
                prompt: 'Kết quả của phép tính 3 + 4 là bao nhiêu?',
                visual: '3 + 4 = ?',
                options: ['6', '7', '8', '9'],
                correctIndex: 1,
                hint: 'Bé đếm thêm 4 bước từ 3 nhé!',
                explanation: '3 + 4 = 7.'
              }
            ]
          }
        ]
      }
    ];
  }

  function classifySubjectCategory(subject) {
    const id = String(subject.id || '').toLowerCase();
    const name = String(subject.name || '').toLowerCase();
    if (id.indexOf('toan') !== -1 || name.indexOf('toán') !== -1) return 'toan';
    if (id.indexOf('tieng-viet') !== -1 || id.indexOf('tiengviet') !== -1 || name.indexOf('tiếng việt') !== -1) {
      return 'tieng-viet';
    }
    return 'khoa-hoc';
  }

  function computeProgressStats() {
    let earnedTopicStars = 0;
    let completedTopics = 0;
    const subjectCompleted = { toan: 0, 'tieng-viet': 0, 'khoa-hoc': 0 };
    const subjectThreeStars = { toan: 0, 'tieng-viet': 0, 'khoa-hoc': 0 };
    const perGrade = {};

    SUPPORTED_GRADES.forEach(function (g) {
      const gradeObj = CURRICULUM[g];
      let gStars = 0;
      let gMaxStars = 0;
      let gCompleted = 0;
      let gTotalTopics = 0;

      if (gradeObj && Array.isArray(gradeObj.subjects)) {
        gradeObj.subjects.forEach(function (subj) {
          const cat = classifySubjectCategory(subj);
          (subj.topics || []).forEach(function (topic) {
            gTotalTopics += 1;
            gMaxStars += 3;
            const stars = Number(appState.topicStars[topic.id] || 0);
            gStars += stars;
            earnedTopicStars += stars;
            if (stars > 0) {
              gCompleted += 1;
              completedTopics += 1;
              subjectCompleted[cat] = (subjectCompleted[cat] || 0) + 1;
            }
            if (stars >= 3) {
              subjectThreeStars[cat] = (subjectThreeStars[cat] || 0) + 1;
            }
          });
        });
      }

      perGrade[g] = {
        earnedStars: gStars,
        maxStars: gMaxStars,
        completedTopics: gCompleted,
        totalTopics: gTotalTopics
      };
    });

    const bestSpeedScore = Math.max(
      Number((appState.speedHighScores && appState.speedHighScores[1]) || 0),
      Number((appState.speedHighScores && appState.speedHighScores[2]) || 0)
    );

    const totalStars = earnedTopicStars + Number(appState.bonusStars || 0);

    return {
      totalStars: totalStars,
      earnedTopicStars: earnedTopicStars,
      completedTopics: completedTopics,
      subjectCompleted: subjectCompleted,
      subjectThreeStars: subjectThreeStars,
      perGrade: perGrade,
      bestSpeedScore: bestSpeedScore
    };
  }

  /* ========================================================================
     2. WEB AUDIO API SOUND EFFECTS & VIETNAMESE FEMALE TEACHER TTS ENGINE
     ======================================================================== */
  function ensureAudioContext() {
    if (appState.muted) return null;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playToneSequence(notes) {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    notes.forEach(function (n) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = n.type || 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      gain.gain.setValueAtTime(0.001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(n.volume || 0.14, now + n.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.duration + 0.02);
    });
  }

  function playSound(effect) {
    if (appState.muted) return;
    if (effect === 'click') {
      playToneSequence([{ freq: 520, start: 0, duration: 0.06, type: 'sine', volume: 0.08 }]);
    } else if (effect === 'correct') {
      playToneSequence([
        { freq: 523.25, start: 0, duration: 0.11, type: 'triangle', volume: 0.15 },
        { freq: 659.25, start: 0.09, duration: 0.11, type: 'triangle', volume: 0.15 },
        { freq: 783.99, start: 0.18, duration: 0.14, type: 'triangle', volume: 0.16 },
        { freq: 1046.5, start: 0.28, duration: 0.25, type: 'triangle', volume: 0.18 }
      ]);
    } else if (effect === 'wrong') {
      playToneSequence([
        { freq: 310, start: 0, duration: 0.14, type: 'sine', volume: 0.12 },
        { freq: 260, start: 0.14, duration: 0.22, type: 'sine', volume: 0.12 }
      ]);
    } else if (effect === 'fanfare') {
      playToneSequence([
        { freq: 523.25, start: 0, duration: 0.12, type: 'triangle', volume: 0.16 },
        { freq: 659.25, start: 0.12, duration: 0.12, type: 'triangle', volume: 0.16 },
        { freq: 783.99, start: 0.24, duration: 0.12, type: 'triangle', volume: 0.16 },
        { freq: 1046.5, start: 0.36, duration: 0.35, type: 'triangle', volume: 0.2 }
      ]);
    }
  }

  /* ------------------------------------------------------------------------
     GIỌNG CÔ GIÁO TIẾNG VIỆT DỊU DÀNG (VIETNAMESE FEMALE TEACHER TTS)
     - Tuyệt đối KHÔNG dùng voice tiếng Anh (en-US) để đọc tiếng Việt.
     - Làm sạch emoji, ký hiệu toán học (+, -, ×, :, =, ?, >, <, cm, dm, kg...)
     - Ưu tiên giọng Nữ Tiếng Việt: HoaiMy, Linh (iOS/iPad), Google Tiếng Việt,
       vi-VN-Standard-A, vi-VN-Wavenet-A, vi-VN-Wavenet-C, An, My, Nữ, Female.
     - Loại trừ giọng Nam: NamMinh, Male, Standard-B, Standard-D.
     - Fallback sang Cloud Vietnamese Female TTS (googleapis gtx + tw-ob) qua
       HTML5 Audio chia đoạn ngắn, tương thích HTTPS Render & iPad Safari 12.
     ------------------------------------------------------------------------ */
  const TTS_CLOUD_URL = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=vi&client=gtx&q=';
  const TTS_CLOUD_BACKUP = 'https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=';
  const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  let speechToken = 0;
  let ttsAudio = null;
  let audioUnlocked = false;

  function getOrCreateTtsAudio() {
    if (!ttsAudio) {
      ttsAudio = new Audio();
      ttsAudio.setAttribute('playsinline', '');
      ttsAudio.preload = 'auto';
    }
    return ttsAudio;
  }

  function getVietnameseVoices() {
    if (!('speechSynthesis' in window)) return [];
    let voices = [];
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch (e) {
      voices = [];
    }
    return voices.filter(function (v) {
      const lang = String(v.lang || '').replace('_', '-').toLowerCase();
      const name = String(v.name || '');
      return lang.indexOf('vi') === 0 || /vietnam|tiếng việt/i.test(name);
    });
  }

  function scoreTeacherVoice(v) {
    const n = String(v.name || '');
    // Loại trừ giọng nam
    if (/nam ?minh|\bmale\b|standard-b|standard-d|wavenet-b|wavenet-d/i.test(n)) return -1;
    // Ưu tiên số 1 các giọng nữ Tiếng Việt nhẹ nhàng
    if (/hoai ?my/i.test(n)) return 100;
    if (/linh/i.test(n)) return 95;
    if (/google.*(tiếng việt|vietnam)/i.test(n)) return 90;
    if (/wavenet-a|wavenet-c|standard-a|standard-c/i.test(n)) return 85;
    if (/female|nữ/i.test(n)) return 75;
    if (/\b(an|my|chi|lan|mai|hương|huong)\b/i.test(n)) return 65;
    return 30;
  }

  function pickTeacherVoice() {
    const viVoices = getVietnameseVoices();
    let best = null;
    let bestScore = -1;
    viVoices.forEach(function (v) {
      const s = scoreTeacherVoice(v);
      if (s > bestScore) {
        best = v;
        bestScore = s;
      }
    });
    return best;
  }

  function prepareVietnameseSpeechText(raw) {
    let t = String(raw || '');
    // Bỏ thẻ HTML và giữ ngắt câu tự nhiên
    t = t
      .replace(/<\s*br\s*\/?>/gi, '. ')
      .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '. ')
      .replace(/<[^>]+>/g, ' ');
    t = t
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, ' và ')
      .replace(/&lt;/gi, ' bé hơn ')
      .replace(/&gt;/gi, ' lớn hơn ')
      .replace(/&times;/gi, ' nhân ')
      .replace(/&divide;/gi, ' chia ')
      .replace(/&[a-z]+;/gi, ' ');

    // Loại bỏ toàn bộ emoji và ký tự trang trí
    t = t
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, ' ')
      .replace(/[\u2190-\u21FF\u2300-\u23FF\u25A0-\u27BF\u2B00-\u2BFF\uFE00-\uFE0F\u200D\u20E3]/g, ' ');

    // Giờ đồng hồ (ví dụ 7:00 -> 7 giờ, 7:30 -> 7 giờ 30 phút)
    t = t.replace(/(\d{1,2}):(\d{2})/g, function (m, h, mi) {
      return mi === '00' ? h + ' giờ ' : h + ' giờ ' + mi + ' phút ';
    });

    // Số có dấu chấm hàng nghìn (1.000 -> 1000)
    t = t.replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2');

    // Đơn vị đo lường -> từ Tiếng Việt chuẩn
    t = t
      .replace(/(\d)\s*cm²/gi, '$1 xăng ti mét vuông')
      .replace(/(\d)\s*m²/gi, '$1 mét vuông')
      .replace(/(\d)\s*cm\b/gi, '$1 xăng ti mét')
      .replace(/(\d)\s*dm\b/gi, '$1 đề xi mét')
      .replace(/(\d)\s*mm\b/gi, '$1 mi li mét')
      .replace(/(\d)\s*km\b/gi, '$1 ki lô mét')
      .replace(/(\d)\s*kg\b/gi, '$1 ki lô gam')
      .replace(/(\d)\s*ml\b/gi, '$1 mi li lít')
      .replace(/(\d)\s*l\b/gi, '$1 lít')
      .replace(/\bcm\b/gi, ' xăng ti mét ')
      .replace(/\bdm\b/gi, ' đề xi mét ')
      .replace(/\bkg\b/gi, ' ki lô gam ');

    // Ký hiệu toán học -> lời cô giáo đọc tự nhiên
    t = t
      .replace(/(\d|\)|\?)\s*[×xX*]\s*(\d|\(|\?)/g, '$1 nhân $2')
      .replace(/[×*]/g, ' nhân ')
      .replace(/÷/g, ' chia ')
      .replace(/(\d|\)|\?)\s*:\s*(\d|\(|\?)/g, '$1 chia $2')
      .replace(/(\d|\)|\?)\s*[-–−]\s*(\d|\(|\?)/g, '$1 trừ $2')
      .replace(/\s[-–−]\s(?=\d)/g, ' trừ ')
      .replace(/\+/g, ' cộng ')
      .replace(/(\d)\s*\/\s*(\d)/g, '$1 phần $2')
      .replace(/\//g, ' phần ')
      .replace(/%/g, ' phần trăm ')
      .replace(/≥/g, ' lớn hơn hoặc bằng ')
      .replace(/≤/g, ' bé hơn hoặc bằng ')
      .replace(/>/g, ' lớn hơn ')
      .replace(/</g, ' bé hơn ')
      .replace(/=\s*\?/g, ' bằng bao nhiêu ')
      .replace(/=/g, ' bằng ')
      .replace(/\?/g, ' bao nhiêu ')
      .replace(/_{2,}|\.{2,}|…/g, ' chấm chấm ');

    // Dọn ký tự trang trí còn sót
    t = t.replace(/[*_#~`^|\\[\]{}()"“”‘’•·▪●○■□★☆]/g, ' ');
    t = t.replace(/\s+/g, ' ').trim();
    return t;
  }

  function splitSpeechChunks(text, maxLen) {
    const max = maxLen || 165;
    const sentences = text.match(/[^.!?;\n]+[.!?;]*\s*/g) || [text];
    const chunks = [];
    let cur = '';
    sentences.forEach(function (raw) {
      const s = raw.trim();
      if (!s) return;
      if (s.length > max) {
        if (cur) {
          chunks.push(cur);
          cur = '';
        }
        let line = '';
        s.split(' ').forEach(function (w) {
          if ((line + ' ' + w).length > max) {
            if (line.trim()) chunks.push(line.trim());
            line = w;
          } else {
            line = line ? line + ' ' + w : w;
          }
        });
        if (line.trim()) chunks.push(line.trim());
        return;
      }
      if (cur && (cur + ' ' + s).length > max) {
        chunks.push(cur);
        cur = s;
      } else {
        cur = cur ? cur + ' ' + s : s;
      }
    });
    if (cur) chunks.push(cur);
    return chunks.filter(function (c) {
      return /[0-9A-Za-z\u00C0-\u1EF9]/.test(c);
    });
  }

  // Mở khóa Web Audio, HTML5 Audio & SpeechSynthesis ngay ở thao tác chạm đầu tiên trên iPad Mini 2 (iOS Safari)
  function setupAudioUnlock() {
    function unlock(e) {
      if (audioUnlocked) return;
      audioUnlocked = true;
      document.removeEventListener('touchstart', unlock, true);
      document.removeEventListener('click', unlock, true);

      const ctx = ensureAudioContext();
      if (ctx) {
        try {
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          if (src.start) src.start(0); else if (src.noteOn) src.noteOn(0);
        } catch (err) {
          // ignore
        }
      }

      const onSpeakBtn = e && e.target && e.target.closest && e.target.closest('#btn-tts-lesson, #btn-tts-question');
      if (onSpeakBtn) return;

      try {
        const audio = getOrCreateTtsAudio();
        audio.src = SILENT_WAV;
        const p = audio.play();
        if (p && p.catch) p.catch(function () {});
      } catch (err) {
        // ignore
      }

      try {
        if ('speechSynthesis' in window) {
          const u = new SpeechSynthesisUtterance(' ');
          u.lang = 'vi-VN';
          u.volume = 0;
          window.speechSynthesis.speak(u);
        }
      } catch (err) {
        // ignore
      }
    }

    document.addEventListener('touchstart', unlock, true);
    document.addEventListener('click', unlock, true);
  }

  function getSpeakButtons() {
    return [
      document.getElementById('btn-tts-lesson'),
      document.getElementById('btn-tts-question')
    ].filter(Boolean);
  }

  function resetSpeakButtons() {
    getSpeakButtons().forEach(function (b) {
      b.classList.remove('speaking');
      b.innerHTML = b.id === 'btn-tts-lesson' ? '🔊 Đọc bài cho bé' : '🔊 Đọc câu hỏi';
    });
  }

  function stopSpeech() {
    speechToken += 1;
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // ignore
      }
    }
    if (ttsAudio) {
      try {
        ttsAudio.onended = null;
        ttsAudio.onerror = null;
        ttsAudio.pause();
      } catch (e) {
        // ignore
      }
    }
    resetSpeakButtons();
  }

  function finishSpeaking(token) {
    if (token === speechToken) resetSpeakButtons();
  }

  function speakWithVietnameseVoice(chunks, voice, token) {
    if (!('speechSynthesis' in window)) {
      finishSpeaking(token);
      return;
    }
    let i = 0;
    function next() {
      if (token !== speechToken) return;
      if (i >= chunks.length) {
        finishSpeaking(token);
        return;
      }
      const u = new SpeechSynthesisUtterance(chunks[i]);
      i += 1;
      u.lang = (voice && voice.lang) ? voice.lang : 'vi-VN';
      if (voice) u.voice = voice;
      // Giọng cô giáo tiểu học nhẹ nhàng, ấm áp
      u.rate = 0.88;
      u.pitch = 1.08;
      u.volume = 1;
      u.onend = next;
      u.onerror = function () {
        finishSpeaking(token);
      };
      try {
        window.speechSynthesis.speak(u);
      } catch (e) {
        finishSpeaking(token);
      }
    }
    next();
  }

  function speakWithCloudTeacher(chunks, token) {
    const audio = getOrCreateTtsAudio();

    function fallbackWhenOffline(remainingChunks) {
      if (token !== speechToken) return;
      const viVoice = pickTeacherVoice();
      if (viVoice) {
        speakWithVietnameseVoice(remainingChunks, viVoice, token);
      } else {
        finishSpeaking(token);
        showToast('📢 Không kết nối được Giọng Cô Giáo. Bé hãy kiểm tra mạng hoặc bật tiếng nhé!');
      }
    }

    function playChunk(idx, useBackup) {
      if (token !== speechToken) return;
      if (idx >= chunks.length) {
        finishSpeaking(token);
        return;
      }

      let handled = false;
      const baseUrl = useBackup ? TTS_CLOUD_BACKUP : TTS_CLOUD_URL;

      const onFail = function () {
        if (handled || token !== speechToken) return;
        handled = true;
        if (!useBackup) {
          playChunk(idx, true);
        } else {
          fallbackWhenOffline(chunks.slice(idx));
        }
      };

      audio.onended = function () {
        if (handled || token !== speechToken) return;
        handled = true;
        playChunk(idx + 1, false);
      };
      audio.onerror = onFail;
      audio.src = baseUrl + encodeURIComponent(chunks[idx]);

      try {
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(onFail);
        }
      } catch (e) {
        onFail();
      }
    }

    playChunk(0, false);
  }

  function speakTeacher(rawText, triggerBtn) {
    const wasSpeakingThis = triggerBtn && triggerBtn.classList.contains('speaking');
    stopSpeech();
    if (wasSpeakingThis) return;

    const cleaned = prepareVietnameseSpeechText(rawText);
    const chunks = splitSpeechChunks(cleaned, 165);
    if (chunks.length === 0) return;

    const token = speechToken;
    if (triggerBtn) {
      triggerBtn.classList.add('speaking');
      triggerBtn.innerHTML = '⏹️ Dừng đọc';
    }

    const viVoice = pickTeacherVoice();
    const forceCloud = appState.voiceMode === 'cloud';

    if (viVoice && !forceCloud) {
      showToast('👩‍🏫 Cô giáo đang đọc bài cho bé nghe...');
      speakWithVietnameseVoice(chunks, viVoice, token);
    } else {
      showToast('👩‍🏫 Cô giáo đang đọc bài (Giọng Nữ Tiếng Việt chuẩn)...');
      speakWithCloudTeacher(chunks, token);
    }
  }

  function speakCurrentLesson(btn) {
    if (!activeTopicContext) return;
    const topic = activeTopicContext.topic;
    const intro = 'Các con cùng nghe cô đọc bài nhé! ';
    const fullText = intro + topic.title + '. ' + (topic.visualAid ? topic.visualAid + '. ' : '') + (topic.lessonHtml || topic.description || '');
    speakTeacher(fullText, btn);
  }

  function speakCurrentQuestion(btn) {
    const q = quizSession.questions[quizSession.currentIndex];
    if (!q) return;
    const letters = ['A', 'B', 'C', 'D'];
    const optSpeech = (q.options || []).map(function (o, i) {
      return 'Đáp án ' + (letters[i] || (i + 1)) + ': ' + o + '.';
    }).join(' ');
    const fullText = 'Cô có câu hỏi cho con: ' + (q.prompt || '') + '. ' + (q.visual ? q.visual + '. ' : '') + optSpeech;
    speakTeacher(fullText, btn);
  }

  function updateVoiceStatusUI() {
    const viVoice = pickTeacherVoice();
    const isCloud = appState.voiceMode === 'cloud' || !viVoice;
    document.querySelectorAll('.voice-status-label').forEach(function (el) {
      el.textContent = isCloud
        ? '👩‍🏫 Giọng Cô Giáo Dịu Dàng (Chuẩn Tiếng Việt)'
        : '👩‍🏫 Giọng Cô Giáo Dịu Dàng (' + (viVoice.name || 'Tiếng Việt') + ')';
    });
    const modeBtn = document.getElementById('btn-voice-mode');
    if (modeBtn) {
      modeBtn.classList.toggle('cloud-active', appState.voiceMode === 'cloud');
      modeBtn.innerHTML = appState.voiceMode === 'cloud'
        ? '👩‍🏫 Giọng Cô Giáo (Chuẩn Tiếng Việt)'
        : '👩‍🏫 Giọng Cô Giáo: Tự động';
    }
  }

  function setupVoices() {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
        if (typeof window.speechSynthesis.addEventListener === 'function') {
          window.speechSynthesis.addEventListener('voiceschanged', updateVoiceStatusUI);
        } else {
          window.speechSynthesis.onvoiceschanged = updateVoiceStatusUI;
        }
      } catch (e) {
        // ignore
      }
    }
    updateVoiceStatusUI();
  }

  // Expose helper for automated testing/verification
  window.NBOOK_TTS = {
    prepareVietnameseSpeechText: prepareVietnameseSpeechText,
    pickTeacherVoice: pickTeacherVoice,
    getVietnameseVoices: getVietnameseVoices,
    speakTeacher: speakTeacher,
    stopSpeech: stopSpeech
  };

  /* ========================================================================
     3. CONFETTI, TOAST & SAFARI 12 HELPERS
     ======================================================================== */
  function launchConfetti(count) {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const emojis = ['⭐', '🌟', '🎉', '✨', '🎈', '🏆', '🥳', '🍭', '🌈'];
    const total = count || 24;

    for (let i = 0; i < total; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.textContent = emojis[i % emojis.length];
      piece.style.left = Math.random() * 96 + '%';
      piece.style.animationDuration = (1.4 + Math.random() * 1.1).toFixed(2) + 's';
      piece.style.animationDelay = (Math.random() * 0.35).toFixed(2) + 's';
      container.appendChild(piece);
      setTimeout(function () {
        if (piece.parentNode) piece.parentNode.removeChild(piece);
      }, 2800);
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add('hidden');
    }, 3200);
  }

  function safeScrollToTop() {
    try {
      window.scrollTo(0, 0);
    } catch (e) {
      // ignore
    }
  }

  function detectFlexGapSupport() {
    try {
      const flex = document.createElement('div');
      flex.style.display = 'flex';
      flex.style.flexDirection = 'column';
      flex.style.rowGap = '1px';
      flex.style.position = 'absolute';
      flex.style.visibility = 'hidden';
      flex.appendChild(document.createElement('div'));
      flex.appendChild(document.createElement('div'));
      document.body.appendChild(flex);
      const supported = flex.scrollHeight === 1;
      document.body.removeChild(flex);
      if (!supported) document.documentElement.classList.add('no-flex-gap');
    } catch (e) {
      // ignore
    }
  }

  /* ========================================================================
     4. VIEW NAVIGATION & HEADER RENDERING (LỚP 1 & LỚP 2)
     ======================================================================== */
  function switchView(viewName) {
    stopSpeech();
    if (viewName !== 'arcade' && speedGame.running) {
      stopSpeedMathGame();
    }

    currentView = viewName;

    const viewDashboard = document.getElementById('view-dashboard');
    const viewLesson = document.getElementById('view-lesson');
    const viewArcade = document.getElementById('view-arcade');
    const btnGlobalBack = document.getElementById('btn-global-back');
    const navDashboard = document.getElementById('nav-btn-dashboard');
    const navArcade = document.getElementById('nav-btn-arcade');

    viewDashboard.classList.toggle('hidden', viewName !== 'dashboard');
    viewLesson.classList.toggle('hidden', viewName !== 'lesson');
    viewArcade.classList.toggle('hidden', viewName !== 'arcade');

    if (btnGlobalBack) {
      btnGlobalBack.classList.toggle('hidden', viewName === 'dashboard');
    }

    if (navDashboard) navDashboard.classList.toggle('active', viewName === 'dashboard' || viewName === 'lesson');
    if (navArcade) navArcade.classList.toggle('active', viewName === 'arcade');

    if (viewName === 'dashboard') {
      renderDashboard();
    } else if (viewName === 'arcade') {
      renderArcadeAndRewards();
    }

    safeScrollToTop();
  }

  function selectGrade(gradeNum) {
    const g = Number(gradeNum);
    if (SUPPORTED_GRADES.indexOf(g) === -1) return;
    playSound('click');
    appState.selectedGrade = g;
    saveState();

    speedGame.grade = g;

    renderTopGradeStrip();
    if (currentView === 'lesson') {
      switchView('dashboard');
    } else if (currentView === 'arcade') {
      renderArcadeAndRewards();
    } else {
      renderDashboard();
    }
  }

  function renderHeaderAndProfile() {
    const stats = computeProgressStats();

    const headerAvatar = document.getElementById('header-avatar');
    const headerNickname = document.getElementById('header-nickname');
    const headerStars = document.getElementById('header-stars');
    const headerStreak = document.getElementById('header-streak');
    const soundBtn = document.getElementById('btn-sound-toggle');

    if (headerAvatar) headerAvatar.textContent = appState.avatar || '🐱';
    if (headerNickname) headerNickname.textContent = appState.nickname || 'Bé Chăm Học';
    if (headerStars) headerStars.textContent = String(stats.totalStars);
    if (headerStreak) headerStreak.textContent = String(appState.streak || 1);
    if (soundBtn) {
      soundBtn.textContent = appState.muted ? '🔇' : '🔊';
      soundBtn.title = appState.muted ? 'Âm thanh đang tắt (Nhấn để bật)' : 'Âm thanh đang bật (Nhấn để tắt)';
    }

    updateVoiceStatusUI();
    renderTopGradeStrip(stats);
  }

  function renderTopGradeStrip(precomputedStats) {
    const stats = precomputedStats || computeProgressStats();
    const container = document.getElementById('top-grade-switcher');
    if (!container) return;

    let html = '';
    SUPPORTED_GRADES.forEach(function (g) {
      const gradeObj = CURRICULUM[g] || GRADE_DEFAULTS[g];
      const gStat = stats.perGrade[g] || { earnedStars: 0, maxStars: 0, completedTopics: 0, totalTopics: 0 };
      const isActive = Number(appState.selectedGrade) === g;
      html += `
        <button
          type="button"
          class="top-grade-pill ${isActive ? 'active' : ''}"
          data-grade="${g}"
          aria-pressed="${isActive ? 'true' : 'false'}"
        >
          <span>${gradeObj.mascot} ${gradeObj.title} (${gStat.totalTopics} tiết)</span>
          <span class="top-grade-stars">⭐ ${gStat.earnedStars}/${gStat.maxStars}</span>
        </button>
      `;
    });
    container.innerHTML = html;

    container.querySelectorAll('.top-grade-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectGrade(Number(btn.getAttribute('data-grade')));
      });
    });
  }

  /* ========================================================================
     5. VIEW 1: GRADE 1 & 2 DASHBOARD, SEARCH & 50-LESSON GRID
     ======================================================================== */
  function renderDashboard() {
    const stats = computeProgressStats();
    renderHeaderAndProfile();
    renderGradeCardsGrid(stats);
    renderCurrentGradeHero(stats);
    renderSubjectFilterPills();
    renderTopicsList();
  }

  function renderGradeCardsGrid(stats) {
    const grid = document.getElementById('grade-cards-grid');
    if (!grid) return;

    let html = '';
    SUPPORTED_GRADES.forEach(function (g) {
      const gradeObj = CURRICULUM[g] || GRADE_DEFAULTS[g];
      const gStat = stats.perGrade[g] || { earnedStars: 0, maxStars: 0, completedTopics: 0, totalTopics: 0 };
      const isActive = Number(appState.selectedGrade) === g;

      html += `
        <div
          class="grade-card ${isActive ? 'active' : ''}"
          data-grade="${g}"
          role="tab"
          tabindex="0"
          aria-selected="${isActive ? 'true' : 'false'}"
        >
          <div class="grade-card-mascot">${gradeObj.mascot}</div>
          <h3 class="grade-card-title">${gradeObj.title}</h3>
          <p class="grade-card-subtitle">${gradeObj.subtitle}</p>
          <div class="grade-card-progress">
            <span class="grade-star-pill">⭐ ${gStat.earnedStars} / ${gStat.maxStars} sao</span>
            <span class="grade-badge-pill">🏆 ${gStat.completedTopics} / ${gStat.totalTopics} tiết học</span>
          </div>
        </div>
      `;
    });
    grid.innerHTML = html;

    grid.querySelectorAll('.grade-card').forEach(function (card) {
      const g = Number(card.getAttribute('data-grade'));
      card.addEventListener('click', function () { selectGrade(g); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectGrade(g);
        }
      });
    });
  }

  function renderCurrentGradeHero(stats) {
    const hero = document.getElementById('current-grade-hero');
    if (!hero) return;
    const g = SUPPORTED_GRADES.indexOf(Number(appState.selectedGrade)) !== -1 ? Number(appState.selectedGrade) : 1;
    const gradeObj = CURRICULUM[g] || GRADE_DEFAULTS[g];
    const gStat = stats.perGrade[g] || { earnedStars: 0, maxStars: 0, completedTopics: 0, totalTopics: 0 };

    const gradients = {
      1: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
      2: 'linear-gradient(135deg, #FF9F43 0%, #FECA57 100%)'
    };

    hero.style.background = gradients[g] || gradients[1];
    hero.innerHTML = `
      <div class="hero-left">
        <div class="hero-mascot">${gradeObj.mascot}</div>
        <div>
          <h2 class="hero-title">Chương trình ${gradeObj.title} ${gradeObj.mascot} (${gStat.totalTopics} Tiết Học)</h2>
          <p class="hero-subtitle">${gradeObj.subtitle}</p>
        </div>
      </div>
      <div class="hero-stats">
        <div class="hero-stat-pill">⭐ Sao đạt được: ${gStat.earnedStars} / ${gStat.maxStars}</div>
        <div class="hero-stat-pill">🏅 Hoàn thành: ${gStat.completedTopics} / ${gStat.totalTopics} tiết</div>
      </div>
    `;
  }

  function renderSubjectFilterPills() {
    const container = document.getElementById('subject-filter-pills');
    if (!container) return;
    container.querySelectorAll('.subject-pill').forEach(function (btn) {
      const subj = btn.getAttribute('data-subject');
      btn.classList.toggle('active', subj === appState.selectedSubject);
    });
  }

  function formatStarsVisual(starsCount) {
    const s = Math.max(0, Math.min(3, Number(starsCount || 0)));
    return '⭐'.repeat(s) + '☆'.repeat(3 - s) + ' (' + s + '/3 ⭐)';
  }

  function normalizeSearchText(s) {
    let t = String(s || '').toLowerCase();
    try {
      t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    } catch (e) {
      // ignore
    }
    return t.replace(/đ/g, 'd').trim();
  }

  function getTopicNumberMap(gradeObj) {
    const map = {};
    let n = 0;
    ((gradeObj && gradeObj.subjects) || []).forEach(function (s) {
      (s.topics || []).forEach(function (t) {
        n += 1;
        map[t.id] = Number(t.lessonNo) || n;
      });
    });
    return map;
  }

  function topicMatchesSearch(topic, num, query) {
    if (!query) return true;
    const q = normalizeSearchText(query).replace(/^tiet\s*/, '');
    if (!q) return true;
    if (/^\d+$/.test(q)) return String(num) === q;
    const hay = normalizeSearchText('tiet ' + num + ' ' + topic.title + ' ' + (topic.description || ''));
    return hay.indexOf(q) !== -1;
  }

  function renderTopicsList() {
    const container = document.getElementById('topics-container');
    if (!container) return;

    const g = SUPPORTED_GRADES.indexOf(Number(appState.selectedGrade)) !== -1 ? Number(appState.selectedGrade) : 1;
    const gradeObj = CURRICULUM[g] || GRADE_DEFAULTS[g];
    const subjects = (gradeObj && gradeObj.subjects) ? gradeObj.subjects : [];
    const filter = appState.selectedSubject || 'all';
    const numMap = getTopicNumberMap(gradeObj);
    const totalTopics = Object.keys(numMap).length;
    let shown = 0;

    let html = '';
    subjects.forEach(function (subj) {
      if (filter !== 'all' && classifySubjectCategory(subj) !== filter) return;
      const allTopics = subj.topics || [];
      const topics = allTopics.filter(function (t) {
        return topicMatchesSearch(t, numMap[t.id], topicSearchQuery);
      });
      if (topics.length === 0) return;

      const subjColor = subj.color || '#1CB0F6';
      const firstNum = allTopics.length ? numMap[allTopics[0].id] : 1;
      const lastNum = allTopics.length ? numMap[allTopics[allTopics.length - 1].id] : allTopics.length;

      html += `
        <div class="subject-section">
          <div class="subject-section-header">
            <div class="subject-title-wrap">
              <div class="subject-icon-badge" style="background:${subjColor}">
                ${subj.icon || '📘'}
              </div>
              <div>
                <h2 class="subject-section-title">${subj.name} (${gradeObj.title})</h2>
              </div>
            </div>
            <span class="grade-badge-pill">Tiết ${firstNum} – Tiết ${lastNum} (${allTopics.length} tiết học)</span>
          </div>
          <div class="topics-grid">
      `;

      topics.forEach(function (topic) {
        shown += 1;
        const tNum = numMap[topic.id] || shown;
        const earnedStars = Number(appState.topicStars[topic.id] || 0);
        const qCount = Array.isArray(topic.questions) ? topic.questions.length : 0;
        const isCompleted = earnedStars > 0;
        const badgeText = earnedStars === 3
          ? '👑 Điểm tuyệt đối!'
          : (earnedStars > 0 ? '🏅 Đã hoàn thành' : '🚀 Khám phá ngay');

        html += `
          <article
            class="topic-card ${isCompleted ? 'completed' : ''}"
            data-grade="${g}"
            data-subject-id="${subj.id}"
            data-topic-id="${topic.id}"
          >
            <div>
              <div class="topic-card-top">
                <div class="topic-icon-circle">${topic.icon || subj.icon || '🌟'}</div>
                <div class="topic-status-badges">
                  <span class="topic-number-pill">Tiết ${tNum}</span>
                  <span class="topic-stars-pill">${formatStarsVisual(earnedStars)}</span>
                  <span class="topic-completion-pill ${isCompleted ? '' : 'new-topic'}">${badgeText}</span>
                </div>
              </div>
              <h3 class="topic-title">${topic.title}</h3>
              <p class="topic-desc">${topic.description || 'Cùng nghe cô giáo giảng bài và làm 5 câu hỏi vui nhé!'}</p>
            </div>

            <div class="topic-card-actions">
              <button
                type="button"
                class="btn-3d btn-topic-theory"
                data-action="theory"
              >
                📖 Bài giảng
              </button>
              <button
                type="button"
                class="btn-3d btn-topic-quiz"
                data-action="quiz"
              >
                🎮 Bài tập (${qCount} câu)
              </button>
            </div>
          </article>
        `;
      });

      html += `
          </div>
        </div>
      `;
    });

    const countEl = document.getElementById('topic-count');
    if (countEl) {
      countEl.textContent = 'Hiển thị ' + shown + ' / ' + totalTopics + ' tiết';
    }

    if (!html) {
      container.innerHTML = `
        <div class="storybook-card" style="text-align:center;">
          <h3>🔎 Không tìm thấy tiết học nào khớp với từ khóa!</h3>
          <p>Bé hãy nhấn nút <strong>"✖️ Xóa"</strong> ở ô tìm kiếm hoặc chọn <strong>"✨ Tất cả (50 tiết)"</strong> nhé.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = html;

    container.querySelectorAll('.topic-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        const actionBtn = e.target && e.target.closest ? e.target.closest('button[data-action]') : null;
        const gNum = Number(card.getAttribute('data-grade'));
        const subjId = card.getAttribute('data-subject-id');
        const topicId = card.getAttribute('data-topic-id');
        const mode = actionBtn ? actionBtn.getAttribute('data-action') : 'theory';
        openTopicLesson(gNum, subjId, topicId, mode);
      });
    });
  }

  /* ========================================================================
     6. VIEW 2: LESSON STORYBOOK & INTERACTIVE QUIZ ENGINE
     ======================================================================== */
  function findTopicContext(gradeNum, subjectId, topicId) {
    const gradeObj = CURRICULUM[gradeNum];
    if (!gradeObj || !Array.isArray(gradeObj.subjects)) return null;
    const numMap = getTopicNumberMap(gradeObj);

    for (let i = 0; i < gradeObj.subjects.length; i++) {
      const subj = gradeObj.subjects[i];
      if (subjectId && subj.id !== subjectId) continue;
      const topics = subj.topics || [];
      for (let j = 0; j < topics.length; j++) {
        if (topics[j].id === topicId) {
          return { grade: gradeObj, subject: subj, topic: topics[j], topicNum: numMap[topicId] || 1 };
        }
      }
    }
    for (let i = 0; i < gradeObj.subjects.length; i++) {
      const subj = gradeObj.subjects[i];
      const topics = subj.topics || [];
      for (let j = 0; j < topics.length; j++) {
        if (topics[j].id === topicId) {
          return { grade: gradeObj, subject: subj, topic: topics[j], topicNum: numMap[topicId] || 1 };
        }
      }
    }
    return null;
  }

  function openTopicLesson(gradeNum, subjectId, topicId, initialTab) {
    const ctx = findTopicContext(gradeNum, subjectId, topicId);
    if (!ctx) return;

    playSound('click');
    activeTopicContext = ctx;

    const grade = ctx.grade;
    const subject = ctx.subject;
    const topic = ctx.topic;
    const topicNum = ctx.topicNum;
    const earnedStars = Number(appState.topicStars[topic.id] || 0);
    const qCount = Array.isArray(topic.questions) ? topic.questions.length : 0;

    document.getElementById('lesson-topic-icon').textContent = topic.icon || subject.icon || '🌟';
    document.getElementById('lesson-grade-subject-label').textContent =
      grade.title + ' ' + grade.mascot + ' • ' + subject.name + ' • Tiết ' + topicNum;
    document.getElementById('lesson-topic-title').textContent = topic.title;
    document.getElementById('lesson-stars-display').textContent = formatStarsVisual(earnedStars);
    document.getElementById('quiz-question-count-badge').textContent = String(qCount);

    document.getElementById('theory-mascot').textContent = grade.mascot || '🐣';
    document.getElementById('theory-heading').textContent = topic.title;
    document.getElementById('theory-description').textContent =
      topic.description || 'Đọc kỹ bài giảng hoặc bấm nút nghe cô giáo đọc bài trước khi làm bài tập nha!';

    const visualAidBox = document.getElementById('theory-visual-aid-box');
    const visualAidContent = document.getElementById('theory-visual-aid');
    if (topic.visualAid) {
      visualAidBox.classList.remove('hidden');
      visualAidContent.textContent = topic.visualAid;
    } else {
      visualAidBox.classList.add('hidden');
    }

    document.getElementById('theory-lesson-content').innerHTML =
      topic.lessonHtml || ('<p>' + (topic.description || 'Hãy bấm sang phần Làm bài tập để luyện tập cùng cô giáo nhé!') + '</p>');

    initQuizSession(topic);
    switchView('lesson');
    setLessonTab(initialTab === 'quiz' ? 'quiz' : 'theory');
  }

  function setLessonTab(tabName) {
    stopSpeech();
    const isQuiz = tabName === 'quiz';
    const tabTheory = document.getElementById('tab-btn-theory');
    const tabQuiz = document.getElementById('tab-btn-quiz');
    const panelTheory = document.getElementById('panel-theory');
    const panelQuiz = document.getElementById('panel-quiz');

    tabTheory.classList.toggle('active', !isQuiz);
    tabTheory.setAttribute('aria-selected', !isQuiz ? 'true' : 'false');
    tabQuiz.classList.toggle('active', isQuiz);
    tabQuiz.setAttribute('aria-selected', isQuiz ? 'true' : 'false');

    panelTheory.classList.toggle('hidden', isQuiz);
    panelQuiz.classList.toggle('hidden', !isQuiz);
  }

  function initQuizSession(topic) {
    const questions = Array.isArray(topic.questions) ? topic.questions : [];
    quizSession = {
      questions: questions,
      currentIndex: 0,
      score: 0,
      answered: false
    };

    document.getElementById('quiz-active-card').classList.remove('hidden');
    document.getElementById('quiz-celebration-card').classList.add('hidden');

    renderCurrentQuizQuestion();
  }

  function renderCurrentQuizQuestion() {
    stopSpeech();
    const questions = quizSession.questions;
    const currentIndex = quizSession.currentIndex;
    const score = quizSession.score;
    const total = questions.length;

    if (total === 0) {
      document.getElementById('quiz-prompt-text').textContent = 'Chủ đề này chưa có câu hỏi.';
      document.getElementById('quiz-options-grid').innerHTML = '';
      return;
    }

    const q = questions[currentIndex];
    quizSession.answered = false;

    document.getElementById('quiz-current-index').textContent = String(currentIndex + 1);
    document.getElementById('quiz-total-questions').textContent = String(total);
    document.getElementById('quiz-live-score').textContent = String(score);
    const pct = Math.round((currentIndex / total) * 100);
    document.getElementById('quiz-progress-fill').style.width = Math.max(12, pct) + '%';

    const visualBox = document.getElementById('quiz-visual-box');
    const visualContent = document.getElementById('quiz-visual-content');
    if (q.visual) {
      visualBox.classList.remove('hidden');
      visualContent.textContent = q.visual;
    } else {
      visualBox.classList.add('hidden');
    }

    document.getElementById('quiz-prompt-text').textContent = q.prompt || '';
    const hintBox = document.getElementById('quiz-hint-box');
    const hintText = document.getElementById('quiz-hint-text');
    hintBox.classList.add('hidden');
    hintText.textContent = q.hint || 'Bé đọc kỹ đề bài và thử tính từng bước nhé!';

    const feedbackBox = document.getElementById('quiz-feedback-box');
    feedbackBox.classList.add('hidden');
    feedbackBox.classList.remove('feedback-correct', 'feedback-wrong');

    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const optionsGrid = document.getElementById('quiz-options-grid');
    const options = Array.isArray(q.options) ? q.options : [];

    optionsGrid.innerHTML = options.map(function (optText, idx) {
      return `
        <button
          type="button"
          class="quiz-option-btn"
          data-index="${idx}"
        >
          <span class="quiz-option-letter">${letters[idx] || (idx + 1)}</span>
          <span class="quiz-option-text">${optText}</span>
        </button>
      `;
    }).join('');

    optionsGrid.querySelectorAll('.quiz-option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleQuizOptionClick(Number(btn.getAttribute('data-index')));
      });
    });
  }

  function handleQuizOptionClick(chosenIndex) {
    if (quizSession.answered) return;
    quizSession.answered = true;
    stopSpeech();

    const q = quizSession.questions[quizSession.currentIndex];
    const correctIndex = Number(q.correctIndex);
    const isCorrect = chosenIndex === correctIndex;

    if (isCorrect) {
      quizSession.score += 1;
      playSound('correct');
      launchConfetti(18);
    } else {
      playSound('wrong');
    }

    const total = quizSession.questions.length;
    document.getElementById('quiz-live-score').textContent = String(quizSession.score);
    const pct = Math.round(((quizSession.currentIndex + 1) / total) * 100);
    document.getElementById('quiz-progress-fill').style.width = pct + '%';

    const optionButtons = document.querySelectorAll('#quiz-options-grid .quiz-option-btn');
    optionButtons.forEach(function (btn) {
      const idx = Number(btn.getAttribute('data-index'));
      btn.disabled = true;
      if (idx === correctIndex) {
        btn.classList.add('correct');
      } else if (idx === chosenIndex && !isCorrect) {
        btn.classList.add('wrong');
      }
    });

    const feedbackBox = document.getElementById('quiz-feedback-box');
    const feedbackEmoji = document.getElementById('feedback-emoji');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackExplanation = document.getElementById('feedback-explanation');
    const btnNext = document.getElementById('btn-next-question');

    feedbackBox.classList.remove('hidden', 'feedback-correct', 'feedback-wrong');
    feedbackBox.classList.add(isCorrect ? 'feedback-correct' : 'feedback-wrong');

    if (isCorrect) {
      feedbackEmoji.textContent = '🎉';
      feedbackTitle.textContent = PRAISE_CORRECT[Math.floor(Math.random() * PRAISE_CORRECT.length)];
    } else {
      feedbackEmoji.textContent = '💪';
      feedbackTitle.textContent = PRAISE_WRONG[Math.floor(Math.random() * PRAISE_WRONG.length)];
    }

    const correctOptionLabel = (q.options && q.options[correctIndex]) ? q.options[correctIndex] : '';
    feedbackExplanation.textContent = q.explanation
      ? q.explanation
      : ('Đáp án đúng là: ' + correctOptionLabel + '.');

    const isLast = (quizSession.currentIndex + 1) >= total;
    btnNext.innerHTML = isLast ? '🏆 Xem kết quả &amp; Nhận Sao!' : 'Câu tiếp theo ➡️';
  }

  function advanceQuizQuestion() {
    playSound('click');
    const total = quizSession.questions.length;
    if (quizSession.currentIndex + 1 < total) {
      quizSession.currentIndex += 1;
      renderCurrentQuizQuestion();
    } else {
      finishQuizSession();
    }
  }

  function finishQuizSession() {
    stopSpeech();
    const total = Math.max(1, quizSession.questions.length);
    const score = quizSession.score;
    const ratio = score / total;

    let earnedStars = 1;
    if (ratio >= 0.9) {
      earnedStars = 3;
    } else if (ratio >= 0.6) {
      earnedStars = 2;
    } else {
      earnedStars = 1;
    }

    const topic = activeTopicContext ? activeTopicContext.topic : null;
    if (topic) {
      const prevStars = Number(appState.topicStars[topic.id] || 0);
      if (earnedStars > prevStars) {
        appState.topicStars[topic.id] = earnedStars;
      }
      appState.topicScores[topic.id] = { bestScore: score, total: total };
      appState.streak = Number(appState.streak || 1) + 1;
      saveState();

      document.getElementById('lesson-stars-display').textContent =
        formatStarsVisual(appState.topicStars[topic.id]);
    }

    renderHeaderAndProfile();
    playSound('fanfare');
    launchConfetti(38);

    document.getElementById('quiz-active-card').classList.add('hidden');
    const celebCard = document.getElementById('quiz-celebration-card');
    celebCard.classList.remove('hidden');

    const starIcons = '⭐'.repeat(earnedStars) + '☆'.repeat(3 - earnedStars);
    document.getElementById('celebration-stars-row').textContent = starIcons;
    document.getElementById('celebration-mascot').textContent =
      earnedStars === 3 ? '🏆' : (earnedStars === 2 ? '🌟' : '🌱');

    document.getElementById('celebration-title').textContent =
      earnedStars === 3
        ? 'Xuất sắc quá bé ơi! Điểm tuyệt đối! 🎉'
        : (earnedStars === 2 ? 'Giỏi lắm bé ơi! Cố thêm chút nữa là 3 sao rồi! 🌟' : 'Hoan hô bé đã hoàn thành tiết học! 💪');

    document.getElementById('celebration-subtitle').innerHTML =
      'Bé đã trả lời đúng <strong>' + score + ' / ' + total + '</strong> câu hỏi và đạt được <strong>' + earnedStars + ' ngôi sao ⭐</strong>!';

    document.getElementById('celeb-score-text').textContent = score + ' / ' + total;
    document.getElementById('celeb-stars-text').textContent = earnedStars + ' ⭐';
    document.getElementById('celeb-xp-text').textContent = '+' + (score * 10 + earnedStars * 5) + ' XP 🌟';

    const stats = computeProgressStats();
    const unlockedBadges = BADGES_CATALOG.filter(function (b) { return b.check(stats, appState); });
    const latestBadge = unlockedBadges[unlockedBadges.length - 1];
    const badgeBanner = document.getElementById('celebration-unlocked-badge');
    if (latestBadge && badgeBanner) {
      badgeBanner.classList.remove('hidden');
      badgeBanner.innerHTML = '🎖️ Huy hiệu của bé: <strong>' + latestBadge.icon + ' ' + latestBadge.title + '</strong> — ' + latestBadge.desc;
    }
  }

  function goToNextTopic() {
    if (!activeTopicContext) {
      switchView('dashboard');
      return;
    }
    const grade = activeTopicContext.grade;
    const topic = activeTopicContext.topic;
    const allTopics = [];
    (grade.subjects || []).forEach(function (s) {
      (s.topics || []).forEach(function (t) {
        allTopics.push({ subject: s, topic: t });
      });
    });

    const idx = allTopics.findIndex(function (item) { return item.topic.id === topic.id; });
    if (idx !== -1 && idx + 1 < allTopics.length) {
      const nextItem = allTopics[idx + 1];
      openTopicLesson(grade.grade, nextItem.subject.id, nextItem.topic.id, 'theory');
    } else {
      showToast('🎉 Bé đã hoàn thành hết 50 tiết trong lớp này rồi!');
      switchView('dashboard');
    }
  }

  /* ========================================================================
     7. VIEW 3: SPEED MATH 60s MINI-GAME (LỚP 1 & LỚP 2) & REWARDS
     ======================================================================== */
  function renderArcadeAndRewards() {
    renderHeaderAndProfile();
    updateSpeedMathGradeUI();
    renderProfileAndBadges();
  }

  function updateSpeedMathGradeUI() {
    const g = SUPPORTED_GRADES.indexOf(Number(speedGame.grade)) !== -1
      ? Number(speedGame.grade)
      : (SUPPORTED_GRADES.indexOf(Number(appState.selectedGrade)) !== -1 ? Number(appState.selectedGrade) : 1);
    speedGame.grade = g;

    document.querySelectorAll('#speed-grade-selector .speed-grade-btn').forEach(function (btn) {
      const btnGrade = Number(btn.getAttribute('data-grade'));
      btn.classList.toggle('active', btnGrade === g);
    });

    const gradeObj = CURRICULUM[g] || GRADE_DEFAULTS[g];
    const bestScore = Number((appState.speedHighScores && appState.speedHighScores[g]) || 0);

    document.getElementById('speed-best-grade-label').textContent = String(g);
    document.getElementById('speed-high-score').textContent = String(bestScore);
    document.getElementById('speed-mode-title').textContent =
      'Sẵn sàng chinh phục Toán Nhanh ' + gradeObj.title + ' ' + gradeObj.mascot + ' chưa bé?';
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateSpeedMathQuestion(gradeNum) {
    const g = Number(gradeNum) === 2 ? 2 : 1;
    let promptText = '';
    let visualText = '';
    let answer = 0;

    if (g === 1) {
      // Lớp 1: Cộng trừ trong phạm vi 20
      const isAdd = Math.random() < 0.55;
      if (isAdd) {
        const a = randInt(1, 11);
        const b = randInt(1, 20 - a);
        answer = a + b;
        promptText = a + ' + ' + b + ' = ?';
        visualText = '🐣 Phép cộng Lớp 1 trong phạm vi 20';
      } else {
        const a = randInt(5, 20);
        const b = randInt(1, a - 1);
        answer = a - b;
        promptText = a + ' - ' + b + ' = ?';
        visualText = '🐣 Phép trừ Lớp 1 trong phạm vi 20';
      }
    } else {
      // Lớp 2: Cộng trừ trong phạm vi 100 & Bảng nhân chia 2, 5
      const mode = randInt(1, 4);
      if (mode === 1) {
        const a = randInt(12, 58);
        const b = randInt(9, 40);
        answer = a + b;
        promptText = a + ' + ' + b + ' = ?';
        visualText = '🐰 Phép cộng có nhớ Lớp 2';
      } else if (mode === 2) {
        const a = randInt(30, 95);
        const b = randInt(8, a - 5);
        answer = a - b;
        promptText = a + ' - ' + b + ' = ?';
        visualText = '🐰 Phép trừ trong phạm vi 100';
      } else if (mode === 3) {
        const factor = Math.random() < 0.5 ? 2 : 5;
        const b = randInt(2, 10);
        answer = factor * b;
        promptText = factor + ' × ' + b + ' = ?';
        visualText = '🌟 Bảng nhân ' + factor + ' Lớp 2';
      } else {
        const divisor = Math.random() < 0.5 ? 2 : 5;
        const quotient = randInt(2, 10);
        const dividend = divisor * quotient;
        answer = quotient;
        promptText = dividend + ' : ' + divisor + ' = ?';
        visualText = '🌟 Bảng chia ' + divisor + ' Lớp 2';
      }
    }

    const set = new Set([answer]);
    const offsets = [-3, -2, -1, 1, 2, 3, 4, 5, 10, -10];
    while (set.size < 4) {
      const delta = offsets[randInt(0, offsets.length - 1)];
      const candidate = Math.max(0, answer + delta);
      set.add(candidate);
    }
    const options = Array.from(set);

    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = options[i];
      options[i] = options[j];
      options[j] = temp;
    }

    return {
      prompt: promptText,
      visual: visualText,
      answer: String(answer),
      options: options.map(function (o) { return String(o); })
    };
  }

  function startSpeedMathGame() {
    playSound('click');
    if (speedGame.timerId) clearInterval(speedGame.timerId);

    speedGame.running = true;
    speedGame.timeLeft = 60;
    speedGame.score = 0;
    speedGame.correctCount = 0;
    speedGame.combo = 0;

    document.getElementById('speed-stage-idle').classList.add('hidden');
    document.getElementById('speed-stage-result').classList.add('hidden');
    document.getElementById('speed-stage-play').classList.remove('hidden');

    updateSpeedHUD();
    nextSpeedQuestion();

    speedGame.timerId = setInterval(function () {
      speedGame.timeLeft -= 1;
      updateSpeedHUD();
      if (speedGame.timeLeft <= 0) {
        finishSpeedMathGame();
      }
    }, 1000);
  }

  function stopSpeedMathGame() {
    if (speedGame.timerId) {
      clearInterval(speedGame.timerId);
      speedGame.timerId = null;
    }
    speedGame.running = false;
  }

  function updateSpeedHUD() {
    document.getElementById('speed-time-left').textContent = Math.max(0, speedGame.timeLeft) + 's';
    document.getElementById('speed-current-score').textContent = String(speedGame.score);
    document.getElementById('speed-current-combo').textContent = String(speedGame.combo);
    const pct = Math.max(0, Math.min(100, (speedGame.timeLeft / 60) * 100));
    document.getElementById('speed-timer-bar').style.width = pct + '%';
  }

  function nextSpeedQuestion() {
    const q = generateSpeedMathQuestion(speedGame.grade);
    speedGame.currentQ = q;

    document.getElementById('speed-question-visual').textContent = q.visual;
    document.getElementById('speed-question-text').textContent = q.prompt;

    const grid = document.getElementById('speed-options-grid');
    grid.innerHTML = q.options.map(function (opt) {
      return `
        <button type="button" class="speed-option-btn" data-val="${opt}">
          ${opt}
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.speed-option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleSpeedAnswer(btn.getAttribute('data-val'));
      });
    });
  }

  function handleSpeedAnswer(chosenVal) {
    if (!speedGame.running || !speedGame.currentQ) return;
    const isCorrect = String(chosenVal) === String(speedGame.currentQ.answer);
    const feedbackEl = document.getElementById('speed-live-feedback');

    if (isCorrect) {
      speedGame.correctCount += 1;
      speedGame.combo += 1;
      speedGame.score += 10 + Math.min(10, speedGame.combo * 2);
      playSound('correct');
      feedbackEl.style.color = '#0D8A4E';
      feedbackEl.textContent = '🎉 Chính xác! Chuỗi đúng ' + speedGame.combo + ' câu liên tiếp!';
      if (speedGame.combo % 5 === 0) {
        launchConfetti(14);
      }
    } else {
      speedGame.combo = 0;
      playSound('wrong');
      feedbackEl.style.color = '#C93B3B';
      feedbackEl.textContent = '💡 Đáp án đúng là ' + speedGame.currentQ.answer + '. Cố lên bé ơi!';
    }

    updateSpeedHUD();
    nextSpeedQuestion();
  }

  function finishSpeedMathGame() {
    stopSpeedMathGame();
    playSound('fanfare');
    launchConfetti(32);

    const g = speedGame.grade;
    const prevBest = Number((appState.speedHighScores && appState.speedHighScores[g]) || 0);
    if (speedGame.score > prevBest) {
      appState.speedHighScores[g] = speedGame.score;
    }

    const bonusStarsEarned = Math.floor(speedGame.correctCount / 5);
    if (bonusStarsEarned > 0) {
      appState.bonusStars = Number(appState.bonusStars || 0) + bonusStarsEarned;
    }
    saveState();

    document.getElementById('speed-stage-play').classList.add('hidden');
    document.getElementById('speed-stage-result').classList.remove('hidden');

    document.getElementById('speed-result-summary').innerHTML =
      'Bé giải đúng <strong>' + speedGame.correctCount + '</strong> phép tính, đạt <strong>' + speedGame.score + ' điểm</strong>' +
      (bonusStarsEarned > 0 ? (' và được thưởng thêm <strong>+' + bonusStarsEarned + ' ngôi sao ⭐</strong>!') : '!');

    renderArcadeAndRewards();
  }

  function renderProfileAndBadges() {
    const stats = computeProgressStats();

    document.getElementById('profile-big-avatar').textContent = appState.avatar || '🐱';
    const nameInput = document.getElementById('input-student-nickname');
    if (nameInput && document.activeElement !== nameInput) {
      nameInput.value = appState.nickname || 'Bé Chăm Học';
    }

    const avatarGrid = document.getElementById('avatar-picker-grid');
    if (avatarGrid) {
      avatarGrid.innerHTML = AVATAR_LIST.map(function (av) {
        return `
          <button
            type="button"
            class="avatar-choice-btn ${appState.avatar === av ? 'active' : ''}"
            data-avatar="${av}"
            aria-label="Chọn hình đại diện ${av}"
          >
            ${av}
          </button>
        `;
      }).join('');

      avatarGrid.querySelectorAll('.avatar-choice-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          playSound('click');
          appState.avatar = btn.getAttribute('data-avatar');
          saveState();
          renderHeaderAndProfile();
          renderProfileAndBadges();
          showToast('🎭 Đã đổi thú cưng đồng hành thành ' + appState.avatar + '!');
        });
      });
    }

    const unlockedCount = BADGES_CATALOG.filter(function (b) { return b.check(stats, appState); }).length;
    document.getElementById('profile-total-stars').textContent = String(stats.totalStars);
    document.getElementById('profile-completed-topics').textContent = String(stats.completedTopics);
    document.getElementById('profile-streak-count').textContent = String(appState.streak || 1);
    document.getElementById('profile-badges-unlocked').textContent = unlockedCount + ' / ' + BADGES_CATALOG.length;

    const badgesGrid = document.getElementById('badges-collection-grid');
    if (badgesGrid) {
      badgesGrid.innerHTML = BADGES_CATALOG.map(function (badge) {
        const isUnlocked = badge.check(stats, appState);
        return `
          <div class="badge-item-card ${isUnlocked ? 'unlocked' : 'locked'}">
            <div class="badge-item-icon">${badge.icon}</div>
            <h4 class="badge-item-title">${badge.title}</h4>
            <p class="badge-item-desc">${badge.desc}</p>
            <span class="badge-item-status">
              ${isUnlocked ? '✅ Đã mở khóa' : '🔒 Chưa mở khóa'}
            </span>
          </div>
        `;
      }).join('');
    }
  }

  /* ========================================================================
     8. EVENT WIRING & INITIALIZATION
     ======================================================================== */
  function bindEvents() {
    document.getElementById('btn-home-logo').addEventListener('click', function () {
      playSound('click');
      switchView('dashboard');
    });
    document.getElementById('btn-global-home').addEventListener('click', function () {
      playSound('click');
      switchView('dashboard');
    });
    document.getElementById('btn-global-back').addEventListener('click', function () {
      playSound('click');
      switchView('dashboard');
    });

    document.getElementById('nav-btn-dashboard').addEventListener('click', function () {
      playSound('click');
      switchView('dashboard');
    });
    document.getElementById('nav-btn-arcade').addEventListener('click', function () {
      playSound('click');
      switchView('arcade');
    });

    // Teacher Voice Mode Toggle (Auto vs Cloud Female Teacher Voice)
    const btnVoiceMode = document.getElementById('btn-voice-mode');
    if (btnVoiceMode) {
      btnVoiceMode.addEventListener('click', function () {
        playSound('click');
        stopSpeech();
        appState.voiceMode = appState.voiceMode === 'cloud' ? 'auto' : 'cloud';
        saveState();
        updateVoiceStatusUI();
        showToast(
          appState.voiceMode === 'cloud'
            ? '👩‍🏫 Đã bật chế độ Giọng Cô Giáo (Chuẩn Tiếng Việt qua mạng)'
            : '👩‍🏫 Đã bật chế độ Giọng Cô Giáo Tự Động (Ưu tiên giọng Nữ Tiếng Việt)'
        );
      });
    }

    document.getElementById('btn-profile-quick').addEventListener('click', function () {
      playSound('click');
      switchView('arcade');
      const rewardsEl = document.getElementById('arcade-rewards-panel');
      if (rewardsEl && rewardsEl.scrollIntoView) rewardsEl.scrollIntoView();
    });

    document.getElementById('btn-sound-toggle').addEventListener('click', function () {
      appState.muted = !appState.muted;
      if (appState.muted) stopSpeech();
      saveState();
      renderHeaderAndProfile();
      showToast(appState.muted ? '🔇 Đã tắt hiệu ứng âm thanh' : '🔊 Đã bật hiệu ứng âm thanh');
    });

    // Subject Filter Pills
    document.querySelectorAll('#subject-filter-pills .subject-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playSound('click');
        appState.selectedSubject = btn.getAttribute('data-subject') || 'all';
        saveState();
        renderSubjectFilterPills();
        renderTopicsList();
      });
    });

    // Quick Search Input (Tiết 1 -> Tiết 50)
    const searchInput = document.getElementById('input-topic-search');
    const clearSearchBtn = document.getElementById('btn-clear-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        topicSearchQuery = searchInput.value || '';
        if (clearSearchBtn) {
          clearSearchBtn.classList.toggle('hidden', !topicSearchQuery.trim());
        }
        renderTopicsList();
      });
    }
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        playSound('click');
        topicSearchQuery = '';
        if (searchInput) searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        renderTopicsList();
      });
    }

    document.getElementById('btn-quick-speed-math').addEventListener('click', function () {
      playSound('click');
      speedGame.grade = SUPPORTED_GRADES.indexOf(Number(appState.selectedGrade)) !== -1
        ? Number(appState.selectedGrade)
        : 1;
      switchView('arcade');
    });

    // View 2: Lesson Navigation & Tabs
    document.getElementById('btn-lesson-back').addEventListener('click', function () {
      playSound('click');
      switchView('dashboard');
    });
    document.getElementById('btn-lesson-home').addEventListener('click', function () {
      playSound('click');
      switchView('dashboard');
    });
    document.getElementById('tab-btn-theory').addEventListener('click', function () {
      playSound('click');
      setLessonTab('theory');
    });
    document.getElementById('tab-btn-quiz').addEventListener('click', function () {
      playSound('click');
      setLessonTab('quiz');
    });
    document.getElementById('btn-start-quiz-from-theory').addEventListener('click', function () {
      playSound('click');
      setLessonTab('quiz');
      safeScrollToTop();
    });

    // View 2: Teacher TTS & Hint Buttons
    document.getElementById('btn-tts-lesson').addEventListener('click', function (e) {
      speakCurrentLesson(e.currentTarget);
    });
    document.getElementById('btn-tts-question').addEventListener('click', function (e) {
      speakCurrentQuestion(e.currentTarget);
    });
    document.getElementById('btn-show-hint').addEventListener('click', function () {
      playSound('click');
      const hintBox = document.getElementById('quiz-hint-box');
      hintBox.classList.toggle('hidden');
    });
    document.getElementById('btn-next-question').addEventListener('click', advanceQuizQuestion);

    // Celebration Screen Actions
    document.getElementById('btn-quiz-retry').addEventListener('click', function () {
      playSound('click');
      if (activeTopicContext) {
        initQuizSession(activeTopicContext.topic);
      }
    });
    document.getElementById('btn-quiz-review-lesson').addEventListener('click', function () {
      playSound('click');
      setLessonTab('theory');
    });
    document.getElementById('btn-quiz-next-topic').addEventListener('click', goToNextTopic);
    document.getElementById('btn-quiz-back-home').addEventListener('click', function () {
      playSound('click');
      switchView('dashboard');
    });

    // View 3: Arcade & Rewards Actions
    document.getElementById('btn-arcade-back').addEventListener('click', function () {
      playSound('click');
      switchView('dashboard');
    });
    document.getElementById('arcade-tab-game').addEventListener('click', function () {
      playSound('click');
      document.getElementById('arcade-tab-game').classList.add('active');
      document.getElementById('arcade-tab-rewards').classList.remove('active');
      const gamePanel = document.getElementById('arcade-game-panel');
      if (gamePanel && gamePanel.scrollIntoView) gamePanel.scrollIntoView();
    });
    document.getElementById('arcade-tab-rewards').addEventListener('click', function () {
      playSound('click');
      document.getElementById('arcade-tab-rewards').classList.add('active');
      document.getElementById('arcade-tab-game').classList.remove('active');
      const rewardsPanel = document.getElementById('arcade-rewards-panel');
      if (rewardsPanel && rewardsPanel.scrollIntoView) rewardsPanel.scrollIntoView();
    });

    document.querySelectorAll('#speed-grade-selector .speed-grade-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playSound('click');
        const g = Number(btn.getAttribute('data-grade'));
        speedGame.grade = g === 2 ? 2 : 1;
        if (speedGame.running) {
          stopSpeedMathGame();
          document.getElementById('speed-stage-play').classList.add('hidden');
          document.getElementById('speed-stage-idle').classList.remove('hidden');
        }
        updateSpeedMathGradeUI();
      });
    });

    document.getElementById('btn-speed-start').addEventListener('click', startSpeedMathGame);
    document.getElementById('btn-speed-replay').addEventListener('click', startSpeedMathGame);

    document.getElementById('btn-save-profile').addEventListener('click', function () {
      const input = document.getElementById('input-student-nickname');
      const val = (input.value || '').trim();
      appState.nickname = val || 'Bé Chăm Học';
      saveState();
      renderHeaderAndProfile();
      playSound('correct');
      showToast('💾 Đã lưu tên của bé: ' + appState.nickname + ' 🌟');
    });
  }

  function initApp() {
    detectFlexGapSupport();
    setupAudioUnlock();
    setupVoices();
    CURRICULUM = mergeCurriculums();
    window.CURRICULUM = CURRICULUM;
    speedGame.grade = SUPPORTED_GRADES.indexOf(Number(appState.selectedGrade)) !== -1
      ? Number(appState.selectedGrade)
      : 1;
    bindEvents();
    renderDashboard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
