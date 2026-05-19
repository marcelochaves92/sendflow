export type MessageStatus = "scheduled" | "sent";

export interface Connection {
  id: string;
  userId: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Contact {
  id: string;
  userId: string;
  connectionId: string;
  name: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  userId: string;
  connectionId: string;
  contactIds: string[];
  body: string;
  status: MessageStatus;
  scheduledAt: Date | null;
  sentAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConnectionInput {
  name: string;
}

export interface ContactInput {
  name: string;
  phone: string;
}

export interface MessageInput {
  body: string;
  contactIds: string[];
  schedule: boolean;
  scheduledAt: Date | null;
}
