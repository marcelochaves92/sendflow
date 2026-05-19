import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { getFirebaseDb } from "../lib/firebase";
import { mapMessage } from "../lib/mappers";
import { sortByCreatedAtDesc } from "../lib/sort";
import type { Message, MessageInput, MessageStatus } from "../types";

const messagesRef = () => collection(getFirebaseDb(), "messages");

const buildMessagePayload = (input: MessageInput) => {
  const isScheduled = input.schedule && input.scheduledAt;

  if (isScheduled) {
    return {
      body: input.body.trim(),
      contactIds: input.contactIds,
      status: "scheduled" as MessageStatus,
      scheduledAt: Timestamp.fromDate(input.scheduledAt!),
      sentAt: null,
    };
  }

  return {
    body: input.body.trim(),
    contactIds: input.contactIds,
    status: "sent" as MessageStatus,
    scheduledAt: null,
    sentAt: serverTimestamp(),
  };
};

export const subscribeToMessages = (
  userId: string,
  connectionId: string,
  status: MessageStatus,
  onData: (items: Message[]) => void,
  onError: (error: Error) => void,
) => {
  const q = query(
    messagesRef(),
    where("userId", "==", userId),
    where("connectionId", "==", connectionId),
    where("status", "==", status),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) =>
        mapMessage(docSnap.id, docSnap.data()),
      );
      onData(sortByCreatedAtDesc(items));
    },
    onError,
  );
};

export const createMessage = async (
  userId: string,
  connectionId: string,
  input: MessageInput,
) => {
  const now = serverTimestamp();
  const payload = buildMessagePayload(input);

  return addDoc(messagesRef(), {
    userId,
    connectionId,
    ...payload,
    createdAt: now,
    updatedAt: now,
  });
};

export const updateMessage = async (
  messageId: string,
  input: MessageInput,
) => {
  const payload = buildMessagePayload(input);
  return updateDoc(doc(getFirebaseDb(), "messages", messageId), {
    ...payload,
    updatedAt: serverTimestamp(),
  });
};

export const deleteMessage = async (messageId: string) =>
  deleteDoc(doc(getFirebaseDb(), "messages", messageId));
