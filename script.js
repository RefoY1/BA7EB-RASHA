/* ══════════════════════════════════════════════
   PREMIUM LOVE SITE — ENHANCED SCRIPT v2.0
   ══════════════════════════════════════════════ */

/* ── Cursor Trail Particles ── */
(function() {
  var trails = [];
  var TRAIL_COUNT = 12;
  var emojis = ['❤️','💕','✨','💫','🌸','💗'];

  for (var i = 0; i < TRAIL_COUNT; i++) {
    var el = document.createElement('div');
    el.className = 'cursor-trail';
    el.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;width:7px;height:7px;border-radius:50%;background:var(--pink-light);box-shadow:0 0 10px var(--pink),0 0 20px var(--pink-glow);transform:translate(-50%,-50%);mix-blend-mode:screen;transition:opacity 0.3s;opacity:0;';
    document.body.appendChild(el);
    trails.push({ el: el, x: 0, y: 0, opacity: 0 });
  }

  var mouseX = 0, mouseY = 0;
  var trailIndex = 0;

  document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX; mouseY = e.clientY;
    var t = trails[trailIndex % TRAIL_COUNT];
    t.x = mouseX; t.y = mouseY;
    t.el.style.left = mouseX + 'px';
    t.el.style.top  = mouseY + 'px';
    t.el.style.opacity = '0.85';
    t.el.style.transform = 'translate(-50%,-50%) scale(1)';
    t.el.style.transition = 'none';
    setTimeout(function(trail) {
      trail.el.style.opacity = '0';
      trail.el.style.transform = 'translate(-50%,-50%) scale(0.3)';
      trail.el.style.transition = 'opacity 0.5s, transform 0.5s';
    }, 50, t);
    trailIndex++;
  });

  /* Emoji burst on click */
  document.addEventListener('click', function(e) {
    for (var i = 0; i < 6; i++) {
      (function(i) {
        setTimeout(function() {
          var spark = document.createElement('div');
          spark.textContent = emojis[Math.floor(Math.random() * emojis.length)];
          spark.style.cssText = [
            'position:fixed;pointer-events:none;z-index:9998;font-size:1.2rem;',
            'left:' + e.clientX + 'px;top:' + e.clientY + 'px;',
            'transform:translate(-50%,-50%);',
            'animation:sparkBurst 0.8s ease forwards;',
            '--sx:' + (Math.random()*120-60) + 'px;',
            '--sy:' + (Math.random()*120-60) + 'px;'
          ].join('');
          document.body.appendChild(spark);
          setTimeout(function() { spark.remove(); }, 900);
        }, i * 40);
      })(i);
    }
  });

  /* Inject sparkBurst keyframe */
  var style = document.createElement('style');
  style.textContent = '@keyframes sparkBurst{0%{transform:translate(-50%,-50%) scale(0.5);opacity:1}100%{transform:translate(calc(-50% + var(--sx)),calc(-50% + var(--sy))) scale(0.2);opacity:0;}}';
  document.head.appendChild(style);
})();

/* ── Global Floating Hearts ── */
(function() {
  var hglobal = document.getElementById('hearts-global');
  var emojis  = ['❤️','💗','💕','💖','💝','🌹','✨','💫'];
  for (var i = 0; i < 35; i++) {
    var h = document.createElement('div');
    h.className = 'heart-float';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left   = Math.random() * 100 + 'vw';
    h.style.fontSize = (0.7 + Math.random() * 1.6) + 'rem';
    h.style.animationDuration = (10 + Math.random() * 14) + 's';
    h.style.animationDelay    = (-Math.random() * 18) + 's';
    h.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
    hglobal.appendChild(h);
  }
})();

/* ── Loading ── */
setTimeout(function() {
  document.getElementById('loading-screen').classList.add('hide');
  var mp = document.getElementById('main-page');
  setTimeout(function() { mp.classList.add('show'); }, 300);
}, 2500);

