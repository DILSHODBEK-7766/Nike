
export function gsapAnimations() {

    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    ScrollSmoother.create(
        {
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 1.2,
            effects: true,
            smoothTouch: 0.1
        },
    );

    // HEADER!!!

    const tl = gsap.timeline(
        { 
            defaults: { 
                duration: 1, 
                ease: "power2.out", 
            } 
        }
    );

    tl.from(".navbar__content-logo", 
        {
            y: -50,
            opacity: 0,
        }
    );
    
    tl.from(".navbar__content-block-list a", 
        {
            y: -50,
            opacity: 0,
            stagger: .1,
        },

        "-=0.8"
    );

    // HEADER!!!
    // ====================


    // SECTION HERO!!!
    tl.from(".nike__content h1", 
        {
            y: -50,
            opacity: 0,
            duration: 1.5,
        },

        "-=0.5",
    );

    tl.from(".nike__content p", 
        {
            y: -20,
            opacity: 0,
        },

        "-=1"
    );

    tl.from(".nike__img img", 
        {
            opacity: 0,
            scale: 0.5,
            duration: 2,
            ease: "back.out(1.1)",
        },

        "-=1"
    );
    // SECTION HERO!!!
    // ==========================


    // SECTION SHOES!!!
    const shoesTl = gsap.timeline(
        {
            defaults: {
                duration: 0.8,
                ease: "power3.out"
            },

            scrollTrigger: {
                trigger: ".shoes",
                start: "top bottom",
                end: "center center",
                scrub: true,
            }
        }
    )

    shoesTl.from(".shoes__parent-review", 
        {
            x: -200,
            duration: 1.5,
        }
    )

    shoesTl.from(".shoes__sneaker", 
        {
            x: 200,
            opacity: 0,
            stagger: "0.2",
            duration: 1.5,
        },

        "<"
    )
    // SECTION SHOES!!!
    // ========================

    
    // FOOTER!!!

    const footerTl = gsap.timeline(
        {
        
            defaults: {
                trigger: ".footer",
                start: "top 90%",
                end: "bottom bottom",
                scrub: true,
            }

        }
    );

    footerTl.from(".footer__parent-form", 
        {
            y: 50,
            opacity: 0,
        }
    );

    footerTl.from(".footer__parent-list ul", 
        {
            y: 50,
            opacity: 0,
            stagger: "0.2",
        },

        "<0.2"
    );

    // FOOTER!!!
    // ==============================
}