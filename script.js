
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  onAuthStateChanged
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

// REDIRECT DESTINATION
const REDIRECT_URL = "YOUR_CHANEL_LANDING_PAGE_URL";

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

// DISPLAY MESSAGE
function showMessage(message, type = "error") {
  if (!authMessage) return;

  authMessage.textContent = message;
  authMessage.style.color =
    type === "success" ? "#c4a46a" : "#e7a09a";
}

// REDIRECT AFTER SUCCESSFUL AUTHENTICATION
function redirectUser() {
  window.location.replace(REDIRECT_URL);
}

// SIGN UP WITH EMAIL AND PASSWORD
if (signupForm) {
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
      showMessage("Please complete all fields.");
      return;
    }

    try {
      showMessage("Creating your account...", "success");

      const userCredential =
        await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(userCredential.user, {
        displayName: name
      });

      showMessage("Account created successfully!", "success");

      redirectUser();

    } catch (error) {
      showMessage(getErrorMessage(error));
    }
  });
}

// LOGIN WITH EMAIL AND PASSWORD
if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {
      showMessage("Signing you in...", "success");

      await signInWithEmailAndPassword(auth, email, password);

      showMessage("Welcome back!", "success");

      redirectUser();

    } catch (error) {
      showMessage(getErrorMessage(error));
    }
  });
}

// GOOGLE SIGN-IN
if (googleSignIn) {
  googleSignIn.addEventListener("click", async () => {
    try {
      showMessage("Connecting to Google...", "success");

      await signInWithPopup(auth, googleProvider);

      showMessage("Google sign-in successful!", "success");

      redirectUser();

    } catch (error) {
      showMessage(getErrorMessage(error));
    }
  });
}

// FIREBASE ERROR MESSAGES
function getErrorMessage(error) {
  switch (error.code) {
    case "auth/email-already-in-use":
      return "This email is already registered.";

    case "auth/invalid-email":
      return "Please enter a valid email address.";

    case "auth/weak-password":
      return "Your password must be at least 6 characters.";

    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Incorrect email or password.";

    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";

    case "auth/popup-blocked":
      return "Your browser blocked the Google sign-in popup.";

    case "auth/unauthorized-domain":
      return "This website domain is not authorized in Firebase.";

    case "auth/network-request-failed":
      return "Network error. Please check your connection.";

    default:
      console.error("Firebase error:", error);
      return error.message || "Something went wrong. Please try again.";
  }
}
