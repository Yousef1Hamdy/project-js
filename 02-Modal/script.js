'use strict';
// select element
let show_modal = document.querySelectorAll(".show-modal");
let modal = document.querySelector(".modal");
let overlay = document.querySelector(".overlay");
let close = document.querySelector(".close-modal");

let show_model = () => {
    modal.classList.add('show-modal');
    overlay.style.display = 'block';
    modal.style.display = 'block';
}
let close_modal = () => {
    modal.classList.remove('show-modal');
    overlay.style.display = 'none';
    modal.style.display = 'none';
}

console.log(show_modal);
show_modal.forEach((e,i) => {
    e.addEventListener('click',show_model);
});

overlay.addEventListener('click',close_modal);
close.addEventListener('click' , close_modal);
document.addEventListener('keydown',function(e){
    if(e.key === 'Escape' && modal.classList.contains('show-modal')){
        close_modal();
    }
})