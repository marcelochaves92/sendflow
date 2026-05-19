import type { Timestamp } from "firebase/firestore";
import type { Connection, Contact, Message } from "../types";

const toDate = (value: Timestamp | Date | null | undefined): Date | null => {
  if (!value) return null;
  if (value instanceof Date) return value;
  return value.toDate();
};

export const mapConnection = (
  id: string,
  data: Record<string, unknown>,
): Connection => ({
  id,
  userId: data.userId as string,
  name: data.name as string,
  createdAt: toDate(data.createdAt as Timestamp) ?? new Date(),
  updatedAt: toDate(data.updatedAt as Timestamp) ?? new Date(),
});

export const mapContact = (
  id: string,
  data: Record<string, unknown>,
): Contact => ({
  id,
  userId: data.userId as string,
  connectionId: data.connectionId as string,
  name: data.name as string,
  phone: data.phone as string,
  createdAt: toDate(data.createdAt as Timestamp) ?? new Date(),
  updatedAt: toDate(data.updatedAt as Timestamp) ?? new Date(),
});

export const mapMessage = (
  id: string,
  data: Record<string, unknown>,
): Message => ({
  id,
  userId: data.userId as string,
  connectionId: data.connectionId as string,
  contactIds: (data.contactIds as string[]) ?? [],
  body: data.body as string,
  status: data.status as Message["status"],
  scheduledAt: toDate(data.scheduledAt as Timestamp | null),
  sentAt: toDate(data.sentAt as Timestamp | null),
  createdAt: toDate(data.createdAt as Timestamp) ?? new Date(),
  updatedAt: toDate(data.updatedAt as Timestamp) ?? new Date(),
});
