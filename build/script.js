const APP_URL = "https://agrotrack-web.vercel.app";
const CONTACT_URL = "https://wa.me/2348153244763?text=Hello%2C%20I%27d%20like%20early%20access%20to%20AgroTrack";
const APP_LIVE = false; // set to true once SMS login works

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-app-link]").forEach((el) => {
        el.setAttribute("href", APP_LIVE ? APP_URL : CONTACT_URL);
        el.setAttribute("rel", "noopener");
        if (!APP_LIVE) {
            el.setAttribute("target", "_blank");
            const label = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
            if (label) label.textContent = "Get early access";
        }
    });

    // 2. Footer year
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    // 3. Header shadow once the page is scrolled
    const header = document.querySelector(".site-header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // 4. Mobile menu
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");

    const setMenu = (open) => {
        links.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => {
        setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setMenu(false);
    });

    // 5. Scroll-reveal animation
    const revealEls = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
        revealEls.forEach((el, i) => {
            el.style.transitionDelay = `${(i % 4) * 70}ms`;
            observer.observe(el);
        });
    } else {
        revealEls.forEach((el) => el.classList.add("visible"));
    }
});
