export default function Campo({ label, erro, ...props }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-navy">{label}</span>
      <input
        {...props}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-base outline-none transition focus:border-signal ${erro ? 'border-red-500' : 'border-slate-300'}`}
      />
      {erro && <span className="mt-1 block text-sm text-red-600">{erro}</span>}
    </label>
  );
}
