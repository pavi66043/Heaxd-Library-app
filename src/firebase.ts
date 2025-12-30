import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDJhBDQ0vN2Kp9AK1nMvfnpymhCkQ5fZWM",
  authDomain: "hexad-library-dd585.firebaseapp.com",
  projectId: "hexad-library-dd585",
  storageBucket: "hexad-library-dd585.firebasestorage.app",
  messagingSenderId: "264934892028",
  appId: "1:264934892028:web:cbd0dc70f96cdb4f52d279",
  measurementId: "G-X8LKJVR52W"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
