// =====================================================
// PORTFOLIO SCRIPT.JS
// =====================================================

console.log("JavaScript Connected Successfully!");


// =====================================================
// PROJECT DATA
// =====================================================

const projects = [

    {
        title: "Personal Portfolio Website",
        icon: "💻",
        description:
            "A responsive personal portfolio website developed to showcase my profile, technical skills, projects and contact information.",
        technologies:
            "HTML, CSS, JavaScript",
        details:
            "This portfolio website provides a professional online presence and demonstrates responsive web design, smooth navigation, animations and interactive components."
    },

    {
        title: "Bone Fracture Recovery Monitoring System",
        icon: "🦴",
        description:
            "An IoT-based healthcare project designed to monitor bone fracture recovery using sensors, Arduino and GSM technology.",
        technologies:
            "Arduino, IoT, Sensors, GSM",
        details:
            "The system collects relevant sensor data and provides monitoring capabilities to help track the recovery process. IoT communication is used to transmit information."
    },

    {
        title: "AI Intelligent Hydroponic Greenhouse",
        icon: "🌱",
        description:
            "A smart greenhouse system that combines AI, IoT sensors and automation to improve crop growth and resource management.",
        technologies:
            "Python, AI, IoT, Sensors, Automation",
        details:
            "The project monitors greenhouse conditions and uses intelligent automation to maintain suitable environmental conditions for efficient crop growth."
    },

    {
        title: "BhoomiDhristi - AI-Based Smart Agriculture Platform",
        icon: "🌳",
        description:
            "An AI-powered agriculture platform using image analysis and agricultural datasets to provide soil insights and recommendations.",
        technologies:
            "Python, Machine Learning, AI, Image Processing",
        details:
            "The platform analyzes soil-related information and provides recommendations through an intelligent recommendation engine. It also includes e-commerce integration for agricultural needs."
    },

    {
        title: "Social Media Sentiment Analysis",
        icon: "👥",
        description:
            "An event-driven automation system that performs real-time social media sentiment analysis using NLP.",
        technologies:
            "n8n, NLP, Ollama, Python, Automation",
        details:
            "The system processes incoming information, performs sentiment analysis using an NLP model and generates alerts based on the detected sentiment."
    }

];


// =====================================================
// RENDER PROJECTS
// =====================================================

function renderProjects() {

    const projectsSection = document.getElementById("projects");

    if (!projectsSection) {

        console.error("ERROR: #projects section not found!");

        return;
    }


    let container =
        projectsSection.querySelector(".projects-container");


    // If container doesn't exist, create it
    if (!container) {

        container = document.createElement("div");

        container.className = "projects-container";

        projectsSection.appendChild(container);
    }


    // Clear old content
    container.innerHTML = "";


    // Create project cards
    projects.forEach((project, index) => {

        const card = document.createElement("div");

        card.className = "project-card";


        card.innerHTML = `

            <div class="project-image">

                <span style="
                    font-size:42px;
                    line-height:1;
                ">
                    ${project.icon}
                </span>

            </div>


            <h3>
                ${project.title}
            </h3>


            <p>
                ${project.description}
            </p>


            <p class="project-tech">
                <strong>Technologies:</strong>
                ${project.technologies}
            </p>


            <div class="project-buttons">

                <button
                    class="project-btn"
                    data-index="${index}">
                    View Project
                </button>

            </div>

        `;


        container.appendChild(card);

    });


    console.log(
        "Projects rendered successfully:",
        projects.length
    );


    // Add button events
    document
        .querySelectorAll(".project-btn")
        .forEach(button => {

            button.addEventListener("click", function () {

                const index =
                    Number(this.getAttribute("data-index"));

                openProject(projects[index]);

            });

        });

}


// =====================================================
// OPEN PROJECT IN NEW TAB
// =====================================================

function openProject(project) {

    if (!project) {

        console.error("Project not found!");

        return;
    }


    const projectPage = `

<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport"
content="width=device-width, initial-scale=1.0">

<title>${project.title}</title>


<style>

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {

    min-height: 100vh;

    font-family: Arial, sans-serif;

    background:
    linear-gradient(
        135deg,
        #0f172a,
        #1e293b,
        #020617
    );

    color: white;

    display: flex;

    justify-content: center;

    align-items: center;

    padding: 30px;

}


.project-container {

    width: 100%;

    max-width: 1000px;

    min-height: 80vh;

    padding: 60px;

    background: rgba(255,255,255,0.08);

    backdrop-filter: blur(15px);

    border: 1px solid rgba(255,255,255,0.15);

    border-radius: 25px;

    text-align: center;

    box-shadow:
        0 20px 60px rgba(0,0,0,0.5);

    display: flex;

    flex-direction: column;

    justify-content: center;

}


.icon {

    font-size: 80px;

    margin-bottom: 25px;

}


h1 {

    color: #38bdf8;

    font-size: clamp(30px,5vw,50px);

    margin-bottom: 25px;

}


h2 {

    color: #38bdf8;

    margin-top: 30px;

    margin-bottom: 15px;

}


p {

    color: #cbd5e1;

    font-size: 18px;

    line-height: 1.8;

}


.technologies {

    color: white;

}


.back-btn {

    display: inline-block;

    margin: 35px auto 0;

    padding: 14px 32px;

    background: #38bdf8;

    color: white;

    text-decoration: none;

    border-radius: 30px;

    font-weight: bold;

}


.back-btn:hover {

    background: #0284c7;

}


@media(max-width:600px) {

    body {
        padding: 15px;
    }

    .project-container {
        padding: 35px 20px;
        min-height: 90vh;
    }

    p {
        font-size: 16px;
    }

}

</style>

</head>


<body>


<div class="project-container">


    <div class="icon">
        ${project.icon}
    </div>


    <h1>
        ${project.title}
    </h1>


    <p>
        ${project.description}
    </p>


    <h2>
        Technologies Used
    </h2>


    <p class="technologies">
        ${project.technologies}
    </p>


    <h2>
        Project Details
    </h2>


    <p>
        ${project.details}
    </p>


    <a
        href="javascript:window.close()"
        class="back-btn">

        Close Project

    </a>


</div>


</body>

</html>

    `;


    const newTab = window.open(
        "",
        "_blank"
    );


    if (!newTab) {

        alert(
            "Please allow pop-ups for this website."
        );

        return;
    }


    newTab.document.open();

    newTab.document.write(projectPage);

    newTab.document.close();

}


