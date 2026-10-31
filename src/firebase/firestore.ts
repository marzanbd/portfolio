import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db } from './config';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  createdAt?: unknown;
}

export const saveInquiry = async (
  data: Omit<ContactMessage, 'createdAt'>
): Promise<string> => {
  if (!db) throw new Error('Firestore is not configured.');
  const docRef = await addDoc(collection(db, 'inquiries'), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getRecentInquiries = async (maxResults = 10) => {
  if (!db) return [];
  const q = query(
    collection(db, 'inquiries'),
    orderBy('createdAt', 'desc'),
    limit(maxResults)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};
