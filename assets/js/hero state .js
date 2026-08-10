/*=========================================
        COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 80;

            const update = ()=>{

                count += speed;

                if(count < target){

                    if(counter.classList.contains("percent")){

                        counter.innerHTML = Math.floor(count)+"%";

                    }

                    else{

                        counter.innerHTML = Math.floor(count)+"+";

                    }

                    requestAnimationFrame(update);

                }

                else{

                    if(counter.classList.contains("percent")){

                        counter.innerHTML = target+"%";

                    }

                    else{

                        counter.innerHTML = target+"+";

                    }

                }

            };

            update();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter=>observer.observe(counter));