
// =================================
// PORTFOLIO JAVASCRIPT
// =================================

// Display a message when the website loads
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Cristituto's IT Portfolio!");

});

// =================================
// CURRENT YEAR IN FOOTER
// =================================

const footer = document.querySelector("footer p");

if (footer) {
    const currentYear = new Date().getFullYear();

    footer.innerHTML =
        `&copy; ${currentYear} Cristituto M. Tano Jr. All Rights Reserved.`;
}

// =================================
// NAVIGATION LINK CLICK EFFECT
// =================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        console.log("Navigating to: " + link.textContent);

    });

});
