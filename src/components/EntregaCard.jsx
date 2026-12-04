import { Clock, MapPin, User } from 'lucide-react';

export default function EntregaCard({ e, compacto = false }) {
  const data = new Date(e.criado_em).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      {!compacto && <img src={e.foto_url} alt={`Comprovante ${e.codigo_rastreio}`} loading="lazy" className="h-44 w-full object-cover" />}
      <div className="space-y-1.5 p-4">
        <div className="flex items-center gap-3">
          {compacto && <img src={e.foto_url} alt="" loading="lazy" className="h-12 w-12 rounded-lg object-cover" />}
          <h3 className="font-bold text-navy">{e.codigo_rastreio}</h3>
        </div>
        <p className="flex items-center gap-2 text-sm text-slate-600"><User size={15} /> {e.recebedor_nome}</p>
        <p className="flex items-center gap-2 text-sm text-slate-600"><Clock size={15} /> {data}</p>
        {!compacto && (
          <p className="flex items-center gap-2 text-sm text-slate-600">
            <MapPin size={15} /> {e.latitude.toFixed(6)}, {e.longitude.toFixed(6)}
          </p>
        )}
      </div>
    </article>
  );
}
