// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDu5TpFvrrBbEN-sh1v9JehYFF2Twaf-Sk",
  authDomain: "ideacraft-ai-c48c6.firebaseapp.com",
  projectId: "ideacraft-ai-c48c6",
  storageBucket: "ideacraft-ai-c48c6.appspot.com",
  messagingSenderId: "403927713301",
  appId: "1:403927713301:web:dedf335394f78923b7396a"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
