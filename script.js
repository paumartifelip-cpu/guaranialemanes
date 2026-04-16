// 1. Plugins registration
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 2. Header Animation Timeline ---
    // We use a timeline to sequence the intro elegantly 
    // replacing chaining delays with timeline positions.
    const headerTl = gsap.timeline({ defaults: { duration: 1, ease: "power3.out" } });
    
    // Set initial states optimally using autoAlpha to avoid FOUC
    gsap.set([".massive-text", ".center-portrait img", ".fade-up"], { autoAlpha: 0 });

    headerTl
        // Parallax/Reveal the massive deep background text
        .fromTo(".massive-text", 
            { y: 80, scale: 0.95 }, 
            { autoAlpha: 0.8, y: 0, scale: 1, duration: 1.5, ease: "power4.out" }
        )
        // Bring in the elegant center portrait intersecting the previous animation
        .fromTo(".center-portrait img", 
            { y: 60, scale: 1.05 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" },
            "-=1" // Overlap by 1 second
        )
        // Stagger the textual header cards up
        .fromTo(".fade-up", 
            { y: 40 },
            { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power2.out" },
            "-=0.6"
        );

    // --- 3. ScrollTrigger for Bento Grid ---
    // Instead of animating cards individually, we trigger the grid container
    // and stagger the cards as they come into view.
    gsap.set(".bento-anim", { autoAlpha: 0 }); // Initial state

    const bentoTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".bento-grid",
            start: "top 80%", // Animates when top of grid hits 80% down the viewport
            toggleActions: "play none none reverse" 
        }
    });

    bentoTl.fromTo(".bento-anim", 
        { y: 60, scale: 0.98 },
        {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: {
                amount: 0.4,   // Total time to complete staggering
                grid: [2, 3],  // Hinting the grid for organic reveal
                from: "start"  // Starts top-left
            },
            ease: "back.out(1.2)" // A slight pop/spring effect typical of the reference designs
        }
    );

    // --- 4. Micro-interactions & Parallax ---
    // Professional touch: Gentle parallax on the huge background text as user scrolls down
    gsap.to(".massive-text", {
        scrollTrigger: {
            trigger: ".editorial-header",
            start: "top top",
            end: "bottom top",
            scrub: true // Matches exactly to scroll position
        },
        y: "-200px" 
    });

    // Refresh ScrollTrigger to ensure all layout calcs are perfect after DOM is set
    ScrollTrigger.refresh();
});
