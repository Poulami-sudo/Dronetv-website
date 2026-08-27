/* =========================================================
   DRONETV — JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. MOBILE MENU
    ====================================================== */

    const menuButton = document.querySelector(".mobile-menu-btn");
    const navLinks = document.querySelector(".nav-links");
    const navActions = document.querySelector(".nav-actions");

    if (menuButton && navLinks && navActions) {

        menuButton.addEventListener("click", () => {

            navLinks.classList.toggle("mobile-open");
            navActions.classList.toggle("mobile-open");

        });

    }


    /* =====================================================
       2. CLOSE MOBILE MENU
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
       
       IMPORTANT:
       This ONLY shows a message.
       It does NOT create or modify any text.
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
                videoCard.querySelector(".video-content h3");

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
       
       ONLY THE CARD ITSELF MOVES.
       CARD TEXT IS NOT MODIFIED.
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
       10. 3D SECTION HEADINGS
       
       IMPORTANT:
       ONLY H2 INSIDE .section-heading IS TARGETED.

       NOT:
       - video h3
       - service h3
       - course h3
       - hero h1
       - footer text
       - navbar text
    ====================================================== */

    const threeDHeadings =
        document.querySelectorAll(
            ".section-heading h2"
        );

    threeDHeadings.forEach((heading) => {

        if (
            heading.dataset.threeDInitialized === "true"
        ) {
            return;
        }

        heading.dataset.threeDInitialized = "true";

        const text =
            heading.textContent.trim();

        heading.textContent = "";

        const words =
            text.split(/\s+/);

        words.forEach(
            (word, wordIndex) => {

                const wordWrapper =
                    document.createElement("span");

                wordWrapper.className =
                    "three-d-word";

                [...word].forEach(
                    (letter, letterIndex) => {

                        const letterSpan =
                            document.createElement("span");

                        letterSpan.className =
                            "three-d-letter";

                        letterSpan.textContent =
                            letter;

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
       11. SEARCH ICON 3D EFFECT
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
       12. FINAL MESSAGE
    ====================================================== */

    console.log(
        "DroneTV loaded successfully."
    );

});