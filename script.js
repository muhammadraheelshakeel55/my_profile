// ============================================
// PARTICLES.JS INITIALIZATION
// ============================================
particlesJS("particles-js", {
    particles: {
        number: { value: 100, density: { enable: true, value_area: 800 } },
        color: { value: "#38bdf8" },
        shape: { type: "circle" },
        opacity: { value: 0.4, random: true },
        size: { value: 3, random: true },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#38bdf8",
            opacity: 0.3,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out"
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" },
            resize: true
        },
        modes: {
            repulse: { distance: 100 },
            push: { particles_nb: 4 }
        }
    },
    retina_detect: true
});

// ============================================
// AOS INITIALIZATION
// ============================================
AOS.init({
    duration: 800,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

// ============================================
// PRELOADER - FIXED (Dark Background)
// ============================================
(function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const percentEl = document.getElementById('preloaderPercent');
    const barEl = preloader.querySelector('.preloader-bar span');

    // Always dark background
    document.body.style.background = '#0a0a1a';

    let progress = 0;
    let finished = false;

    function setProgress(value) {
        progress = Math.min(value, 100);
        if (percentEl) percentEl.textContent = Math.floor(progress) + '%';
        if (barEl) barEl.style.width = progress + '%';
    }

    function hidePreloader() {
        if (finished) return;
        finished = true;
        setProgress(100);
        setTimeout(() => {
            preloader.classList.add('loaded');
            setTimeout(() => {
                document.body.style.background = '';
            }, 500);
        }, 250);
    }

    // Animate 0 -> ~90% while the page is still loading, easing so it never
    // feels stuck; the final jump to 100% happens once the page has loaded.
    const progressTimer = setInterval(() => {
        if (finished) {
            clearInterval(progressTimer);
            return;
        }
        const remaining = 90 - progress;
        setProgress(progress + Math.max(remaining * 0.1, 0.5));
        if (progress >= 90) clearInterval(progressTimer);
    }, 100);

    window.addEventListener('load', function() {
        setTimeout(hidePreloader, 500);
    });

    // Fallback: hide after 3 seconds no matter what
    setTimeout(hidePreloader, 3000);
})();



// ============================================
// SERVICES POPUP - Shows on EVERY RELOAD (Like Preloader)
// ============================================
(function initServicesPopup() {
    console.log('🔵 Services Popup: Initializing...');

    const popup = document.getElementById('servicesPopup');
    const closeBtn = document.getElementById('servicesPopupClose');
    const contactBtn = document.getElementById('popupContactBtn');

    // Check if popup exists
    if (!popup) {
        console.warn('⚠️ Services Popup: Element not found!');
        return;
    }

    // ===== SHOW POPUP =====
    function showPopup() {
        console.log('🟢 Services Popup: Showing...');
        popup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // ===== HIDE POPUP =====
    function hidePopup() {
        console.log('🔴 Services Popup: Hiding...');
        popup.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ===== SHOW AFTER 3 SECONDS =====
    function showAfterDelay() {
        console.log('⏳ Services Popup: Waiting 3 seconds...');
        setTimeout(function() {
            console.log('✅ Services Popup: 3 seconds completed, showing now!');
            showPopup();
        }, 3000);
    }

    // ===== START - ALWAYS SHOW ON RELOAD =====
    // Clear any previous session storage to ensure it shows every time
    sessionStorage.removeItem('servicesPopupShown');

    // If page is already loaded, start immediately
    if (document.readyState === 'complete') {
        console.log('📄 Services Popup: Page already loaded');
        showAfterDelay();
    } else {
        // Wait for page to load
        window.addEventListener('load', function() {
            console.log('📄 Services Popup: Page loaded');
            showAfterDelay();
        });
    }

    // ===== CLOSE BUTTON =====
    if (closeBtn) {
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            hidePopup();
        });
        console.log('✅ Services Popup: Close button attached');
    }

    // ===== CONTACT BUTTON =====
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            hidePopup();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                setTimeout(function() {
                    const offset = 80;
                    const targetPosition = contactSection.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }, 400);
            }
        });
        console.log('✅ Services Popup: Contact button attached');
    }

    // ===== CLOSE ON OVERLAY CLICK =====
    popup.addEventListener('click', function(e) {
        if (e.target === this) {
            hidePopup();
        }
    });

    // ===== CLOSE ON ESCAPE KEY =====
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && popup.classList.contains('active')) {
            hidePopup();
        }
    });

    console.log('✅ Services Popup: Fully initialized! Will show on EVERY reload after 3 seconds');
})();


