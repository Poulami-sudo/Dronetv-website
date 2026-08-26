/* =========================================================
   DRONETV — JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. MOBILE MENU
    ====================================================== */

    const menuButton =
        document.querySelector(".mobile-menu-btn");

    const navLinks =
        document.querySelector(".nav-links");

    const navActions =
        document.querySelector(".nav-actions");

    if (menuButton && navLinks && navActions) {

        menuButton.addEventListener("click", () => {

            navLinks.classList.toggle("mobile-open");
            navActions.classList.toggle("mobile-open");

        });

    }


    /* =====================================================
       2. CLOSE MOBILE MENU AFTER LINK CLICK
    ====================================================== */

    const mobileLinks =
        document.querySelectorAll(".nav-links a");

    mobileLinks.forEach((link) => {

        link.addEventListener("click", () => {

            if (navLinks) {
                navLinks.classList.remove("mobile-open");
            }

            if (navActions) {
                navActions.classList.remove("mobile-open");
            }

        });

    });


    /* =====================================================
       3. SEARCH BUTTON
    ====================================================== */

    const searchButton =
        document.querySelector(".search-btn");

    if (searchButton) {

        searchButton.addEventListener("click", () => {

            const searchTerm = prompt(
                "What would you like to search on DroneTV?"
            );

            if (
                searchTerm &&
                searchTerm.trim() !== ""
            ) {

                alert(
                    `Searching DroneTV for: "${searchTerm.trim()}"`
                );

            }

        });

    }


    /* =====================================================
       4. VIDEO PLAY BUTTONS
    ====================================================== */

    const playButtons =
        document.querySelectorAll(".play-button");

    playButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const videoCard =
                button.closest(".video-card");

            if (!videoCard) {
                return;
            }

            const titleElement =
                videoCard.querySelector("h3");

            const title =
                titleElement ?
                titleElement.textContent.trim() :
                "this video";

            alert(`Playing: ${title}`);

        });

    });


    /* =====================================================
       5. NEWSLETTER FORM
    ====================================================== */

    const newsletterForm =
        document.querySelector(".newsletter-form");

    if (newsletterForm) {

        newsletterForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();

                const emailInput =
                    newsletterForm.querySelector("input");

                if (!emailInput) {
                    return;
                }

                const email =
                    emailInput.value.trim();

                if (email === "") {

                    alert(
                        "Please enter your email address."
                    );

                    emailInput.focus();

                    return;
                }


                /* Basic email validation */

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailPattern.test(email)) {

                    alert(
                        "Please enter a valid email address."
                    );

                    emailInput.focus();

                    return;
                }


                alert(
                    `Thank you! ${email} has been subscribed to DroneTV.`
                );

                emailInput.value = "";

            }
        );

    }


    /* =====================================================
       6. BUTTON PRESS EFFECT
    ====================================================== */

    const actionButtons =
        document.querySelectorAll(
            ".btn-primary, .btn-secondary, .nav-cta, .cta-button"
        );

    actionButtons.forEach((button) => {

        button.addEventListener("click", () => {

            button.style.transform =
                "scale(0.97)";

            setTimeout(() => {

                button.style.transform = "";

            }, 150);

        });

    });


    /* =====================================================
       7. 3D CARD MOUSE EFFECT
       
       IMPORTANT:
       This affects ONLY cards.
       It DOES NOT affect their text individually.
    ====================================================== */

    const cards =
        document.querySelectorAll(
            ".info-card, .service-card, .course-card, .video-card"
        );

    cards.forEach((card) => {

        card.addEventListener(
            "mousemove",
            (event) => {

                if (window.innerWidth <= 700) {
                    return;
                }

                const rect =
                    card.getBoundingClientRect();

                const centerX =
                    rect.left + rect.width / 2;

                const centerY =
                    rect.top + rect.height / 2;

                const mouseX =
                    event.clientX - centerX;

                const mouseY =
                    event.clientY - centerY;

                const rotateX = -(mouseY / (rect.height / 2)) * 4;

                const rotateY =
                    (mouseX / (rect.width / 2)) * 4;

                card.style.transform = `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-7px)
                `;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform = "";

            }
        );

    });


    /* =====================================================
       8. HERO IMAGE 3D EFFECT
    ====================================================== */

    const heroCard =
        document.querySelector(".hero-drone-card");

    if (heroCard) {

        heroCard.addEventListener(
            "mousemove",
            (event) => {

                if (window.innerWidth <= 700) {
                    return;
                }

                const rect =
                    heroCard.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left) /
                    rect.width;

                const y =
                    (event.clientY - rect.top) /
                    rect.height;

                const rotateY =
                    (x - 0.5) * 8;

                const rotateX = -(y - 0.5) * 8;

                heroCard.style.transform = `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-6px)
                `;

            }
        );


        heroCard.addEventListener(
            "mouseleave",
            () => {

                heroCard.style.transform = `
                    perspective(1000px)
                    rotateY(-3deg)
                    rotateX(2deg)
                `;

            }
        );

    }


    /* =====================================================
       9. NAVBAR SCROLL EFFECT
    ====================================================== */

    const navbar =
        document.querySelector(".navbar");

    if (navbar) {

        window.addEventListener(
            "scroll",
            () => {

                if (window.scrollY > 30) {

                    navbar.style.boxShadow =
                        "0 10px 35px rgba(0, 0, 0, 0.35)";

                } else {

                    navbar.style.boxShadow =
                        "0 8px 30px rgba(0, 0, 0, 0.25)";

                }

            }
        );

    }


    /* =====================================================
       10. 3D LETTER HEADING EFFECT
       
       VERY IMPORTANT:
       ONLY SECTION HEADINGS (<h2>) ARE TARGETED.

       Card headings (<h3>) are NOT touched.
       Hero heading (<h1>) is NOT touched.
       Footer headings are NOT touched.
       Navbar is NOT touched.
    ====================================================== */

    const threeDHeadings =
        document.querySelectorAll(
            ".section-heading h2"
        );


    threeDHeadings.forEach((heading) => {

        /*
         * Prevent running the effect twice
         */

        if (
            heading.dataset.threeDInitialized === "true"
        ) {
            return;
        }

        heading.dataset.threeDInitialized = "true";


        /*
         * Save original text
         */

        const text =
            heading.textContent.trim();


        /*
         * Clear the heading
         */

        heading.textContent = "";


        /*
         * Split into words first.
         *
         * This is important because it prevents
         * words from breaking like:
         *
         * "Technolo / gy"
         */

        const words =
            text.split(/\s+/);


        words.forEach(
            (word, wordIndex) => {

                const wordWrapper =
                    document.createElement("span");

                wordWrapper.className =
                    "three-d-word";


                /*
                 * Each alphabet gets its own span
                 */

                [...word].forEach(
                    (letter, letterIndex) => {

                        const letterSpan =
                            document.createElement("span");

                        letterSpan.className =
                            "three-d-letter";

                        letterSpan.textContent =
                            letter;


                        /*
                         * Staggered animation
                         */

                        const delay =
                            (
                                wordIndex * 0.08 +
                                letterIndex * 0.035
                            );

                        letterSpan.style.animationDelay =
                            `${delay}s`;


                        wordWrapper.appendChild(
                            letterSpan
                        );

                    }
                );


                heading.appendChild(
                    wordWrapper
                );


                /*
                 * Add normal space between words
                 */

                if (
                    wordIndex <
                    words.length - 1
                ) {

                    heading.appendChild(
                        document.createTextNode(" ")
                    );

                }

            }
        );

    });
    /* =====================================================
   SEARCH ICON 3D EFFECT
====================================================== */

    const searchIcon =
        document.querySelector(".search-btn");

    if (searchIcon) {

        searchIcon.addEventListener(
            "mousemove",
            (event) => {

                if (window.innerWidth <= 700) {
                    return;
                }

                const rect =
                    searchIcon.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left) /
                    rect.width;

                const y =
                    (event.clientY - rect.top) /
                    rect.height;

                const rotateY =
                    (x - 0.5) * 18;

                const rotateX = -(y - 0.5) * 18;

                searchIcon.style.transform = `
                perspective(400px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateZ(8px)
                scale(1.08)
            `;

            }
        );


        searchIcon.addEventListener(
            "mouseleave",
            () => {

                searchIcon.style.transform = "";

            }
        );

    }


    /* =====================================================
       11. FINAL READY MESSAGE
    ====================================================== */

    console.log(
        "DroneTV loaded successfully."
    );

});