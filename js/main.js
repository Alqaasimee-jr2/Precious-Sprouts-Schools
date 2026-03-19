/* =================================================================
   Precious Sprouts Schools – main.js
   Sprout Oasis Legacy theme | All pages
   ================================================================= */

/* ── Utility: run after DOM ready ── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollReveal();
  initTabs();
  initCounters();
  initGalleryLightbox();
  initForms();
  initHeroParallax();
  initThreeHero();
});

/* ================================================================
   1. NAVIGATION – mobile toggle, active link, scroll shadow
   ================================================================ */
function initNav() {
  const toggle   = document.querySelector('.menu-toggle');
  const navLinks = document.getElementById('mainNav');
  const header   = document.querySelector('header');

  /* Mobile toggle */
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('active');
      toggle.setAttribute('aria-expanded', open);
      toggle.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    /* Close on nav link click */
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* Active link based on current page */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* Scroll shadow */
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }
}

/* ================================================================
   2. SCROLL REVEAL ANIMATION
   ================================================================ */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ================================================================
   3. TABS
   ================================================================ */
function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach(container => {
    const buttons = container.querySelectorAll('.tab-btn');
    const panels  = container.querySelectorAll('.tab-panel');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        buttons.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const panel = container.querySelector(`#${target}`);
        if (panel) {
          panel.classList.add('active');
          /* Re-trigger reveal animations inside the newly shown panel */
          panel.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
            el.classList.remove('visible');
            setTimeout(() => el.classList.add('visible'), 60);
          });
        }
      });
    });

    /* Activate first tab's reveals immediately */
    const firstPanel = container.querySelector('.tab-panel.active');
    if (firstPanel) {
      const revealEls = firstPanel.querySelectorAll('.reveal, .reveal-left, .reveal-right');
      setTimeout(() => revealEls.forEach(el => el.classList.add('visible')), 200);
    }
  });
}

/* ================================================================
   4. ANIMATED COUNTERS
   ================================================================ */