/* ── Show Result ── */
function showResult() {
  var name = document.getElementById('name-input').value.trim().toUpperCase();
  if (!name) {
    var inp = document.getElementById('name-input');
    inp.style.borderColor = 'var(--pink)';
    inp.placeholder = '😅 اكتبي اسمك الأول!';
    inp.style.animation = 'none';
    void inp.offsetHeight;
    inp.style.animation = 'shake 0.4s ease';
    if (!document.getElementById('shakeStyle')) {
      var st = document.createElement('style');
      st.id = 'shakeStyle';
      st.textContent = '@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}';
      document.head.appendChild(st);
    }
    return;
  }

  /* Ripple on button */
  var btn = document.querySelector('.confirm-btn');
  var ripple = document.createElement('span');
  ripple.className = 'ripple';
  var rect = btn.getBoundingClientRect();
  var size = Math.max(rect.width, rect.height) * 2;
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left  = (btn.offsetWidth / 2 - size / 2) + 'px';
  ripple.style.top   = (btn.offsetHeight / 2 - size / 2) + 'px';
  btn.appendChild(ripple);
  setTimeout(function() { ripple.remove(); }, 700);

  document.getElementById('result-name').textContent = name;
  var vid = document.getElementById('bg-video');
  vid.muted = true; vid.play().catch(function(){});
  document.getElementById('main-page').classList.remove('show');
  var rp = document.getElementById('result-page');
  rp.scrollTop = 0;
  setTimeout(function() {
    rp.classList.add('show');
    document.getElementById('music-player').classList.add('show');
    startAudio();
  }, 300);
  startCounter();
}

/* ── Go Back ── */
function goBack() {
  document.querySelectorAll('.fade-box').forEach(function(el) { el.classList.remove('visible'); });
  document.getElementById('result-page').classList.remove('show');
  document.getElementById('music-player').classList.remove('show');
  pauseAudio();
  setTimeout(function() { document.getElementById('main-page').classList.add('show'); }, 250);
}

/* ── Music Player ── */
var audio = document.getElementById('bg-audio');
var playBtn = document.getElementById('play-pause-btn');
var artImg = document.getElementById('player-art');
var progressFill = document.getElementById('progress-fill');
var isPlaying = false;

setInterval(function() {
  if (audio.duration && !isNaN(audio.duration)) {
    var pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = pct + '%';
  }
}, 500);

audio.addEventListener('ended', function() {
  audio.currentTime = 0; startAudio();
});

function startAudio() {
  audio.play().then(function() {
    isPlaying = true;
    playBtn.textContent = '⏸';
    artImg.classList.add('playing');
    document.getElementById('music-player').classList.add('playing-glow');
  }).catch(function(){});
}
function pauseAudio() {
  audio.pause(); isPlaying = false;
  playBtn.textContent = '▶';
  artImg.classList.remove('playing');
  document.getElementById('music-player').classList.remove('playing-glow');
}
function togglePlay() { if (isPlaying) pauseAudio(); else startAudio(); }
function seekAudio(e) {
  if (!audio.duration) return;
  var bar = document.getElementById('player-progress');
  var rect = bar.getBoundingClientRect();
  audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
}

/* ── Counter ── */
var startDate = new Date('2025-09-29T00:00:00');
var counterInterval = null;
var prevSecs = -1;

function startCounter() {
  if (counterInterval) clearInterval(counterInterval);
  updateCounter();
  counterInterval = setInterval(updateCounter, 1000);
}

