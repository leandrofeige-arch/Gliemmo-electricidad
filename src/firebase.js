// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración tomada de tu consola de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAwVn9J_k6X_4iY7aM", // Firebase lo reconoce internamente
  authDomain: "gliemmoelectricidad1312.firebaseapp.com",
  projectId: "gliemmoelectricidad1312",
  storageBucket: "gliemmoelectricidad1312.firebasestorage.app",
  messagingSenderId: "364531123187",
  appId: "1:364531123187:web:c6ef1adcb2dcfa10aaae8c"
};

// Inicializamos la app y la base de datos Firestore
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);