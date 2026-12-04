import { PackageCheck } from 'lucide-react';

export default function Logo({ claro = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-signal text-white">
        <PackageCheck size={22} />
      </span>
      <span className={`text-xl font-extrabold tracking-tight ${claro ? 'text-white' : 'text-navy'}`}>
        LogiTrack <span className="text-signal">POD</span>
      </span>
    </div>
  );
}
