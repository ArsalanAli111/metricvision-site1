// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "metricvision-d3fyq",
  "appId": "1:477518170628:web:f07a201ca11d75cabc0351",
  "storageBucket": "metricvision-d3fyq.appspot.com",
  "apiKey": "AIzaSyCdKzyL9Fe0jHPFj0nFF59oKHnP4etU8Y0",
  "authDomain": "metricvision-d3fyq.firebaseapp.com",
  "messagingSenderId": "477518170628"
};

// Initialize Firebase
let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
