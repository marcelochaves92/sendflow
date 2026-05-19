import { useAuth } from "../hooks/useAuth";
import { useConnections } from "../hooks/useConnections";
import { ConnectionList } from "../components/connections/ConnectionList";

export const ConnectionsPage = () => {
  const { user } = useAuth();
  const { connections, loading, error, add, update, remove } = useConnections(
    user?.uid,
  );

  return (
    <ConnectionList
      connections={connections}
      loading={loading}
      error={error}
      onAdd={add}
      onUpdate={update}
      onRemove={remove}
    />
  );
};
