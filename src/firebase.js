import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyCKFi2F6vCrP04EYjzuZQBhcmlDwAGQLQQ",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    "profile-web2201gz.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "profile-web2201gz",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "profile-web2201gz.appspot.com",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "973041000611",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:973041000611:web:764c2fef5628c79e5cdf16",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
