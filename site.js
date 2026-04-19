document.addEventListener("DOMContentLoaded", () => {
    const el = document.querySelector(".topo");
    requestAnimationFrame(() => { 
      
        el.classList.add("mostrar");
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const el = document.querySelector(".Meio");
    requestAnimationFrame(() => { 
      
        el.classList.add("mostrar");
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const el = document.querySelector(".Fim");
    requestAnimationFrame(() => { 
      
        el.classList.add("mostrar");
    });
});

let count = 1;
document.getElementById("radio1").checked = true; 

setInterval ( function(){
nextImage()
}, 2500)

function nextImage(){
    count++;
    if(count>12){
        count = 1;
    }

document.getElementById("radio" +count).checked = true; 

}

const topo = document.querySelectorAll(".topo");
let index = 0;

function trocarSlide() {
    topo[index].classList.remove("ativo");

    index = (index + 1) % topo.length;

    topo[index].classList.add("ativo");
}

setTimeout(trocarSlide, 1000);

setInterval(trocarSlide, 5000);

