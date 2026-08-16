const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

const button = document.querySelector(".btn");

button.addEventListener("click", () => {
    document.querySelector("#menu").scrollIntoView({
        behavior: "smooth"
    });
});

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#ffffff";
    } else {
        header.style.background = "rgba(255, 255, 255, 0.95)";
    }
});