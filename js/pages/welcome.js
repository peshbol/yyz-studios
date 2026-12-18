// Welcome page: if the user is already signed in, offer to go straight in.
import { getState } from "../store.js";

const { user } = getState();

if (user.signedIn) {
  const start = document.querySelector(".js-start");
  start.textContent = `Continue as ${user.name}`;
  start.href = "home.html";
  const signIn = document.querySelector(".js-signin");
  signIn.textContent = "Use another account";
}
