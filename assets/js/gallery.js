/*==========================================
        GALLERY SCROLL ANIMATION
==========================================*/

document.addEventListener("DOMContentLoaded", () => {

    const galleryCards = document.querySelectorAll(".gallery-card");

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    // Animate only once
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    galleryCards.forEach((card, index) => {

        // Small delay between cards
        card.style.transitionDelay = `${index * 0.12}s`;

        observer.observe(card);

    });

});



/*==================================================
                FILTER BUTTONS
==================================================*/

const filterButtons =
    document.querySelectorAll(".filter-btn");

const galleryGroups =
    document.querySelectorAll(".gallery-group");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const target =
            button.dataset.filter;

        galleryGroups.forEach(group => {

            if (group.id === target) {

                group.style.display = "block";

                setTimeout(() => {

                    group.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }, 100);

            } else {

                group.style.display = "none";

            }

        });

    });

});


/*==================================================
                LIGHTBOX
==================================================*/

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const closeButton =
    document.getElementById("lightboxClose");

const previousButton =
    document.getElementById("lightboxPrev");

const nextButton =
    document.getElementById("lightboxNext");


const images =
    Array.from(
        document.querySelectorAll(".gallery-card img")
    );


let currentImage = 0;


/* Open */

document.querySelectorAll(".gallery-card")
.forEach((card, index) => {

    card.addEventListener("click", () => {

        currentImage = index;

        showImage(currentImage);

        lightbox.classList.add("show");

        document.body.classList.add(
            "lightbox-open"
        );

    });

});


/* Show image */

function showImage(index) {

    if (index < 0) {

        currentImage =
            images.length - 1;

    }

    if (index >= images.length) {

        currentImage = 0;

    }

    lightboxImage.src =
        images[currentImage].src;

    lightboxImage.alt =
        images[currentImage].alt;

}


/* Next */

nextButton.addEventListener("click", (event) => {

    event.stopPropagation();

    currentImage++;

    showImage(currentImage);

});


/* Previous */

previousButton.addEventListener("click", (event) => {

    event.stopPropagation();

    currentImage--;

    showImage(currentImage);

});


/* Close */

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.classList.remove(
        "lightbox-open"
    );

}

closeButton.addEventListener(
    "click",
    closeLightbox
);


/* Background click */

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/*==================================================
                KEYBOARD CONTROLS
==================================================*/

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        currentImage++;

        showImage(currentImage);

    }

    if (event.key === "ArrowLeft") {

        currentImage--;

        showImage(currentImage);

    }

});


/*==================================================
                CLOSE MOBILE MENU
==================================================*/

document.querySelectorAll(".navbar a")
.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        const icon =
            menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    });

});