function updateCounter() {
  var now = new Date();
  var Y = now.getFullYear() - startDate.getFullYear();
  var M = now.getMonth()    - startDate.getMonth();
  var D = now.getDate()     - startDate.getDate();
  var h = now.getHours()    - startDate.getHours();
  var m = now.getMinutes()  - startDate.getMinutes();
  var s = now.getSeconds()  - startDate.getSeconds();
  if (s<0){s+=60;m--;} if (m<0){m+=60;h--;} if (h<0){h+=24;D--;}
  if (D<0){D+=new Date(now.getFullYear(),now.getMonth(),0).getDate();M--;} if (M<0){M+=12;Y--;} if (Y<0){Y=M=D=h=m=s=0;}

  /* Animate digit change with flash */
  function setUnit(id, val) {
    var el = document.getElementById(id);
    if (el && el.textContent !== String(val)) {
      el.style.animation = 'none';
      void el.offsetHeight;
      el.textContent = val;
      el.style.animation = 'numFlash .25s ease';
    }
  }
  setUnit('c-years',  Y);
  setUnit('c-months', M);
  setUnit('c-days',   D);
  setUnit('c-hours',  h);
  setUnit('c-mins',  String(m).padStart(2,'0'));
  setUnit('c-secs',  String(s).padStart(2,'0'));

  /* Inject numFlash if not present */
  if (!document.getElementById('numFlashStyle')) {
    var st = document.createElement('style');
    st.id = 'numFlashStyle';
    st.textContent = '@keyframes numFlash{0%{color:var(--pink-light);text-shadow:0 0 20px var(--pink),0 0 40px var(--pink-glow)}100%{color:#fff;text-shadow:0 0 15px rgba(233,30,140,0.9)}}';
    document.head.appendChild(st);
  }
}

/* ── Scroll Reveal (IntersectionObserver) ── */
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.fade-box[data-obs]').forEach(function(el) { observer.observe(el); });

/* ── Photo Cards Observer with parallax-like reveal ── */
var photoObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      photoObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll('.photo-card[data-photo]').forEach(function(el) { photoObserver.observe(el); });

/* Enter key on name input */
document.getElementById('name-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') showResult();
});

/* ══════════════════════════════════════
   CHAT & TELEGRAM
══════════════════════════════════════ */
var TG_TOKEN = '8778661181:AAE7XE4satN9-8_aZVgt7LIpPdtNnM0G4pY';
var TG_CHAT  = '5013932740';
var TG_API   = 'https://api.telegram.org/bot' + TG_TOKEN;

var chatOpen = false, pollingInterval = null, lastUpdateId = 0, userName = '';

function openChat() {
  userName = document.getElementById('result-name').textContent || 'حبيبتي';
  document.getElementById('chat-page').classList.add('open');
  document.getElementById('music-player').classList.add('mini');
  chatOpen = true;
  document.getElementById('chat-notif').style.display = 'flex';
  document.getElementById('chat-messages-wrap').classList.remove('open');
  addMessage('them', 'اي رايك 😍❤️');
}

function closeChat() {
  document.getElementById('chat-page').classList.remove('open');
  document.getElementById('music-player').classList.remove('mini');
  chatOpen = false;
  if (pollingInterval) { clearInterval(pollingInterval); pollingInterval = null; }
}

function showChatMessages() {
  document.getElementById('chat-notif').style.display = 'none';
  document.getElementById('chat-messages-wrap').classList.add('open');
  scrollToBottom();
  if (!pollingInterval) {
    initPolling();
    pollingInterval = setInterval(pollForReply, 3000);
  }
}

function addMessage(side, text, timeStr) {
  var msgs = document.getElementById('chat-msgs');
  var now = timeStr || new Date().toLocaleTimeString('ar', {hour:'2-digit',minute:'2-digit'});
  var row = document.createElement('div');
  row.className = 'msg-row ' + side;
  var senderLabel = side === 'them' ? 'حبيبك ♥️' : (userName || 'أنتِ');
  row.innerHTML = '<div class="msg-sender">' + senderLabel + '</div><div class="msg-bubble">' + text + '</div><div class="msg-time">' + now + '</div>';
  msgs.appendChild(row);
  scrollToBottom();
}

function scrollToBottom() {
  var msgs = document.getElementById('chat-msgs');
  setTimeout(function() { msgs.scrollTop = msgs.scrollHeight; }, 100);
}

