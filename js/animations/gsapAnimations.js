
export function gsapAnimations() {

    // ScrollTrigger VA ScrollSmoother pluginlarini registratsiya qilish!!!
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);


    // ScrollSmootherni ishlash prinsiplarini yaratdik!!!
    ScrollSmoother.create(
        {
            wrapper: "#smooth-wrapper", // ekran oynasi!!!
            content: "#smooth-content", // ekran ichidagi butun saytimiz!!!
            smooth: 1.2, // notbook uchun!!!
            effects: true, // parallax (data-speed, data-lag...) kodlari ishlashiga ruxsat berish!!!
            smoothTouch: 0.1, // mobile uchun!!!
        },
    );
    

    // HEADER GSAP STICKY!!!
    ScrollTrigger.create(
        {
            trigger: ".header", // header ni harakatga kelishini kutib turadi, gsap ishlashi uchun unga nishon kerak!!!
            start: "top top",
            end: "max", // sahifaning so'ngigacha sticky holatda bo'lsin!!!
            pin: true, // sticky kodining gsap versiyasi, triggerda bergan qismimizni qotirib qo'yishni true qiladi!!!
            pinSpacing: false, // pin qilingan elementning orqasida bo'sh joy qoldirmaslik uchun!!! byDefault true holatda bo'ladi!!!
        }
    );
    // HEADER GSAP STICKY!!!
    // ===========================


    // Media uchun gsap.matchMedia!!!
    const media = gsap.matchMedia();


    // DESKTOP ANIMATIONS!!!
    media.add("(min-width: 1025px)", () => {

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

            // oldingi animatsiyaning tugashiga 0.9 soniya qolganida bu element ishlashni boshlaydi !!!
            // qisqa: oldingi element 0.1 sekund harakat qilganidan so'ng !!!
            "-=0.9"
        );

        // HEADER!!!
        // =======================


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

                // elementning oldinga borib yana o'z joyida toxtashi uchun!!!
                // 1.1 1.2 va 1.7 ko'p ishlatiladi, elementning katta kichikligi va harakat qilish holatiga qarab!!!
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

                // shoes sectionimiz scroll bo'lganda ishlashi!!!
                scrollTrigger: {
                    trigger: ".shoes",

                    // start yoki end bo'lishidan qat'iy nazar: 1-qiymat: element uchun, 2-qiymat: ekran uchun 

                    // top uchun ta'rif: Elementning eng tepasi (top) — ekranning eng pastiga (bottom) tegishi bilan animatsiya boshlanadi. 
                    start: "top bottom",

                    // bottom uchun ta'rif: elementning eng pasti (bottom) skroll qilinganda ekranning qoq o‘rtasiga (center) yetib kelganida animatsiya tugaydi.
                    end: "bottom center",

                    // scrub bu scroll bo'lganda elementlarning harakatga kelishi,
                    // soniya berib qo'ysak scroll toxtagandan keyin ishlashi nazarda tutiladi!!!
                    scrub: true,
                }
            }
        );

        shoesTl.from(".shoes__parent-review",
            {
                x: -200,
            }
        );

        shoesTl.from(".shoes__sneaker",
            {
                x: 100,
                stagger: 0.2,
                opacity: 0,
            },

            "<" // Oldingi animatsiya bilan ROPPA-ROSA BIR VAQTDA boshla!!!
        );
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
                },

                scrollTrigger: {
                    trigger: ".footer",

                    // elementning eng tepa qismi (top) ekranning eng tepasidan boshlab 80% pastlikdagi chiziqqa (ya'ni ekranning pastki qismiga yaqin joyga) yetib kelganida animatsiya boshlanadi.
                    start: "top 80%",

                    // 1-qiymat: scroll bo'lib elementning start nuqtasiga kelganda animation ishlaydi!!!
                    // 2-qiymat: scroll elementning end nuqtasiga yoki o'tib ketganda animation ishlamaydi!!!
                    // 3-qiymat: reverse scroll paytida elementning end qismiga kelsa animation ishlamaydi!!!
                    // 4-qiymat: reverse scroll paytida elementning start nuqtasiga yaqinlashganda animation ishlashni boshlaydi!!!
                    toggleActions: "play none none reverse",
                }
            }
        );


        // > * birikmasi — "ichkariga chuqur kirib ketma, faqat 1-qavatdagi bloklarning hammasini ol"
        // katta belgisidan keyin albatta nimani tanlashini belgilashimiz kerak,
        // (masalan * yokida aniq elementnini o'zini yozib qo'yishimiz kerak) bo'lmasa error!!!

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

    });

    // MOBILE ANIMATIONS!!!
    media.add("(max-width: 1024px)", () => {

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
                y: -50,
                opacity: 0,
            }
        );

        tl.from(".navbar__content-block-list a",
            {
                y: -50,
                opacity: 0,
                stagger: 0.1,
            },

            // oldingi animatsiyaning tugashiga 0.9 soniya qolganida bu element ishlashni boshlaydi !!!
            // qisqa: oldingi element 0.1 sekund harakat qilganidan so'ng !!!
            "-=0.9"
        );

        // HEADER!!!
        // ==========================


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

                // elementning oldinga borib yana o'z joyida toxtashi uchun!!!
                // 1.1 1.2 va 1.7 ko'p ishlatiladi, elementning katta kichikligi va harakat qilish holatiga qarab!!!
                ease: "back.out(1.1)",
            },

            "-=0.9"
        );
        // SECTION HERO!!!
        // ==========================


        // SECTION SHOES!!!
        
        gsap.from(".shoes__parent-review", 
            {
                scrollTrigger: {
                    trigger: ".shoes__parent-review",
                    start: "top bottom",
                    toggleActions: "play none none reverse",
                },

                y: 100,
                scale:  0.9,
                duration: 1,
                ease: "power3.out",
            }
        );

        gsap.from(".shoes__sneaker", 
            {
                scrollTrigger: {
                    trigger: ".shoes__parent-child",
                    start: "top 90%",
                    toggleActions: "play none none reverse",
                },

                y: 100,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "back.out(1.2)",
            },

        );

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
                },

                scrollTrigger: {
                    trigger: ".footer",

                    // elementning eng tepa qismi (top) ekranning eng tepasidan boshlab 80% pastlikdagi chiziqqa (ya'ni ekranning pastki qismiga yaqin joyga) yetib kelganida animatsiya boshlanadi.
                    start: "top 80%",

                    // 1-qiymat: scroll bo'lib elementning start nuqtasiga kelganda animation ishlaydi!!!
                    // 2-qiymat: scroll elementning end nuqtasiga yoki o'tib ketganda animation ishlamaydi!!!
                    // 3-qiymat: reverse scroll paytida elementning end qismiga kelsa animation ishlamaydi!!!
                    // 4-qiymat: reverse scroll paytida elementning start nuqtasiga yaqinlashganda animation ishlashni boshlaydi!!!
                    toggleActions: "play none none reverse",
                }
            }
        );


        // > * birikmasi — "ichkariga chuqur kirib ketma, faqat 1-qavatdagi bloklarning hammasini ol"
        // katta belgisidan keyin albatta nimani tanlashini belgilashimiz kerak,
        // (masalan * yokida aniq elementnini o'zini yozib qo'yishimiz kerak) bo'lmasa error!!!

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

    });
}