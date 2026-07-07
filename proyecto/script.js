const landing = document.getElementById("landing");
const cover = document.getElementById("cover");
const button = document.getElementById("sealButton");
const flash = document.getElementById("flash");

const destination = "https://crisyruben.my.canva.site/";

let opening = false;

button.addEventListener("click", openInvitation);

function openInvitation() {

    if (opening) return;

    opening = true;

    button.style.pointerEvents = "none";

    // Vibración suave en móviles compatibles
    if (navigator.vibrate) {
        navigator.vibrate(35);
    }

    // Destello del sello
    flash.classList.add("active");

    // Animación del botón (efecto de presión)
    button.animate([
        {
            transform: "translate(-50%, -50%) scale(1)"
        },
        {
            transform: "translate(-50%, -50%) scale(0.92)"
        },
        {
            transform: "translate(-50%, -50%) scale(1.02)"
        },
        {
            transform: "translate(-50%, -50%) scale(1)"
        }
    ],{
        duration:260,
        easing:"ease-out"
    });

    // Animación del sobre
    cover.animate([
        {
            transform:"translateY(0) scale(1)",
            opacity:1,
            filter:"brightness(1)"
        },
        {
            offset:0.45,
            transform:"translateY(-4px) scale(1.02)",
            opacity:1,
            filter:"brightness(1.05)"
        },
        {
            transform:"translateY(-10px) scale(1.08)",
            opacity:0,
            filter:"brightness(0.75)"
        }

    ],{

        duration:900,

        easing:"cubic-bezier(.22,.61,.36,1)",

        fill:"forwards"

    });

    // Fundido del fondo
    landing.animate([

        {
            opacity:1
        },

        {
            opacity:1,
            offset:0.45
        },

        {
            opacity:0
        }

    ],{

        duration:900,

        easing:"ease",

        fill:"forwards"

    });

    // Abrir Canva
    setTimeout(()=>{

        window.location.href = destination;

    },900);

}