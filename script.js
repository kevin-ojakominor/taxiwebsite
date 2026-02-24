const header = document.querySelector("header");

window.addEventListener("scroll", function(){
    header.classList.toggle("sticky", window.scrollY > 160);
});

let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('open');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('open');
}

let sr = ScrollReveal ({
    distance: '60px',
    duration: 2500,
    delay: 400,
    reset: false
});

sr.reveal('.home-img, .home-content', {delay: 200});
sr.reveal('.social-icons', {origin: 'left'});
sr.reveal('.info-box', {origin: 'right'});
sr.reveal('.about-img img', {origin:'left'});
sr.reveal('.about-texts', {origin: 'right'});
sr.reveal('.features, .services', {delay: 200});
sr.reveal('.contact, .contact-box', { origin:'top'});

