/* ==========================
   TYPING ANIMATION
========================== */

const words = [
    "Frontend Developer",
    "Full Stack Developer",
    "Web Designer",
    "UI / UX Designer",
    "React Developer",
    "Freelancer",
    "Content Creator",
    "Tech Enthusiast"
];

let i = 0;
let j = 0;
let deleting = false;

function typeEffect() {

    const typingElement = document.querySelector(".typing");

    if (!typingElement) {
        return;
    }

    const current = words[i];

    typingElement.textContent =
        current.substring(0, j);

    if (!deleting) {

        j++;

        if (j > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        j--;

        if (j === 0) {

            deleting = false;

            i = (i + 1) % words.length;
        }
    }

    setTimeout(
        typeEffect,
        deleting ? 60 : 120
    );
}

typeEffect();


/* ==========================
   SCROLL REVEAL ANIMATION
========================== */

function revealOnScroll() {

    const reveals =
        document.querySelectorAll(".reveal");

    reveals.forEach((element) => {

        const top =
            element.getBoundingClientRect().top;

        const visible =
            window.innerHeight - 100;

        if (top < visible) {

            element.classList.add("active");

        }

    });
}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


/* ==========================
   ACTIVE NAVIGATION
========================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll("nav a");

function updateNavigation() {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });
}

window.addEventListener(
    "scroll",
    updateNavigation
);

updateNavigation();


/* ==========================
   CONTACT FORM
========================== */

const form =
    document.querySelector("form");

if (form) {

    form.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            alert(
                "Thank you for contacting me! I will get back to you soon."
            );

            form.reset();

        }
    );

}


/* ==========================
   SKILL ANIMATION
========================== */

const skills =
    document.querySelector("#skills");

let skillsAnimated = false;

function animateSkills() {

    if (!skills || skillsAnimated) {
        return;
    }

    const top =
        skills.getBoundingClientRect().top;

    if (
        top <
        window.innerHeight - 100
    ) {

        skillsAnimated = true;

        document
            .querySelectorAll(".progress")
            .forEach((bar) => {

                bar.style.animationPlayState =
                    "running";

            });
    }
}

window.addEventListener(
    "scroll",
    animateSkills
);

animateSkills();