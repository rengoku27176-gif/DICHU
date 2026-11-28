const letterButton = document.querySelector('#open-letter');
letterButton?.addEventListener('click', () => {
  document.querySelector('.letter-closed').hidden = true;
  document.querySelector('#letter-message').hidden = false;
  letterButton.setAttribute('aria-expanded', 'true');
});

const birthdayMusic = document.querySelector('#birthday-music');
if (birthdayMusic) {
  birthdayMusic.volume = 0.15;
  const tryStart = () => {
    if (birthdayMusic.ended || !birthdayMusic.paused) return;
    birthdayMusic.play().catch(() => {});
  };
  tryStart(); // Works on browsers that permit audible autoplay.
  // Mobile browsers otherwise require a real touch before sound may start.
  const unlockMusic = () => {
    tryStart();
  };
  document.addEventListener('touchend', unlockMusic, { passive: true });
  document.addEventListener('click', unlockMusic);
  document.addEventListener('keydown', unlockMusic);
}

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach((item) => observer.observe(item));
} else {
  reveals.forEach((item) => item.classList.add('visible'));
}

document.querySelector('#celebrate')?.addEventListener('click', () => {
  const stage = document.querySelector('#confetti');
  const colors = ['#f2aebf', '#e8c795', '#fff5e9', '#bd9dd3'];
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.borderRadius = i % 3 ? '2px' : '50%';
    piece.style.setProperty('--delay', `${Math.random() * .5}s`);
    piece.style.setProperty('--duration', `${2.3 + Math.random() * 1.8}s`);
    piece.style.setProperty('--drift', `${(Math.random() - .5) * 260}px`);
    piece.style.setProperty('--spin', `${Math.random() * 1080}deg`);
    stage.append(piece);
    setTimeout(() => piece.remove(), 5000);
  }
});