async function sendMessage() {
  var input = document.getElementById('chat-input');
  var text = input.value.trim();
  if (!text) return;
  input.value = '';
  addMessage('me', text);
  try {
    await fetch(TG_API + '/sendMessage', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ chat_id: TG_CHAT, text: '💌 رسالة من ' + userName + ':\n' + text })
    });
  } catch(e) {}
  showTyping();
}

function showTyping() {
  var msgs = document.getElementById('chat-msgs');
  var old = document.getElementById('typing-row');
  if (old) old.remove();
  var row = document.createElement('div');
  row.id = 'typing-row'; row.className = 'msg-row them';
  row.innerHTML = '<div class="msg-sender">حبيبك ♥️</div><div class="msg-bubble" style="padding:.4rem .8rem"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>';
  msgs.appendChild(row); scrollToBottom();
  setTimeout(function() { var t = document.getElementById('typing-row'); if(t) t.remove(); }, 8000);
}

async function initPolling() {
  try {
    var res = await fetch(TG_API + '/getUpdates?limit=1&offset=-1');
    var data = await res.json();
    if (data.ok && data.result.length > 0) lastUpdateId = data.result[data.result.length-1].update_id + 1;
  } catch(e) {}
}

async function pollForReply() {
  if (!chatOpen) return;
  try {
    var res = await fetch(TG_API + '/getUpdates?offset=' + lastUpdateId + '&limit=10&timeout=0');
    var data = await res.json();
    if (!data.ok || !data.result.length) return;
    for (var i = 0; i < data.result.length; i++) {
      var update = data.result[i];
      lastUpdateId = update.update_id + 1;
      var msg = update.message;
      if (!msg || !msg.text || msg.text.startsWith('💌')) continue;
      var t = document.getElementById('typing-row');
      if (t) t.remove();
      var timeStr = new Date(msg.date * 1000).toLocaleTimeString('ar', {hour:'2-digit',minute:'2-digit'});
      addMessage('them', msg.text, timeStr);
    }
  } catch(e) {}
}

document.getElementById('chat-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') sendMessage();
});

/* ══════════════════════════════════════
   QUESTIONS GAME
══════════════════════════════════════ */
var QG_QUESTIONS = [
  { icon: '💭', text: 'إيه اكتر حاجة بتحبيها فيا ؟' },
  { icon: '😍', text: 'طب مين حبيب ريفو ؟ ' },
  { icon: '🌙', text: 'إيه أحلى ذكرى بيننا لحد دلوقتي ؟' },
  { icon: '💌', text: 'نفسك نكون في بيت واحد ؟' },
  { icon: '🔮', text: 'شايفاني معاكي فين بعد 5 سنين ؟ ' }
];
var qgCurrent = 0, qgAnswers = [];

function openQGame() {
  document.getElementById('qgame-overlay').style.display = 'flex';
  spawnQGHearts(); qgCurrent = 0; qgAnswers = []; showQScreen('intro');
}
function closeQGame() { document.getElementById('qgame-overlay').style.display = 'none'; }

function spawnQGHearts() {
  var wrap = document.getElementById('qg-hearts'); wrap.innerHTML = '';
  var emojis = ['❤️','💕','💗','💖','♥️','💓'];
  for (var i = 0; i < 16; i++) {
    var h = document.createElement('div');
    h.className = 'qg-heart';
    h.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    h.style.left   = Math.random()*100 + '%';
    h.style.animationDuration = (7 + Math.random()*10) + 's';
    h.style.animationDelay    = (Math.random()*8) + 's';
    h.style.fontSize = (.9 + Math.random()*.9) + 'rem';
    wrap.appendChild(h);
  }
}

