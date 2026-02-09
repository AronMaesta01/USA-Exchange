// ===== CAROUSEL =====

let slides = document.querySelectorAll(".slide");
let current = 0;

function nextSlide(){

// esconder todas
for(let i=0;i<slides.length;i++){
slides[i].classList.remove("active");
}

// próxima imagem
current++;

if(current >= slides.length){
current = 0;
}

// mostrar atual
slides[current].classList.add("active");

}

// botão next
document.querySelector(".next").onclick = nextSlide;

// botão prev
document.querySelector(".prev").onclick = function(){

for(let i=0;i<slides.length;i++){
slides[i].classList.remove("active");
}

current--;

if(current < 0){
current = slides.length-1;
}

slides[current].classList.add("active");

};

// auto slide
setInterval(nextSlide,4000);


// ===== SCROLL ANIMATION =====

window.onscroll = function(){

let sections = document.querySelectorAll(".reveal");

for(let i=0;i<sections.length;i++){

let pos = sections[i].getBoundingClientRect().top;

if(pos < window.innerHeight - 100){
sections[i].classList.add("active");
}

}

};
