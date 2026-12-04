import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Cadastro from './pages/Cadastro.jsx';
import Dashboard from './pages/Dashboard.jsx';
import NovaEntrega from './pages/NovaEntrega.jsx';
import Historico from './pages/Historico.jsx';

function Protegida({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="grid h-full place-items-center text-navy">Carregando…</div>;
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" replace />;
}

function Publica({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/" replace /> : children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Publica><Login /></Publica>} />
      <Route path="/cadastro" element={<Publica><Cadastro /></Publica>} />
      <Route path="/" element={<Protegida><Dashboard /></Protegida>} />
      <Route path="/nova-entrega" element={<Protegida><NovaEntrega /></Protegida>} />
      <Route path="/historico" element={<Protegida><Historico /></Protegida>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