function showQScreen(name) {
  document.getElementById('qg-intro').style.display    = name==='intro'    ? 'block' : 'none';
  document.getElementById('qg-question').style.display = name==='question' ? 'block' : 'none';
  document.getElementById('qg-success').style.display  = name==='success'  ? 'block' : 'none';
  document.getElementById('qg-done').style.display     = name==='done'     ? 'block' : 'none';
}
function startQGame() {
  qgCurrent = 0; qgAnswers = [];
  buildQProgress(); loadQQuestion(); showQScreen('question');
}
function buildQProgress() {
  var wrap = document.getElementById('qg-progress'); wrap.innerHTML = '';
  QG_QUESTIONS.forEach(function(_, i) {
    var d = document.createElement('div');
    d.className = 'qg-dot' + (i===0 ? ' active' : '');
    d.id = 'qg-dot-' + i; wrap.appendChild(d);
  });
}
function loadQQuestion() {
  var q = QG_QUESTIONS[qgCurrent];
  document.getElementById('qg-icon').textContent   = q.icon;
  document.getElementById('qg-qtext').textContent  = q.text;
  document.getElementById('qg-answer').value       = '';
  document.getElementById('qg-confirm-btn').disabled = false;
  var card = document.getElementById('qg-question');
  card.style.animation = 'none'; void card.offsetHeight; card.style.animation = 'fadeInUp .5s var(--ease-spring)';
}
async function confirmAnswer() {
  var ans = document.getElementById('qg-answer').value.trim();
  if (!ans) {
    var ta = document.getElementById('qg-answer');
    ta.style.borderColor = 'var(--pink)';
    setTimeout(function(){ta.style.borderColor='';}, 900);
    return;
  }
  document.getElementById('qg-confirm-btn').disabled = true;
  var q = QG_QUESTIONS[qgCurrent];
  try {
    await fetch(TG_API + '/sendMessage', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ chat_id: TG_CHAT, text: '❓ السؤال: ' + q.text + '\n💬 الإجابة: ' + ans })
    });
  } catch(e) {}
  var dot = document.getElementById('qg-dot-' + qgCurrent);
  if (dot) { dot.classList.remove('active'); dot.classList.add('done'); }
  var path = document.querySelector('.qg-check-path');
  if (path) { path.style.animation='none'; void path.offsetHeight; path.style.strokeDashoffset='60'; path.style.animation='drawCheck .5s ease .2s forwards'; }
  showQScreen('success');
  setTimeout(function() {
    qgCurrent++;
    if (qgCurrent >= QG_QUESTIONS.length) { showQScreen('done'); }
    else {
      var nd = document.getElementById('qg-dot-' + qgCurrent);
      if (nd) nd.classList.add('active');
      loadQQuestion(); showQScreen('question');
    }
  }, 1900);
}

/* ── Auto-play videos on scroll ── */
(function() {
  var videoObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      var vid = entry.target; vid.volume = 0;
      if (entry.isIntersecting) { vid.play().catch(function(){}); }
      else { vid.pause(); }
    });
  }, { threshold: 0.4 });

  function initVideos() {
    document.querySelectorAll('video[data-autovideo]').forEach(function(vid) {
      vid.volume = 0; vid.muted = true; videoObserver.observe(vid);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initVideos);
  else initVideos();
  setTimeout(initVideos, 3000);
})();

/* ══════════════════════════════════════
   HEARTS ON RESULT PAGE
══════════════════════════════════════ */
(function() {
  function spawnResultHearts() {
    var wrap = document.getElementById('hearts-result');
    if (!wrap) return;
    wrap.innerHTML = ''; wrap.classList.add('active');
    var emojis = ['❤️','💕','💗','💖','🩷','💓','💝','💘','💞','🌹','✨','💫'];
    var sizes  = [.7,.9,1.1,1.3,1.6,2,2.4];
    for (var i = 0; i < 40; i++) {
      (function(i) {
        var h = document.createElement('div');
        h.className = 'hr-heart';
        h.textContent = emojis[Math.floor(Math.random()*emojis.length)];
        var sz = sizes[Math.floor(Math.random()*sizes.length)];
        h.style.left   = (Math.random()*100) + '%';
        h.style.fontSize = sz + 'rem';
        h.style.animationDuration = (8 + Math.random()*14) + 's';
        h.style.animationDelay    = (Math.random()*14) + 's';
        h.style.setProperty('--hr-drift', (Math.random()*60-30) + 'px');
        h.style.filter = Math.random() > .5
          ? 'drop-shadow(0 0 8px rgba(233,30,140,0.8))'
          : 'drop-shadow(0 0 6px rgba(168,85,247,0.8))';
        wrap.appendChild(h);
      })(i);
    }
  }
  window._spawnResultHearts = spawnResultHearts;
})();

