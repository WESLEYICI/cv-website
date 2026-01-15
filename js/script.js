// ===============================
// PREMIUM CV WEBSITE JAVASCRIPT
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       SMOOTH SCROLL FOR NAVIGATION
    =============================== */
    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href"))
                ?.scrollIntoView({ behavior: "smooth" });
        });
    });

    /* ===============================
       SCROLL ANIMATION (FADE & SLIDE)
    =============================== */
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll(".card").forEach(card => {
        card.classList.add("hidden");
        observer.observe(card);
    });

    /* ===============================
       TYPING EFFECT (PROFESSIONAL)
    =============================== */
    const typingElement = document.getElementById("typing-text");
    if (typingElement) {
        const texts = [
            "Linux System Administrator",
            "Web Developer",
            "Server Engineer",
            "OpenEuler Enthusiast"
        ];

        let textIndex = 0;
        let charIndex = 0;
        let deleting = false;

        const typeEffect = () => {
            const currentText = texts[textIndex];
            if (!deleting) {
                typingElement.textContent =
                    currentText.substring(0, charIndex++);
                if (charIndex > currentText.length) {
                    deleting = true;
                    setTimeout(() => {}, 1200);
                }
            } else {
                typingElement.textContent =
                    currentText.substring(0, charIndex--);
                if (charIndex === 0) {
                    deleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                }
            }
            setTimeout(typeEffect, deleting ? 60 : 120);
        };
        typeEffect();
    }

    /* ===============================
       ACTIVE NAVIGATION HIGHLIGHT
    =============================== */
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    /* ===============================
       SCROLL TO TOP BUTTON
    =============================== */
    const scrollBtn = document.createElement("button");
    scrollBtn.innerHTML = "↑";
    scrollBtn.style.position = "fixed";
    scrollBtn.style.bottom = "30px";
    scrollBtn.style.right = "30px";
    scrollBtn.style.padding = "12px 16px";
    scrollBtn.style.borderRadius = "50%";
    scrollBtn.style.border = "none";
    scrollBtn.style.fontSize = "18px";
    scrollBtn.style.cursor = "pointer";
    scrollBtn.style.background = "#00e6e6";
    scrollBtn.style.color = "#000";
    scrollBtn.style.display = "none";
    scrollBtn.style.zIndex = "999";

    document.body.appendChild(scrollBtn);

    window.addEventListener("scroll", () => {
        scrollBtn.style.display = window.scrollY > 400 ? "block" : "none";
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* ===============================
       PARALLAX HEADER EFFECT
    =============================== */
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (header) {
            header.style.backgroundPositionY = `${window.scrollY * 0.3}px`;
        }
    });

});
