import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { listarEntregas } from '../services/entregas.js';
import EntregaCard from '../components/EntregaCard.jsx';
import Aviso from '../components/Aviso.jsx';

export default function Historico() {
  const { user } = useAuth();
  const [lista, setLista] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    listarEntregas(user.id).then(setLista).catch((e) => { setErro(e.message); setLista([]); });
  }, [user.id]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold text-navy">Histórico de entregas</h1>
      <Aviso>{erro}</Aviso>
      {lista === null && <p className="text-slate-500">Carregando…</p>}
      {lista?.length === 0 && !erro && (
        <p className="rounded-2xl bg-white p-5 text-center text-slate-500 ring-1 ring-slate-200">
          Você ainda não registrou entregas.
        </p>
      )}
      {lista?.map((e) => <EntregaCard key={e.id} e={e} />)}
    </div>
  );
}
