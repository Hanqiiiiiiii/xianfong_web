
// ========================================
// 1. NAVIGATION BAR BACKGROUND
// ========================================

const navbar = document.querySelector(".navbar");

function updateNavbar() {

    if (window.scrollY > 40) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


// ========================================
// 2. MOBILE NAVIGATION MENU
// ========================================

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");

menu.addEventListener("click", function () {

    const isOpen = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(isOpen));

});


// ========================================
// 3. CLOSE MOBILE MENU AFTER CLICKING LINK
// ========================================

function closeMenu() {

    nav.classList.remove("open");

    menu.setAttribute("aria-expanded", "false");

}

nav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", closeMenu);

});


/* ========================================
   SERVICES SCROLL REVEAL ANIMATION
======================================== */

const serviceCards = document.querySelectorAll(".service-card");

if ("IntersectionObserver" in window) {

    const serviceObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    // Only animate once
                    serviceObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    serviceCards.forEach((card) => {

        card.classList.add("reveal-ready");

        serviceObserver.observe(card);

    });

}


/* ========================================
   MACHINE FACILITIES IMAGE SLIDERS
======================================== */

document.querySelectorAll(".machine-card").forEach((card) => {

    const slider = card.querySelector(".machine-slider");

    const track = card.querySelector(".machine-track");

    const images = track.querySelectorAll("img");

    const totalImages = images.length;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let currentIndex = 0;

    let autoSlide;

    let isHovered = false;

    let isFocused = false;

    let isVisible = true;


    /* ====================================
       Skip Slider If Only One Image
    ==================================== */

    if (totalImages <= 1) {

        return;

    }


    /* ====================================
       Create Left Arrow
    ==================================== */

    const prevButton = document.createElement("button");

    prevButton.type = "button";

    prevButton.className = "machine-arrow machine-prev";

    prevButton.innerHTML = "&#10094;";

    prevButton.setAttribute("aria-label", "Previous image");

    slider.appendChild(prevButton);


    /* ====================================
       Create Right Arrow
    ==================================== */

    const nextButton = document.createElement("button");

    nextButton.type = "button";

    nextButton.className = "machine-arrow machine-next";

    nextButton.innerHTML = "&#10095;";

    nextButton.setAttribute("aria-label", "Next image");

    slider.appendChild(nextButton);


    /* ====================================
       Create Indicator Dots
    ==================================== */

    const dotsContainer = document.createElement("div");

    dotsContainer.className = "machine-dots";

    slider.appendChild(dotsContainer);

    const dots = [];


    images.forEach((image, index) => {

        const dot = document.createElement("button");

        dot.type = "button";

        dot.className = "machine-dot";

        dot.setAttribute(
            "aria-label",
            `Show image ${index + 1}`
        );

        if (index === 0) {

            dot.classList.add("active");

        }

        dot.addEventListener("click", () => {

            showImage(index);

            startAutoSlide();

        });

        dotsContainer.appendChild(dot);

        dots.push(dot);

    });


    /* ====================================
       Display Selected Image
    ==================================== */

    function showImage(index) {

        if (index >= totalImages) {

            currentIndex = 0;

        } else if (index < 0) {

            currentIndex = totalImages - 1;

        } else {

            currentIndex = index;

        }


        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;


        /* Update Indicator Dots */

        dots.forEach((dot, dotIndex) => {

            const active = dotIndex === currentIndex;

            dot.classList.toggle("active", active);

            dot.setAttribute("aria-pressed", active);

        });

    }


    /* ====================================
       Next Image
    ==================================== */

    function nextImage() {

        showImage(currentIndex + 1);

    }


    /* ====================================
       Previous Image
    ==================================== */

    function previousImage() {

        showImage(currentIndex - 1);

    }


    /* ====================================
       Start Automatic Sliding
    ==================================== */

    function startAutoSlide() {

        stopAutoSlide();

        if (
            isHovered ||
            isFocused ||
            !isVisible ||
            document.hidden ||
            reduceMotion.matches
        ) {

            return;

        }

        autoSlide = setInterval(nextImage, 4000);

    }


    /* ====================================
       Stop Automatic Sliding
    ==================================== */

    function stopAutoSlide() {

        clearInterval(autoSlide);

    }


    /* ====================================
       Left Arrow Click
    ==================================== */

    prevButton.addEventListener("click", () => {

        previousImage();

        startAutoSlide();

    });


    /* ====================================
       Right Arrow Click
    ==================================== */

    nextButton.addEventListener("click", () => {

        nextImage();

        startAutoSlide();

    });


    /* ====================================
       Pause When User Hovers
    ==================================== */

    card.addEventListener("mouseenter", () => {

        isHovered = true;

        stopAutoSlide();

    });


    /* ====================================
       Resume When Mouse Leaves
    ==================================== */

    card.addEventListener("mouseleave", () => {

        isHovered = false;

        startAutoSlide();

    });


    /* Pause During Keyboard Navigation */

    card.addEventListener("focusin", () => {

        isFocused = true;

        stopAutoSlide();

    });


    card.addEventListener("focusout", (event) => {

        if (!card.contains(event.relatedTarget)) {

            isFocused = false;

            startAutoSlide();

        }

    });


    /* ====================================
       Only Slide When Visible On Screen
    ==================================== */

    if ("IntersectionObserver" in window) {

        isVisible = false;

        const sliderObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    isVisible = entry.isIntersecting;

                    if (isVisible) {

                        startAutoSlide();

                    } else {

                        stopAutoSlide();

                    }

                });

            },

            {
                threshold: 0.1
            }
        );

        sliderObserver.observe(card);

    }


    /* Pause When Browser Tab Is Hidden */

    document.addEventListener(
        "visibilitychange",
        startAutoSlide
    );


    /* Initialize Image Slider */

    showImage(0);

    startAutoSlide();

});

/* =========================================
   AUTOMATIC COPYRIGHT YEAR
========================================= */

const copyrightYear = document.getElementById("copyright-year");

if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}