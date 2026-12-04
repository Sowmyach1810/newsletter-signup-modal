const modalOverlay = document.getElementById("modalOverlay");
const closeBtn = document.getElementById("closeBtn");
const openBtn = document.getElementById("openBtn");
const signupForm = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

let modalDismissed = false;

// Show modal after 3 seconds
setTimeout(function() {
    if (!modalDismissed) {
        modalOverlay.classList.add("show");
    }
}, 3000);

// Close modal
function closeModal() {
    modalOverlay.classList.remove("show");
    modalDismissed = true;
}

// Close button
closeBtn.addEventListener("click", closeModal);

// Close when clicking outside the modal
modalOverlay.addEventListener("click", function(event) {
    if (event.target === modalOverlay) {
        closeModal();
    }
});

// Open modal manually
openBtn.addEventListener("click", function() {
    modalOverlay.classList.add("show");
});

// Handle form submission
signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (emailInput.checkValidity()) {
        message.textContent = "Thank you for subscribing!";
        signupForm.reset();
    } else {
        emailInput.reportValidity();
    }
});