// =====================================================
// TYPING EFFECT
// =====================================================

const typing =
    document.getElementById("typing");


if (typing) {

    const words = [

        "Aspiring Full Stack Developer",
        "ECE Student",
        "Python Enthusiast"

    ];


    let wordIndex = 0;

    let letterIndex = 0;

    let deleting = false;


    function typeEffect() {

        const current =
            words[wordIndex];


        if (!deleting) {

            typing.textContent =
                current.substring(
                    0,
                    letterIndex
                );

            letterIndex++;


            if (
                letterIndex >
                current.length
            ) {

                deleting = true;

                setTimeout(
                    typeEffect,
                    1200
                );

                return;
            }

        }

        else {

            typing.textContent =
                current.substring(
                    0,
                    letterIndex
                );

            letterIndex--;


            if (letterIndex < 0) {

                deleting = false;

                wordIndex =
                    (wordIndex + 1)
                    % words.length;

            }

        }


        setTimeout(

            typeEffect,

            deleting
                ? 50
                : 100

        );

    }


    typeEffect();

}


// =====================================================
// SMOOTH NAVIGATION
// =====================================================

document
    .querySelectorAll(
        '.nav-links a[href^="#"]'
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            function(e) {

                e.preventDefault();


                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );


                if (target) {

                    target.scrollIntoView({

                        behavior: "smooth"

                    });

                }

            }
        );

    });


// =====================================================
// CONTACT BUTTON
// =====================================================

const contactBtn =
    document.querySelector(
        ".btn-secondary"
    );


if (contactBtn) {

    contactBtn.addEventListener(
        "click",
        function() {

            const contact =
                document.getElementById(
                    "contact"
                );


            if (contact) {

                contact.scrollIntoView({

                    behavior: "smooth"

                });

            }

        }
    );

}


// =====================================================
// NAVBAR SHADOW
// =====================================================

window.addEventListener(
    "scroll",
    function() {

        const navbar =
            document.getElementById(
                "navbar"
            );


        if (!navbar) return;


        if (window.scrollY > 50) {

            navbar.classList.add(
                "nav-shadow"
            );

        }

        else {

            navbar.classList.remove(
                "nav-shadow"
            );

        }

    }
);


// =====================================================
// SCROLL TO TOP
// =====================================================

const topBtn =
    document.createElement("button");


topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(
    topBtn
);


window.addEventListener(
    "scroll",
    function() {

        if (window.scrollY > 300) {

            topBtn.style.display =
                "block";

        }

        else {

            topBtn.style.display =
                "none";

        }

    }
);


topBtn.addEventListener(
    "click",
    function() {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


// =====================================================
// ACTIVE NAVIGATION
// =====================================================

const sections =
    document.querySelectorAll(
        "section"
    );


const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


window.addEventListener(
    "scroll",
    function() {

        let current = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;


            if (
                window.scrollY >=
                sectionTop
            ) {

                current =
                    section.id;

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            if (
                link.getAttribute(
                    "href"
                ) === "#" + current
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);


// =====================================================
// SCROLL REVEAL
// =====================================================

const revealElements =
    document.querySelectorAll(
        "#about, #skills, #projects, #contact, .skill-card, .project-card"
    );


const observer =
    new IntersectionObserver(

        function(entries) {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: 0.05
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});


// =====================================================
// PAGE LOAD
// =====================================================

window.addEventListener(
    "DOMContentLoaded",
    function() {

        // MOST IMPORTANT LINE
        renderProjects();


        // Make sure projects are visible
        const projectsSection =
            document.getElementById(
                "projects"
            );


        if (projectsSection) {

            projectsSection.style.display =
                "block";

            projectsSection.style.visibility =
                "visible";

            projectsSection.style.opacity =
                "1";

        }


        console.log(
            "Skills and Projects are visible"
        );

    }
);


// =====================================================
// EXTRA SAFETY
// =====================================================

setTimeout(
    function() {

        renderProjects();

    },
    300
);


console.log(
    "Portfolio loaded successfully."
);



