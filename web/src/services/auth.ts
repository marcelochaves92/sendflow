import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { getFirebaseAuth } from "../lib/firebase";

export const signUp = (email: string, password: string) =>
  createUserWithEmailAndPassword(getFirebaseAuth(), email, password);

export const signIn = (email: string, password: string) =>
  signInWithEmailAndPassword(getFirebaseAuth(), email, password);

export const logOut = () => signOut(getFirebaseAuth());

export const subscribeToAuth = (
  onUser: (user: User | null) => void,
  onError?: (error: Error) => void,
) =>
  onAuthStateChanged(
    getFirebaseAuth(),
    onUser,
    onError ?? ((error) => console.error(error)),
  );
