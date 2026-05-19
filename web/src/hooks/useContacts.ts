import { useEffect, useState } from "react";
import {
  createContact,
  deleteContact,
  subscribeToContacts,
  updateContact,
} from "../services/contacts";
import type { Contact, ContactInput } from "../types";

export const useContacts = (
  userId: string | undefined,
  connectionId: string | undefined,
) => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId || !connectionId) {
      setContacts([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeToContacts(
      userId,
      connectionId,
      (items) => {
        setContacts(items);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId, connectionId]);

  const add = async (input: ContactInput) => {
    if (!userId || !connectionId) throw new Error("Contexto inválido");
    await createContact(userId, connectionId, input);
  };

  const update = async (id: string, input: ContactInput) => {
    await updateContact(id, input);
  };

  const remove = async (id: string) => {
    await deleteContact(id);
  };

  return { contacts, loading, error, add, update, remove };
};
