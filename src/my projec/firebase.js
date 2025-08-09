import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDDaC4LJ6bN0m0sYttPVkg4OejXJumfcZE",
  authDomain: "jumystechkz.firebaseapp.com",
  projectId: "jumystechkz",
  storageBucket: "jumystechkz.firebasestorage.app",
  messagingSenderId: "515344844542",
  appId: "1:515344844542:web:a0ee2cb0362f4c494887af",
  measurementId: "G-NYL64XKP2W"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);

export { auth, analytics };


