/* =========================================
   3D BIRTHDAY SURPRISE
   From Ali Haider ❤️
========================================= */


/* =========================================
   BACKGROUND STAR FIELD
========================================= */

const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

let W = 0;
let H = 0;

let stars = [];

const STAR_COUNT = 180;


function createStars() {

    stars = [];

    for (let i = 0; i < STAR_COUNT; i++) {

        stars.push({

            x: Math.random() * W,

            y: Math.random() * H,

            r: Math.random() * 1.6 + 0.2,

            speed: Math.random() * 0.45 + 0.05,

            alpha: Math.random() * 0.7 + 0.2

        });

    }

}


/* Resize canvas */

function resizeCanvas() {

    W = canvas.width = window.innerWidth;

    H = canvas.height = window.innerHeight;

    createStars();

}


resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);


/* =========================================
   ANIMATED SPACE
========================================= */

function drawSpace() {

    ctx.clearRect(
        0,
        0,
        W,
        H
    );


    /* Purple glow */

    const glow =
        ctx.createRadialGradient(
            W * 0.5,
            H * 0.45,
            0,
            W * 0.5,
            H * 0.45,
            Math.max(W, H) * 0.75
        );


    glow.addColorStop(
        0,
        "rgba(124,58,237,.18)"
    );

    glow.addColorStop(
        0.45,
        "rgba(76,29,149,.08)"
    );

    glow.addColorStop(
        1,
        "rgba(0,0,0,0)"
    );


    ctx.fillStyle = glow;

    ctx.fillRect(
        0,
        0,
        W,
        H
    );


    /* Stars */

    stars.forEach(star => {

        star.y -= star.speed;


        if (star.y < -5) {

            star.y = H + 5;

            star.x =
                Math.random() * W;

        }


        const twinkle =
            star.alpha +
            Math.sin(Date.now() * 0.002 + star.x) * 0.15;


        ctx.globalAlpha =
            Math.max(
                0.1,
                Math.min(1, twinkle)
            );


        ctx.fillStyle = "#ffffff";


        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.r,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });


    ctx.globalAlpha = 1;


    requestAnimationFrame(
        drawSpace
    );

}


drawSpace();


/* =========================================
   SCENE SYSTEM
========================================= */

const scenes =
    Array.from(
        document.querySelectorAll(".scene")
    );


let currentScene =
    scenes.findIndex(
        scene =>
            scene.classList.contains("active")
    );


if (currentScene < 0) {
    currentScene = 0;
}


/* =========================================
   GO TO SCENE
========================================= */

function goToScene(id) {

    const nextScene =
        document.getElementById(id);


    if (!nextScene) {

        console.warn(
            "Scene not found:",
            id
        );

        return;

    }


    scenes.forEach(scene => {

        scene.classList.remove(
            "active"
        );

    });


    nextScene.classList.add(
        "active"
    );


    currentScene =
        scenes.indexOf(
            nextScene
        );


    /* Birthday screen */

    if (id === "birthday") {

        startBirthdayExperience();

    }


    /* Final screen */

    if (id === "final") {

        setTimeout(() => {

            launchConfetti(140);

        }, 500);

    }

}


/* =========================================
   BUTTON NAVIGATION
========================================= */

document
    .querySelectorAll("[data-next]")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const next =
                    button.dataset.next;

                goToScene(next);

            }
        );

    });


/* =========================================
   REPLAY
========================================= */

const restart =
    document.getElementById(
        "restart"
    );


if (restart) {

    restart.addEventListener(
        "click",
        () => {

            clearConfetti();

            goToScene(
                "intro"
            );

        }
    );

}


/* =========================================
   BIRTHDAY EXPERIENCE
========================================= */

let countdownTimer = null;


function startBirthdayExperience() {

    clearInterval(
        countdownTimer
    );


    const counter =
        document.getElementById(
            "count"
        );


    if (!counter) return;


    let number = 3;


    counter.textContent =
        number;


    countdownTimer =
        setInterval(() => {

            number--;


            if (number > 0) {

                counter.textContent =
                    number;

            }

            else {

                clearInterval(
                    countdownTimer
                );


                counter.textContent =
                    "MAKE A WISH ✨";


                launchConfetti(
                    100
                );

            }

        }, 900);

}


/* =========================================
   CONFETTI
========================================= */

function launchConfetti(amount = 100) {

    const container =
        document.getElementById(
            "confetti"
        );


    if (!container) return;


    const colors = [

        "#c4b5fd",

        "#f9a8d4",

        "#fde68a",

        "#ffffff",

        "#a78bfa",

        "#ec4899"

    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const piece =
            document.createElement(
                "i"
            );


        piece.className =
            "piece";


        piece.style.left =
            Math.random() * 100 +
            "vw";


        piece.style.top =
            (-20 -
                Math.random() * 80) +
            "px";


        piece.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        piece.style.setProperty(
            "--x",
            (
                Math.random() * 400 -
                200
            ) + "px"
        );


        piece.style.animationDuration =
            (
                2.5 +
                Math.random() * 2
            ) + "s";


        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;


        container.appendChild(
            piece
        );


        setTimeout(
            () => {

                piece.remove();

            },
            5000
        );

    }

}


/* =========================================
   CLEAR CONFETTI
========================================= */

function clearConfetti() {

    const container =
        document.getElementById(
            "confetti"
        );


    if (!container) return;


    container.innerHTML = "";

}


/* =========================================
   PHOTO ERROR HANDLER
========================================= */

const birthdayImage =
    document.querySelector(
        ".photo-placeholder img"
    );


if (birthdayImage) {

    birthdayImage.addEventListener(
        "error",
        () => {

            console.warn(
                "Birthday image could not be loaded."
            );

        }
    );

}


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            goToScene(
                "intro"
            );

        }

    }
);


/* =========================================
   PREVENT ACCIDENTAL DOUBLE CLICKS
========================================= */

let navigationLocked = false;


document
    .querySelectorAll("[data-next]")
    .forEach(button => {

        button.addEventListener(
            "click",
            event => {

                if (
                    navigationLocked
                ) {

                    event.stopImmediatePropagation();

                    return;

                }


                navigationLocked = true;


                setTimeout(() => {

                    navigationLocked = false;

                }, 850);

            },
            true
        );

    });


console.log(
    "🎂 Birthday Surprise Website loaded successfully!"
);