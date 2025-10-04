// === INTRO ANIMATION SEQUENCE ===
window.addEventListener('load', () => {
    const intro = document.getElementById('intro');
    const mainContent = document.getElementById('mainContent');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
  
    // Step 1: Gift message (3 seconds)
    setTimeout(() => {
      step1.classList.add('hidden');
      step2.classList.remove('hidden');
    }, 3000);
  
    // Step 2: Loading message (3 seconds)
    setTimeout(() => {
      step2.classList.add('hidden');
      step3.classList.remove('hidden');
    }, 6000);
  
    // Step 3: Together animation (3 seconds)
    setTimeout(() => {
      intro.classList.add('fade-out');
    }, 9000);
  
    // Show main content and start animations
    setTimeout(() => {
      intro.style.display = 'none';
      mainContent.classList.remove('hidden');
      initializeMainPage();
    }, 10000);
  });
  
  function initializeMainPage() {
    setTimeout(typeWriter, 500);
    setTimeout(launchConfetti, 1000);
    
    // Start love meter animation
    const meterFill = document.getElementById('meterFill');
    setTimeout(() => {
      meterFill.style.width = '100%';
    }, 2000);
    
    // Generate stars
    generateStars();
    
    // Start animations
    animateCursor();
    animateHearts();
    updateTimer();
    setInterval(updateTimer, 1000);
    
    // Initialize slideshow
    initSlideshow();
    setInterval(() => { plusSlides(1); }, 5000);
    
    // Initialize countdown
    initCountdown();
  }
  
  // === MUSIC CONTROL ===
  const music = document.getElementById('loveMusic');
  const musicBtn = document.getElementById('musicToggle');
  const musicStatus = document.getElementById('musicStatus');
  let isPlaying = false;
  
  musicBtn.addEventListener('click', () => {
    if (isPlaying) {
      music.pause();
      musicStatus.textContent = 'Włącz Muzykę';
      musicBtn.classList.remove('playing');
      isPlaying = false;
    } else {
      music.play().catch(err => {
        console.log('Autoplay zablokowany, kliknij przycisk aby odtworzyć muzykę');
      });
      musicStatus.textContent = 'Zatrzymaj Muzykę';
      musicBtn.classList.add('playing');
      isPlaying = true;
    }
  });
  
  // Próba autoodtwarzania po interakcji użytkownika
  document.body.addEventListener('click', () => {
    if (!isPlaying) {
      music.play().then(() => {
        musicStatus.textContent = 'Zatrzymaj Muzykę';
        musicBtn.classList.add('playing');
        isPlaying = true;
      }).catch(() => {});
    }
  }, { once: true });
  
  // === STARS GENERATION ===
  function generateStars() {
    const starsContainer = document.getElementById('starsContainer');
    for (let i = 0; i < 100; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.width = Math.random() * 3 + 'px';
      star.style.height = star.style.width;
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = Math.random() * 3 + 's';
      star.style.animationDuration = (Math.random() * 2 + 2) + 's';
      starsContainer.appendChild(star);
    }
  }
  
  // === CURSOR TRAIL ===
  const cursorCanvas = document.getElementById('cursorCanvas');
  const cursorCtx = cursorCanvas.getContext('2d');
  let cursorParticles = [];
  
  function resizeCursorCanvas() {
    cursorCanvas.width = window.innerWidth;
    cursorCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCursorCanvas);
  resizeCursorCanvas();
  
  class CursorParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 5 + 2;
      this.speedX = Math.random() * 2 - 1;
      this.speedY = Math.random() * 2 - 1;
      this.life = 1;
      this.decay = 0.02;
      this.color = `hsl(${Math.random() * 60 + 300}, 100%, 70%)`;
    }
  
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life -= this.decay;
      this.size *= 0.95;
    }
  
    draw() {
      cursorCtx.globalAlpha = this.life;
      cursorCtx.fillStyle = this.color;
      cursorCtx.beginPath();
      cursorCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      cursorCtx.fill();
    }
  }
  
  document.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 3; i++) {
      cursorParticles.push(new CursorParticle(e.clientX, e.clientY));
    }
  });
  
  function animateCursor() {
    cursorCtx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);
    
    for (let i = cursorParticles.length - 1; i >= 0; i--) {
      cursorParticles[i].update();
      cursorParticles[i].draw();
      
      if (cursorParticles[i].life <= 0) {
        cursorParticles.splice(i, 1);
      }
    }
    
    requestAnimationFrame(animateCursor);
  }
  
  // === TIMER ===
  const startDate = new Date("2025-03-15T00:00:00");
  const timerElement = document.getElementById("timer");
  
  function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
  
    timerElement.innerHTML = `Jesteśmy razem już:<br>
      💕 ${days} dni, ${hours} godzin, ${minutes} minut i ${seconds} sekund 💕`;
    timerElement.classList.remove('loading');
  }
  
  // === SLIDESHOW ===
  let slideIndex = 0;
  
  function initSlideshow() {
    // Create dots ONLY ONCE
    const slideDots = document.getElementById('slideDots');
    const slideWrappers = document.querySelectorAll(".slide-wrapper.slides");
    
    for (let i = 0; i < slideWrappers.length; i++) {
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.onclick = () => showSlides(slideIndex = i);
      slideDots.appendChild(dot);
    }
    
    showSlides(slideIndex);
  }
  
  function plusSlides(n) { 
    showSlides(slideIndex += n); 
  }
  
  function showSlides(n) {
    const slideWrappers = document.querySelectorAll(".slide-wrapper.slides");
    const dots = document.getElementsByClassName("dot");
    
    if (n >= slideWrappers.length) slideIndex = 0;
    if (n < 0) slideIndex = slideWrappers.length - 1;
    
    for (let i = 0; i < slideWrappers.length; i++) {
      slideWrappers[i].style.display = "none";
    }
    
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.remove("active");
    }
    
    slideWrappers[slideIndex].style.display = "block";
    dots[slideIndex].classList.add("active");
  }
  
  // === FLOATING HEARTS ===
  const canvas = document.getElementById('heartsCanvas');
  const ctx = canvas.getContext('2d');
  let hearts = [];
  
  function resizeCanvas() { 
    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight; 
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  class Heart {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 100;
      this.size = Math.random() * 15 + 8;
      this.speed = Math.random() * 0.8 + 0.3;
      this.alpha = Math.random() * 0.4 + 0.3;
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.05 + 0.01;
    }
    
    draw() {
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      const x = this.x + Math.sin(this.wobble) * 10;
      ctx.moveTo(x, this.y);
      ctx.bezierCurveTo(x - this.size / 2, this.y - this.size / 2,
                        x - this.size, this.y + this.size / 3,
                        x, this.y + this.size);
      ctx.bezierCurveTo(x + this.size, this.y + this.size / 3,
                        x + this.size / 2, this.y - this.size / 2,
                        x, this.y);
      ctx.fill();
    }
    
    update() {
      this.y -= this.speed;
      this.wobble += this.wobbleSpeed;
      if (this.y < -this.size * 2) {
        this.y = canvas.height + this.size;
        this.x = Math.random() * canvas.width;
      }
      this.draw();
    }
  }
  
  for (let i = 0; i < 40; i++) hearts.push(new Heart());
  
  function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => h.update());
    requestAnimationFrame(animateHearts);
  }
  
  // === TYPEWRITER EFFECT ===
  const loveText = document.getElementById("love-text");
  const message = "Kocham Cię coraz bardziej każdego dnia... 💖";
  let index = 0;
  
  function typeWriter() {
    if (index < message.length) {
      loveText.textContent += message.charAt(index);
      index++;
      setTimeout(typeWriter, 100);
    }
  }
  
  // === INTERACTIVE HEART BUTTON ===
  const heartBtn = document.getElementById('heartBtn');
  const heartCounter = document.getElementById('heartCounter');
  let heartCount = 0;
  
  heartBtn.addEventListener('click', (e) => {
    heartCount++;
    heartCounter.textContent = `${heartCount} ❤️`;
    
    // Get button position
    const rect = heartBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Create explosion effect
    for (let i = 0; i < 15; i++) {
      createHeartExplosion(centerX, centerY);
    }
    
    // Launch confetti
    launchConfetti();
  });
  
  function createHeartExplosion(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = ['💖', '💕', '💗', '💓', '💝'][Math.floor(Math.random() * 5)];
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    document.body.appendChild(heart);
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 5 + 3;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    let posX = x;
    let posY = y;
    let opacity = 1;
    
    function animate() {
      posX += vx;
      posY += vy;
      opacity -= 0.02;
      
      heart.style.left = posX + 'px';
      heart.style.top = posY + 'px';
      heart.style.opacity = opacity;
      
      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        heart.remove();
      }
    }
    animate();
  }
  
  // === GLOW TEXT CLICK EFFECT ===
  const glowText = document.getElementById('glowText');
  glowText.addEventListener('click', () => {
    launchConfetti();
    
    // Change text temporarily
    const originalText = glowText.textContent;
    const messages = [
      'Na zawsze! 💖',
      'Jesteś najlepsza! ✨',
      'Moje wszystko! 💑'
    ];
    glowText.textContent = messages[Math.floor(Math.random() * messages.length)];
    
    setTimeout(() => {
      glowText.textContent = originalText;
    }, 2000);
  });
  
  // === CONFETTI HEARTS ===
  function launchConfetti() {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti-container");
    document.body.appendChild(confetti);
  
    const emojis = ['💖', '💕', '💗', '💓', '💝', '❤️', '🌟', '✨', '⭐', '💫'];
    
    for (let i = 0; i < 80; i++) {
      const heart = document.createElement("div");
      heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
      heart.classList.add("confetti-heart");
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
      heart.style.animationDelay = (Math.random() * 0.5) + "s";
      confetti.appendChild(heart);
    }
  
    setTimeout(() => { confetti.remove(); }, 6000);
  }
  
  // === LOVE CARDS HOVER EFFECT ===
  const loveCards = document.querySelectorAll('.love-card');
  loveCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px) scale(1.05) rotateZ(' + (Math.random() * 4 - 2) + 'deg)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1) rotateZ(0deg)';
    });
    
    card.addEventListener('click', () => {
      // Create small confetti burst
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      for (let i = 0; i < 10; i++) {
        createHeartExplosion(centerX, centerY);
      }
    });
  });

  // === COUNTDOWN GIFT ===
  function initCountdown() {
    const giftBtn = document.getElementById('giftBtn');
    const countdownOverlay = document.getElementById('countdownOverlay');
    const closeCountdown = document.getElementById('closeCountdown');
    
    giftBtn.addEventListener('click', () => {
      countdownOverlay.classList.add('active');
      startCountdownTimer();
    });
    
    closeCountdown.addEventListener('click', () => {
      countdownOverlay.classList.remove('active');
    });
  }

  let celebrationTriggered = false;
  let countdownInterval;

  function startCountdownTimer() {
    // ZMIEŃ TĘ DATĘ NA WŁAŚCIWĄ!
    const targetDate = new Date('2025-12-18T00:00:00').getTime();
    
    function updateCountdown() {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      if (distance < 0) {
        if (!celebrationTriggered) {
          celebrationTriggered = true;
          // Ukryj countdown, pokaż celebrację
          document.getElementById('countdownOverlay').classList.remove('active');
          triggerCelebration();
        }
        
        document.getElementById('cd-days').textContent = '00';
        document.getElementById('cd-hours').textContent = '00';
        document.getElementById('cd-minutes').textContent = '00';
        document.getElementById('cd-seconds').textContent = '00';
        clearInterval(countdownInterval);
        return;
      }
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
      document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
      document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  }

  function triggerCelebration() {
    // Pokaż celebration overlay
    const celebrationOverlay = document.getElementById('celebrationOverlay');
    celebrationOverlay.classList.add('active');
    
    // Masywne confetti przez 10 sekund
    let confettiInterval = setInterval(() => {
      for (let i = 0; i < 20; i++) {
        createCelebrationConfetti();
      }
    }, 200);
    
    setTimeout(() => clearInterval(confettiInterval), 10000);
    
    // Fajerwerki przez 8 sekund
    let fireworkInterval = setInterval(() => {
      createFirework();
    }, 300);
    
    setTimeout(() => clearInterval(fireworkInterval), 8000);
    
    // Eksplozja serc na starcie
    for (let i = 0; i < 100; i++) {
      setTimeout(() => createHeartExplosion(window.innerWidth / 2, window.innerHeight / 2), i * 50);
    }
    
    // Zamknij celebration po 15 sekundach
    setTimeout(() => {
      celebrationOverlay.classList.remove('active');
    }, 15000);
  }

  function createCelebrationConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'celebration-confetti';
    confetti.innerHTML = ['🎄', '❤️', '🎁', '⭐', '💖', '🎅', '❄️', '✨'][Math.floor(Math.random() * 8)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(confetti);
    
    setTimeout(() => confetti.remove(), 5000);
  }

  function createFirework() {
    const x = (Math.random() - 0.5) * window.innerWidth;
    const y = (Math.random() - 0.5) * window.innerHeight;
    
    for (let i = 0; i < 12; i++) {
      const firework = document.createElement('div');
      firework.className = 'firework';
      firework.innerHTML = ['💖', '💕', '💗', '💓', '✨', '⭐'][Math.floor(Math.random() * 6)];
      firework.style.left = '50%';
      firework.style.top = '50%';
      
      const angle = (i / 12) * Math.PI * 2;
      const distance = 200;
      firework.style.setProperty('--x', Math.cos(angle) * distance + 'px');
      firework.style.setProperty('--y', Math.sin(angle) * distance + 'px');
      
      document.body.appendChild(firework);
      
      setTimeout(() => firework.remove(), 1500);
    }
  }