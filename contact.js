
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const firstName = document.getElementById("firstName").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (!firstName || !email || !message) {
        formMessage.textContent = "Please complete all required fields.";
        formMessage.style.color = "red";
        return;
    }

    formMessage.textContent =
        "Thank you! Your message has been received.";

    formMessage.style.color = "green";

    contactForm.reset();

});
