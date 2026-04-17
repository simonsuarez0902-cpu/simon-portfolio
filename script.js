
let links = document.querySelectorAll('a[href^="#"]');

links.forEach(function(link) {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        let target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});



let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function() {
    let current = "";

    sections.forEach(function(section) {
        let sectionTop = section.offsetTop;
        let sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(function(link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});



let form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Message sent!");
        form.reset();
    });
}



let allSections = document.querySelectorAll("section");

window.addEventListener("scroll", function() {
    allSections.forEach(function(sec) {
        let windowHeight = window.innerHeight;
        let revealPoint = 100;

        if (sec.getBoundingClientRect().top < windowHeight - revealPoint) {
            sec.classList.add("show");
        }
    });
});

let toggleBtn = document.getElementById("theme-toggle");

if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            this.textContent = "☀️";
        } else {
            this.textContent = "🌙";
        }
    });
}