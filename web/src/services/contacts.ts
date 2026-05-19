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
import { mapContact } from "../lib/mappers";
import { sortByCreatedAtDesc } from "../lib/sort";
import { normalizePhone } from "../lib/phone";
import type { Contact, ContactInput } from "../types";

const contactsRef = () => collection(getFirebaseDb(), "contacts");

export const subscribeToContacts = (
  userId: string,
  connectionId: string,
  onData: (items: Contact[]) => void,
  onError: (error: Error) => void,
) => {
  const q = query(
    contactsRef(),
    where("userId", "==", userId),
    where("connectionId", "==", connectionId),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) =>
        mapContact(docSnap.id, docSnap.data()),
      );
      onData(sortByCreatedAtDesc(items));
    },
    onError,
  );
};

export const createContact = async (
  userId: string,
  connectionId: string,
  input: ContactInput,
) => {
  const now = serverTimestamp();
  return addDoc(contactsRef(), {
    userId,
    connectionId,
    name: input.name.trim(),
    phone: normalizePhone(input.phone),
    createdAt: now,
    updatedAt: now,
  });
};

export const updateContact = async (
  contactId: string,
  input: ContactInput,
) =>
  updateDoc(doc(getFirebaseDb(), "contacts", contactId), {
    name: input.name.trim(),
    phone: normalizePhone(input.phone),
    updatedAt: serverTimestamp(),
  });

export const deleteContact = async (contactId: string) =>
  deleteDoc(doc(getFirebaseDb(), "contacts", contactId));