function initCounters() {
  const counters = document.querySelectorAll('.counter-num[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el      = entry.target;
      const target  = +el.dataset.target;
      const suffix  = el.dataset.suffix || '';
      const dur     = 1800;
      const step    = 16;
      const inc     = target / (dur / step);
      let   current = 0;

      const timer = setInterval(() => {
        current = Math.min(current + inc, target);
        el.textContent = Math.floor(current) + suffix;
        if (current >= target) clearInterval(timer);
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
}

/* ================================================================
   5. GALLERY LIGHTBOX
   ================================================================ */
function initGalleryLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  /* Create overlay */
  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.innerHTML = `
    <div class="lb-backdrop"></div>
    <button class="lb-close" aria-label="Close lightbox">✕</button>
    <div class="lb-content">
      <button class="lb-prev" aria-label="Previous">‹</button>
      <img class="lb-img" src="" alt="">
      <button class="lb-next" aria-label="Next">›</button>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    #lightbox { position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center; }
    #lightbox.open { display:flex; }
    #lightbox .lb-backdrop { position:absolute;inset:0;background:rgba(0,10,30,.92);backdrop-filter:blur(6px); }
    #lightbox .lb-close { position:absolute;top:20px;right:24px;background:none;border:none;color:#fff;font-size:2rem;cursor:pointer;z-index:1;line-height:1; }
    #lightbox .lb-content { position:relative;z-index:1;display:flex;align-items:center;gap:20px;max-width:90vw; }
    #lightbox .lb-img { max-height:85vh;max-width:80vw;border-radius:12px;object-fit:contain;box-shadow:0 32px 80px rgba(0,0,0,.6); }
    #lightbox .lb-prev, #lightbox .lb-next { background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:2rem;border-radius:50%;width:48px;height:48px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s;flex-shrink:0; }
    #lightbox .lb-prev:hover, #lightbox .lb-next:hover { background:rgba(255,255,255,.25); }
  `;
  document.head.appendChild(style);
  document.body.appendChild(overlay);

  const lbImg = overlay.querySelector('.lb-img');
  let   current = 0;
  const imgs = Array.from(items).map(i => i.querySelector('img'));

  function open(idx) {
    current = idx;
    lbImg.src = imgs[idx].src;
    lbImg.alt = imgs[idx].alt;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  items.forEach((item, i) => item.addEventListener('click', () => open(i)));
  overlay.querySelector('.lb-close').addEventListener('click', close);
  overlay.querySelector('.lb-backdrop').addEventListener('click', close);
  overlay.querySelector('.lb-prev').addEventListener('click', () => open((current - 1 + imgs.length) % imgs.length));
  overlay.querySelector('.lb-next').addEventListener('click', () => open((current + 1) % imgs.length));

  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') open((current - 1 + imgs.length) % imgs.length);
    if (e.key === 'ArrowRight') open((current + 1) % imgs.length);
  });
}

/* ================================================================
   6. FORM HANDLERS
   ================================================================ */
function initForms() {
  const schoolWhatsApp = '2348099397370';

  /* Admission form - WhatsApp Redirect */
  const admissionForm = document.getElementById('admissionForm');
  if (admissionForm) {
    admissionForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = admissionForm.querySelector('[type=submit]');
      
      /* Gather data */
      const data = {
        parent: document.getElementById('parentName')?.value,
        email:  document.getElementById('email')?.value,
        phone:  document.getElementById('phone')?.value,
        level:  document.getElementById('level')?.value,
        child:  document.getElementById('childName')?.value || 'N/A',
        age:    document.getElementById('childAge')?.value || 'N/A',
        msg:    document.getElementById('message')?.value || 'N/A'
      };

      const waMsg = `*New Admission Inquiry - Precious Sprouts*%0A` +
                    `---------------------------------%0A` +
                    `*Parent:* ${data.parent}%0A` +
                    `*Email:* ${data.email}%0A` +
                    `*Phone:* ${data.phone}%0A` +
                    `*Level:* ${data.level}%0A` +
                    `*Child:* ${data.child} (Age: ${data.age})%0A` +
                    `*Inquiry:* ${data.msg}`;

      btn.textContent = 'Redirecting to WhatsApp…';
      btn.disabled = true;

      setTimeout(() => {
        window.open(`https://wa.me/${schoolWhatsApp}?text=${waMsg}`, '_blank');
        btn.textContent = '✓ WhatsApp Opened';
        btn.style.background = 'var(--clr-green)';
        admissionForm.reset();
        setTimeout(() => { 
          btn.textContent = 'Submit Inquiry →'; 
          btn.style.background = ''; 
          btn.disabled = false; 
        }, 3000);
      }, 800);
    });
  }

  /* Contact form - WhatsApp Redirect */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type=submit]');
      
      const name = document.getElementById('cName')?.value;
      const phone = document.getElementById('cPhone')?.value;
      const email = document.getElementById('cEmail')?.value;
      const subject = document.getElementById('cSubject')?.value || 'General Inquiry';
      const msg = document.getElementById('cMessage')?.value;

      const waMsg = `*New Website Message - Precious Sprouts*%0A` +
                    `---------------------------------%0A` +
                    `*Sender:* ${name}%0A` +
                    `*Phone:* ${phone}%0A` +
                    `*Email:* ${email}%0A` +
                    `*Topic:* ${subject}%0A` +
                    `*Message:* ${msg}`;

      btn.textContent = 'Connecting…';
      btn.disabled = true;

      setTimeout(() => {
        window.open(`https://wa.me/${schoolWhatsApp}?text=${waMsg}`, '_blank');
        btn.textContent = '✓ WhatsApp Opened';
        btn.style.background = 'var(--clr-green)';
        contactForm.reset();
        setTimeout(() => { 
          btn.textContent = 'Send Message →'; 
          btn.style.background = ''; 
          btn.disabled = false; 
        }, 3000);
      }, 800);
    });
  }

  /* Newsletter forms - Formspree Integration */
  const newsletterFormspreeEndpoint = 'https://formspree.io/f/mjgaleqo';

  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn   = form.querySelector('button');
      const input = form.querySelector('input');
      const email = input.value;
      if (!email) return;

      const oldText = btn.textContent;
      btn.textContent = '...';
      btn.disabled = true;

      try {
        const response = await fetch(newsletterFormspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ email: email })
        });

        if (response.ok) {
          btn.textContent = '✓';
          btn.style.background = 'var(--clr-green)';
          input.placeholder = 'Subscribed!';
          input.value = '';
        } else {
          btn.textContent = 'Err';
        }
      } catch (err) {
        btn.textContent = 'Err';
      } finally {
        setTimeout(() => {
          btn.textContent = oldText;
          btn.style.background = '';
          btn.disabled = false;
          input.placeholder = 'Your email address';
        }, 3000);
      }
    });
  });
}

