// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBcHSTfxhARseiWHSyHtOwZ9S7rvt1DrZY",
  authDomain: "studymate-393ec.firebaseapp.com",
  projectId: "studymate-393ec",
  storageBucket: "studymate-393ec.firebasestorage.app",
  messagingSenderId: "708921327868",
  appId: "1:708921327868:web:8b2cd453f4c5549af2d779",
  measurementId: "G-QX6F0076GH"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Google Sign-In function
// function googleLogin() {
//   signInWithPopup(auth, provider)
//     .then((result) => {
//       // Login success
//       const user = result.user;
//       console.log("Logged in:", user.email);

//       // Redirect to dashboard
//       window.location.href = "dashboard.html";
//     })
//     .catch((error) => {
//       console.error("Login error:", error.message);
//     });
// }

function googleLogin() {
  signInWithPopup(auth, provider)
    .then((result) => {
      console.log("User:", result.user.email);
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      console.error("Auth error:", error.code, error.message);
    });
}


// Attach to button


const googleBtn = document.getElementById("google-login");
const startStudyingBtn = document.getElementById("start-studying");
const getStartedBtn = document.getElementById("get-started");

if (googleBtn) {
  googleBtn.addEventListener("click", googleLogin);
}

if (startStudyingBtn) {
  startStudyingBtn.addEventListener("click", googleLogin);
}

if (getStartedBtn) {
  getStartedBtn.addEventListener("click", googleLogin);
}

