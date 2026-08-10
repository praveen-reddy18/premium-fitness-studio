/*=========================================
        SCROLL REVEAL ANIMATION
=========================================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
`
.section-tag,
.section-title,
.section-subtitle,
.banner-image,
.facility-card,
.amenity,
.equipment-image,
.equipment-content,
.why-card,
.hours-card
`
).forEach((el) => {

    el.classList.add("hidden");

    observer.observe(el);

});


/*=========================================
        FACILITY CARD STAGGER
=========================================*/

const facilityCards = document.querySelectorAll(".facility-card");

facilityCards.forEach((card,index)=>{

    card.style.transitionDelay = `${index*100}ms`;

});


/*=========================================
        WHY CARD STAGGER
=========================================*/

const whyCards = document.querySelectorAll(".why-card");

whyCards.forEach((card,index)=>{

    card.style.transitionDelay=`${index*120}ms`;

});


/*=========================================
        AMENITY HOVER EFFECT
=========================================*/

const amenities=document.querySelectorAll(".amenity");

amenities.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        item.style.transform="translateY(-8px) scale(1.02)";

    });

    item.addEventListener("mouseleave",()=>{

        item.style.transform="translateY(0) scale(1)";

    });

});


/*=========================================
        EQUIPMENT LIST ANIMATION
=========================================*/

const equipmentItems=document.querySelectorAll(".equipment-item");

equipmentItems.forEach((item,index)=>{

    item.style.transitionDelay=`${index*80}ms`;

});


/*=========================================
        IMAGE PARALLAX
=========================================*/

window.addEventListener("scroll",()=>{

    const image=document.querySelector(".banner-image img");

    if(!image) return;

    const scroll=window.pageYOffset;

    image.style.transform=`translateY(${scroll*0.08}px) scale(1.05)`;

});


/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

document.querySelectorAll(".btn").forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.classList.add("ripple");

        ripple.style.left=e.offsetX+"px";
        ripple.style.top=e.offsetY+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});


/*=========================================
        SMOOTH HOVER GLOW
=========================================*/

document.querySelectorAll(

".facility-card,.why-card"

).forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        card.style.background=`
        radial-gradient(circle at ${x}px ${y}px,
        rgba(255,215,0,.18),
        #101010 65%)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background="#101010";

    });

});


/*=========================================
        SCROLL TO TOP BUTTON
=========================================*/

const topBtn=document.createElement("button");

topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.classList.add("show-top");

    }else{

        topBtn.classList.remove("show-top");

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});