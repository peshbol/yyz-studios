// Help & Support: opens the question linked from another page
// (for example help.html#account) and checks the contact form.

import { mountShell, checkField } from "../components.js";
import { getState } from "../store.js";

mountShell();

// Open and show the question named in the link, if there is one.
const target = window.location.hash && document.querySelector(window.location.hash);
if (target && target.tagName === "DETAILS") {
  target.open = true;
  target.scrollIntoView({ block: "center" });
}

const form = document.querySelector(".js-contact");
const email = document.getElementById("c-email");
const message = document.getElementById("c-message");
const sent = document.querySelector(".js-sent");

email.value = getState().user.email || "";

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const ok = [
    checkField(email, { required: "Please enter your email.", type: "Please enter an email like name@example.com." }),
    checkField(message, { required: "Please write a message.", short: "Please write at least 10 characters." }),
  ];
  if (ok.includes(false)) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  message.value = "";
  sent.hidden = false;
  sent.focus();
});
