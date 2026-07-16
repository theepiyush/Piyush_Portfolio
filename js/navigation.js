// =========================
// Mobile Navigation
// =========================

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");

});

// Close menu after clicking a link

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        hamburger.classList.remove("active");
        navMenu.classList.remove("active");

    });

});
/* ==========================
   ACTIVE NAVBAR
========================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

/* ===============================
   REVEAL ANIMATION
================================ */

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } else {
            entry.target.classList.remove("active");
        }

    });

}, {
    threshold: 0.2
});

revealItems.forEach((item) => {
    revealObserver.observe(item);
});

/* ==========================
   TYPING ANIMATION
========================== */

const typingText = document.getElementById("typing-text");

const roles = [
    "Full Stack Java Developer",
    "Spring Boot Developer",
    "Java Developer",
    "Frontend Developer",
    "Backend Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typingText.textContent = currentRole.substring(0, charIndex++);
        
        if (charIndex > currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent = currentRole.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

            charIndex = 0;

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();
/* ==========================
   STATS COUNTER
========================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = +counter.dataset.target;

        let current = 0;

        const increment = Math.ceil(target / 80);

        const updateCounter = () => {

            current += increment;

            if (current >= target) {

                counter.innerText = target + (target !== 1 && target !== 2027 ? "+" : "");

            } else {

                counter.innerText = current;

                requestAnimationFrame(updateCounter);

            }

        };

        updateCounter();

        counterObserver.unobserve(counter);

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/*==========================
    Toast Notification
==========================*/

const toast = document.getElementById("toast");

function showToast(message, type) {

    toast.textContent = message;

    toast.className = "toast show " + type;

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}
/* ==========================
   EMAILJS CONTACT FORM
========================== */

const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.innerText = "Sending...";

    emailjs.sendForm(
        "service_uzvwsei",
        "template_mren6ej",
        this
    )
    .then(() => {

        showToast("Message Sent Successfully!", "success");

        contactForm.reset();

        submitBtn.disabled = false;
        submitBtn.innerText = "Send Message";

    })
    .catch((error) => {

        console.error(error);

        showToast("Failed to Send Message!", "error");

        submitBtn.disabled = false;
        submitBtn.innerText = "Send Message";

    });

});

/*==========================
    SKILL PROGRESS ANIMATION
==========================*/

const skillSection = document.querySelector("#skills");
const progressBars = document.querySelectorAll(".progress");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            progressBars.forEach(bar => {

                bar.classList.add("animate");

            });

        }

    });

}, {

    threshold: 0.4

});

skillObserver.observe(skillSection);