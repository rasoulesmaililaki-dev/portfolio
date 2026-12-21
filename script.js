
/* =====================================================
   RASOUL ESMAILI | PREMIUM PORTFOLIO
   MOUSE GLOW • CINEMATIC INTRO • M INTERACTION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* ==============================================
       01. MOUSE FOLLOWING PURPLE GLOW
    ============================================== */

    const cursorGlow = document.querySelector(".cursor-glow");

    if (
        cursorGlow &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {

        let mouseX = -500;
        let mouseY = -500;

        let glowX = -500;
        let glowY = -500;

        document.addEventListener("mousemove", (event) => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorGlow.style.opacity = "1";

        });

        document.addEventListener("mouseleave", () => {
            cursorGlow.style.opacity = "0";
        });

        document.addEventListener("mouseenter", () => {
            cursorGlow.style.opacity = "1";
        });

        function animateGlow() {

            glowX += (mouseX - glowX) * 0.12;
            glowY += (mouseY - glowY) * 0.12;

            cursorGlow.style.transform =
                `translate3d(${glowX - 150}px, ${glowY - 150}px, 0)`;

            requestAnimationFrame(animateGlow);
        }

        animateGlow();

    }


    /* ==============================================
       02. CINEMATIC INTRO ANIMATION
    ============================================== */

    const intro = document.getElementById("portfolio-intro");

    if (intro) {

        document.body.classList.add("intro-active");

        // زمان نمایش صفحه شروع
        setTimeout(() => {

            intro.classList.add("intro-hidden");

            document.body.classList.remove("intro-active");

            // حذف کامل صفحه شروع
            setTimeout(() => {

                intro.remove();

            }, 1000);

        }, 3000);

    }


    /* ==============================================
       03. SPECIAL M SECTION INTERACTION
    ============================================== */

    const commitment = document.querySelector(".commitment");

    const heart = document.querySelector(".heart");

    const initial = document.querySelector(".initial");

    if (commitment) {

        commitment.addEventListener("mouseenter", () => {

            commitment.classList.add("m-active");

        });

        commitment.addEventListener("mouseleave", () => {

            commitment.classList.remove("m-active");

        });

    }


    /* ==============================================
       04. SMOOTH SECTION NAVIGATION
    ============================================== */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* ==============================================
       05. PROFILE IMAGE FALLBACK
    ============================================== */

    const profilePhoto = document.querySelector(".profile-photo");

    if (profilePhoto) {

        profilePhoto.addEventListener("error", () => {

            console.warn("Profile image could not be loaded.");

        });

    }


    /* ==============================================
       06. PAGE LOADED
    ============================================== */

    document.body.classList.add("page-loaded");

});
