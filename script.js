
// ==========================================
// CHANEL AUTHENTICATION
// Firebase Authentication + Google Sign-In
// ==========================================

import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  setPersistence,
  browserLocalPersistence
} from
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ==========================================
// FIREBASE CONFIGURATION
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyDOegCjbJZ7ZAnlpHvyu_U_TqGBEBGh-9g",
  authDomain: "jameel-5f5fa.firebaseapp.com",
  projectId: "jameel-5f5fa",
  storageBucket: "jameel-5f5fa.firebasestorage.app",
  messagingSenderId: "893161897417",
  appId: "1:893161897417:web:88dc8e0b2a4465ab103c18",
  measurementId: "G-NET5Z7WCHF"
};

// ==========================================
// REDIRECT DESTINATION
// REPLACE WITH YOUR CHANEL LANDING PAGE URL
// ==========================================

const REDIRECT_URL = "https://YOUR-CHANEL-LANDING-PAGE.com/";

// ==========================================
// INITIALIZE FIREBASE
// ==========================================

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

// Save authenticated sessions
await setPersistence(auth, browserLocalPersistence);

// ==========================================
// HTML ELEMENTS
// ==========================================

const signupTab = document.getElementById("signupTab");
const loginTab = document.getElementById("loginTab");

const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");

const message = document.getElementById("message");

const signupButton = document.getElementById("signupButton");
const loginButton = document.getElementById("loginButton");
const googleButton = document.getElementById("googleButton");

// ==========================================
// MESSAGE HANDLER
// ==========================================

function showMessage(text, type = "error") {
  message.textContent = text;
  message.className = `message ${type}`;
}

function clearMessage() {
  message.textContent = "";
  message.className = "message";
}

// ==========================================
// LOADING HANDLER
// ==========================================

function setLoading(button, loading, originalText) {
  button.disabled = loading;
  button.textContent = loading ? "PLEASE WAIT..." : originalText;
}

// ==========================================
// TAB SWITCHING
// ==========================================

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");

  signupForm.classList.add("active");
  loginForm.classList.remove("active");

  formTitle.textContent = "Create Account.";
  formSubtitle.textContent =
    "Become part of a world defined by timeless elegance.";

  clearMessage();
});

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");

  loginForm.classList.add("active");
  signupForm.classList.remove("active");

  formTitle.textContent = "Welcome Back.";
  formSubtitle.textContent =
    "Continue your journey into the world of CHANEL.";

  clearMessage();
});

// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

document.querySelectorAll(".toggle-password").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.getElementById(
      button.dataset.target
    );

    const visible = input.type === "password";

    input.type = visible ? "text" : "password";
    button.textContent = visible ? "HIDE" : "SHOW";
  });
});

// ==========================================
// SIGN UP WITH EMAIL AND PASSWORD
// ==========================================

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearMessage();

  const name = document.getElementById("signupName")
    .value.trim();

  const email = document.getElementById("signupEmail")
    .value.trim();

  const password = document.getElementById("signupPassword")
    .value;

  if (!name) {
    showMessage("Please enter your full name.");
    return;
  }

  if (password.length < 6) {
    showMessage("Password must contain at least 6 characters.");
    return;
  }

  setLoading(signupButton, true, "CREATE ACCOUNT");

  try {
    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    await updateProfile(userCredential.user, {
      displayName: name
    });

    showMessage(
      "Account created successfully! Redirecting...",
      "success"
    );

    setTimeout(() => {
      window.location.replace(REDIRECT_URL);
    }, 1000);

  } catch (error) {
    showMessage(getErrorMessage(error.code));
    setLoading(signupButton, false, "CREATE ACCOUNT");
  }
});

// ==========================================
// LOGIN WITH EMAIL AND PASSWORD
// ==========================================

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearMessage();

  const email = document.getElementById("loginEmail")
    .value.trim();

  const password = document.getElementById("loginPassword")
    .value;

  setLoading(loginButton, true, "LOGIN TO YOUR ACCOUNT");

  try {
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    showMessage(
      "Login successful! Redirecting...",
      "success"
    );

    setTimeout(() => {
      window.location.replace(REDIRECT_URL);
    }, 1000);

  } catch (error) {
    showMessage(getErrorMessage(error.code));
    setLoading(
      loginButton,
      false,
      "LOGIN TO YOUR ACCOUNT"
    );
  }
});

// ==========================================
// GOOGLE SIGN-IN
// ==========================================

googleButton.addEventListener("click", async () => {
  clearMessage();

  setLoading(
    googleButton,
    true,
    "CONTINUE WITH GOOGLE"
  );

  try {
    const result = await signInWithPopup(
      auth,
      googleProvider
    );

    const user = result.user;

    console.log("Google authentication successful:", {
      uid: user.uid,
      name: user.displayName,
      email: user.email
    });

    showMessage(
      "Google sign-in successful! Redirecting...",
      "success"
    );

    setTimeout(() => {
      window.location.replace(REDIRECT_URL);
    }, 1000);

  } catch (error) {
    console.error("Google Sign-In Error:", error);

    showMessage(getErrorMessage(error.code));

    setLoading(
      googleButton,
      false,
      "CONTINUE WITH GOOGLE"
    );
  }
});

// ==========================================
// FIREBASE ERROR HANDLING
// ==========================================

function getErrorMessage(code) {
  const errors = {
    "auth/email-already-in-use":
      "This email is already registered. Please log in.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Your password is too weak. Use at least 6 characters.",

    "auth/user-not-found":
      "No account was found with this email.",

    "auth/wrong-password":
      "Incorrect email or password.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/popup-closed-by-user":
      "Google sign-in was cancelled.",

    "auth/popup-blocked":
      "Your browser blocked the Google sign-in popup. Allow popups and try again.",

    "auth/account-exists-with-different-credential":
      "An account already exists with another sign-in method.",

    "auth/unauthorized-domain":
      "This website domain is not authorized in Firebase.",

    "auth/network-request-failed":
      "Network error. Please check your internet connection.",

    "auth/too-many-requests":
      "Too many attempts. Please try again later."
  };

  return errors[code] ||
    "Authentication failed. Please try again.";
}

// ==========================================
// BACK TO LANDING PAGE
// ==========================================

document.getElementById("backLink").href = REDIRECT_URL;
