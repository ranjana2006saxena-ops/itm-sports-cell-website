
/* =========================================
   ITM SPORTS CELL
   COMMON JAVASCRIPT FILE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       1. MOBILE NAVIGATION
    ========================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });


        // Close navigation after selecting a link

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    /* =========================================
       2. CINEMATIC INTRO ELEMENTS
    ========================================= */

    const intro = document.getElementById("sportsIntro");
    const introLogo = document.getElementById("introLogo");
    const navbarLogo = document.querySelector(".navbar .logo img");
    const skipBtn = document.getElementById("skipIntro");

    let introFinished = false;


    /* =========================================
       3. FINISH CINEMATIC INTRO
    ========================================= */

    function finishIntro() {

        // Prevent the animation from running twice

        if (introFinished) return;

        introFinished = true;

        // If intro elements are missing, simply continue

        if (!intro || !introLogo || !navbarLogo) {

            if (intro) {
                intro.remove();
            }

            document.body.style.overflow = "";

            return;

        }


        // Get the starting and ending logo positions

        const startPosition = introLogo.getBoundingClientRect();
        const endPosition = navbarLogo.getBoundingClientRect();


        // Create a separate moving logo

        const movingLogo = document.createElement("img");

        movingLogo.src = introLogo.src;
        movingLogo.alt = "ITM Sports Cell Logo";
        movingLogo.className = "moving-intro-logo";


        // Set the initial position of the moving logo

        Object.assign(movingLogo.style, {

            position: "fixed",

            left: startPosition.left + "px",

            top: startPosition.top + "px",

            width: startPosition.width + "px",

            height: startPosition.height + "px",

            margin: "0",

            transition: "none"

        });


        // Add moving logo to the document

        document.body.appendChild(movingLogo);


        // Hide original logos during the transition

        introLogo.style.opacity = "0";

        navbarLogo.style.opacity = "0";


        // Start the stadium background exit

        intro.classList.add("intro-exit");


        // Allow the browser to render before moving the logo

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                movingLogo.style.transition = `
                    left 1.2s cubic-bezier(.65,0,.25,1),
                    top 1.2s cubic-bezier(.65,0,.25,1),
                    width 1.2s cubic-bezier(.65,0,.25,1),
                    height 1.2s cubic-bezier(.65,0,.25,1)
                `;


                // Move the logo towards the navbar

                movingLogo.style.left = endPosition.left + "px";

                movingLogo.style.top = endPosition.top + "px";

                movingLogo.style.width = endPosition.width + "px";

                movingLogo.style.height = endPosition.height + "px";

            });

        });


        /* =========================================
           4. REMOVE INTRO AFTER TRANSITION
        ========================================= */

        setTimeout(() => {

            // Show the original navbar logo

            navbarLogo.style.opacity = "1";


            // Remove the moving logo

            movingLogo.remove();


            // Remove the intro overlay

            intro.remove();


            // Restore page scrolling

            document.body.style.overflow = "";

        }, 1350);

    }


    /* =========================================
       5. SKIP INTRO BUTTON
    ========================================= */

    if (skipBtn) {

        skipBtn.addEventListener("click", finishIntro);

    }


    /* =========================================
       6. AUTOMATIC INTRO EXIT
    ========================================= */

 /* =========================================
   6. START CINEMATIC INTRO
========================================= */
/* =========================================
   6. AUTOMATIC INTRO EXIT
========================================= */

if (intro && introLogo && navbarLogo) {

    document.body.style.overflow = "hidden";

    setTimeout(finishIntro, 5000);

}
    /* =========================================
       7. SCROLL REVEAL ANIMATION
    ========================================= */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        // Fallback for browsers without IntersectionObserver

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }

});
