function reproducirAudio() {
    let audio = document.getElementById("miAudio");

    if (!audio) return;

    audio.volume = 1; 
    audio.play();

    localStorage.setItem("audioActivo", "true");
}

function reproducirCancion() {
    let cancion = document.getElementById("miCancion");

    if (!cancion) return;

    cancion.volume = 0.1; 
    cancion.play();

    localStorage.setItem("cancionActiva", "true");
}

function irPagina2() {
    document.getElementById("pagina1").style.display = "none";
    document.getElementById("pagina2").style.display = "block";
}




const imagenes = [
    "foto1.jpg",
    "foto2.jpg",
    "foto3.jpg",
    "foto4.jpg",
    "foto5.jpg",
    "foto6.jpg",
    "foto7.jpg",
    "foto8.jpg",
    "foto9.jpg",
    "foto10.jpg",
    "foto11.jpg",
    "foto12.jpg",
    "foto13.jpg",
    "foto14.jpg",
    "foto15.jpg",
    "foto16.jpg",
    "foto17.jpg",
    "foto18.jpg"
];

function crearFotoFlotante() {

    let img = document.createElement("img");

    let imagenAleatoria = imagenes[Math.floor(Math.random() * imagenes.length)];
    img.src = imagenAleatoria;

    img.classList.add("foto-flotante");

    img.style.left = Math.random() * window.innerWidth + "px";
    img.style.bottom = "-120px";

    document.body.appendChild(img);

    setTimeout(() => {
        img.remove();
    }, 6000);
}

setInterval(() => {
    for (let i = 0; i < 3; i++) {
        crearFotoFlotante();
    }
}, 2000);



window.addEventListener("load", () => {

    let audio = document.getElementById("miAudio");
    let cancion = document.getElementById("miCancion");

    if (audio && localStorage.getItem("audioActivo") === "true") {
        audio.volume = 1;
        audio.play();
    }

    if (cancion && localStorage.getItem("cancionActiva") === "true") {
        cancion.volume = 0.3;
        cancion.play();
    }

});
