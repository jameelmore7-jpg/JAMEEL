
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// FIREBASE CONFIGURATION
const firebaseConfig = {
  apiKey: "AIzaSyDOegCjbJZ7ZAnlpHvyu_U_TqGBEBGh-9g",
  authDomain: "jameel-5f5fa.firebaseapp.com",
  projectId: "jameel-5f5fa",
  storageBucket: "jameel-5f5fa.firebasestorage.app",
  messagingSenderId: "893161897417",
  appId: "1:893161897:web:88dc8e0b2a4465ab103c18",
  measurementId: "G-NET5Z7WCHF"
};

// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// LANDING PAGE REDIRECT
const REDIRECT_URL = "https://sites.google.com/view/jameel-more/home";

// GOOGLE PROVIDER
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account"
});

// ELEMENTS
const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const googleSignIn = document.getElementById("googleSignIn");
const authMessage = document.getElementById("authMessage");

// MESSAGE
function showMessage(message, type = "error") {
  if (!authMessage) return;

  authMessage.textContent = message;
  authMessage.style.display = "block";
  authMessage.style.color =
    type === "success" ? "#c4a46a" : "#e8a09a";
}

// REDIRECT
function redirectUser() {
  showMessage("Authentication successful! Redirecting...", "success");

  setTimeout(() => {
    window.location.replace(REDIRECT_URL);
  }, 700);
}

// ERROR HANDLING
function getErrorMessage(error) {
  console.error("Authentication error:", error);

  const errors = {
    "auth/email-already-in-use": "This email is already registered.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Password must contain at least 6 characters.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/popup-blocked": "Please allow popups for this website.",
    "auth/unauthorized-domain": "This domain is not authorized in Firebase.",
    "auth/network-request-failed": "Check your internet connection."
  };

  return errors[error.code] || "Something went wrong. Please try again.";
}

// SIGN UP
signupForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("signupName")?.value.trim();
  const email = document.getElementById("signupEmail")?.value.trim();
  const password = document.getElementById("signupPassword")?.value;

  if (!name || !email || !password) {
    showMessage("Please complete all fields.");
    return;
  }

  const button = signupForm.querySelector('button[type="submit"]');

  try {
    if (button) {
      button.disabled = true;
      button.textContent = "CREATING ACCOUNT...";
    }

    showMessage("Creating your account...", "success");

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(userCredential.user, {
      displayName: name
    });

    redirectUser();

  } catch (error) {
    showMessage(getErrorMessage(error));

    if (button) {
      button.disabled = false;
      button.textContent = "CREATE ACCOUNT";
    }
  }
});

// LOGIN
loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value;

  if (!email || !password) {
    showMessage("Enter your email and password.");
    return;
  }

  const button = loginForm.querySelector('button[type="submit"]');

  try {
    if (button) {
      button.disabled = true;
      button.textContent = "SIGNING IN...";
    }

    showMessage("Signing in...", "success");

    await signInWithEmailAndPassword(auth, email, password);

    redirectUser();

  } catch (error) {
    showMessage(getErrorMessage(error));

    if (button) {
      button.disabled = false;
      button.textContent = "SIGN IN";
    }
  }
});

// GOOGLE SIGN-IN
googleSignIn?.addEventListener("click", async () => {
  try {
    googleSignIn.disabled = true;
    googleSignIn.textContent = "CONNECTING TO GOOGLE...";

    showMessage("Connecting to Google...", "success");

    await signInWithPopup(auth, googleProvider);

    redirectUser();

  } catch (error) {
    showMessage(getErrorMessage(error));

    googleSignIn.disabled = false;
    googleSignIn.textContent = "CONTINUE WITH GOOGLE";
  }
});

// SIGN UP / LOGIN TABS
const signupTab = document.getElementById("signupTab");
const loginTab = document.getElementById("loginTab");

function showSignup() {
  if (signupForm) signupForm.style.display = "block";
  if (loginForm) loginForm.style.display = "none";

  signupTab?.classList.add("active");
  loginTab?.classList.remove("active");

  if (authMessage) authMessage.textContent = "";
}

function showLogin() {
  if (signupForm) signupForm.style.display = "none";
  if (loginForm) loginForm.style.display = "block";

  loginTab?.classList.add("active");
  signupTab?.classList.remove("active");

  if (authMessage) authMessage.textContent = "";
}

signupTab?.addEventListener("click", showSignup);
loginTab?.addEventListener("click", showLogin);

// DEFAULT TAB
showSignup();
