import { NavLink, useNavigate } from 'react-router-dom';
import { History, Home, LogOut, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';

const itens = [
  { to: '/', rotulo: 'Início', Icone: Home },
  { to: '/nova-entrega', rotulo: 'Nova entrega', Icone: PlusCircle },
  { to: '/historico', rotulo: 'Histórico', Icone: History },
];

export default function Layout({ children }) {
  const { signOut } = useAuth();
  const nav = useNavigate();
  return (
    <div className="mx-auto flex h-full max-w-lg flex-col">
      <header className="flex items-center justify-between bg-navy px-5 pb-4 pt-[calc(env(safe-area-inset-top)+1rem)]">
        <Logo claro />
        <button
          aria-label="Sair"
          onClick={async () => { await signOut(); nav('/login'); }}
          className="rounded-lg p-2 text-white/80 hover:bg-white/10"
        >
          <LogOut size={20} />
        </button>
      </header>
      <main className="flex-1 overflow-y-auto px-4 py-5">{children}</main>
      <nav className="grid grid-cols-3 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]">
        {itens.map(({ to, rotulo, Icone }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2.5 text-xs font-semibold ${isActive ? 'text-signal' : 'text-slate-500'}`
            }
          >
            <Icone size={22} />
            {rotulo}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
