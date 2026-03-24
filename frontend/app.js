document.addEventListener('DOMContentLoaded', () => {
    
    // 0. Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Prevent scrolling initially
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';

        // Hide preloader after rocket launch animation (2.5s)
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scrolling
            document.documentElement.style.overflow = ''; // Restore scrolling
            
            // Trigger scroll animations immediately after load
            setTimeout(handleScrollAnimation, 100);
        }, 2500);
    }

    // 1. Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

    if (mobileMenuBtn && closeMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden';
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. Sticky Nav (Hide on scroll down, show on scroll up)
    let lastScrollTop = 0;
    const nav = document.getElementById('nav');

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scroll down
            nav.style.transform = 'translateY(-100%)';
        } else {
            // Scroll up
            nav.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, false);

    // 3. Copy Contract
    const copyBtn = document.getElementById('copy-btn');
    const contractAddress = document.getElementById('contract-address');

    if (copyBtn && contractAddress) {
        copyBtn.addEventListener('click', () => {
            const textToCopy = contractAddress.textContent;
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = 'COPIED! 🐸';
                copyBtn.style.background = 'var(--pink)';
                copyBtn.style.color = 'var(--white)';
                
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.style.background = 'var(--green)';
                    copyBtn.style.color = 'var(--black)';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    }

    // 4. ScrollBounce (Intersection Observer)
    const scrollElements = document.querySelectorAll('.scroll-anim');
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
    };

    const displayScrollElement = (element) => {
        element.classList.add('visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        });
    };

    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });
    // Trigger once on load
    handleScrollAnimation();

    // 5. CoinRain removed as requested

    // 6. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(faq => {
                faq.classList.remove('active');
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 7. ClickReactions (Stars burst on button click)
    const brutBtns = document.querySelectorAll('.brut-btn');
    brutBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Don't prevent default if it's a link
            if (this.tagName === 'A' && this.getAttribute('href').startsWith('#')) {
                // Let smooth scroll handle it
            }
            
            createBurst(e.clientX, e.clientY);
        });
    });

    function createBurst(x, y) {
        const burstContainer = document.createElement('div');
        burstContainer.style.position = 'fixed';
        burstContainer.style.top = '0';
        burstContainer.style.left = '0';
        burstContainer.style.width = '100%';
        burstContainer.style.height = '100%';
        burstContainer.style.pointerEvents = 'none';
        burstContainer.style.zIndex = '9999';
        document.body.appendChild(burstContainer);

        const particles = 8;
        const colors = ['#00FF41', '#FF00FF', '#FFFFFF', '#000000'];

        for (let i = 0; i < particles; i++) {
            const particle = document.createElement('div');
            particle.textContent = '✨';
            particle.style.position = 'absolute';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.fontSize = `${20 + Math.random() * 20}px`;
            particle.style.color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.transition = 'all 0.6s cubic-bezier(0.1, 0.8, 0.3, 1)';
            
            burstContainer.appendChild(particle);

            // Animate
            setTimeout(() => {
                const angle = (i / particles) * 360;
                const distance = 50 + Math.random() * 100;
                const rad = angle * Math.PI / 180;
                const destX = x + Math.cos(rad) * distance;
                const destY = y + Math.sin(rad) * distance;
                
                particle.style.transform = `translate(${destX - x}px, ${destY - y}px) rotate(${Math.random() * 360}deg) scale(0)`;
                particle.style.opacity = '0';
            }, 10);
        }

        setTimeout(() => {
            burstContainer.remove();
        }, 1000);
    }

    // 8. HoverExplosions
    const brutCards = document.querySelectorAll('.brut-card');
    brutCards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            
            const star = document.createElement('div');
            star.textContent = '⚡';
            star.style.position = 'fixed';
            star.style.left = `${x}px`;
            star.style.top = `${y}px`;
            star.style.fontSize = '30px';
            star.style.pointerEvents = 'none';
            star.style.zIndex = '9999';
            star.style.transition = 'all 0.5s ease-out';
            
            document.body.appendChild(star);
            
            setTimeout(() => {
                star.style.transform = `translate(${Math.random() * 100 - 50}px, -100px) rotate(${Math.random() * 180}deg)`;
                star.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                star.remove();
            }, 500);
        });
    });

    // 9. TypewriterEffect for section titles
    const titles = document.querySelectorAll('.section-title');
    
    const typewriterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('typed')) {
                const el = entry.target;
                const text = el.textContent;
                el.textContent = '';
                el.classList.add('typed');
                
                let i = 0;
                const typeInterval = setInterval(() => {
                    if (i < text.length) {
                        el.textContent += text.charAt(i);
                        i++;
                    } else {
                        clearInterval(typeInterval);
                    }
                }, 50);
            }
        });
    }, { threshold: 0.5 });

    titles.forEach(title => {
        // Save original text in data attribute just in case
        title.setAttribute('data-text', title.textContent);
        typewriterObserver.observe(title);
    });

    // 10. GlitchText class toggle on load
    const mainTitle = document.querySelector('.hero-title');
    if (mainTitle) {
        setTimeout(() => {
            mainTitle.classList.remove('glitch-text');
        }, 1500);
        
        // Re-add on hover
        mainTitle.addEventListener('mouseenter', () => {
            mainTitle.classList.add('glitch-text');
        });
        mainTitle.addEventListener('mouseleave', () => {
            mainTitle.classList.remove('glitch-text');
        });
    }

});