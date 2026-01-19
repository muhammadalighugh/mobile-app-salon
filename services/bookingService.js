import { db, auth } from './firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const saveBooking = async (service, date, time) => {
  const user = auth.currentUser;
  if (!user) throw new Error("User not logged in");

  return await addDoc(collection(db, "appointments"), {
    userId: user.uid,
    serviceName: service.name,
    date: date,
    time: time,
    status: 'pending',
    createdAt: serverTimestamp(),
  });
};