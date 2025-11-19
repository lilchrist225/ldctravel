document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navbar Sticky Effect ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Hero Slider Logic ---
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    
    let currentSlide = 0;
    const slideInterval = 5000; // 5 secondes
    let slideTimer;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
        resetTimer();
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
        resetTimer();
    };

    const startTimer = () => {
        slideTimer = setInterval(nextSlide, slideInterval);
    };

    const resetTimer = () => {
        clearInterval(slideTimer);
        startTimer();
    };

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
    }

    startTimer();

    // --- 3. Scroll Back To Top Button ---
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.style.display = "flex";
        } else {
            scrollTopBtn.style.display = "none";
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- 4. Mobile Menu Placeholder ---
    const hamburger = document.querySelector('.hamburger');
    hamburger.addEventListener('click', () => {
        alert("Menu Mobile: Ajoutez votre logique d'ouverture ici (ex: toggle classe css)");
    });
});