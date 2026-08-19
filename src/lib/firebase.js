import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

export const firebaseEnabled = Boolean(config.apiKey && config.projectId && config.appId);

let db = null;

if (firebaseEnabled) {
  const app = initializeApp(config);
  db = getFirestore(app);
}

export async function savePeriodToFirebase(period) {
  if (!db) throw new Error("Firebase n'est pas configuré.");
  return addDoc(collection(db, "cadencePeriods"), period);
}

export async function loadPeriodsFromFirebase() {
  if (!db) throw new Error("Firebase n'est pas configuré.");
  const q = query(collection(db, "cadencePeriods"), orderBy("firstDay", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
