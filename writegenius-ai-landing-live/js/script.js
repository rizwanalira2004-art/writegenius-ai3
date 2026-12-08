/* WriteGenius AI — Landing Page Scripts
   Live demo: Generate first asks the local server (/api/generate, see
   server.js), which calls Google Gemini for real content about the typed
   idea. If the server or the API is unavailable, the demo falls back to
   the built-in topic-aware samples below — the page never breaks. */

(function () {
  'use strict';

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mainNav = document.getElementById('mainNav');

  menuToggle.addEventListener('click', function () {
    var open = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    });
  });

  /* ---------- Demo editor: tabs + typewriter generate ---------- */
  var SAMPLE_PROMPTS = {
    blog: 'The future of remote work',
    social: 'Launch post for a new coffee brand',
    email: 'Follow-up email after a job interview'
  };

  var SAMPLE_OUTPUTS = {
    blog: 'The Future of Remote Work: What Comes Next?\n\nRemote work is no longer a temporary experiment — it is the new normal. In this article, we explore how flexible schedules, async collaboration and AI tools are reshaping the modern workplace.\n\n1. Flexibility beats the 9-to-5. Teams that trust people to manage their own hours see higher focus and lower burnout.\n\n2. Async-first communication wins. Clear written updates replace endless meetings, and decisions move faster.\n\n3. AI handles the busywork. From drafting reports to summarising calls, AI gives every worker their time back.\n\nThe companies that thrive will be the ones that treat remote work as a design choice — not a compromise.',
    social: '☕ BIG NEWS: Our new single-origin coffee has officially landed!\n\nRich. Smooth. Small-batch roasted. This is the cup your mornings have been waiting for.\n\n👉 Tap the link in bio to order yours today — first 50 orders get 15% off!\n\n#CoffeeLovers #NewLaunch #MorningRitual #SmallBatch #CoffeeTime',
    email: 'Subject: Thank you — following up on our conversation\n\nHi Sarah,\n\nThank you for taking the time to speak with me yesterday about the Content Writer role. I really enjoyed learning about your team\'s goals for the blog this year.\n\nOur conversation confirmed my excitement about the position — especially the chance to help grow the editorial calendar. I\'ve attached my portfolio as discussed.\n\nPlease let me know if there is anything else I can share. I look forward to hearing from you.\n\nBest regards,\nAlex'
  };

  /* ---------- Topic-aware demo output ----------
     The canned samples are only the fallback. When the visitor types
     their own topic, the draft is built around that topic. */
  function titleCase(s) {
    return s.replace(/\w\S*/g, function (w) {
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    });
  }

  function hashTags(topic) {
    var words = topic.replace(/[^a-zA-Z0-9 ]/g, '').split(/\s+/).filter(function (w) { return w; }).slice(0, 3);
    return words.map(function (w) { return '#' + w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(' ');
  }

  function buildOutput(tab, rawTopic) {
    var topic = (rawTopic || '').trim();
    var lower = topic.toLowerCase();
    if (!topic || lower === SAMPLE_PROMPTS[tab].toLowerCase()) {
      return SAMPLE_OUTPUTS[tab];
    }
    var pretty = titleCase(topic);
    if (/\bcrow\b/.test(lower)) {
      if (tab === 'blog') {
        return 'The Thirsty Crow: A Timeless Lesson in Clever Thinking\n\nOn a hot summer day, a thirsty crow flew far and wide looking for water. At last he spotted a pitcher with a little water at the bottom — but his beak could not reach it.\n\n1. The problem. The water was too low and the pitcher too narrow. Giving up would have meant flying on, weaker than before.\n\n2. The clever idea. The crow began dropping small pebbles into the pitcher, one by one. With every pebble, the water rose a little higher.\n\n3. The reward. At last the water reached the top, and the crow drank his fill.\n\nThe lesson is simple: where there is a will, there is a way. Clever thinking beats brute effort — in stories, and in life.';
      }
      if (tab === 'social') {
        return '🐦 The Thirsty Crow knew a secret: smart beats strong!\n\nA crow, a pitcher, and a little water at the bottom — then one brilliant idea. Pebble by pebble, the water rose until he could drink.\n\n💡 Lesson: where there is a will, there is a way.\n\n#ThirstyCrow #MoralStory #SmartThinking #LifeLessons';
      }
      return 'Subject: The Thirsty Crow — a 2-minute story worth sharing\n\nHi there,\n\nI wanted to share a short story I came across this week: the thirsty crow.\n\nOn a hot day, a crow found a pitcher with only a little water at the bottom. He could not reach it — so he dropped in pebbles, one by one, until the water rose high enough to drink.\n\nIt is a small reminder that clever thinking often beats brute effort.\n\nWorth sharing with someone who needs a little motivation today.\n\nBest regards,\nWriteGenius AI';
    }
    if (tab === 'blog') {
      return pretty + ': What You Need to Know\n\n' + pretty + ' is something more and more people are talking about — and for good reason. Here is a clear, simple look at what matters most.\n\n1. Start with the basics. Before anything else, understand what ' + pretty + ' really means for you and what you want from it.\n\n2. Focus on what works. The best results with ' + pretty + ' come from small, consistent steps — not from trying everything at once.\n\n3. Keep improving. Review what worked, fix what did not, and keep going. Progress with ' + pretty + ' is a process, not a one-time task.\n\nThe bottom line: ' + pretty + ' rewards the people who start simple, stay consistent and keep learning.';
    }
    if (tab === 'social') {
      return '✨ Let\'s talk about ' + pretty + '!\n\nCurious about ' + pretty + '? You are not alone — here is the short version: start simple, stay consistent, and enjoy the process.\n\n👉 Want the full guide? The link is in our bio!\n\n' + hashTags(topic) + ' #WriteGenius';
    }
    return 'Subject: A quick note about ' + pretty + '\n\nHi there,\n\nI wanted to share a quick note about ' + pretty + '.\n\nThe short version: start with the basics, focus on small consistent steps, and keep improving as you go. It is simpler than it looks — and the results are worth it.\n\nIf you would like the full guide, just reply to this email and I will send it over.\n\nBest regards,\nWriteGenius AI';
  }

  var currentTab = 'blog';
  var typingTimer = null;
  var fullOutput = '';

  var promptInput = document.getElementById('promptInput');
  var generateBtn = document.getElementById('generateBtn');
  var outputEl = document.getElementById('output');
  var copyBtn = document.getElementById('copyBtn');
  var wordCountEl = document.getElementById('wordCount');
  var genStatusEl = document.getElementById('genStatus');

  function setWordCount(text) {
    var words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    wordCountEl.textContent = words + (words === 1 ? ' word' : ' words');
  }

  function stopTyping() {
    if (typingTimer !== null) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }

  function typeOutput(text) {
    stopTyping();
    fullOutput = text;
    outputEl.textContent = '';
    copyBtn.disabled = true;
    generateBtn.disabled = true;
    generateBtn.textContent = '✦ Writing...';
    genStatusEl.textContent = 'Generating...';

    var i = 0;
    var cursor = document.createElement('span');
    cursor.className = 'cursor';
    outputEl.appendChild(cursor);

    var step = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 12 : 3;

    typingTimer = setInterval(function () {
      i = Math.min(i + step, text.length);
      outputEl.textContent = text.slice(0, i);
      outputEl.appendChild(cursor);
      setWordCount(text.slice(0, i));
      if (i >= text.length) {
        stopTyping();
        cursor.remove();
        copyBtn.disabled = false;
        generateBtn.disabled = false;
        generateBtn.textContent = '✦ Generate';
        genStatusEl.textContent = 'Done — edit the prompt and generate again';
      }
    }, 18);
  }

  /* Live AI first, sample fallback second. The server (server.js) calls
     Gemini with the key kept server-side. Any failure — no server, no key,
     quota spent, network error — falls back to the local sample draft. */
  function generateLive(tab, topic) {
    generateBtn.disabled = true;
    generateBtn.textContent = '✦ Generating...';
    genStatusEl.textContent = 'Generating...';
    fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tab: tab, topic: topic })
    }).then(function (res) { return res.json(); }).then(function (data) {
      if (data && data.ok && data.text) {
        typeOutput(data.text);
      } else {
        genStatusEl.textContent = 'AI is busy right now — showing a sample draft instead.';
        typeOutput(buildOutput(tab, topic));
      }
    }).catch(function () {
      genStatusEl.textContent = 'AI is busy right now — showing a sample draft instead.';
      typeOutput(buildOutput(tab, topic));
    });
  }

  generateBtn.addEventListener('click', function () {
    generateLive(currentTab, promptInput.value);
  });

  document.querySelectorAll('.tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.dataset.tab === currentTab) return;
      stopTyping();
      document.querySelectorAll('.tab-btn').forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentTab = btn.dataset.tab;
      promptInput.value = SAMPLE_PROMPTS[currentTab];
      outputEl.innerHTML = '<span class="output-placeholder">Your AI-written draft will appear here. Press Generate to see it type out live.</span>';
      copyBtn.disabled = true;
      generateBtn.disabled = false;
      generateBtn.textContent = '✦ Generate';
      genStatusEl.textContent = 'Ready';
      setWordCount('');
    });
  });

  copyBtn.addEventListener('click', function () {
    if (!fullOutput) return;
    var done = function () {
      copyBtn.textContent = 'Copied ✓';
      setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullOutput).then(done, done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = fullOutput;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* clipboard unavailable */ }
      document.body.removeChild(ta);
      done();
    }
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');

    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Signup form (demo — no backend) ---------- */
  var signupForm = document.getElementById('signupForm');
  var signupEmail = document.getElementById('signupEmail');
  var formMsg = document.getElementById('formMsg');

  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = signupEmail.value.trim();
    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      formMsg.textContent = 'Please enter a valid email address to continue.';
      formMsg.className = 'form-msg error';
      signupEmail.focus();
      return;
    }
    formMsg.textContent = 'Thanks! This is a demo page, so no account was created — but in the real product, your free account would be ready now.';
    formMsg.className = 'form-msg success';
    signupForm.reset();
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }
})();
