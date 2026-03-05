import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyASgfVgWp_XchMbhygauOrxnfkzCVNtEQY",
  authDomain: "myfirstproject-44324.firebaseapp.com",
  projectId: "myfirstproject-44324",
  storageBucket: "myfirstproject-44324.firebasestorage.app",
  messagingSenderId: "780895940012",
  appId: "1:780895940012:web:de05874c697d93deac1e09"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
