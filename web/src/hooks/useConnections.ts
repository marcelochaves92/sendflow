import { useEffect, useState } from "react";
import {
  createConnection,
  deleteConnection,
  subscribeToConnections,
  updateConnection,
} from "../services/connections";
import type { Connection, ConnectionInput } from "../types";

export const useConnections = (userId: string | undefined) => {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setConnections([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeToConnections(
      userId,
      (items) => {
        setConnections(items);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [userId]);

  const add = async (input: ConnectionInput) => {
    if (!userId) throw new Error("Usuário não autenticado");
    await createConnection(userId, input);
  };

  const update = async (id: string, input: ConnectionInput) => {
    await updateConnection(id, input);
  };

  const remove = async (id: string) => {
    await deleteConnection(id);
  };

  return { connections, loading, error, add, update, remove };
};