/* ══════════════════════════════════════
   NEON BACKGROUND EFFECTS
══════════════════════════════════════ */
(function() {
  function activateNeon() {
    var ids = ['neon-orbs','neon-scanlines','neon-edges','hearts-result'];
    ids.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) { el.classList.add('active'); el.style.opacity = '1'; }
    });
    var stars = document.getElementById('neon-stars');
    if (stars) { stars.classList.add('active'); stars.style.opacity = '1'; initStars(); }
    if (window._spawnResultHearts) window._spawnResultHearts();
  }

  /* ── Star Canvas ── */
  function initStars() {
    var canvas = document.getElementById('neon-stars');
    if (!canvas || canvas._init) return;
    canvas._init = true;
    var ctx = canvas.getContext('2d');
    var W, H, stars = [];

    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    resize(); window.addEventListener('resize', resize);

    var colors = ['#e91e8c','#a855f7','#ff6eb4','#cc44ff','#ffffff','#ffaadd','#00e5ff'];
    for (var i = 0; i < 150; i++) {
      stars.push({
        x: Math.random(), y: Math.random(),
        r: .3 + Math.random() * 1.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: .0002 + Math.random() * .001,
        phase: Math.random() * Math.PI * 2,
        glow: Math.random() > .6,
        twinkle: Math.random() > .5
      });
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      stars.forEach(function(s) {
        var pulse = s.twinkle
          ? .3 + .7 * Math.abs(Math.sin(t * s.speed * 1200 + s.phase))
          : .6 + .4 * Math.abs(Math.sin(t * s.speed * 800 + s.phase));
        ctx.save();
        ctx.globalAlpha = pulse * .9;
        if (s.glow) { ctx.shadowBlur = 10; ctx.shadowColor = s.color; }
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r * (s.glow ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* Hook into showResult */
  var _orig = window.showResult;
  window.showResult = function() {
    if (_orig) _orig.apply(this, arguments);
    setTimeout(activateNeon, 900);
  };
})();

/* ══════════════════════════════════════
   PARALLAX SCROLL EFFECT ON VIDEO
══════════════════════════════════════ */
(function() {
  var resultPage = document.getElementById('result-page');
  if (!resultPage) return;
  resultPage.addEventListener('scroll', function() {
    var scrollY = resultPage.scrollTop;
    var vid = document.getElementById('bg-video');
    if (vid && scrollY < window.innerHeight) {
      vid.style.transform = 'scale(1.08) translateY(' + (scrollY * 0.25) + 'px)';
    }
  });
})();

/* ══════════════════════════════════════
   MAGNETIC HOVER ON BUTTONS
══════════════════════════════════════ */
(function() {
  function addMagnetic(selector) {
    document.querySelectorAll(selector).forEach(function(btn) {
      btn.addEventListener('mousemove', function(e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width  / 2;
        var y = e.clientY - rect.top  - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.12) + 'px, ' + (y * 0.12) + 'px) scale(1.04)';
      });
      btn.addEventListener('mouseleave', function() {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
      });
    });
  }
  addMagnetic('.confirm-btn');
  addMagnetic('.game-btn');
  addMagnetic('.qg-start-btn');
})();

/* ══════════════════════════════════════
   TILT EFFECT ON CARDS
══════════════════════════════════════ */
(function() {
  document.querySelectorAll('.r-box, .counter-box').forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = card.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
      var y = ((e.clientY - rect.top)  / rect.height - 0.5) * 12;
      card.style.transform = 'perspective(600px) rotateY(' + x + 'deg) rotateX(' + (-y) + 'deg) scale(1.02) translateY(-4px)';
    });
    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    });
  });
})();