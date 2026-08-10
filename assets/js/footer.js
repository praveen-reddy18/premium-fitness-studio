/*=============================
      FOOTER ANIMATION
==============================*/

const footerBoxes = document.querySelectorAll(".footer-box");

const footerObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:0.2});

footerBoxes.forEach(box=>{

    footerObserver.observe(box);

});