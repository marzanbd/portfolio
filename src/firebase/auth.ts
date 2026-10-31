import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { auth, googleProvider } from './config';

export const signInWithGoogle = async (): Promise<User> => {
  if (!auth) throw new Error('Firebase Auth is not configured.');
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
};

export const signInWithEmail = async (
  email: string,
  pass: string
): Promise<User> => {
  if (!auth) throw new Error('Firebase Auth is not configured.');
  const result = await signInWithEmailAndPassword(auth, email, pass);
  return result.user;
};

export const signUpWithEmail = async (
  email: string,
  pass: string
): Promise<User> => {
  if (!auth) throw new Error('Firebase Auth is not configured.');
  const result = await createUserWithEmailAndPassword(auth, email, pass);
  return result.user;
};

export const logOut = async (): Promise<void> => {
  if (!auth) return;
  await signOut(auth);
};

export const onAuthChange = (callback: (user: User | null) => void) => {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};
