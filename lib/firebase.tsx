// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzttOLYhwotx1E2IPgsFKewerYHKnLNAk",
  authDomain: "nextjs-app-bfe4f.firebaseapp.com",
  projectId: "nextjs-app-bfe4f",
  storageBucket: "nextjs-app-bfe4f.firebasestorage.app",
  messagingSenderId: "763451014037",
  appId: "1:763451014037:web:cc621d5792746a856b149c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export { app };
