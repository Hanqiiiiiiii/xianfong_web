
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
