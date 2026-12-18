var form = document.getElementById("contactForm");
var msg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();   // page reload rokta hai

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    msg.style.color = "#f87171";
    msg.textContent = "Please fill all the fields.";
  } else if (email.indexOf("@") === -1) {
    msg.style.color = "#f87171";
    msg.textContent = "Please enter a valid email.";
  } else {
    msg.style.color = "#2dd4bf";
    msg.textContent = "Thank you, " + name + "! Your message has been received.";
    form.reset();
  }
});
