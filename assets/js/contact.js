/*==================================================
        CONTACT PAGE JAVASCRIPT
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==================================================
            GOOGLE APPS SCRIPT URL
    ==================================================*/

    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyoinAswBWwlbUm146DJ4m_LLrgW3aOafxCCyOwqfRlsLhJr5Mhdqj-d-Pb-D-pLaOoOw/exec";


    /*==================================================
            SCROLL REVEAL
    ==================================================*/

    const revealElements =
        document.querySelectorAll(".reveal");

    if (revealElements.length > 0) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("show");

                            observer.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.15
                }
            );

        revealElements.forEach((element) => {

            revealObserver.observe(element);

        });

    }


    /*==================================================
            GET ELEMENTS
    ==================================================*/

    const contactForm =
        document.getElementById("contactForm");

    const successOverlay =
        document.getElementById("successOverlay");

    const userName =
        document.getElementById("userName");

    const popupOk =
        document.getElementById("popupOk");

    const popupClose =
        document.getElementById("popupClose");


    /*==================================================
            FORM SUBMIT
    ==================================================*/

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /*----------------------------------------
                    GET USER DATA
                ----------------------------------------*/

                const nameInput =
                    document.getElementById("name");

                const emailInput =
                    document.getElementById("email");

                const phoneInput =
                    document.getElementById("phone");

                const messageInput =
                    document.getElementById("message");


                const name =
                    nameInput.value.trim();

                const email =
                    emailInput.value.trim();

                const phone =
                    phoneInput.value.trim();

                const message =
                    messageInput.value.trim();


                /*----------------------------------------
                    VALIDATION
                ----------------------------------------*/

                if (
                    !name ||
                    !email ||
                    !phone ||
                    !message
                ) {

                    return;

                }


                /*----------------------------------------
                    GET BUTTON
                ----------------------------------------*/

                const sendButton =
                    contactForm.querySelector(".send-btn");


                /*----------------------------------------
                    SHOW USER NAME IN POPUP
                ----------------------------------------*/

                if (userName) {

                    userName.textContent = name;

                }


                /*================================================
                    SHOW SUCCESS POPUP IMMEDIATELY
                =================================================*/

                if (successOverlay) {

                    successOverlay.classList.add("active");

                }


                /* Prevent background scrolling */

                document.body.style.overflow = "hidden";


                /*----------------------------------------
                    RESET FORM IMMEDIATELY
                ----------------------------------------*/

                contactForm.reset();


                /*----------------------------------------
                    BUTTON STATE
                ----------------------------------------*/

                if (sendButton) {

                    sendButton.disabled = true;

                }


                /*================================================
                    PREPARE GOOGLE SHEETS DATA
                    RUNS IN BACKGROUND
                =================================================*/

                const formData =
                    new URLSearchParams();

                formData.append(
                    "name",
                    name
                );

                formData.append(
                    "email",
                    email
                );

                formData.append(
                    "phone",
                    phone
                );

                formData.append(
                    "message",
                    message
                );


                /*================================================
                    SEND DATA IN BACKGROUND
                    DO NOT WAIT FOR RESPONSE
                =================================================*/

                fetch(
                    SCRIPT_URL,
                    {
                        method: "POST",
                        body: formData
                    }
                )
                .then(response => {

                    console.log(
                        "Message sent to Google Sheets."
                    );

                })
                .catch(error => {

                    console.error(
                        "Google Sheets Error:",
                        error
                    );

                })
                .finally(() => {

                    if (sendButton) {

                        sendButton.disabled = false;

                    }

                });

            }
        );

    }


    /*==================================================
            CLOSE POPUP
    ==================================================*/

    function closePopup() {

        if (successOverlay) {

            successOverlay.classList.remove("active");

        }

        document.body.style.overflow = "";

    }


    /*==================================================
            OK BUTTON → HOME
    ==================================================*/

    if (popupOk) {

        popupOk.addEventListener(
            "click",
            function () {

                closePopup();

                window.location.href =
                    "index.html";

            }
        );

    }


    /*==================================================
            CLOSE X BUTTON
    ==================================================*/

    if (popupClose) {

        popupClose.addEventListener(
            "click",
            closePopup
        );

    }


    /*==================================================
            CLICK OUTSIDE POPUP
    ==================================================*/

    if (successOverlay) {

        successOverlay.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    successOverlay
                ) {

                    closePopup();

                }

            }
        );

    }


    /*==================================================
            ESC KEY
    ==================================================*/

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                successOverlay &&
                successOverlay.classList.contains("active")
            ) {

                closePopup();

            }

        }
    );

});