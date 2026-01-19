import { auth, db } from './firebaseConfig';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export const login = (email, password) => 
  signInWithEmailAndPassword(auth, email, password);

export const register = async (email, password, name, phone) => {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  const uid = res.user.uid;
  
  // Store extra user details in Firestore
  await setDoc(doc(db, "users", uid), {
    uid,
    name,
    email,
    phone,
    createdAt: new Date(),
  });
  return res;
};

export const logout = () => signOut(auth);