import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './layouts/Layout';
import { useTicketStore } from './store/useTicketStore';
import { KanbanBoard } from './components/KanbanBoard';
import { ChatPage } from './pages/ChatPage';
import { SettingsPage } from './pages/SettingsPage';

function App() {
  const initializeMockData = useTicketStore(state => state.initializeMockData);

  useEffect(() => {
    initializeMockData();
  }, [initializeMockData]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/kanban" replace />} />
          <Route path="kanban" element={<KanbanBoard />} />
          <Route path="chat" element={<ChatPage />} />
          <Route path="chat/:ticketId" element={<ChatPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/kanban" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
