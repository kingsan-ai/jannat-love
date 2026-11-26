let active = 1;

function next(n) {
  document.querySelectorAll('.screen').forEach(x => x.classList.remove('active'));
  const target = document.getElementById('s' + n);
  if (!target) return;
  target.classList.add('active');
  active = n;
  const progress = document.querySelector('#progress i');
  if (progress) progress.style.width = (n / 8 * 100) + '%';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function revealLetter() {
  const env = document.getElementById('env');
  const letter = document.getElementById('letter');
  if (env) env.classList.add('open');
  if (letter) letter.classList.remove('hidden');
}

function imageFallback(img, msg) {
  img.style.display = 'none';
  const box = document.createElement('div');
  box.className = 'fallback';
  box.textContent = msg;
  img.parentNode.insertBefore(box, img.nextSibling);
}

function escapeNo() {
  const b = document.getElementById('noBtn');
  const a = document.querySelector('.choice-area');
  if (!b || !a) return;
  const maxX = Math.max(0, a.clientWidth - b.offsetWidth);
  b.style.position = 'absolute';
  b.style.left = Math.random() * maxX + 'px';
  b.style.top = Math.random() * 45 + 'px';
  b.style.transform = 'rotate(' + (Math.random() * 20 - 10) + 'deg)';
}

function sayYes() {
  const r = document.getElementById('reply');
  if (r) {
    r.classList.remove('hidden');
    r.textContent = 'ইয়েইই! ❤️ তোমার “হ্যাঁ” আমার কাছে অনেক বিশেষ।';
  }
  for (let i = 0; i < 24; i++) {
    const e = document.createElement('span');
    e.textContent = ['💗', '💕', '🌸', '✨'][Math.floor(Math.random() * 4)];
    e.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:-35px;font-size:${15+Math.random()*23}px;z-index:99;pointer-events:none;animation:fall ${3+Math.random()*3}s linear forwards`;
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 6500);
  }
  setTimeout(() => next(5), 3000);
}

function teaseLove() {
  const buttons = document.getElementById('loveButtons');
  const message = document.getElementById('teaseMessage');
  if (!buttons || !message) return;
  buttons.classList.add('hidden');
  message.classList.remove('hidden');
  setTimeout(() => {
    message.classList.add('hidden');
    buttons.classList.remove('hidden');
  }, 2000);
}

function restart() {
  const env = document.getElementById('env');
  const letter = document.getElementById('letter');
  const reply = document.getElementById('reply');
  if (env) env.classList.remove('open');
  if (letter) letter.classList.add('hidden');
  if (reply) reply.classList.add('hidden');
  const b = document.getElementById('noBtn');
  if (b) {
    b.style.position = 'relative';
    b.style.left = '';
    b.style.top = '';
    b.style.transform = '';
  }
  next(1);
}

function share() {
  const url = location.href;
  if (url.startsWith('http')) {
    window.open('https://wa.me/?text=' + encodeURIComponent('জান্নাত, তোমার জন্য ছোট্ট একটা সারপ্রাইজ ❤️ ' + url), '_blank');
  } else {
    alert('আগে ওয়েবসাইটটি অনলাইনে প্রকাশ করে লিংক তৈরি করো।');
  }
}