/* ================================================================
   7. HERO PARALLAX (homepage only)
   ================================================================ */
function initHeroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      hero.style.backgroundPositionY = `${scrolled * 0.4}px`;
    }
  }, { passive: true });
}

/* ================================================================
   8. THREE.JS GLOBE (Homepage hero only)
   ================================================================ */
function initThreeHero() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  /* Wait for Three.js CDN to load */
  function tryInit() {
    if (typeof THREE === 'undefined') {
      setTimeout(tryInit, 100);
      return;
    }
    buildScene(canvas);
  }
  tryInit();
}

function buildScene(canvas) {
  const THREE = window.THREE;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
  camera.position.set(0, 0, 3.2);

  /* Globe */
  const geo = new THREE.SphereGeometry(1, 64, 64);

  /* Animated shader material */
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime:   { value: 0 },
      uColor1: { value: new THREE.Color('#003366') },
      uColor2: { value: new THREE.Color('#87CEEB') },
      uGold:   { value: new THREE.Color('#D4AF37') },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3  uColor1;
      uniform vec3  uColor2;
      uniform vec3  uGold;
      varying vec2  vUv;
      varying vec3  vNormal;

      float grid(vec2 uv, float lines) {
        vec2 g = abs(fract(uv * lines) - 0.5);
        return 1.0 - smoothstep(0.0, 0.04, min(g.x, g.y));
      }
      float isoPattern(vec2 uv) {
        float t = uTime * 0.12;
        float s = sin((uv.x * 6.0 + uv.y * 6.0 + t) * 3.14159);
        return 0.5 + 0.5 * s;
      }

      void main() {
        float g = grid(vUv, 18.0) * 0.6;
        float p = isoPattern(vUv) * 0.3;
        float rim = 1.0 - max(0.0, dot(vNormal, vec3(0.0, 0.0, 1.0)));
        rim = pow(rim, 2.5);

        vec3 base = mix(uColor1, uColor2, vUv.y);
        vec3 col  = mix(base, uGold, g * 0.4 + p * 0.15);
        col += uGold * rim * 0.45;
        float alpha = 0.85 + rim * 0.15;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
  });

  const globe = new THREE.Mesh(geo, mat);
  scene.add(globe);

  /* Wireframe overlay */
  const wGeo = new THREE.SphereGeometry(1.01, 24, 24);
  const wMat = new THREE.MeshBasicMaterial({ color: 0xD4AF37, wireframe: true, opacity: 0.08, transparent: true });
  scene.add(new THREE.Mesh(wGeo, wMat));

  /* Particles */
  const pGeo = new THREE.BufferGeometry();
  const pCount = 280;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);
    const r     = 1.15 + Math.random() * 0.5;
    pPos[i*3]   = r * Math.sin(phi) * Math.cos(theta);
    pPos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
    pPos[i*3+2] = r * Math.cos(phi);
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xD4AF37, size: 0.018, transparent: true, opacity: 0.7 });
  scene.add(new THREE.Points(pGeo, pMat));

  /* Lights */
  scene.add(new THREE.AmbientLight(0xffffff, 0.4));
  const dLight = new THREE.DirectionalLight(0x87CEEB, 1.2);
  dLight.position.set(2, 2, 3);
  scene.add(dLight);

  /* Mouse interaction */
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* Resize */
  window.addEventListener('resize', () => {
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
    camera.updateProjectionMatrix();
  });

  /* Animate */
  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    mat.uniforms.uTime.value = t;
    globe.rotation.y = t * 0.12 + mouseX * 0.3;
    globe.rotation.x = mouseY * 0.15;
    renderer.render(scene, camera);
  })();
}
