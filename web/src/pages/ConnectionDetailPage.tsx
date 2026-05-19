import { Alert, Box, Tab, Tabs, Typography } from "@mui/material";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { ContactList } from "../components/contacts/ContactList";
import { MessageList } from "../components/messages/MessageList";
import { useAuth } from "../hooks/useAuth";
import { useConnections } from "../hooks/useConnections";
import { useContacts } from "../hooks/useContacts";
import { useMessages } from "../hooks/useMessages";
import type { MessageStatus } from "../types";

export const ConnectionDetailPage = () => {
  const { connectionId } = useParams();
  const { user } = useAuth();
  const { connections } = useConnections(user?.uid);
  const { contacts, loading: contactsLoading, add, update, remove } =
    useContacts(user?.uid, connectionId);

  const [tab, setTab] = useState(0);
  const [messageStatus, setMessageStatus] = useState<MessageStatus>("sent");

  const {
    messages,
    loading: messagesLoading,
    add: addMessage,
    update: updateMessage,
    remove: removeMessage,
  } = useMessages(user?.uid, connectionId, messageStatus);

  const connection = connections.find((item) => item.id === connectionId);

  if (!connectionId) {
    return <Alert severity="error">Conexão não encontrada</Alert>;
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700 }} className="mb-4">
        {connection?.name ?? "Conexão"}
      </Typography>

      <Tabs value={tab} onChange={(_, value) => setTab(value)} className="mb-4">
        <Tab label="Contatos" />
        <Tab label="Mensagens" />
      </Tabs>

      {tab === 0 && (
        <ContactList
          contacts={contacts}
          loading={contactsLoading}
          onAdd={add}
          onUpdate={update}
          onRemove={remove}
        />
      )}

      {tab === 1 && (
        <MessageList
          messages={messages}
          contacts={contacts}
          loading={messagesLoading}
          status={messageStatus}
          onStatusChange={setMessageStatus}
          onAdd={addMessage}
          onUpdate={updateMessage}
          onRemove={removeMessage}
        />
      )}
    </Box>
  );
};
