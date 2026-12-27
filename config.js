// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC_ZdsLX0W9AlChyZvPaMxeHaxe8LJSeyU",
  authDomain: "learn-23a36.firebaseapp.com",
  projectId: "learn-23a36",
  storageBucket: "learn-23a36.firebasestorage.app",
  messagingSenderId: "926382542995",
  appId: "1:926382542995:web:39f74481ef2a07ebfe3d66",
  measurementId: "G-WGFTFM4RYR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
