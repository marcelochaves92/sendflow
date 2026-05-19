import { useEffect, useState } from "react";
import {
  createMessage,
  deleteMessage,
  subscribeToMessages,
  updateMessage,
} from "../services/messages";
import type { Message, MessageInput, MessageStatus } from "../types";

export const useMessages = (
  userId: string | undefined,
  connectionId: string | undefined,
  status: MessageStatus,
) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId || !connectionId) {
      setMessages([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeToMessages(
      userId,
      connectionId,
      status,
      (items) => {
        setMessages(items);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId, connectionId, status]);

  const add = async (input: MessageInput) => {
    if (!userId || !connectionId) throw new Error("Contexto inválido");
    await createMessage(userId, connectionId, input);
  };

  const update = async (id: string, input: MessageInput) => {
    await updateMessage(id, input);
  };

  const remove = async (id: string) => {
    await deleteMessage(id);
  };

  return { messages, loading, error, add, update, remove };
};
