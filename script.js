document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('mainHeader');
    const progressBar = document.getElementById('progress-bar');
    
    // Progress Bar & Header Scroll
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) progressBar.style.width = scrolled + "%";

        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.classList.contains('counter-box')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Counter Animation
    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const countEl = el.querySelector('.count');
        let count = 0;
        const speed = 2000 / target;
        
        const updateCount = () => {
            if (count < target) {
                count++;
                countEl.innerText = count + (el.getAttribute('data-suffix') || "");
                setTimeout(updateCount, speed);
            } else {
                countEl.innerText = target + (el.getAttribute('data-suffix') || "");
            }
        };
        updateCount();
    }

    // Smooth scroll for nav links & ScrollSpy Active state management
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = Array.from(navLinks)
        .map(link => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#') && targetId !== '#') {
                return document.querySelector(targetId);
            }
            return null;
        })
        .filter(el => el !== null);

    // Smooth Scroll Click Handlers
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                // If it is a nav link, set active class immediately
                if (this.closest('.nav-links')) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    this.classList.add('active');
                }
                
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ScrollSpy function to highlight link on scroll
    function scrollSpy() {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset to align with sticky nav

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Fallback to highlight 'HOME' when at the very top of the page
        if (window.scrollY < 120) {
            currentSectionId = 'home';
        }

        if (currentSectionId) {
            navLinks.forEach(link => {
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    }

    window.addEventListener('scroll', scrollSpy);
    scrollSpy(); // Run initially

    // Testimonial Spotlight Logic
    const modal = document.getElementById('testimonialModal');
    const modalQuote = document.getElementById('modalQuote');
    const modalUser = document.getElementById('modalUser');
    const closeModal = document.querySelector('.t-close');
    const scrim = document.querySelector('.t-scrim');

    if (modal) {
        document.querySelectorAll('.t-card').forEach(card => {
            card.addEventListener('click', () => {
                const quote = card.querySelector('p').innerText;
                const userHtml = card.querySelector('.t-user').innerHTML;
                
                modalQuote.innerText = quote;
                modalUser.innerHTML = userHtml;
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock scroll
            });
        });

        const closeSpotlight = () => {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Unlock scroll
        };

        if(closeModal) closeModal.addEventListener('click', closeSpotlight);
        if(scrim) scrim.addEventListener('click', closeSpotlight);
    }
});

// Hamburger Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');
    if(hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
});

// Welcome Banner Modal Logic
const welcomeBanner = document.getElementById('welcomeBannerModal');
const closeBannerBtn = document.querySelector('.banner-modal-close');
const bannerScrim = document.querySelector('.banner-modal-scrim');
if (welcomeBanner) {
  const showBanner = () => {
    welcomeBanner.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  const hideBanner = () => {
    welcomeBanner.classList.remove('active');
    document.body.style.overflow = '';
  };
  // Auto-show after 1.5s
  setTimeout(showBanner, 1500);
  if (closeBannerBtn) closeBannerBtn.addEventListener('click', hideBanner);
  if (bannerScrim) bannerScrim.addEventListener('click', hideBanner);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && welcomeBanner.classList.contains('active')) hideBanner();
  });
}

// Global overflow guard: ensure scroll is unlocked when no modal is active
function ensureScrollUnlock() {
  const anyActive = document.querySelector('.t-modal.active') ||
    (document.getElementById('videoModal') && document.getElementById('videoModal').classList.contains('active')) ||
    (document.getElementById('welcomeBannerModal') && document.getElementById('welcomeBannerModal').classList.contains('active'));
  if (!anyActive && document.body.style.overflow === 'hidden') {
    document.body.style.overflow = '';
  }
}
const guardObserver = new MutationObserver(ensureScrollUnlock);
['testimonialModal', 'welcomeBannerModal'].forEach(id => {
  const el = document.getElementById(id);
  if (el) guardObserver.observe(el, { attributes: true, attributeFilter: ['class'] });
});
// Also run on page load
ensureScrollUnlock();
window.addEventListener('load', ensureScrollUnlock);
