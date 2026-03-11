const { initializeApp } = require("firebase/app");
const { getDatabase } = require("firebase/database");

const firebaseConfig = {
  apiKey: "AIzaSyCUrBWi7OESo5d1hz8leaUlcnWrgJotmXU",
  authDomain: "appointment-scheduler-60642.firebaseapp.com",
  databaseURL: "https://appointment-scheduler-60642-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "appointment-scheduler-60642",
  storageBucket: "appointment-scheduler-60642.firebasestorage.app",
  messagingSenderId: "581079901294",
  appId: "1:581079901294:web:76c79d6d5b57469f15727f",
  measurementId: "G-VSFM3K9GM7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Realtime Database
const db = getDatabase(app);

console.log("✅ FIREBASE SUCCESS: Connected to Realtime Database!");

module.exports = db;