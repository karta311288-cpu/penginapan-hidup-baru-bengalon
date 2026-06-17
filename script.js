/* ======================================
   HEADER SCROLL EFFECT
====================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});

/* ======================================
   PRELOADER
====================================== */

window.addEventListener("load", () => {

    const preloader =
    document.getElementById("preloader");

    if(preloader){

        preloader.style.opacity = "0";

        setTimeout(() => {

            preloader.style.display = "none";

        },500);

    }

});

/* ======================================
   FOOTER YEAR AUTO
====================================== */

const currentYear =
document.getElementById("currentYear");

if(currentYear){

    currentYear.textContent =
    new Date().getFullYear();

}

/* ======================================
   COUNTER ANIMATION
====================================== */

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter = entry.target;

const target =
parseInt(counter.dataset.target);

let count = 0;

const speed = target / 100;

const updateCounter = () => {

if(count < target){

count += speed;

counter.innerText =
Math.ceil(count);

requestAnimationFrame(updateCounter);

}else{

counter.innerText = target;

}

};

updateCounter();

counterObserver.unobserve(counter);

}

});

},{
threshold:0.5
});

counters.forEach(counter=>{
counterObserver.observe(counter);
});

/* ======================================
   SCROLL REVEAL ANIMATION
====================================== */

const hiddenElements =
document.querySelectorAll(
".room-card,.facility-box,.stat-box,.about-image,.about-content,.terrace-grid,.gallery-grid"
);

const revealObserver =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.15
});

hiddenElements.forEach(el=>{

el.classList.add("hidden");

revealObserver.observe(el);

});

/* ======================================
   GALLERY LIGHTBOX
====================================== */

const galleryImages =
document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image=>{

image.addEventListener("click",()=>{

const lightbox =
document.createElement("div");

lightbox.classList.add("lightbox");

lightbox.innerHTML = `

<span class="close-lightbox">&times;</span>

<img src="${image.src}" alt="Gallery">

`;

document.body.appendChild(lightbox);

lightbox.addEventListener("click",()=>{

lightbox.remove();

});

});

});

/* ======================================
   BACK TO TOP BUTTON
====================================== */

const backToTop =
document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.classList.add("back-to-top");

document.body.appendChild(backToTop);

window.addEventListener("scroll",()=>{

if(window.scrollY > 400){

backToTop.classList.add("active");

}else{

backToTop.classList.remove("active");

}

});

backToTop.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});

/* ======================================
   SMOOTH MENU SCROLL
====================================== */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target =
document.querySelector(
this.getAttribute("href")
);

if(target){

window.scrollTo({

top:target.offsetTop - 80,
behavior:"smooth"

});

}

});

});

/* ======================================
   ROOM HOVER EFFECT
====================================== */

const roomCards =
document.querySelectorAll(".room-card");

roomCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform =
"translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"translateY(0px)";

});

});

/* ======================================
   FLOATING WHATSAPP PULSE
====================================== */

const whatsappFloat =
document.querySelector(".whatsapp-float");

if(whatsappFloat){

setInterval(()=>{

whatsappFloat.style.transform =
"scale(1.1)";

setTimeout(()=>{

whatsappFloat.style.transform =
"scale(1)";

},300);

},3000);

}

/* ======================================
   LIGHTBOX STYLES AUTO
====================================== */

const style =
document.createElement("style");

style.innerHTML = `

.hidden{
opacity:0;
transform:translateY(40px);
transition:all .8s ease;
}

.show{
opacity:1;
transform:translateY(0);
}

.lightbox{
position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:rgba(0,0,0,.95);
display:flex;
justify-content:center;
align-items:center;
z-index:999999;
}

.lightbox img{
max-width:90%;
max-height:90%;
border-radius:15px;
box-shadow:0 0 30px rgba(255,255,255,.15);
}

.close-lightbox{
position:absolute;
top:25px;
right:35px;
font-size:45px;
color:white;
cursor:pointer;
}

.back-to-top{
position:fixed;
right:25px;
bottom:100px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#7A0F2A;
color:white;
font-size:22px;
cursor:pointer;
opacity:0;
visibility:hidden;
transition:.3s;
z-index:99999;
}

.back-to-top.active{
opacity:1;
visibility:visible;
}

`;

document.head.appendChild(style);