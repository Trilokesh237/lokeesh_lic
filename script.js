
console.log("Welcome to my Insurance Advisor Website!");

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

/* WHATSAPP ENQUIRY FORM */

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value;

        const phone = document.getElementById("customerPhone").value;

        const insurance = document.getElementById("insuranceType").value;

        const message = document.getElementById("customerMessage").value;

        const advisorNumber = "918555989558";

        const whatsappMessage =
            "Hello Sir,\n\n" +
            "I would like to know about insurance.\n\n" +
            "Name: " + name + "\n" +
            "Mobile Number: " + phone + "\n" +
            "Insurance Type: " + insurance + "\n" +
            "Message: " + message + "\n\n" +
            "Thank You.";

        const whatsappURL =
            "https://wa.me/" + advisorNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank", "noopener");

    });

}

/* AUTOMATIC COPYRIGHT YEAR */

const footerYear = document.getElementById("currentYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


/* OPEN FOOTER POLICY */

document.querySelectorAll(
    '.footer-links a[href="#privacy-policy"], ' +
    '.footer-links a[href="#legal-disclaimer"]'
).forEach(function(link) {

    link.addEventListener("click", function() {

        const section = document.querySelector(
            this.getAttribute("href")
        );

        if (section) {
            section.open = true;
        }

    });

});

