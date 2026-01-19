import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCyD6xLbxqMOEX9PU7P6Hjv_Pa1DKVCuNA",
  authDomain: "appointmentbooker-86300.firebaseapp.com",
  projectId: "appointmentbooker-86300",
  storageBucket: "appointmentbooker-86300.firebasestorage.app",
  messagingSenderId: "680394144086",
  appId: "1:680394144086:web:07664a097baa92c487fef7",
  measurementId: "G-4KNTTR09YH"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export const db = getFirestore(app);
