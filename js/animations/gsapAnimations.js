
export function gsapAnimations() {

    // ScrollTrigger VA ScrollSmoother pluginlarini registratsiya qilish!!!
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // HEADER QISMINI GSAP YORDAMIDA STICKY HOLATGA KELTIRISH!!!

    // ScrollTrigger.create(
    //     {
    //         trigger: ".header",
    //         start: "top top",
    //         end: "max",
    //         pin: true,
    //         pinSpacing: false,
    //     }
    // );

    // ScrollSmootherni ishlash prinsiplarini yaratdik!!!

    ScrollSmoother.create(
        {
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 1.2,
            effects: true,
            smoothTouch: 0.1,
        },
    );

    // HEADER!!!

    // DEFAULTS QIYMATLAR TUSHUNARLI timeline ichida ishlashi kerak bo'lgan umumiy kodlar: "gsap.timeline" esa bir nechta elementlarni ketma-ket ishlashini taminlab beruvchi rolida.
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
            y: -100,
            opacity: 0,
        }
    );
    
    tl.from(".navbar__content-block-list a", 
        {
            y: -100,
            opacity: 0,
            stagger: 0.1,
        },

        "-=0.9"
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

        "-=0.9",
    );

    tl.from(".nike__content p", 
        {
            y: -20,
            opacity: 0,
        },

        "-=0.9"
    );

    tl.from(".nike__img img", 
        {
            opacity: 0,
            scale: 0.5,
            duration: 2,
            ease: "back.out(1.1)",
        },

        "-=0.9"
    );
    // SECTION HERO!!!
    // ==========================


    // SECTION SHOES!!!
    const shoesTl = gsap.timeline(
        {
            defaults: {
                duration: 1.5,
                ease: "power3.out"
            },

            scrollTrigger: {
                trigger: ".shoes",
                start: "top bottom",
                end: "bottom center",
                scrub: true,
            }
        }
    )

    shoesTl.from(".shoes__parent-review", 
        {
            x: -200,
        }
    )

    shoesTl.from(".shoes__sneaker", 
        {
            x: 200,
            stagger: 0.2,
        },

        "<"
    )
    // SECTION SHOES!!!
    // ========================

    
    // FOOTER!!!

    const footerTl = gsap.timeline(
        {
            defaults: {
                opacity: 0,
                stagger: 0.1,
                duration: 0.6,
                ease: "power2.out",
                scrub: 1,
            },

            scrollTrigger: {
                trigger: ".footer",
                start: "top 80%",
                toggleActions: "play none none reverse",
            }
        }
    );

    
    footerTl.from(".footer__parent-form > *", 
        {
            y: 30,   
        }
    );

    footerTl.from(".footer__parent-list ul li a", 
        {
            x: 30,
        },

        "-=0.4"
    );

    // FOOTER!!!
    // ==============================
}