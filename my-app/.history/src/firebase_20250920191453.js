// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvDaHJzIoVMPf8q8yQZOK0cE6_yBPYWLQ",
  authDomain: "altin-tak.firebaseapp.com",
  projectId: "altin-tak",
  storageBucket: "altin-tak.firebasestorage.app",
  messagingSenderId: "595673060356",
  appId: "1:595673060356:web:41cc9400478e1e2aec9151",
  measurementId: "G-6K9X56PHHB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);