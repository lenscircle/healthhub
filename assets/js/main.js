
/* =========================================================
   HEALTHHUB — MAIN JAVASCRIPT
   File: assets/js/main.js
   ========================================================= */

"use strict";


/* =========================================================
   01. DOM READY
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    initializeMobileNavigation();
    initializeStickyHeader();
    initializeActiveNavigation();
    initializeFooterYear();
    initializeScrollAnimations();
    initializeSmoothScrolling();
    initializeContactForms();
    initializeNewsletterForms();
    initializeBackToTop();
    initializeExternalLinks();

});


/* =========================================================
   02. MOBILE NAVIGATION
   ========================================================= */

function initializeMobileNavigation() {

    const menuButton = document.querySelector(
        ".menu-toggle, .mobile-menu-btn, .mobile-nav-toggle"
    );

    const navigation = document.querySelector(
        ".primary-nav, .main-nav, .nav-menu"
    );

    if (!menuButton || !navigation) {
        return;
    }

    function openMenu() {

        navigation.classList.add("is-open");

        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Close navigation");

        document.body.classList.add("menu-open");

    }

    function closeMenu() {

        navigation.classList.remove("is-open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");

        document.body.classList.remove("menu-open");

    }

    function toggleMenu() {

        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    }

    menuButton.addEventListener("click", toggleMenu);


    // Close menu after selecting a navigation link.

    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            closeMenu();

        });

    });


    // Close menu when clicking outside.

    document.addEventListener("click", function (event) {

        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        if (!isOpen) {
            return;
        }

        const clickedInsideMenu =
            navigation.contains(event.target);

        const clickedButton =
            menuButton.contains(event.target);

        if (!clickedInsideMenu && !clickedButton) {
            closeMenu();
        }

    });


    // Close menu using Escape.

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
            menuButton.focus();
        }

    });


    // Close the mobile menu when switching to desktop.

    window.addEventListener("resize", function () {

        if (window.innerWidth > 850) {
            closeMenu();
        }

    });

}


/* =========================================================
   03. STICKY HEADER
   ========================================================= */

function initializeStickyHeader() {

    const header = document.querySelector(".site-header");

    if (!header) {
        return;
    }

    function updateHeader() {

        if (window.scrollY > 30) {

            header.classList.add("scrolled");
            header.classList.add("is-scrolled");

        } else {

            header.classList.remove("scrolled");
            header.classList.remove("is-scrolled");

        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

}


/* =========================================================
   04. ACTIVE NAVIGATION
   ========================================================= */

function initializeActiveNavigation() {

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const navigationLinks = document.querySelectorAll(
        ".primary-nav a, .main-nav a, .nav-menu a"
    );

    navigationLinks.forEach(function (link) {

        const href = link.getAttribute("href");

        if (!href || href.startsWith("#")) {
            return;
        }

        const linkPage = href.split("#")[0];

        if (linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        } else {

            link.classList.remove("active");

            link.removeAttribute("aria-current");

        }

    });

}


/* =========================================================
   05. AUTOMATIC FOOTER YEAR
   ========================================================= */

function initializeFooterYear() {

    const currentYear = new Date().getFullYear();

    const yearElements = document.querySelectorAll(
        "[data-year], #current-year, .current-year"
    );

    yearElements.forEach(function (element) {

        element.textContent = currentYear;

    });

}


/* =========================================================
   06. SCROLL ANIMATIONS
   ========================================================= */

function initializeScrollAnimations() {

    const animationElements = document.querySelectorAll(
        ".pillar-card, " +
        ".division-tile, " +
        ".card, " +
        ".content-card, " +
        ".feature-card, " +
        ".focus-card, " +
        ".division-card, " +
        ".principle-list > div, " +
        "[data-animate], " +
        ".reveal, " +
        ".animate-on-scroll"
    );

    if (!animationElements.length) {
        return;
    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        return;
    }

    document.documentElement.classList.add("js-animations");

    animationElements.forEach(function (element) {

        element.setAttribute("data-animate", "");

    });

    const observer = new IntersectionObserver(

        function (entries, observerInstance) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }

    );

    animationElements.forEach(function (element) {

        observer.observe(element);

    });

}


/* =========================================================
   07. SMOOTH ANCHOR SCROLLING
   ========================================================= */

function initializeSmoothScrolling() {

    const anchorLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    anchorLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (!targetElement) {
                return;
            }

            event.preventDefault();

            targetElement.scrollIntoView({

                behavior: reducedMotion ? "auto" : "smooth",

                block: "start"

            });

            if (history.replaceState) {

                history.replaceState(
                    null,
                    "",
                    targetId
                );

            }

        });

    });

}


