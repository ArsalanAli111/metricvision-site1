// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, initializeFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions";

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

// Initialize Firebase for the client
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

const auth = getAuth(app);
const db = initializeFirestore(app, {
    experimentalForceLongPolling: true,
});
const storage = getStorage(app);
const functions = getFunctions(app);

// NOTE: adminDb has been moved to the seed-database-flow.ts file
// to ensure it is only initialized and used on the server.

export { app, auth, db, storage, functions };
