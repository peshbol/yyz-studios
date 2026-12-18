// Settings: account name and email, notification switches,
// calendar preference and a reset button for the prototype data.

import { mountShell, showToast, checkField, setFieldError } from "../components.js";
import { getState, updateState, resetState } from "../store.js";

mountShell();

const state = getState();

/* ---------- Account ---------- */

const form = document.querySelector(".js-account");
const nameInput = document.getElementById("set-name");
const emailInput = document.getElementById("set-email");

nameInput.value = state.user.name;
emailInput.value = state.user.email;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameOk = nameInput.value.trim()
    ? setFieldError(nameInput, "")
    : setFieldError(nameInput, "Please enter your first name.");
  const emailOk = checkField(emailInput, { type: "Please enter an email like name@example.com." });
  if (!nameOk || !emailOk) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  updateState((s) => {
    s.user.name = nameInput.value.trim();
    s.user.email = emailInput.value.trim();
  });
  showToast("Your account details were saved.");
});

/* ---------- Switches and preferences (saved right away) ---------- */

const LABELS = {
  reminders: "Class reminders",
  crewUpdates: "Crew updates",
  overlapAlerts: "Overlap alerts",
};

document.querySelectorAll(".js-setting").forEach((input) => {
  const key = input.dataset.key;
  if (input.type === "checkbox") input.checked = Boolean(state.settings[key]);
  else input.value = state.settings[key];

  input.addEventListener("change", () => {
    const value = input.type === "checkbox" ? input.checked : input.value;
    updateState((s) => {
      s.settings[key] = value;
    });
    showToast(
      input.type === "checkbox"
        ? `${LABELS[key]} turned ${value ? "on" : "off"}.`
        : "Calendar preference saved."
    );
  });
});

/* ---------- Reset (asks twice, so it can't happen by accident) ---------- */

const reset = document.querySelector(".js-reset");
let armed = false;

reset.addEventListener("click", () => {
  if (!armed) {
    armed = true;
    reset.textContent = "Tap again to confirm";
    setTimeout(() => {
      armed = false;
      reset.textContent = "Reset my data";
    }, 4000);
    return;
  }
  const { name, email } = getState().user;
  resetState();
  updateState((s) => {
    s.user = { name, email, signedIn: true };
  });
  armed = false;
  reset.textContent = "Reset my data";
  showToast("Your data was reset to the sample schedule.");
});