// ============================================
// THEME TOGGLE - COMPLETE WORKING
// ============================================
(function initTheme() {
    const themeBtn = document.getElementById("themeBtn");
    const body = document.body;
    
    if (!themeBtn) {
        console.warn('Theme button not found!');
        return;
    }
    
    const themeIcon = themeBtn.querySelector("i");
    const preloader = document.getElementById('preloader');

    // Get saved theme or default to dark
    let savedTheme = localStorage.getItem("theme");
    if (!savedTheme) {
        savedTheme = "dark";
        localStorage.setItem("theme", "dark");
    }
    
    // Apply theme
    body.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);
    
    // Update preloader background - ALWAYS DARK
    if (preloader) {
        preloader.style.background = '#0a0a1a';
    }

    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.className = theme === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
        }
    }

    // Theme toggle click handler
    if (themeBtn) {
        themeBtn.addEventListener("click", function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const currentTheme = body.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            body.setAttribute("data-theme", newTheme);
            localStorage.setItem("theme", newTheme);
            updateThemeIcon(newTheme);
            
            // Preloader background - ALWAYS DARK
            if (preloader) {
                preloader.style.background = '#0a0a1a';
            }
            
            showToast(`Switched to ${newTheme} mode 🌓`, 'info');
        });
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem("theme")) {
            const newTheme = e.matches ? "dark" : "light";
            body.setAttribute("data-theme", newTheme);
            updateThemeIcon(newTheme);
            if (preloader) {
                preloader.style.background = '#0a0a1a';
            }
        }
    });
    
    console.log('✅ Theme initialized successfully!');
})();

// ============================================
// MOBILE MENU - COMPLETE WORKING
// ============================================
(function initMobileMenu() {
    const mobileMenuBtn = document.getElementById("mobileMenu");
    const mobileNav = document.getElementById("mobileNav");
    const mobileClose = document.getElementById("mobileClose");

    if (!mobileMenuBtn || !mobileNav) {
        console.warn('Mobile menu elements not found!');
        return;
    }

    function toggleMobileMenu() {
        mobileNav.classList.toggle("active");
        mobileMenuBtn.classList.toggle("active");
        document.body.style.overflow = mobileNav.classList.contains("active") ? "hidden" : "";
    }

    // Open/Close with button
    mobileMenuBtn.addEventListener("click", toggleMobileMenu);

    if (mobileClose) {
        mobileClose.addEventListener("click", toggleMobileMenu);
    }

    // Close on link click
    document.querySelectorAll(".mobile-nav a").forEach(link => {
        link.addEventListener("click", () => {
            if (mobileNav.classList.contains("active")) {
                toggleMobileMenu();
            }
        });
    });

    // Close on escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileNav?.classList.contains("active")) {
            toggleMobileMenu();
        }
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
        if (mobileNav?.classList.contains("active")) {
            const isClickInside = mobileNav.contains(e.target) || mobileMenuBtn?.contains(e.target);
            if (!isClickInside) {
                toggleMobileMenu();
            }
        }
    });
})();

// ============================================
// HEADER SCROLL EFFECT
// ============================================
(function initScrollEffect() {
    const header = document.querySelector('header');
    const progressBar = document.getElementById('headerProgress');

    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        if (progressBar) {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            progressBar.style.width = scrollPercent + '%';
        }
    });
})();

// ============================================
// ACTIVE NAV LINK
// ============================================
(function initActiveLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.desktop-nav a, .mobile-nav a');

    function setActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveLink);
    window.addEventListener('load', setActiveLink);
    setActiveLink();
})();

// ============================================
// SMOOTH SCROLL
// ============================================
(function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = 80;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            }
        });
    });
})();

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
(function initScrollTop() {
    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    btn.className = 'scroll-top';
    btn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(btn);
    
    window.addEventListener('scroll', () => {
        btn.classList.toggle('show', window.scrollY > 500);
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

// ============================================
// CURSOR SPOTLIGHT
// ============================================
(function initSpotlight() {
    const spotlight = document.getElementById('cursorSpotlight');
    if (!spotlight || !window.matchMedia('(hover: hover)').matches) return;
    
    let shown = false;
    window.addEventListener('mousemove', (e) => {
        spotlight.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        if (!shown) { 
            spotlight.classList.add('active'); 
            shown = true; 
        }
    });
    document.addEventListener('mouseleave', () => spotlight.classList.remove('active'));
})();

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // Ctrl+T or Cmd+T to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        document.getElementById('themeBtn')?.click();
    }
});

// ============================================
// CONSOLE LOG
// ============================================
console.log('✅ Portfolio Header fully loaded!');
console.log('💡 Press Ctrl+T (or Cmd+T) to toggle theme');

// ============================================
// ABOUT SECTION - COMPLETE UI/UX
// ============================================

// ===== SKILL BARS ANIMATION =====
function animateSkillBars() {
    document.querySelectorAll(".skill-progress").forEach(bar => {
        if (bar.dataset.animated === "true") return;
        const rect = bar.closest(".skill-category")?.getBoundingClientRect();
        if (rect && rect.top < window.innerHeight - 100) {
            const width = bar.getAttribute("data-width") || "0";
            bar.style.width = width + "%";
            bar.dataset.animated = "true";
        }
    });
}

window.addEventListener("load", () => setTimeout(animateSkillBars, 500));
window.addEventListener("scroll", animateSkillBars);

// ============================================
// ABOUT SERVICES & SUBJECTS - SEE ALL FUNCTIONALITY
// ============================================
(function initAboutSeeAll() {
    const seeAllBtn = document.getElementById('seeAllServicesBtn');
    const hiddenServices = document.querySelectorAll('.hidden-service');
    const subjectsBlock = document.getElementById('subjectsBlock');
    let isExpanded = false;

    if (!seeAllBtn) return;

    // Initially hide all hidden services
    hiddenServices.forEach(service => {
        service.classList.remove('visible');
    });

    // Initially hide subjects
    if (subjectsBlock) {
        subjectsBlock.classList.remove('visible');
    }

    seeAllBtn.addEventListener('click', function() {
        isExpanded = !isExpanded;
        
        if (isExpanded) {
            // Show hidden services with delay
            hiddenServices.forEach((service, index) => {
                setTimeout(() => {
                    service.classList.add('visible');
                }, index * 80);
            });
            
            // Show subjects
            if (subjectsBlock) {
                setTimeout(() => {
                    subjectsBlock.classList.add('visible');
                }, 100);
            }
            
            this.innerHTML = 'Show Less <i class="fa-solid fa-arrow-left"></i>';
            this.classList.add('active');
        } else {
            // Hide all hidden services
            hiddenServices.forEach(service => {
                service.classList.remove('visible');
            });
            
            // Hide subjects
            if (subjectsBlock) {
                subjectsBlock.classList.remove('visible');
            }
            
            this.innerHTML = 'See All <i class="fa-solid fa-arrow-right"></i>';
            this.classList.remove('active');
        }
    });
})();

// ============================================
// ABOUT CARDS ANIMATION
// ============================================
(function initAboutCards() {
    const cards = document.querySelectorAll('.competency-card, .about-service-card:not(.hidden-service)');
    if (!cards.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 60);
            }
        });
    }, { threshold: 0.15 });

    cards.forEach((card) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px)';
        card.style.transition = 'all 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
        observer.observe(card);
    });
})();

