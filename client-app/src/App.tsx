import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import type { ReactNode } from 'react';
import './App.css';

// Lazy placeholders - these pages will be created later
function LoginPage() {
  return <div className="page"><h2>Login Page</h2><p>Coming soon...</p></div>;
}

function RegisterPage() {
  return <div className="page"><h2>Register Page</h2><p>Coming soon...</p></div>;
}

function TodosPage() {
  return <div className="page"><h2>Todos Page</h2><p>Coming soon...</p></div>;
}

function ProfilePage() {
  return <div className="page"><h2>Profile Page</h2><p>Coming soon...</p></div>;
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Navigate to={isAuthenticated ? '/todos' : '/login'} replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/todos"
        element={
          <ProtectedRoute>
            <TodosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return <AppRoutes />;
}

export default App;
