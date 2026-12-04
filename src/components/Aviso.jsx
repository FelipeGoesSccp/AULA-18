export default function Aviso({ tipo = 'erro', children }) {
  if (!children) return null;
  const cor = tipo === 'ok' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200';
  return <div role="alert" className={`rounded-xl border px-4 py-3 text-sm ${cor}`}>{children}</div>;
}
