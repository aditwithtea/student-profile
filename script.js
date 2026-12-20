
// Select the contact form
const form = document.getElementById("contactForm");

// Select the message paragraph
const message = document.getElementById("message");

// Listen for form submission
form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Display success message
    message.textContent = "Thank you! Your form has been submitted successfully.";

    // Change message colour
    message.style.color = "green";

    // Clear the form
    form.reset();

});
