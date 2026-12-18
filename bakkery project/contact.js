// contact.js - Live form check + show/hide success message (DOM script)

// 1. Get elements from the page
var form = document.getElementById("contact-form");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var messageInput = document.getElementById("message");
var sendBtn = document.getElementById("send-btn");
var counter = document.getElementById("counter");
var successBox = document.getElementById("success-box");

// 2. Check functions: each one returns true or false
function checkName() {
    var msg = document.getElementById("name-msg");
    if (nameInput.value.trim().length >= 3) {
        nameInput.className = "valid";
        msg.textContent = "";
        return true;
    }
    nameInput.className = "invalid";
    msg.textContent = "Name must be at least 3 characters.";
    return false;
}

function checkEmail() {
    var msg = document.getElementById("email-msg");
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (pattern.test(emailInput.value.trim())) {
        emailInput.className = "valid";
        msg.textContent = "";
        return true;
    }
    emailInput.className = "invalid";
    msg.textContent = "Please enter a valid email address.";
    return false;
}

function checkMessage() {
    var msg = document.getElementById("message-msg");
    counter.textContent = messageInput.value.length + " characters";
    if (messageInput.value.trim().length >= 10) {
        messageInput.className = "valid";
        msg.textContent = "";
        return true;
    }
    messageInput.className = "invalid";
    msg.textContent = "Message must be at least 10 characters.";
    return false;
}

// 3. Run all checks and enable/disable the button
function checkForm() {
    var allGood = checkName() && checkEmail() && checkMessage();
    sendBtn.disabled = !allGood;
}

// 4. Live checking while the user types
nameInput.addEventListener("input", checkForm);
emailInput.addEventListener("input", checkForm);
messageInput.addEventListener("input", checkForm);

// Live character counter (works even if other fields are still empty)
messageInput.addEventListener("input", function () {
    counter.textContent = messageInput.value.length + " characters";
});

// 5. On submit: stop page reload, show success box, reset form
form.addEventListener("submit", function (event) {
    event.preventDefault();
    successBox.classList.remove("hidden");   // show
    form.reset();
    nameInput.className = "";
    emailInput.className = "";
    messageInput.className = "";
    counter.textContent = "0 characters";
    sendBtn.disabled = true;

    setTimeout(function () {
        successBox.classList.add("hidden");  // hide after 5 seconds
    }, 5000);
});
