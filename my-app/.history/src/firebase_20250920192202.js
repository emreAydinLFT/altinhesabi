import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCvDaHJzIoVMPf8q8yQZOK0cE6_yBPYWLQ",
  authDomain: "altin-tak.firebaseapp.com",
  projectId: "altin-tak",
  storageBucket: "altin-tak.firebasestorage.app",
  messagingSenderId: "595673060356",
  appId: "1:595673060356:web:41cc9400478e1e2aec9151",
  measurementId: "G-6K9X56PHHB",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
