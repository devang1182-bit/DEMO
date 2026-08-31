// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyANLKtxtS6zgB4mxnArecgV1a0Jd1ALtDY",
  authDomain: "fir-53ca5.firebaseapp.com",
  projectId: "fir-53ca5",
  storageBucket: "fir-53ca5.firebasestorage.app",
  messagingSenderId: "730076675930",
  appId: "1:730076675930:web:d3a66dde25b1bff300fd63",
  measurementId: "G-VW3DQEF9G9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();
