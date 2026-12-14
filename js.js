// BURGERMENU

// Jeg finder burgermenu-knappen og navigationen
const navbarToggle = document.querySelector(".navbar__toggle");
const navbarNav = document.querySelector(".navbar__nav");

// Jeg åbner og lukker menuen ved klik
navbarToggle.addEventListener("click", () => {

    const isOpen = navbarNav.classList.toggle("is-open");

    // Jeg opdaterer knapens tilstand
    navbarToggle.setAttribute("aria-expanded", isOpen);

    // Jeg ændrer knapens beskrivelse
    navbarToggle.setAttribute(
        "aria-label",
        isOpen ? "Luk menu" : "Åbn menu"
    );

});

// Jeg lukker menuen, når brugeren vælger et link
navbarNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        navbarNav.classList.remove("is-open");
        navbarToggle.setAttribute("aria-expanded", "false");
        navbarToggle.setAttribute("aria-label", "Åbn menu");
    });

});