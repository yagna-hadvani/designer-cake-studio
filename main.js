document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation ---
    const mobileBtn = document.getElementById('mobile-btn');
    const navLinks = document.getElementById('nav-links');
    
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileBtn.textContent = '☰';
            }
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 5%';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '20px 5%';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });

    // --- Menu Filtering ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const targetCategory = btn.getAttribute('data-target');

            // Show/hide menu items with animation reset
            menuItems.forEach(item => {
                item.classList.remove('show');
                
                if (targetCategory === 'all' || item.getAttribute('data-category') === targetCategory) {
                    // Small timeout to allow CSS to reset for animation re-trigger
                    setTimeout(() => {
                        item.classList.add('show');
                    }, 50);
                }
            });
        });
    });

    // --- Testimonial Slider ---
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        testimonials.forEach(t => t.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= testimonials.length) next = 0;
        showSlide(next);
    }

    // Initialize auto-slide
    function startSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    // Stop on interaction
    function stopSlide() {
        clearInterval(slideInterval);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopSlide();
            showSlide(index);
            startSlide();
        });
    });

    // Start auto slider
    startSlide();

    // Pause on hover
    const testimonialContainer = document.querySelector('.testimonials');
    testimonialContainer.addEventListener('mouseenter', stopSlide);
    testimonialContainer.addEventListener('mouseleave', startSlide);


    // --- Scroll Animation ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const checkFadeElements = () => {
        const triggerBottom = window.innerHeight * 0.85;

        fadeElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('visible');
            }
        });
    };

    // Initial check
    checkFadeElements();
    
    // Check on scroll
    window.addEventListener('scroll', checkFadeElements);

});
