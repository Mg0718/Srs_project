import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';

// Import Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import Applications from './pages/Applications';
import Interviews from './pages/Interviews';
import Reports from './pages/Reports';
import StatusTracker from './pages/StatusTracker';
import PostJob from './pages/PostJob';
import Apply from './pages/Apply';
import ViewApplications from './pages/ViewApplications';

import './App.css';

// Protected Route Component with Role-Based Access
function ProtectedRoute({ children, allowedRoles, roleName }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-foreground">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-background p-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Access Denied</h1>
            <p className="text-muted-foreground mb-6">
              {roleName} role does not have access to this page.
            </p>
            <a href="/dashboard" className="text-primary hover:underline font-medium">
              Go back to Dashboard
            </a>
          </div>
        </div>
      </Layout>
    );
  }

  return children;
}

function AppContent() {
  return (
    <Routes>
      {/* Public Routes - No Layout */}
      <Route path="/" element={<Home />} />
      
      {/* Auth Routes - Redirect to dashboard if already logged in */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Admin Only Routes */}
      <Route
        path="/reports"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Layout>
              <Reports />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/post-job"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Layout>
              <PostJob />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Admin & Recruiter Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin', 'recruiter']}>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/applications"
        element={
          <ProtectedRoute allowedRoles={['admin', 'recruiter']}>
            <Layout>
              <Applications />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/jobs/:id/applications"
        element={
          <ProtectedRoute allowedRoles={['admin', 'recruiter']}>
            <Layout>
              <ViewApplications />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* All Authenticated Users */}
      <Route
        path="/jobs"
        element={
          <ProtectedRoute allowedRoles={['admin', 'recruiter', 'applicant']}>
            <Layout>
              <Jobs />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/jobs/:id"
        element={
          <ProtectedRoute allowedRoles={['admin', 'recruiter', 'applicant']}>
            <Layout>
              <JobDetails />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/jobs/:id/apply"
        element={
          <ProtectedRoute allowedRoles={['admin', 'recruiter', 'applicant']}>
            <Layout>
              <Apply />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/interviews"
        element={
          <ProtectedRoute allowedRoles={['admin', 'recruiter', 'applicant']}>
            <Layout>
              <Interviews />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/status"
        element={
          <ProtectedRoute allowedRoles={['admin', 'recruiter', 'applicant']}>
            <Layout>
              <StatusTracker />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
