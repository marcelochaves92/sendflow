import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { getFirebaseDb } from "../lib/firebase";
import { mapConnection } from "../lib/mappers";
import { sortByCreatedAtDesc } from "../lib/sort";
import type { Connection, ConnectionInput } from "../types";

const connectionsRef = () => collection(getFirebaseDb(), "connections");

export const subscribeToConnections = (
  userId: string,
  onData: (items: Connection[]) => void,
  onError: (error: Error) => void,
) => {
  const q = query(connectionsRef(), where("userId", "==", userId));

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) =>
        mapConnection(docSnap.id, docSnap.data()),
      );
      onData(sortByCreatedAtDesc(items));
    },
    onError,
  );
};

export const createConnection = async (
  userId: string,
  input: ConnectionInput,
) => {
  const now = serverTimestamp();
  return addDoc(connectionsRef(), {
    userId,
    name: input.name.trim(),
    createdAt: now,
    updatedAt: now,
  });
};

export const updateConnection = async (
  connectionId: string,
  input: ConnectionInput,
) =>
  updateDoc(doc(getFirebaseDb(), "connections", connectionId), {
    name: input.name.trim(),
    updatedAt: serverTimestamp(),
  });

export const deleteConnection = async (connectionId: string) =>
  deleteDoc(doc(getFirebaseDb(), "connections", connectionId));
