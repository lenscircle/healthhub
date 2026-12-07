
// =========================================================
// HEALTHHUB — MAIN JAVASCRIPT
// Brand: HealthHub
// Tagline: Connecting Healthcare. Advancing Lives.
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------------------------------
    // 1. MOBILE NAVIGATION
    // -----------------------------------------------------

    const menuButton = document.querySelector(".mobile-menu-btn");
    const navigation = document.querySelector(".nav-menu");

    if (menuButton && navigation) {

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuButton.textContent = isOpen ? "✕" : "☰";
        });

        // Close navigation after selecting a link.
        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

                menuButton.textContent = "☰";
            });

        });

        // Close navigation when clicking outside.
        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navigation.contains(event.target);
            const clickedMenuButton = menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {

                navigation.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

                menuButton.textContent = "☰";
            }

        });

    }


    // -----------------------------------------------------
    // 2. STICKY HEADER EFFECT
    // -----------------------------------------------------

    const header = document.querySelector(".site-header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // -----------------------------------------------------
    // 3. ACTIVE NAVIGATION LINK
    // -----------------------------------------------------

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const navigationLinks = document.querySelectorAll(".nav-menu a");

    navigationLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (!linkPage) return;

        const cleanLinkPage = linkPage.split("#")[0];

        if (cleanLinkPage === currentPage) {

            link.classList.add("active");
            link.setAttribute("aria-current", "page");

        } else {

            link.classList.remove("active");
            link.removeAttribute("aria-current");

        }

    });


    // -----------------------------------------------------
    // 4. AUTOMATIC FOOTER YEAR
    // -----------------------------------------------------

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {

        element.textContent = new Date().getFullYear();

    });


    // -----------------------------------------------------
    // 5. SCROLL ANIMATIONS
    // -----------------------------------------------------

    const animatedElements = document.querySelectorAll(
        ".pillar-card, .focus-card, .value-card, .card, .trust-item"
    );

    if ("IntersectionObserver" in window) {

        const animationObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("animate-fade-up");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        animatedElements.forEach(function (element) {

            animationObserver.observe(element);

        });

    }


    // -----------------------------------------------------
    // 6. SMOOTH SCROLL FOR INTERNAL ANCHORS
    // -----------------------------------------------------

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const target = document.querySelector(targetID);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // -----------------------------------------------------
    // 7. CONTACT FORM VALIDATION
    // -----------------------------------------------------

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = contactForm.querySelector('[name="name"]');
            const email = contactForm.querySelector('[name="email"]');
            const subject = contactForm.querySelector('[name="subject"]');
            const message = contactForm.querySelector('[name="message"]');

            const statusElement = contactForm.querySelector(".form-status");

            function showStatus(text, type) {

                if (!statusElement) return;

                statusElement.textContent = text;
                statusElement.className = "form-status " + type;

            }

            if (!name || !email || !message) {

                showStatus(
                    "The form is not configured correctly. Please contact the website administrator.",
                    "error"
                );

                return;

            }

            const nameValue = name.value.trim();
            const emailValue = email.value.trim();
            const messageValue = message.value.trim();

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!nameValue || !emailValue || !messageValue) {

                showStatus(
                    "Please complete all required fields.",
                    "error"
                );

                return;

            }

            if (!emailPattern.test(emailValue)) {

                showStatus(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }

            // GitHub Pages is static hosting. This form does not
            // send or store submissions without a backend service.
            // Connect Supabase or another form-processing service
            // before accepting real enquiries.

            showStatus(
                "Your details have been validated, but this form is not connected to a submission service yet. Please use the published contact email.",
                "info"
            );

        });

    }


    // -----------------------------------------------------
    // 8. NEWSLETTER FORM PLACEHOLDER
    // -----------------------------------------------------

    const newsletterForms = document.querySelectorAll(".newsletter-form");

    newsletterForms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const emailInput = form.querySelector('input[type="email"]');
            const status = form.querySelector(".newsletter-status");

            if (!emailInput || !emailInput.value.trim()) return;

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(emailInput.value.trim())) {

                if (status) {
                    status.textContent = "Enter a valid email address.";
                }

                return;

            }

            if (status) {

                status.textContent =
                    "Newsletter subscriptions are not enabled yet.";

            }

        });

    });


    // -----------------------------------------------------
    // 9. BACK TO TOP BUTTON
    // -----------------------------------------------------

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 450) {

                backToTop.classList.add("visible");

            } else {

                backToTop.classList.remove("visible");

            }

        }, {
            passive: true
        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // -----------------------------------------------------
    // 10. EXTERNAL LINKS
    // -----------------------------------------------------

    document.querySelectorAll('a[target="_blank"]').forEach(function (link) {

        link.setAttribute("rel", "noopener noreferrer");

    });


    // -----------------------------------------------------
    // 11. CONSOLE BRANDING
    // -----------------------------------------------------

    console.info(
        "%cHealthHub",
        "font-size:24px;font-weight:bold;color:#0A9995;"
    );

    console.info(
        "Connecting Healthcare. Advancing Lives."
    );

});
