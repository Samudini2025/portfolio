/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");


if (menuToggle && navMenu) {


    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("open");

    });


    document.querySelectorAll("#navMenu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");

        });

    });

}



/* =====================================================
   ACTIVE NAVIGATION SECTION
===================================================== */

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(
    "#navMenu a:not(.cv-btn)"
);


window.addEventListener("scroll", () => {


    let current = "home";


    sections.forEach(section => {


        const sectionTop =
            section.offsetTop - 130;


        if (window.scrollY >= sectionTop) {

            current = section.id;

        }

    });


    navLinks.forEach(link => {


        link.classList.toggle(

            "active",

            link.getAttribute("href") === `#${current}`

        );

    });

});



/* =====================================================
   REVEAL ANIMATION
===================================================== */

const observer = new IntersectionObserver(

    (entries) => {


        entries.forEach(entry => {


            if (entry.isIntersecting) {


                entry.target.classList.add("show");


                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


document
    .querySelectorAll(".reveal")
    .forEach(element => {

        observer.observe(element);

    });



/* =====================================================
   SKILLS / EDUCATION BUTTONS
===================================================== */

const skillsBtn =
    document.getElementById("skillsBtn");


const educationBtn =
    document.getElementById("educationBtn");


const skillsContent =
    document.getElementById("skillsContent");


const educationContent =
    document.getElementById("educationContent");



/* =====================================================
   SHOW SKILLS
===================================================== */

if (
    skillsBtn &&
    educationBtn &&
    skillsContent &&
    educationContent
) {


    skillsBtn.addEventListener("click", () => {


        /* Active button */

        skillsBtn.classList.add("active");

        educationBtn.classList.remove("active");


        /* Content */

        skillsContent.classList.add("active");

        educationContent.classList.remove("active");

    });



    /* =================================================
       SHOW EDUCATION
    ================================================== */

    educationBtn.addEventListener("click", () => {


        /* Active button */

        educationBtn.classList.add("active");

        skillsBtn.classList.remove("active");


        /* Content */

        educationContent.classList.add("active");

        skillsContent.classList.remove("active");

    });

}



/* =====================================================
   CONTACT FORM
===================================================== */

const form =
    document.getElementById("contactForm");


const formMessage =
    document.getElementById("formMessage");


if (form && formMessage) {


    form.addEventListener("submit", (event) => {


        event.preventDefault();


        formMessage.textContent =
            "Thank you! Your message is ready to be sent.";


        form.reset();

    });

}