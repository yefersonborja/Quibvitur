import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from './store';
import AppLayout from '../components/AppLayout';
import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';

import ExplorePage from '../features/explore/ExplorePage';
import DestinationDetailPage from '../features/explore/DestinationDetailPage';
import HomePage from '../features/feed/HomePage';
import CapturePage from '../features/capture/CapturePage';
import ChatsPage from '../features/chat/ChatsPage';
import ChatDetailPage from '../features/chat/ChatDetailPage';
import ProfilePage from '../features/profile/ProfilePage';


// Placeholder components for pages
// These will be replaced with the actual feature components later

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="home" element={<HomePage />} />
            <Route path="explore" element={<ExplorePage />} />
            <Route path="explore/:id" element={<DestinationDetailPage />} />
            <Route path="capture" element={<CapturePage />} />
            <Route path="chats" element={<ChatsPage />} />
            <Route path="chats/:id" element={<ChatDetailPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
