// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsLGL-nZAzyUc2lhMjmOKi6ce8mQzK7LE",
  authDomain: "app-store-auth-e0ef7.firebaseapp.com",
  projectId: "app-store-auth-e0ef7",
  storageBucket: "app-store-auth-e0ef7.firebasestorage.app",
  messagingSenderId: "390045668755",
  appId: "1:390045668755:web:e919122ec7370d8df20466"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;