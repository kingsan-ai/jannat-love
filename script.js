
let active = 1;

function next(n) {
  document.querySelectorAll('.screen').forEach(x => x.classList.remove('active'));

  let target = document.getElementById('s' + n);
  if (!target) return;

  target.classList.add('active');
  active = n;

  document.querySelector('#progress i').style.width = (n / 7 * 100) + '%';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function revealLetter() {
  document.getElementById('env').classList.add('open');
  document.getElementById('letter').classList.remove('hidden');
}

function imageFallback(img, msg) {
  img.style.display = 'none';

  let box = document.createElement('div');
  box.className = 'fallback';
  box.textContent = msg;

  box.style.cssText =
    'height:100%;display:grid;place-items:center;background:#fff8fd;color:#ba79a7;border-radius:20px;font-size:18px;text-align:center';

  img.parentNode.insertBefore(box, img.nextSibling);
}

function escapeNo() {
  let b = document.getElementById('noBtn');
  let a = document.querySelector('.choice-area');

  let x = Math.random() * (a.clientWidth - b.offsetWidth);
  let y = Math.random() * 35;

  b.style.position = 'absolute';
  b.style.left = x + 'px';
  b.style.top = y + 'px';
  b.style.transform = 'rotate(' + (Math.random() * 20 - 10) + 'deg';
}

function sayYes() {
  let r = document.getElementById('reply');

  r.classList.remove('hidden');

  r.innerHTML =
    'ইয়েইই! ❤️ তোমার “হ্যাঁ” আমার কাছে অনেক বিশেষ। আজ নিজের মনের কথাটা তোমাকে বললাম—এই মুহূর্তটা মনে রাখব। 🌸';

  for (let i = 0; i < 28; i++) {
    let e = document.createElement('span');

    e.textContent = ['💗', '💕', '🌸', '✨'][Math.floor(Math.random() * 4)];

    e.style.cssText =
      `position:fixed;left:${Math.random() * 100}vw;top:-35px;font-size:${15 + Math.random() * 23}px;z-index:99;pointer-events:none;animation:drift ${3 + Math.random() * 3}s linear forwards`;

    document.body.appendChild(e);

    setTimeout(() => e.remove(), 6500);
  }

  // ৩ সেকেন্ড পর ৫ নম্বর পেজে যাবে
  setTimeout(() => next(5), 3000);
}

function restart() {
  document.getElementById('env').classList.remove('open');
  document.getElementById('letter').classList.add('hidden');
  document.getElementById('reply').classList.add('hidden');

  let b = document.getElementById('noBtn');

  b.style.position = 'relative';
  b.style.left = '';
  b.style.top = '';
  b.style.transform = '';

  next(1);
}

function share() {
  let url = location.href;

  if (url.startsWith('http')) {
    window.open(
      'https://wa.me/?text=' +
      encodeURIComponent('জান্নাত, তোমার জন্য ছোট্ট একটা সারপ্রাইজ ❤️ ' + url),
      '_blank'
    );
  } else {
    alert('আগে ওয়েবসাইটটি অনলাইনে প্রকাশ করে লিংক তৈরি করো।');
  }
}