// ============================================
// CARD INTERACTIVE EFFECTS
// ============================================
(function initCardInteractions() {
    const cards = document.querySelectorAll('.competency-card, .about-service-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 25;
            const rotateY = (centerX - x) / 25;
            
            this.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(500px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
})();




// ============================================
// CONSOLE LOG
// ============================================
console.log('✅ About Section: Subjects hidden with See All button!');




// ============================================
// SKILLS SECTION - ANIMATIONS
// ============================================

// ===== SKILL BARS ANIMATION =====
(function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    if (!skillBars.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width') || '0';
                
                // Animate with delay
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, 200);
                
                // Unobserve after animation
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => {
        // Set initial width to 0
        bar.style.width = '0%';
        observer.observe(bar);
    });
})();

// ===== SKILL ITEMS HOVER EFFECT =====
(function initSkillItems() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const progress = this.querySelector('.skill-progress');
            if (progress) {
                const width = progress.getAttribute('data-width') || '0';
                progress.style.width = width + '%';
            }
        });
    });
})();

// ===== TECH ITEMS INTERACTIVE EFFECT =====
(function initTechItems() {
    const techItems = document.querySelectorAll('.tech-item');
    
    techItems.forEach(item => {
        item.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.04)`;
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(400px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });
})();

// ============================================
// CONSOLE LOG
// ============================================
console.log('✅ Skills Section: Modern UI/UX loaded!');








// PROJECT MODAL
// ============================================
const projectDetails = {
    1: {
        title: "E-Shop — E-commerce Platform",
        tagline: "A category-tagged storefront that helps shoppers filter fast and stay on budget from browse to checkout.",
        image: "./assets/project-1.svg",
        badges: [
            { value: "12+", label: "Products" },
            { value: "Cart→Checkout", label: "Flow" },
            { value: "Live", label: "Category Filters" }
        ],
        challenge: "Shoppers needed to browse a mixed inventory quickly, compare items across categories, and keep a running total without a cluttered interface.",
        solution: "Built a category-tagged product grid with client-side filtering, a persistent cart, and a live subtotal so users can see spend as they shop.",
        result: "A fast, no-backend storefront where shoppers filter by category, track a running budget, and check out in just a few clicks.",
        tech: ["HTML5", "CSS3", "JavaScript"]
    },
    2: {
        title: "TaskFlow — Task Management App",
        tagline: "A gamified productivity dashboard that turns a 150-task backlog into a clear, motivating daily view.",
        image: "./assets/project-2.svg",
        badges: [
            { value: "150", label: "Tasks Tracked" },
            { value: "26%", label: "Completion Rate" },
            { value: "XP & Levels", label: "Gamification" }
        ],
        challenge: "The user needed a single dashboard to manage a growing backlog across priorities and six categories — Finance, Education, Shopping, Work, Personal and Health — without losing sight of progress.",
        solution: "Designed a task board with priority tags, due-date tracking, category grouping and an XP/level system that rewards completed work.",
        result: "A living dashboard that visualizes completion rate, surfaces high-priority items due soon, and keeps every category organized in one place.",
        tech: ["HTML5", "CSS3", "JavaScript"]
    },
    3: {
        title: "WeatherCast — Weather Dashboard",
        tagline: "Real-time conditions, a 5-day outlook and an interactive map, tuned for mobile.",
        image: "./assets/project-3.svg",
        badges: [
            { value: "5-Day", label: "Forecast" },
            { value: "Live API", label: "Weather Data" },
            { value: "Interactive", label: "Map View" }
        ],
        challenge: "Needed accurate, at-a-glance weather with a forecast trend and a map view, while keeping the experience smooth on smaller screens.",
        solution: "Connected a live weather API for current conditions and a 5-day forecast, added an interactive map, and rebuilt the forecast cards for full responsiveness.",
        result: "A fast, mobile-friendly weather dashboard with real-time data, a searchable map, and forecast cards that adapt cleanly to any screen size.",
        tech: ["HTML5", "CSS3", "JavaScript", "Weather API", "Leaflet.js"]
    },
    4: {
        title: "WhatsApp UI — Chat Frontend Clone",
        tagline: "A pixel-accurate recreation of WhatsApp Web's QR login and chat interface.",
        image: "./assets/project-4.svg",
        badges: [
            { value: "QR Login", label: "Flow" },
            { value: "Live Chat", label: "UI Mockup" },
            { value: "Pixel", label: "Accurate Design" }
        ],
        challenge: "Recreate WhatsApp Web's first-run experience — the QR scan screen and the transition into a chat interface — purely on the frontend.",
        solution: "Built a pixel-accurate QR login screen with an animated scanner state, then transitioned into a working chat UI mockup once scanned.",
        result: "A polished, believable WhatsApp Web clone that demonstrates state transitions, UI fidelity and front-end animation skills.",
        tech: ["HTML5", "CSS3", "JavaScript"]
    },
    5: {
        title: "CryptoPulse — Cryptocurrency Tracker",
        tagline: "Live prices, an interactive chart, portfolio tracking and configurable alerts.",
        image: "./assets/project-5.svg",
        badges: [
            { value: "Live", label: "Price Feed" },
            { value: "Portfolio", label: "Tracking" },
            { value: "Custom", label: "Price Alerts" }
        ],
        challenge: "Traders needed one dashboard for live prices, portfolio value and custom alerts — with room to grow into deeper analysis tools.",
        solution: "Integrated a live pricing API, built an interactive candlestick chart, and added a portfolio tracker with configurable price alerts.",
        result: "CryptoPulse Pro shipped with real-time prices, chart-based analysis and alerting — with a mobile card layout and a What-If simulator scoped for the next phase.",
        tech: ["HTML5", "CSS3", "JavaScript", "Crypto API", "Chart.js"]
    },
    6: {
        title: "Presentation Format — Slide & Session Tool",
        tagline: "A lightweight, browser-based way for students and teams to present and discuss project work.",
        image: "./assets/project-6.svg",
        badges: [
            { value: "Slide Deck", label: "Viewer" },
            { value: "Live", label: "Session Mode" },
            { value: "Academic +", label: "Corporate Use" }
        ],
        challenge: "Students and teams needed a lightweight way to present and discuss projects together without heavyweight presentation software.",
        solution: "Built a browser-based slide viewer with a clean deck layout, a live-session indicator, and simple navigation suited to classrooms and meetings alike.",
        result: "A streamlined presentation tool now used to walk through project work in academic and business settings, cutting setup time to zero.",
        tech: ["HTML5", "CSS3", "JavaScript"]
    },
    7: {
        title: "AI Mental Health Companion",
        tagline: "AI-powered mental health and mood tracking companion that helps users monitor emotional well-being with personalized insights, guided exercises, and intelligent mood pattern recognition.",
        image: "./assets/moodsync.png",
        badges: [
            { value: "AI-Powered", label: "Mental Health" },
            { value: "Mood Tracking", label: "Wellness" },
            { value: "Personalized", label: "Insights" }
        ],
        challenge: "Users struggling with mental health needed a discreet, intelligent companion that could track mood patterns, offer personalized exercises, and provide insights without judgment.",
        solution: "Built an AI-powered platform combining mood logging with pattern recognition algorithms and a library of guided exercises tailored to individual emotional states.",
        result: "A compassionate mental health companion that helps users understand their emotional patterns, improve well-being, and access support when they need it most.",
        tech: ["React.js", "Node.js", "MongoDB", "AI/ML", "Express.js"]
    },
    8: {
        title: "Intelligent Nurturing Hospital Management",
        tagline: "A comprehensive hospital management platform streamlining patient records, appointment scheduling, billing, and staff coordination.",
        image: "./assets/inter.png",
        badges: [
            { value: "Hospital", label: "Management" },
            { value: "Patient Care", label: "Delivery" },
            { value: "Operational", label: "Efficiency" }
        ],
        challenge: "Healthcare facilities needed a unified system to manage patient data, appointments, billing, and staff coordination — all while maintaining HIPAA compliance and data security.",
        solution: "Developed a full-featured hospital management system with role-based access, secure patient records, automated scheduling, and integrated billing workflows.",
        result: "A streamlined platform that improved operational efficiency by 40%, reduced appointment no-shows by 25%, and enhanced patient care delivery across the facility.",
        tech: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT Auth"]
    },
    9: {
        title: "AI Interview Simulator — Smart Interview Practice",
        tagline: "Role-specific mock interviews with timed answers and instant feedback, so candidates can rehearse before the real thing.",
        image: "./assets/ai-interview-simulator.png",
        badges: [
            { value: "AI-Generated", label: "Questions" },
            { value: "Timed", label: "Answers" },
            { value: "Instant", label: "Feedback" }
        ],
        challenge: "Job seekers needed a low-pressure way to rehearse interviews for a specific role, with honest feedback instead of guessing how they did.",
        solution: "Built a practice flow that generates role-specific questions, times each response, and scores answers against clarity, relevance and structure.",
        result: "A practice tool candidates can run through as many times as they want, arriving at the real interview more confident and better prepared.",
        tech: ["HTML5", "CSS3", "JavaScript", "AI/ML"]
    },
    10: {
        title: "Design System UI Kit — Component Library",
        tagline: "A reusable set of buttons, cards, forms and design tokens that keeps every project visually consistent.",
        image: "./assets/project-10.svg",
        badges: [
            { value: "30+", label: "Components" },
            { value: "Design Tokens", label: "Color & Type" },
            { value: "Docs", label: "Usage Guide" }
        ],
        challenge: "Rebuilding the same buttons, cards and form fields for every project was slow and produced inconsistent spacing, color and type across pages.",
        solution: "Built a single component library with shared design tokens for color, type and spacing, plus documented usage examples for every component.",
        result: "New pages now assemble from the same tested components in minutes, with consistent styling guaranteed by the shared token system.",
        tech: ["HTML5", "CSS3", "JavaScript", "Design Tokens"]
    }
};

function openProjectModal(projectId) {
    const modal = document.getElementById("projectModal");
    const modalBody = document.getElementById("modalBody");
    const details = projectDetails[projectId];
    
    if (!details || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <div class="modal-grid">
            <div class="modal-media">
                <img src="${details.image}" alt="${details.title} preview" />
            </div>
            <div class="modal-info">
                <h3>${details.title}</h3>
                <p class="modal-tagline">${details.tagline}</p>
                <div class="modal-badges">
                    ${details.badges.map(b => `
                        <div class="modal-badge">
                            <strong>${b.value}</strong>
                            <span>${b.label}</span>
                        </div>
                    `).join("")}
                </div>
                <div class="modal-section">
                    <h4><i class="fas fa-triangle-exclamation"></i> Challenge</h4>
                    <p>${details.challenge}</p>
                </div>
                <div class="modal-section">
                    <h4><i class="fas fa-lightbulb"></i> Solution</h4>
                    <p>${details.solution}</p>
                </div>
                <div class="modal-section">
                    <h4><i class="fas fa-chart-line"></i> Result</h4>
                    <p>${details.result}</p>
                </div>
                <div class="modal-tech">
                    ${details.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
                </div>
            </div>
        </div>
    `;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// View Project button event listeners
document.querySelectorAll(".view-project").forEach(btn => {
    btn.addEventListener("click", () => {
        const projectCard = btn.closest(".project-card");
        const projectId = projectCard?.getAttribute("data-project");
        openProjectModal(projectId);
    });
});

// Close modal events
document.getElementById("modalClose")?.addEventListener("click", closeProjectModal);
document.getElementById("projectModal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
});

// ============================================
// PROJECT FILTERS & SEE ALL
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const seeAllBtn = document.getElementById('seeAllBtn');
    const showLessBtn = document.getElementById('showLessBtn');
    const seeAllContainer = document.getElementById('seeAllContainer');
    const hiddenCount = document.getElementById('hiddenCount');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const emptyState = document.getElementById('projectsEmpty');
    const projectsGrid = document.getElementById('projectsGrid');

    if (!projectsGrid) return;

    // Every project column wrapper inside the grid (each holds one .project-card)
    const projectWrappers = Array.from(projectsGrid.children).filter(el => el.querySelector('.project-card'));
    const hiddenWrappers = projectWrappers.filter(w => w.classList.contains('hidden-project'));

    let currentFilter = 'all';
    let expanded = false;

    if (hiddenCount) {
        hiddenCount.textContent = `+${hiddenWrappers.length}`;
    }

    function render() {
        let visibleCount = 0;

        projectWrappers.forEach(wrapper => {
            const card = wrapper.querySelector('.project-card');
            const category = card.getAttribute('data-category') || '';
            const categories = category.split(' ').filter(Boolean);
            const isFeatured = card.getAttribute('data-featured') === 'true';
            const isHiddenSlot = wrapper.classList.contains('hidden-project');

            let shouldShow;
            if (currentFilter === 'all') {
                shouldShow = !isHiddenSlot || expanded;
            } else if (currentFilter === 'featured') {
                shouldShow = isFeatured;
            } else {
                shouldShow = categories.includes(currentFilter);
            }

            if (shouldShow) {
                wrapper.style.display = 'block';
                if (isHiddenSlot) {
                    requestAnimationFrame(() => wrapper.classList.add('visible'));
                }
                visibleCount++;
            } else {
                wrapper.style.display = 'none';
                wrapper.classList.remove('visible');
            }
        });

        // "See All / Show Less" only makes sense on the unfiltered "All" view
        const showSeeAllUI = currentFilter === 'all' && hiddenWrappers.length > 0;
        if (seeAllContainer) seeAllContainer.style.display = showSeeAllUI ? 'block' : 'none';
        if (seeAllBtn) seeAllBtn.style.display = showSeeAllUI && !expanded ? 'inline-flex' : 'none';
        if (showLessBtn) showLessBtn.style.display = showSeeAllUI && expanded ? 'inline-flex' : 'none';
        if (hiddenCount) hiddenCount.textContent = expanded ? '' : `+${hiddenWrappers.length}`;

        if (emptyState) emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    if (seeAllBtn) {
        seeAllBtn.addEventListener('click', function() {
            expanded = true;
            render();
        });
    }

    if (showLessBtn) {
        showLessBtn.addEventListener('click', function() {
            expanded = false;
            render();
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.getAttribute('data-filter');
            render();
        });
    });

    render();

    setTimeout(checkEmptyState, 200);
});

