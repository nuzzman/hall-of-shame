// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyBzho__8bRKAFWr4oyZ9NzjhMLBgpsBUGc",
    authDomain: "hall-of-shame-fe48a.firebaseapp.com",
    projectId: "hall-of-shame-fe48a",
    storageBucket: "hall-of-shame-fe48a.firebasestorage.app",
    messagingSenderId: "647571511581",
    appId: "G-T8CP3W40J3"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
