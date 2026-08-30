import "./style.css";
import { Application } from "@splinetool/runtime";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// =========================================================
// SPLINE
// =========================================================

const canvas = document.getElementById("canvas3d");

let splineApp = null;

if (canvas) {
    splineApp = new Application(canvas);

    splineApp
        .load(
            "https://prod.spline.design/Qvje1uIAqu41wXyv/scene.splinecode"
        )
        .then(() => {
            console.log("✅ Spline loaded successfully");

            // Keep Spline interactive
            canvas.style.pointerEvents = "auto";
        })
        .catch((error) => {
            console.error("❌ Spline loading error:", error);
        });
}

// =========================================================
// CUSTOM CURSOR
// =========================================================

const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");

if (cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener(
        "mousemove",
        (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;

            gsap.set(cursorDot, {
                x: mouseX,
                y: mouseY
            });
        },
        { passive: true }
    );

    function animateCursor() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;

        gsap.set(cursorRing, {
            x: ringX,
            y: ringY
        });

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.addEventListener("mouseleave", () => {
        gsap.to([cursorDot, cursorRing], {
            opacity: 0,
            duration: 0.2
        });
    });

    document.addEventListener("mouseenter", () => {
        gsap.to([cursorDot, cursorRing], {
            opacity: 1,
            duration: 0.2
        });
    });

    const interactiveElements = document.querySelectorAll(
        "a, button, [role='button'], input, textarea, select"
    );

    interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
            gsap.to(cursorRing, {
                width: 46,
                height: 46,
                borderColor: "#ffffff",
                backgroundColor: "rgba(255, 255, 255, 0.15)",
                duration: 0.25,
                ease: "power2.out"
            });
        });

        element.addEventListener("mouseleave", () => {
            gsap.to(cursorRing, {
                width: 28,
                height: 28,
                borderColor: "#ffffff",
                backgroundColor: "transparent",
                duration: 0.25,
                ease: "power2.out"
            });
        });
    });
}

// =========================================================
// NAVBAR SCROLL
// =========================================================

const nav = document.getElementById("main-nav");

window.addEventListener(
    "scroll",
    () => {
        if (!nav) return;

        if (window.scrollY > 50) {
            nav.classList.add("nav-scrolled");
        } else {
            nav.classList.remove("nav-scrolled");
        }
    },
    { passive: true }
);

// =========================================================
// HERO REVEAL (entrance)
// =========================================================

gsap.to(".hero-content-wrapper .reveal-item", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.15,
    delay: 0.3
});

// =========================================================
// HERO SCROLL ANIMATION
// =========================================================

gsap.to(".hero-content-wrapper", {
    y: -150,
    opacity: 0,
    ease: "none",

    scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: 1
    }
});

// =========================================================
// HUD PARALLAX
// =========================================================

document.querySelectorAll(".hud-element").forEach((element) => {
    const speed = parseFloat(element.dataset.speed) || 1;

    gsap.to(element, {
        y: -100 * speed,
        ease: "none",

        scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });
});

// =========================================================
// SECTION REVEALS
// =========================================================

gsap.utils.toArray(".content-block").forEach((block) => {
    gsap.fromTo(
        block,
        {
            opacity: 0,
            y: 60,
            filter: "blur(10px)"
        },
        {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",

            scrollTrigger: {
                trigger: block,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// =========================================================
// SPLINE SCROLL PARALLAX
// =========================================================

gsap.to("#canvas3d", {
    y: -80,
    scale: 1.08,
    ease: "none",

    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
    }
});

// Dim the robot once the hero scrolls past so it stays an ambient
// presence instead of washing out the copy underneath.
gsap.to("#canvas3d", {
    opacity: 0.16,
    ease: "none",

    scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: 1
    }
});

// =========================================================
// REFRESH SCROLLTRIGGER
// =========================================================

window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});