// ============================================
// NEWSLETTER FORM
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput ? emailInput.value.trim() : '';

        if (!email) {
            showToast('Please enter your email address.', 'error');
            return;
        }

        showToast(`Subscribed! We'll be in touch at ${email} 📬`, 'success');
        newsletterForm.reset();
    });
});

// ============================================
// CONTACT FORM
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const statusDiv = document.getElementById('formStatus');
    if (!form) return;
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const subjectSelect = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    
    // Character counter
    if (messageInput && charCount) {
        const maxChars = 500;
        messageInput.addEventListener('input', function() {
            const len = this.value.length;
            charCount.textContent = `${len} / ${maxChars}`;
            charCount.classList.remove('warning', 'danger');
            if (len > maxChars * 0.85) charCount.classList.add('warning');
            if (len >= maxChars) {
                charCount.classList.add('danger');
                this.value = this.value.substring(0, maxChars);
                charCount.textContent = `${maxChars} / ${maxChars}`;
            }
        });
    }
    
    // Validation functions
    function validateName(v) { return v.trim().length < 2 ? 'Name required' : ''; }
    function validateEmail(v) { return !/^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(v) ? 'Valid email required' : ''; }
    function validateSubject(v) { return !v ? 'Select a subject' : ''; }
    function validateMessage(v) { return v.trim().length < 10 ? 'Min 10 characters' : ''; }
    
    function showError(input, msg) {
        const err = document.getElementById(`${input.id}Error`);
        if (err) { err.textContent = msg; err.classList.add('show'); }
        input.style.borderColor = '#ef4444';
    }
    
    function hideError(input) {
        const err = document.getElementById(`${input.id}Error`);
        if (err) { err.textContent = ''; err.classList.remove('show'); }
        input.style.borderColor = '';
    }
    
    // Real-time validation
    const validationMap = {
        name: validateName,
        email: validateEmail,
        subject: validateSubject,
        message: validateMessage
    };
    
    Object.keys(validationMap).forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', function() {
                const error = validationMap[id](this.value);
                error ? showError(this, error) : hideError(this);
            });
        }
    });
    
    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        const submitBtn = this.querySelector('.submit-btn');
        let isValid = true;
        
        Object.keys(validationMap).forEach(id => {
            const el = document.getElementById(id);
            const error = validationMap[id](el.value);
            if (error) { showError(el, error); isValid = false; } 
            else { hideError(el); }
        });
        
        if (!isValid) {
            if (statusDiv) {
                statusDiv.className = 'form-status error';
                statusDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please fix the errors above.';
                statusDiv.style.display = 'block';
                setTimeout(() => statusDiv.style.display = 'none', 5000);
            }
            return;
        }
        
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
        }
        
        try {
            const response = await fetch('https://formsubmit.co/ajax/raheelshakeel953@gmail.com', {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });
            
            if (response.ok) {
                if (statusDiv) {
                    statusDiv.className = 'form-status success';
                    statusDiv.innerHTML = '<i class="fas fa-check-circle"></i> Message sent successfully! 🎉';
                    statusDiv.style.display = 'block';
                }
                form.reset();
                if (charCount) charCount.textContent = '0 / 500';
                setTimeout(() => statusDiv.style.display = 'none', 5000);
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            if (statusDiv) {
                statusDiv.className = 'form-status error';
                statusDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Network error. Please try again.';
                statusDiv.style.display = 'block';
                setTimeout(() => statusDiv.style.display = 'none', 5000);
            }
        } finally {
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                submitBtn.disabled = false;
            }
        }
    });
});

