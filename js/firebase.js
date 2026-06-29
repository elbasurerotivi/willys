// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAz9XHfFQWgTClf8gLn4Ri12JHVitAmA4U",
  authDomain: "willy-s-6f6e4.firebaseapp.com",
  
  databaseURL: "https://willy-s-6f6e4-default-rtdb.firebaseio.com",
  
  projectId: "willy-s-6f6e4",
  storageBucket: "willy-s-6f6e4.firebasestorage.app",
  messagingSenderId: "852499850297",
  appId: "1:852499850297:web:1924f97dd688bbf4ac19e8",
  measurementId: "G-1HYXT4Z754"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);