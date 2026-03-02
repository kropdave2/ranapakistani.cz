/* ============================
   RANA Pakistani Restaurant
   Main JavaScript
============================ */

document.addEventListener('DOMContentLoaded', () => {

    // ========================
    // PRELOADER
    // ========================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => preloader.classList.add('loaded'), 800);
        });
        setTimeout(() => preloader.classList.add('loaded'), 3000);
    }

    // ========================
    // PARTICLES CANVAS
    // ========================
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(200,146,42,${this.opacity})`;
                ctx.fill();
            }
        }

        const count = Math.min(60, Math.floor(window.innerWidth / 25));
        for (let i = 0; i < count; i++) particles.push(new Particle());

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(200,146,42,${0.08 * (1 - dist / 120)})`;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // ========================
    // NAVIGATION
    // ========================
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');

    // Scroll handler
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 80);
        }

        // Back to top button
        const btt = document.querySelector('.back-to-top');
        if (btt) btt.classList.toggle('visible', scrollY > 600);

        lastScroll = scrollY;
    });

    // Hamburger toggle
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileNav.classList.toggle('open');
            document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ========================
    // COUNTER ANIMATION
    // ========================
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'));
                    const suffix = el.getAttribute('data-suffix') || '';
                    let current = 0;
                    const step = Math.max(1, Math.floor(target / 60));
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = current.toLocaleString('cs-CZ') + suffix;
                    }, 25);
                    io.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(c => io.observe(c));
    }

    // ========================
    // TYPED EFFECT
    // ========================
    const typed = document.querySelector('.typed-text');
    if (typed) {
        const phrases = (typed.getAttribute('data-phrases') || '').split('|');
        let pi = 0, ci = 0, deleting = false;

        function typeLoop() {
            const current = phrases[pi];
            if (!deleting) {
                typed.textContent = current.substring(0, ci + 1);
                ci++;
                if (ci === current.length) {
                    setTimeout(() => { deleting = true; typeLoop(); }, 2000);
                    return;
                }
            } else {
                typed.textContent = current.substring(0, ci - 1);
                ci--;
                if (ci === 0) {
                    deleting = false;
                    pi = (pi + 1) % phrases.length;
                }
            }
            setTimeout(typeLoop, deleting ? 40 : 90);
        }
        if (phrases.length) setTimeout(typeLoop, 1000);
    }

    // ========================
    // TESTIMONIAL SLIDER
    // ========================
    const track = document.querySelector('.testimonial-track');
    const dots = document.querySelectorAll('.testimonial-dot');
    if (track && dots.length) {
        let slideIndex = 0;
        const slides = track.querySelectorAll('.testimonial-card');
        const total = slides.length;

        function goSlide(i) {
            slideIndex = i;
            track.style.transform = `translateX(-${slideIndex * 100}%)`;
            dots.forEach((d, idx) => d.classList.toggle('active', idx === slideIndex));
        }

        dots.forEach((d, idx) => d.addEventListener('click', () => goSlide(idx)));
        setInterval(() => goSlide((slideIndex + 1) % total), 5000);
    }

    // ========================
    // LIGHTBOX
    // ========================
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = lightbox?.querySelector('img');

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            if (lightbox && lightboxImg) {
                const img = item.querySelector('img');
                if (img) {
                    lightboxImg.src = img.src;
                    lightbox.classList.add('open');
                    document.body.style.overflow = 'hidden';
                }
            }
        });
    });

    if (lightbox) {
        lightbox.addEventListener('click', () => {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
        });
    }

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && lightbox?.classList.contains('open')) {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    // ========================
    // STICKY NAV PINNED STATE
    // ========================
    const navWrapper = document.querySelector('.menu-category-nav-wrapper');
    if (navWrapper) {
        let pinned = false;
        let rafId = null;
        const checkPinned = () => {
            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                const shouldPin = navWrapper.getBoundingClientRect().top <= 72;
                if (shouldPin !== pinned) {
                    pinned = shouldPin;
                    navWrapper.classList.toggle('is-pinned', pinned);
                }
                rafId = null;
            });
        };
        window.addEventListener('scroll', checkPinned, { passive: true });
        checkPinned();
    }

    // ========================
    // MENU CATEGORY TABS
    // ========================
    const catBtns = document.querySelectorAll('.menu-cat-btn[data-cat]');
    const catSections = document.querySelectorAll('.menu-category');

    if (catBtns.length && catSections.length) {
        catBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-cat');

                catBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Fade out all sections first
                catSections.forEach(s => {
                    s.style.opacity = '0';
                    s.style.transform = 'translateY(20px)';
                });

                setTimeout(() => {
                    if (cat === 'all') {
                        catSections.forEach(s => {
                            s.style.display = '';
                        });
                    } else {
                        catSections.forEach(s => {
                            s.style.display = s.getAttribute('data-category') === cat ? '' : 'none';
                        });
                    }

                    // Fade in visible sections
                    requestAnimationFrame(() => {
                        catSections.forEach(s => {
                            if (s.style.display !== 'none') {
                                s.style.opacity = '1';
                                s.style.transform = 'translateY(0)';
                            }
                        });
                    });

                    // Scroll to top of menu
                    const navWrap = document.querySelector('.menu-category-nav-wrapper');
                    if (navWrap && cat !== 'all') {
                        navWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }

                    // Refresh AOS for any remaining elements
                    if (typeof AOS !== 'undefined') AOS.refresh();
                }, 200);
            });
        });
    }

    // ========================
    // OPEN / CLOSED STATUS
    // ========================
    function updateOpenStatus() {
        const el = document.querySelectorAll('.open-status');
        if (!el.length) return;

        const now = new Date();
        const pragueTime = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Prague' }));
        const day = pragueTime.getDay();
        const hours = pragueTime.getHours();
        const mins = pragueTime.getMinutes();
        const t = hours * 60 + mins;

        let isOpen = false;
        if (day === 1) { // Monday
            isOpen = (t >= 690 && t <= 960); // 11:30 - 16:00
        } else if (day >= 2 && day <= 5) { // Tue-Fri
            isOpen = (t >= 690 && t <= 1350); // 11:30 - 22:30
        } else if (day === 6 || day === 0) { // Sat-Sun
            isOpen = (t >= 720 && t <= 1350); // 12:00 - 22:30
        }

        el.forEach(s => {
            s.className = 'open-status ' + (isOpen ? 'open' : 'closed');
            s.innerHTML = `<span class="open-status-dot"></span>${isOpen ? 'Právě otevřeno' : 'Momentálně zavřeno'}`;
        });
    }
    updateOpenStatus();
    setInterval(updateOpenStatus, 60000);

    // ========================
    // FORM HANDLING
    // ========================
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const origText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Odesílání...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Odesláno!';
                btn.style.background = 'linear-gradient(135deg, #2ea043, #57d76f)';
                setTimeout(() => {
                    btn.innerHTML = origText;
                    btn.style.background = '';
                    btn.disabled = false;
                    form.reset();
                }, 2500);
            }, 1500);
        });
    }

    // ========================
    // PARALLAX ON CARDS
    // ========================
    document.querySelectorAll('.spec-card, .order-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(600px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-8px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ========================
    // AOS INIT
    // ========================
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 80,
            disable: window.innerWidth < 768 ? 'mobile' : false
        });
    }

    // ========================
    // BACK TO TOP
    // ========================
    const bttBtn = document.querySelector('.back-to-top');
    if (bttBtn) {
        bttBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========================
    // MARQUEE CLONE
    // ========================
    const marqueeTrack = document.querySelector('.marquee-track');
    if (marqueeTrack) {
        marqueeTrack.innerHTML += marqueeTrack.innerHTML;
    }

});
