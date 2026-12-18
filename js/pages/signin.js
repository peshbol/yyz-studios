// Sign in / Create account. One page with two modes:
// signin.html            → sign in
// signin.html?mode=create → create an account (asks for a first name)

import { updateState } from "../store.js";
import { checkField, setFieldError } from "../components.js";

const creating = new URLSearchParams(window.location.search).get("mode") === "create";
const form = document.getElementById("auth-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

if (creating) {
  document.title = "Create Account – YYZ Studios";
  document.querySelector(".js-heading").textContent = "Create your account";
  document.querySelector(".js-intro").textContent = "It takes less than a minute. Then you can add your classes and crew.";
  document.querySelector(".js-name-field").hidden = false;
  nameInput.required = true;
  passwordInput.autocomplete = "new-password";
  document.querySelector(".js-submit").textContent = "Create Account";
  document.querySelector(".js-switch").innerHTML = 'Already have an account? <a href="signin.html">Sign in</a>';
}

// Check each field when the user leaves it, and again on submit.
[nameInput, emailInput, passwordInput].forEach((input) => {
  input.addEventListener("blur", () => validate(input));
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid")) validate(input);
  });
});

function validate(input) {
  if (input === nameInput && !creating) return true;
  if (input === nameInput && nameInput.value.trim() === "") {
    return setFieldError(nameInput, "Please tell us your first name.");
  }
  return checkField(input, {
    required: input === emailInput ? "Please enter your email." : "Please enter your password.",
    type: "Please enter an email like name@example.com.",
    short: "Your password needs at least 6 characters.",
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = [nameInput, emailInput, passwordInput].map(validate);
  if (results.includes(false)) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  updateState((state) => {
    state.user.signedIn = true;
    state.user.email = emailInput.value.trim();
    if (creating) state.user.name = nameInput.value.trim();
  });
  window.location.href = "home.html";
});
