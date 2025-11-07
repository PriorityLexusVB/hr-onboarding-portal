
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './pages/admin/AdminLayout';
import AdminPacketList from './pages/admin/AdminPacketList';
import AdminPacketNew from './pages/admin/AdminPacketNew';
import AdminPacketDetail from './pages/admin/AdminPacketDetail';
import CandidateOnboarding from './pages/candidate/CandidateOnboarding';
import Home from './pages/Home';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      
      {/* Admin Flow */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="packets" element={<AdminPacketList />} />
        <Route path="packets/new" element={<AdminPacketNew />} />
        <Route path="packets/:id" element={<AdminPacketDetail />} />
        <Route index element={<Navigate to="packets" replace />} />
      </Route>

      {/* Candidate Flow */}
      <Route path="/onboard/:token" element={<CandidateOnboarding />} />
      
      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
