import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PackagePlus, PackageCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { contarEntregas, listarEntregas } from '../services/entregas.js';
import EntregaCard from '../components/EntregaCard.jsx';
import Aviso from '../components/Aviso.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [total, setTotal] = useState(null);
  const [recentes, setRecentes] = useState([]);
  const [erro, setErro] = useState('');
  const nome = (user.user_metadata?.full_name || user.email).split(' ')[0];

  useEffect(() => {
    Promise.all([contarEntregas(user.id), listarEntregas(user.id, 3)])
      .then(([t, r]) => { setTotal(t); setRecentes(r); })
      .catch((e) => setErro(e.message));
  }, [user.id]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">Olá, {nome}</h1>
        <p className="text-slate-600">Pronto para a próxima entrega?</p>
      </div>
      <div className="flex items-center gap-4 rounded-2xl bg-navy p-5 text-white">
        <PackageCheck size={36} className="text-signal" />
        <div>
          <p className="text-4xl font-extrabold leading-none">{total ?? '–'}</p>
          <p className="text-sm text-white/70">entregas realizadas</p>
        </div>
      </div>
      <Link to="/nova-entrega" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-signal py-4 text-lg font-bold text-white active:bg-signal-dark">
        <PackagePlus size={22} /> Nova Entrega
      </Link>
      <Aviso>{erro}</Aviso>
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-bold text-navy">Entregas recentes</h2>
          <Link to="/historico" className="text-sm font-semibold text-signal">Ver todas</Link>
        </div>
        {recentes.length === 0 && !erro && total !== null && (
          <p className="rounded-2xl bg-white p-5 text-center text-slate-500 ring-1 ring-slate-200">
            Nenhuma entrega ainda. Toque em Nova Entrega para registrar a primeira.
          </p>
        )}
        {recentes.map((e) => <EntregaCard key={e.id} e={e} compacto />)}
      </section>
    </div>
  );
}