/* =========================================================
   08. CONTACT FORM VALIDATION
   ========================================================= */

function initializeContactForms() {

    const forms = document.querySelectorAll(
        "#contactForm, .contact-form, form[data-contact-form]"
    );

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!form.checkValidity()) {

                form.reportValidity();

                return;

            }

            displayFormMessage(
                form,
                "Your details have been entered, but this website is currently a static demonstration. Your information has not been transmitted or stored. Please do not submit sensitive information.",
                "info"
            );

        });

    });

}


/* =========================================================
   09. NEWSLETTER PLACEHOLDER
   ========================================================= */

function initializeNewsletterForms() {

    const forms = document.querySelectorAll(
        "#newsletterForm, .newsletter-form, form[data-newsletter-form]"
    );

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!form.checkValidity()) {

                form.reportValidity();

                return;

            }

            displayFormMessage(
                form,
                "Newsletter registration is not available yet. Your information has not been transmitted or stored.",
                "info"
            );

        });

    });

}


/* =========================================================
   10. FORM MESSAGE HELPER
   ========================================================= */

function displayFormMessage(form, message, type) {

    let messageElement = form.querySelector(
        ".form-message"
    );

    if (!messageElement) {

        messageElement = document.createElement("div");

        messageElement.className = "form-message";

        messageElement.setAttribute("role", "status");

        messageElement.setAttribute("aria-live", "polite");

        form.appendChild(messageElement);

    }

    messageElement.textContent = message;

    messageElement.className =
        "form-message " + (type || "info");

}


/* =========================================================
   11. BACK TO TOP
   ========================================================= */

function initializeBackToTop() {

    const backToTop = document.querySelector(
        "#backToTop, .back-to-top"
    );

    if (!backToTop) {
        return;
    }

    function updateVisibility() {

        if (window.scrollY > 400) {

            backToTop.classList.add("visible");

            backToTop.setAttribute("aria-hidden", "false");

        } else {

            backToTop.classList.remove("visible");

            backToTop.setAttribute("aria-hidden", "true");

        }

    }

    window.addEventListener("scroll", updateVisibility, {
        passive: true
    });

    backToTop.addEventListener("click", function (event) {

        event.preventDefault();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reducedMotion ? "auto" : "smooth"

        });

    });

    updateVisibility();

}


/* =========================================================
   12. EXTERNAL LINK SECURITY
   ========================================================= */

function initializeExternalLinks() {

    const links = document.querySelectorAll(
        'a[target="_blank"]'
    );

    links.forEach(function (link) {

        const relValues = new Set(
            (link.getAttribute("rel") || "")
                .split(/\s+/)
                .filter(Boolean)
        );

        relValues.add("noopener");
        relValues.add("noreferrer");

        link.setAttribute(
            "rel",
            Array.from(relValues).join(" ")
        );

    });

}


/* =========================================================
   13. PAGE VISIBILITY
   ========================================================= */

document.addEventListener("visibilitychange", function () {

    if (document.hidden) {
        document.body.classList.add("page-hidden");
    } else {
        document.body.classList.remove("page-hidden");
    }

});
