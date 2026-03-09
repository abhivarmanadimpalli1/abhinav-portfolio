// Setup variables
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const hoverElements = document.querySelectorAll('a, button, .project-card, .service-card');

// --- Custom Cursor ---
window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows exactly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// Magnetic Buttons (micro-interaction)
const magneticBtns = document.querySelectorAll('.magnetic');
magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const position = btn.getBoundingClientRect();
        const x = e.pageX - position.left - position.width / 2;
        const y = e.pageY - position.top - position.height / 2;

        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
    });
});

// --- Smooth Scrolling with Lenis ---
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Connecting GSAP ScrollTrigger to Lenis
gsap.registerPlugin(ScrollTrigger);

// --- Loading Animation ---
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    // Animate progress bar
    tl.to('.loader-progress::after', {
        width: '100%',
        duration: 1.5,
        ease: 'power2.inOut'
    })
        .to('.loader-logo', {
            opacity: 0,
            y: -20,
            duration: 0.5,
            delay: 0.2
        })
        .to('.loader', {
            yPercent: -100,
            duration: 0.8,
            ease: 'power4.inOut'
        })
        .from('.hero .fade-up', {
            y: 40,
            opacity: 0,
            stagger: 0.1,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.2")
        .from('.floating-el', {
            scale: 0,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, "-=0.8");
});

// --- Navbar Scroll Effect ---
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Menu Toggle ---
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileBtn.addEventListener('click', () => {
    mobileBtn.classList.toggle('active');
    navLinks.classList.toggle('nav-active');
    document.body.style.overflow = navLinks.classList.contains('nav-active') ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileBtn.classList.remove('active');
        navLinks.classList.remove('nav-active');
        document.body.style.overflow = '';
    });
});

// --- Scroll Animations (GSAP) ---

// Draw SVG lines in Hero
gsap.from('.draw-line', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top center',
        end: 'bottom center',
        scrub: 1
    },
    strokeDashoffset: 1000,
    strokeDasharray: 1000,
    duration: 2
});

// Fade Up Elements
const sectionTitles = gsap.utils.toArray('.section-title');
sectionTitles.forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Service Cards Reveal
ScrollTrigger.batch('.service-card', {
    interval: 0.1, // time window (in seconds) to batch elements that enter the screen at the same time
    batchMax: 4,   // maximum batch size
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, overwrite: true }),
    onLeave: batch => gsap.set(batch, { opacity: 0, y: -50, overwrite: true }),
    onEnterBack: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, overwrite: true }),
    onLeaveBack: batch => gsap.set(batch, { opacity: 0, y: 50, overwrite: true }),
    start: "top 85%"
});

// Setup initial state for batching
gsap.set('.service-card', { y: 50, opacity: 0 });

// Project Cards Reveal
ScrollTrigger.batch('.project-card', {
    interval: 0.1,
    batchMax: 3,
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, overwrite: true }),
    onLeave: batch => gsap.set(batch, { opacity: 0, y: -50, overwrite: true }),
    onEnterBack: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, overwrite: true }),
    onLeaveBack: batch => gsap.set(batch, { opacity: 0, y: 50, overwrite: true }),
    start: "top 85%"
});

gsap.set('.project-card', { y: 50, opacity: 0 });

// Testimonial Carousel sliding
gsap.to('.testimonial-wrapper', {
    scrollTrigger: {
        trigger: '.testimonials',
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
    },
    x: '-20%', // Slide to left slightly while scrolling
    ease: 'none'
});

// Parallax for About Image
gsap.to('.about-img', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    },
    y: 30,
    scale: 1.1,
    ease: 'none'
});

// --- Contact Form Submission (Google Apps Script) ---
const scriptURL = "https://script.google.com/macros/s/AKfycbwTHcq0kHw34OBnqjCcEC3U-Q7nUkJo2OLOuTRZjGYiTsP-IZEMcmjKAU4Q9ha-LO6v/exec";
const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Show loading state on button
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = "Sending... <span>⌛</span>";
        btn.style.pointerEvents = "none";

        const data = {
            name: form.querySelector("[name='name']").value,
            email: form.querySelector("[name='email']").value,
            phone: form.querySelector("[name='phone']").value,
            project: form.querySelector("[name='project']").value
        };

        try {
            await fetch(scriptURL, {
                method: "POST",
                body: JSON.stringify(data)
            });

            alert("Inquiry sent successfully!");
            form.reset();
        } catch (error) {
            alert("❌ Error sending message");
            console.error(error);
        } finally {
            btn.innerHTML = originalText;
            btn.style.pointerEvents = "auto";
        }
    });
}
