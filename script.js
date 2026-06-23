/* ELEMENTOS */
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const btnIzquierda = document.querySelector(".izquierda");
const btnDerecha = document.querySelector(".derecha");
/* VARIABLES */
let indiceActual = 0;
let intervaloCarrusel;
/* MOSTRAR SLIDE */
function mostrarSlide(indice){
    slides.forEach((slide)=>{
        slide.classList.remove("activo");
    });
    dots.forEach((dot)=>{
        dot.classList.remove("activo");
    });
    slides[indice].classList.add("activo");
    dots[indice].classList.add("activo");
}
/* SIGUIENTE SLIDE */
function siguienteSlide(){
    indiceActual++;
    if(indiceActual >= slides.length){
        indiceActual = 0;
    }
    mostrarSlide(indiceActual);
}
/* SLIDE ANTERIOR */
function anteriorSlide(){
    indiceActual--;
    if(indiceActual < 0){
        indiceActual = slides.length - 1;
    }
    mostrarSlide(indiceActual);
}
/* IR A UN SLIDE */
function irASlide(numero){
    indiceActual = numero;
    mostrarSlide(indiceActual);
}
/* REINICIAR CARRUSEL */
function reiniciarCarrusel(){
    clearInterval(intervaloCarrusel);
    iniciarCarrusel();
}
/* INICIAR CARRUSEL */
function iniciarCarrusel(){
    intervaloCarrusel = setInterval(function(){
        siguienteSlide();
    },4000);
}
/* BOTÓN SIGUIENTE */
btnDerecha.addEventListener("click",function(){
    siguienteSlide();
    reiniciarCarrusel();
});
/* BOTÓN ANTERIOR */
btnIzquierda.addEventListener("click",function(){
    anteriorSlide();
    reiniciarCarrusel();
});
/* INDICADORES */
dots.forEach(function(dot,indice){
    dot.addEventListener("click",function(){
        irASlide(indice);
        reiniciarCarrusel();
    });
});
/* PAUSAR CARRUSEL */
const carrusel = document.querySelector(".carrusel");
carrusel.addEventListener("mouseenter",function(){
    clearInterval(intervaloCarrusel);
});
carrusel.addEventListener("mouseleave",function(){
    iniciarCarrusel();
});
/* NAVEGACIÓN CON TECLADO */
document.addEventListener("keydown",function(evento){
    if(evento.key==="ArrowRight"){
        siguienteSlide();
        reiniciarCarrusel();
    }
    if(evento.key==="ArrowLeft"){
        anteriorSlide();
        reiniciarCarrusel();
    }
});
/* CAMBIO AUTOMÁTICO DE FONDO */
const colores = [
    "#faf6f1",
    "#f8f2ea",
    "#fff9f3",
    "#f5ede3"
];
let colorActual = 0;
setInterval(function(){
    colorActual++;
    if(colorActual>=colores.length){
        colorActual=0;
    }
    document.body.style.background=colores[colorActual];
},8000);
/* EFECTO EN BOTÓN WHATSAPP */
const whatsapp = document.querySelector(".whatsapp-flotante");
if(whatsapp){
    setInterval(function(){
        whatsapp.classList.toggle("activo");
    },1500);
}
/* ANIMACIÓN DE ENTRADA */
window.addEventListener("load",function(){
    document.body.classList.add("cargado");
    mostrarSlide(indiceActual);
    iniciarCarrusel();
});
/* EFECTO SUAVE AL HACER SCROLL */
const elementos = document.querySelectorAll(
    ".hero, .productos, .contacto, .footer"
);
function mostrarElementos(){
    elementos.forEach(function(elemento){
        const posicion = elemento.getBoundingClientRect().top;
        const pantalla = window.innerHeight - 100;
        if(posicion < pantalla){
            elemento.classList.add("visible");
        }
    });
}
window.addEventListener("scroll",mostrarElementos);
mostrarElementos();
/* FIN DEL SCRIPT */