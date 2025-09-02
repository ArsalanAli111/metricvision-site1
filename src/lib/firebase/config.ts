
// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "metricvision-d3fyq",
  "appId": "1:477518170628:web:f07a201ca11d75cabc0351",
  "storageBucket": "metricvision-d3fyq.firebasestorage.app",
  "apiKey": "AIzaSyCdKzyL9Fe0jHPFj0nFF59oKHnP4etU8Y0",
  "authDomain": "metricvision-d3fyq.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "477518170628"
};

// Initialize Firebase
let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

const db = getFirestore(app);
const auth = getAuth(app);


export { db, auth };