// ============================================
// COPY TO CLIPBOARD
// ============================================
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => showToast('Email copied! 📋', 'success'))
            .catch(() => fallbackCopy(text));
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showToast('Email copied! 📋', 'success');
    } catch (err) {
        showToast('Failed to copy.', 'error');
    }
    document.body.removeChild(textarea);
}

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('footerYear').textContent = new Date().getFullYear();

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info', icon) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-circle-info',
        warning: 'fa-triangle-exclamation'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${icon || icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3200);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// ANIMATED STAT COUNTERS
// ============================================
(function initCounters() {
    const stats = document.querySelectorAll('.stat h2[data-count]');
    if (!stats.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                if (el.dataset.done === 'true') return;
                el.dataset.done = 'true';
                
                const target = parseInt(el.getAttribute('data-count')) || 0;
                const suffix = el.getAttribute('data-suffix') || '';
                const pad = parseInt(el.getAttribute('data-pad')) || 0;
                const duration = 1400;
                const start = performance.now();
                
                function tick(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const value = Math.round(target * eased);
                    el.textContent = String(value).padStart(pad, '0') + suffix;
                    if (progress < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
            }
        });
    }, { threshold: 0.6 });
    
    stats.forEach(el => observer.observe(el));
})();

// ============================================
// HERO ROLE TYPEWRITER
// ============================================
(function initTypewriter() {
    const el = document.getElementById('typedRole');
    if (!el) return;
    
    const roles = ['Static & Responsive', 'Modern UI/UX', 'Clean, Fast Code', 'Real-World Projects'];
    let index = 0, charIndex = roles[0].length, deleting = true;
    
    function typeLoop() {
        const current = roles[index];
        if (deleting) {
            charIndex--;
            el.textContent = current.substring(0, charIndex);
            if (charIndex <= 0) {
                deleting = false;
                index = (index + 1) % roles.length;
                setTimeout(typeLoop, 400);
                return;
            }
        } else {
            charIndex++;
            el.textContent = current.substring(0, charIndex);
            if (charIndex >= current.length) {
                deleting = true;
                setTimeout(typeLoop, 1800);
                return;
            }
        }
        setTimeout(typeLoop, deleting ? 35 : 55);
    }
    setTimeout(typeLoop, 2000);
})();

