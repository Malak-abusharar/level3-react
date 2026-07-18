// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBplfgm7eoxwt7oY6UYLO6MhHtW6axsGKE",
  authDomain: "react-level3-77cbb.firebaseapp.com",
  projectId: "react-level3-77cbb",
  storageBucket: "react-level3-77cbb.firebasestorage.app",
  messagingSenderId: "635862149463",
  appId: "1:635862149463:web:a7f783989b574a9fbc3612"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);