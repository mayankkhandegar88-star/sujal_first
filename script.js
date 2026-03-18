document.addEventListener("DOMContentLoaded", function () {

    // Check if mobile
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    // Smooth Scroll (Lenis) - Disable on mobile for native feel and reliability
    let lenis;
    if (!isMobile) {
        lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            smooth: true,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
            ScrollTrigger.update();
        }
        requestAnimationFrame(raf);
    }

    // Cursor (Desktop Only)
    // We check via media query in CSS for hiding, but let's stop the JS too
    if (!isMobile) {
        const cursorCircle = document.querySelector('.cursor-circle');
        const cursorDot = document.querySelector('.cursor-dot');

        if (cursorCircle && cursorDot) {
            document.addEventListener('mousemove', (e) => {
                gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0 });
                gsap.to(cursorCircle, { x: e.clientX, y: e.clientY, duration: 0.2 });
            });
        }
    }

    // --- Hero Animations ---
    // Unified tilt/parallax for all screens
    gsap.to(".hero-text-layer", {
        yPercent: isMobile ? 15 : 30, // Parallax text
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    gsap.to(".hero-visual-container", {
        rotation: 10,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // --- Stream Visuals Entrance ---
    const visualItems = document.querySelectorAll('.visual-item');
    visualItems.forEach((item, index) => {
        gsap.from(item, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: item,
                start: "top 90%", // Reveal a bit earlier
                toggleActions: "play none none reverse"
            }
        });
    });

    // --- Capabilities/Services Reveal ---
    const simpleCards = document.querySelectorAll('.simple-card');
    simpleCards.forEach((card, i) => {
        gsap.from(card, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            delay: isMobile ? 0 : i * 0.1, // Stagger only on desktop
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none" // Play once
            }
        });
    });

});