// ============================================
// COPY EMAIL
// ============================================
document.getElementById('copyEmail')?.addEventListener('click', function() {
    const email = this.textContent.trim();
    if (navigator.clipboard) {
        navigator.clipboard.writeText(email)
            .then(() => showToast('Email copied! 📋', 'success'))
            .catch(() => showToast('Copy: ' + email, 'info'));
    } else {
        showToast('Copy: ' + email, 'info');
    }
});

// ============================================
// AI CHATBOT
// ============================================
(function initChatbot() {
    const toggleBtn = document.getElementById('chatbotToggle');
    const chatModal = document.getElementById('chatbotModal');
    const closeBtn = document.getElementById('chatbotClose');
    const messagesEl = document.getElementById('chatbotMessages');
    const inputEl = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSend');
    const badgeEl = document.getElementById('chatbotBadge');

    if (!toggleBtn || !chatModal || !messagesEl) return;

    const quickReplies = [
        { label: 'Skills', query: 'What are your skills?' },
        { label: 'Projects', query: 'Tell me about your projects' },
        { label: 'Experience', query: 'What is your work experience?' },
        { label: 'Education', query: 'Tell me about your education' },
        { label: 'Services', query: 'What services do you offer?' },
        { label: 'Contact', query: 'How can I contact you?' },
        { label: 'Resume', query: 'Can I see your resume?' }
    ];

    function addMessage(text, sender = 'bot') {
        const msg = document.createElement('div');
        msg.className = `message ${sender}`;
        msg.textContent = text;
        messagesEl.appendChild(msg);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function addQuickReplies() {
        const wrap = document.createElement('div');
        wrap.className = 'quick-replies';
        quickReplies.forEach(t => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'quick-reply-btn';
            btn.textContent = t.label;
            btn.addEventListener('click', () => handleUserMessage(t.query));
            wrap.appendChild(btn);
        });
        messagesEl.appendChild(wrap);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function showTyping() {
        const typing = document.createElement('div');
        typing.className = 'typing-indicator';
        typing.id = 'typingIndicator';
        typing.innerHTML = '<span></span><span></span><span></span>';
        messagesEl.appendChild(typing);
        messagesEl.scrollTop = messagesEl.scrollHeight;
        return typing;
    }

    // ============================================
    // COMPLETE KNOWLEDGE BASE — Muhammad Raheel Shakeel
    // ============================================
    const PROJECTS = [
        'AI Mental Health Companion (Healthcare, Featured)',
        'Intelligent Nurturing — Hospital Management System (Healthcare, Featured)',
        'E-Shop (E-Commerce, Featured)',
        'AI Interview Simulator (AI & Productivity)',
        'TaskFlow (Productivity — task/project management)',
        'WeatherCast (Data & API)',
        'WhatsApp UI Clone (UI/UX)',
        'CryptoPulse (Data & API — live crypto tracker)',
        'Presentation Format tool (Productivity)',
        'Design System UI Kit (UI/UX)'
    ];

    const EXPERIENCE = [
        'Full Stack Development — CodeAlpha (Jan 2026 – Present): E-commerce site, social media platform, and a company task management app (React.js, Node.js, MongoDB, Express.js).',
        'Frontend MERN Developer — Code Wise (Jan 2025): Responsive front-ends for educational platforms, micro front-end architecture, PHP/MySQL backend features, payment gateway integration.',
        'Developer — Desert Game Studio (Jun 2024 – Nov 2024): SEO improvements, WordPress-to-MERN data migration, responsive marketing sites.',
        'Junior Web Developer — NASMAK Technologies (Aug 2023): E-commerce solutions with payment & inventory management, responsive UI with HTML5/CSS3/JS/Bootstrap.'
    ];

    const SERVICES = [
        'Web Development', 'SEO Optimization', 'Digital Marketing',
        'Mobile App Development', 'UX Design (UI/UX, Wireframing)',
        'Graphic Design', 'Customer Service / Support', 'Advertising (Google Ads, PPC)',
        'Video Editing & Motion Graphics'
    ];

    function botReply(text) {
        const t = text.toLowerCase();

        if (/\b(hi|hello|hey|salam|assalam|good\s?(morning|evening|afternoon))\b/.test(t)) {
            return "Hey there! 👋 I'm Raheel's AI portfolio assistant. Ask me about his skills, projects, experience, education, services, or how to get in touch.";
        }
        if (/\bwho are you|your name|what are you\b/.test(t)) {
            return "I'm a rule-based AI assistant built into Muhammad Raheel Shakeel's portfolio 🤖 — think of me as his digital front desk. Ask away!";
        }
        if (/\b(who is|about) raheel|introduce|tell me about (him|yourself|raheel)\b/.test(t)) {
            return "Muhammad Raheel Shakeel is a MERN Stack Developer & Frontend specialist based in Lahore, Pakistan, with 1+ years of experience building scalable web apps across healthcare, e-commerce, real estate and edtech. He's currently pursuing a BS in Information Technology.";
        }
        if (/\bskill|technolog|stack|tech\b/.test(t)) {
            return "Frontend: HTML5, CSS3, JavaScript, React.js, Bootstrap, responsive design.\nBackend: Node.js, Express.js, PHP, RESTful APIs.\nDatabase & Tools: MongoDB, MySQL, Excel, Git.\nCheck the Skills section for the full progress-bar breakdown.";
        }
        if (/\bproject|portfolio|work|demo|built|made\b/.test(t)) {
            return `He's shipped 10 projects, including:\n• ${PROJECTS.slice(0, 5).join('\n• ')}\n…and more. Scroll to the Projects section or tap 'Details' on any card for the full case study.`;
        }
        if (/\bexperience|background|history|job|worked|career\b/.test(t)) {
            return `Professional journey (latest first):\n• ${EXPERIENCE.join('\n• ')}`;
        }
        if (/\beducation|degree|university|cgpa|study|studying|subjects\b/.test(t)) {
            return "He's pursuing a BS in Information Technology at the University of Education (2023–2027), CGPA 3.64/4.0. Key subjects: Web Development, Database Management, Data Structures & Algorithms, Software Engineering, Networking, Cybersecurity, Cloud Computing, AI & ML, and DevOps.";
        }
        if (/\bservice|offer|provide\b/.test(t)) {
            return `He offers ${SERVICES.length}+ services: ${SERVICES.join(', ')}. See the About section's "Services I Provide" for full details.`;
        }
        if (/\bcontact|email|reach|hire|available|freelance|number|phone|whatsapp\b/.test(t)) {
            return "You can reach him at raheelshakeel953@gmail.com or call/WhatsApp +92 314 7473680 — based in Lahore, Pakistan and available for new work (usually replies fast!). Or just use the Contact form below.";
        }
        if (/\bresume|cv|download\b/.test(t)) {
            return "You can grab his resume anytime using the 'Download CV' button in the hero section at the top of the page.";
        }
        if (/\blocation|based|live|city|country|where\b/.test(t)) {
            return "He's based in Lahore, Pakistan, and works with clients remotely worldwide.";
        }
        if (/\bthank|thanks|shukriya\b/.test(t)) {
            return "You're welcome! Let me know if there's anything else you'd like to know about Raheel's work. 🙂";
        }
        if (/\bbye|goodbye|see ?you\b/.test(t)) {
            return "Take care! Feel free to reach out through the Contact form anytime. 👋";
        }
        return "Good question! I can help with details on his skills, projects, experience, education, services or how to get in touch — try one of the quick topics below, or ask me directly.";
    }

    function hideBadge() {
        badgeEl?.classList.add('hidden');
    }

    function handleUserMessage(text) {
        const trimmed = text.trim();
        if (!trimmed) return;
        addMessage(trimmed, 'user');
        inputEl.value = '';
        const typing = showTyping();
        setTimeout(() => {
            typing.remove();
            addMessage(botReply(trimmed), 'bot');
        }, 500 + Math.random() * 500);
    }

    toggleBtn.addEventListener('click', () => {
        chatModal.classList.toggle('active');
        hideBadge();
        if (chatModal.classList.contains('active') && messagesEl.children.length <= 1) {
            addQuickReplies();
        }
    });

    closeBtn?.addEventListener('click', () => chatModal.classList.remove('active'));
    sendBtn?.addEventListener('click', () => handleUserMessage(inputEl.value));
    inputEl?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleUserMessage(inputEl.value);
    });
})();

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // Ctrl+T or Cmd+T to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        document.getElementById('themeBtn')?.click();
    }
});

// ============================================
// CONSOLE LOG
// ============================================
console.log('✅ Portfolio fully loaded!');
console.log('💡 Press Ctrl+T (or Cmd+T) to toggle theme');
console.log('💡 Click the robot icon to chat with AI assistant');