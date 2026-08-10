/*=========================================
        SCROLL REVEAL ANIMATION
=========================================*/

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll(
`
.section-tag,
.section-title,
.about-image,
.about-content,
.vm-card,
.choose-card
`
).forEach(el=>{

    el.classList.add("hidden");
    observer.observe(el);

});


/*=========================================
        IMAGE PARALLAX EFFECT
=========================================*/

const aboutImage = document.querySelector(".about-image img");

window.addEventListener("scroll",()=>{

    if(!aboutImage) return;

    const offset = window.pageYOffset;

    aboutImage.style.transform =
    `translateY(${offset * 0.04}px) scale(1.02)`;

});


/*=========================================
        CARD HOVER EFFECT
=========================================*/

document.querySelectorAll(".vm-card,.choose-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(255,215,0,.12),
        #111 65%)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background="#111";

    });

});


/*=========================================
        BUTTON RIPPLE
=========================================*/

document.querySelectorAll(".btn").forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.classList.add("ripple");

        const rect=this.getBoundingClientRect();

        ripple.style.left=e.clientX-rect.left+"px";
        ripple.style.top=e.clientY-rect.top+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});


/*=========================================
        COUNT UP ANIMATION
=========================================*/

const counters=document.querySelectorAll(".counter");

const counterObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=+counter.dataset.target;

let current=0;

const speed=target/120;

const update=()=>{

current+=speed;

if(current<target){

counter.innerHTML=Math.ceil(current)+"+";

requestAnimationFrame(update);

}
else{

counter.innerHTML=target+"+";

}

};

update();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});


/*=========================================
        FLOATING ICON ANIMATION
=========================================*/

document.querySelectorAll(".vm-icon,.choose-card i").forEach(icon=>{

    let angle=0;

    setInterval(()=>{

        angle+=0.03;

        icon.style.transform=
        `translateY(${Math.sin(angle)*4}px)`;

    },20);

});


/*=========================================
        SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


/*=========================================
        SECTION FADE
=========================================*/

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});


/*=========================================
        CONSOLE
=========================================*/

console.log("IRON EVOLVE - About Section Loaded Successfully");