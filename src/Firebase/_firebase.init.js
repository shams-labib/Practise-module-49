// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBbA_VYq18HoqgePVbOaEcoYI3X3UcqQYc",
  authDomain: "module-49-practise.firebaseapp.com",
  projectId: "module-49-practise",
  storageBucket: "module-49-practise.firebasestorage.app",
  messagingSenderId: "100339317045",
  appId: "1:100339317045:web:001a84d06e8b9862ddb47c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)