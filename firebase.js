import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDs3IRfXFcBNbs6tz4qWihTpCwb5S0OmW8",
  authDomain: "copa-2026-24d2d.firebaseapp.com",
  projectId: "copa-2026-24d2d",
  storageBucket: "copa-2026-24d2d.firebasestorage.app",
  messagingSenderId: "394647264028",
  appId: "1:394647264028:web:0d509cd4e31d72288138d9"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);