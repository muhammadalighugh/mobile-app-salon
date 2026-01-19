import { db } from './firebaseConfig';
import { doc, deleteDoc } from 'firebase/firestore';

export const cancelBooking = async (appointmentId) => {
  const appointmentRef = doc(db, "appointments", appointmentId);
  return await deleteDoc(appointmentRef);
};