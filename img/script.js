const slides = document.querySelector(".slides");
const dots = document.querySelectorAll(".dot");

let index = 0;

function mostrarSlide(i){

    if(i > 3){
        index = 0;
    }

    if(i < 0){
        index = 3;
    }

    slides.style.transform = `translateX(-${index*25}%)`;

    dots.forEach(dot => dot.classList.remove("active"));

    dots[index].classList.add("active");

}

document.querySelector(".next").addEventListener("click",()=>{

    index++;
    mostrarSlide(index);

});

document.querySelector(".prev").addEventListener("click",()=>{

    index--;
    mostrarSlide(index);

});

setInterval(()=>{

    index++;
    mostrarSlide(index);

},3000);