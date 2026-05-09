/* ==========================================================================
   REDSKINS INTERACTIVE APPLICATION SCRIPT (VANILLA JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. INITIALIZE LUCIDE ICONS
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. STICKY HEADER SCROLL EFFECT
    const header = document.getElementById('main-header');
    
    function checkHeaderScroll() {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', checkHeaderScroll);
    checkHeaderScroll(); // Init status on page load

    // 3. MOBILE MENU NAVIGATION DRAWER
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    function openMobileMenu() {
        mobileDrawer.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }

    function closeMobileMenu() {
        mobileDrawer.classList.remove('open');
        document.body.style.overflow = ''; // Resume background scrolling
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);

    // Close drawer when clicking menu links
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close drawer when clicking outside content area
    document.addEventListener('click', (e) => {
        if (mobileDrawer && mobileDrawer.classList.contains('open')) {
            if (!mobileDrawer.contains(e.target) && !mobileToggle.contains(e.target)) {
                closeMobileMenu();
            }
        }
    });


    // 4. ACTIVE LINK NAVIGATION HIGHLIGHT ON SCROLL
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Custom viewport window trigger
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // 5. TESTIMONIAL SLIDER INTERACTIVES (AUTO & MANUAL)
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('#slide-dots .dot');
    const prevBtn = document.getElementById('slide-prev');
    const nextBtn = document.getElementById('slide-next');
    
    let currentSlide = 0;
    let slideInterval;
    const intervalDuration = 6000; // 6 seconds auto change

    function showSlide(index) {
        // Wrap-around bounds check
        if (index >= slides.length) index = 0;
        if (index < 0) index = slides.length - 1;
        
        currentSlide = index;

        // Reset slide states
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Highlight selected
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Controls listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetSlideTimer();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetSlideTimer();
        });
    }

    // Dots indicators click listeners
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            showSlide(index);
            resetSlideTimer();
        });
    });

    // Auto rotate setup
    function startSlideTimer() {
        slideInterval = setInterval(nextSlide, intervalDuration);
    }

    function resetSlideTimer() {
        clearInterval(slideInterval);
        startSlideTimer();
    }

    if (slides.length > 0) {
        startSlideTimer();
    }


    // 6. SHOPPING BAG DEMO LOGIC
    const cartCounter = document.getElementById('cart-counter');
    const toast = document.getElementById('cart-toast-alert');
    const toastProdName = document.getElementById('toast-prod-name');
    let cartItemCount = 0;
    let toastTimeout;

    // Use Event Delegation for quick-action Buy Buttons
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('.buy-now-btn');
        if (btn) {
            e.preventDefault();
            
            // Increment basket count
            cartItemCount++;
            if (cartCounter) {
                cartCounter.textContent = cartItemCount;
                cartCounter.style.animation = 'none';
                setTimeout(() => {
                    cartCounter.style.animation = 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                }, 10);
            }

            // Get product meta data
            const prodName = btn.getAttribute('data-name') || 'Prenda Premium';
            
            // Show alert toast banner
            if (toast && toastProdName) {
                toastProdName.textContent = prodName;
                toast.classList.add('show');

                // Clear previous timeout if multiple clicks are registered fast
                clearTimeout(toastTimeout);
                
                toastTimeout = setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }
        }
    });


    // 7. NEWSLETTER INTEGRATIVE FORM FEEDBACK
    const newsletterForm = document.getElementById('newsletter-form-action');
    const successFeedback = document.getElementById('success-feedback');
    const emailInput = document.getElementById('subscriber-email');

    if (newsletterForm && successFeedback) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simple success visual feedback
            newsletterForm.style.display = 'none';
            successFeedback.style.display = 'flex';
            
            if (emailInput) {
                emailInput.value = ''; // Clean input
            }
        });
    }

});
