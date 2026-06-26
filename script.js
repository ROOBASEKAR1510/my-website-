/* ===========================
   DHARSHIKA PORTFOLIO V3
=========================== */

// ===========================
// Hamburger Menu
// ===========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// Close menu after clicking

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// ===========================
// Typewriter Effect
// ===========================

const titles = [

    "Biomedical Engineer",

    "Medical Device Enthusiast",

    "Healthcare Innovator",

    "Embedded Systems Learner"

];

let titleIndex = 0;
let charIndex = 0;

const titleElement = document.querySelector(".hero-left h2");

function typeEffect() {

    if (!titleElement) return;

    if (charIndex < titles[titleIndex].length) {

        titleElement.textContent += titles[titleIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 80);

    } else {

        setTimeout(eraseEffect, 1800);

    }

}

function eraseEffect() {

    if (charIndex > 0) {

        titleElement.textContent = titles[titleIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 40);

    } else {

        titleIndex++;

        if (titleIndex >= titles.length) {

            titleIndex = 0;

        }

        setTimeout(typeEffect, 300);

    }

}

window.addEventListener("load", () => {

    if (titleElement) {

        titleElement.textContent = "";

        typeEffect();

    }

});

// ===========================
// Scroll Reveal
// ===========================

const revealItems = document.querySelectorAll(

".about,.skills,.projects,.contact"

);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:0.2});

revealItems.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(50px)";

item.style.transition="all .8s ease";

observer.observe(item);

});

// ===========================
// Active Navbar Link
// ===========================

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ===========================
// Console Message
// ===========================

console.log("🚀 Dharshika Portfolio Version 3 Loaded Successfully");