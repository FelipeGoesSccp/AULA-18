import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Crosshair, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { tirarFoto } from '../services/camera.js';
import { obterLocalizacao } from '../services/geolocation.js';
import { registrarEntrega } from '../services/entregas.js';
import { notificarEntrega } from '../services/notifications.js';
import Campo from '../components/Campo.jsx';
import Aviso from '../components/Aviso.jsx';

const btnSec = 'flex w-full items-center justify-center gap-2 rounded-xl border-2 border-navy bg-white py-3 font-bold text-navy active:bg-slate-100 disabled:opacity-60';

export default function NovaEntrega() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [codigo, setCodigo] = useState('');
  const [recebedor, setRecebedor] = useState('');
  const [foto, setFoto] = useState(null);
  const [gps, setGps] = useState(null);
  const [erros, setErros] = useState({});
  const [msg, setMsg] = useState({ tipo: 'erro', texto: '' });
  const [carregando, setCarregando] = useState('');

  const aviso = (texto, tipo = 'erro') => setMsg({ texto, tipo });

  async function abrirCamera() {
    setCarregando('foto'); aviso('');
    try { setFoto(await tirarFoto()); setErros((x) => ({ ...x, foto: undefined })); }
    catch (e) { if (!/cancel/i.test(e.message)) aviso(e.message || 'Não foi possível abrir a câmera.'); }
    setCarregando('');
  }

  async function pegarGps() {
    setCarregando('gps'); aviso('');
    try { setGps(await obterLocalizacao()); setErros((x) => ({ ...x, gps: undefined })); }
    catch (e) { aviso(e.message || 'Não foi possível obter a localização.'); }
    setCarregando('');
  }

  async function confirmar(ev) {
    ev.preventDefault();
    const er = {};
    if (!codigo.trim()) er.codigo = 'Informe o código de rastreio.';
    if (!recebedor.trim()) er.recebedor = 'Informe o nome de quem recebeu.';
    if (!foto) er.foto = 'Tire a foto do pacote ou canhoto.';
    if (!gps) er.gps = 'Obtenha a localização GPS.';
    setErros(er); aviso('');
    if (Object.keys(er).length) return;

    setCarregando('salvar');
    try {
      await registrarEntrega({
        user, codigo: codigo.trim(), recebedor: recebedor.trim(),
        blob: foto.blob, ext: foto.ext, latitude: gps.latitude, longitude: gps.longitude,
      });
      await notificarEntrega(codigo.trim()); // somente apos salvar no banco
      aviso('Entrega registrada com sucesso!', 'ok');
      setTimeout(() => nav('/historico'), 1200);
    } catch (e) {
      aviso(e.message);
      setCarregando('');
    }
  }

  return (
    <form onSubmit={confirmar} noValidate className="space-y-4 pb-4">
      <h1 className="text-2xl font-extrabold text-navy">Nova entrega</h1>
      <Campo label="Código de rastreio" value={codigo} erro={erros.codigo} autoCapitalize="characters"
        onChange={(e) => setCodigo(e.target.value)} />
      <Campo label="Nome do recebedor" value={recebedor} erro={erros.recebedor} autoComplete="off"
        onChange={(e) => setRecebedor(e.target.value)} />

      <section className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
        {foto && <img src={foto.previewUrl} alt="Foto capturada" className="h-52 w-full rounded-xl object-cover" />}
        <button type="button" onClick={abrirCamera} disabled={!!carregando} className={btnSec}>
          <Camera size={20} /> {carregando === 'foto' ? 'Abrindo câmera…' : foto ? 'Tirar outra foto' : 'Abrir câmera'}
        </button>
        {erros.foto && <p className="text-sm text-red-600">{erros.foto}</p>}
      </section>

      <section className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
        {gps && (
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div><dt className="text-slate-500">Latitude</dt><dd className="font-bold text-navy">{gps.latitude.toFixed(6)}</dd></div>
            <div><dt className="text-slate-500">Longitude</dt><dd className="font-bold text-navy">{gps.longitude.toFixed(6)}</dd></div>
          </dl>
        )}
        <button type="button" onClick={pegarGps} disabled={!!carregando} className={btnSec}>
          <Crosshair size={20} /> {carregando === 'gps' ? 'Buscando sinal GPS…' : gps ? 'Atualizar localização' : 'Obter localização GPS'}
        </button>
        {erros.gps && <p className="text-sm text-red-600">{erros.gps}</p>}
      </section>

      <Aviso tipo={msg.tipo}>{msg.texto}</Aviso>
      <button disabled={!!carregando} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-signal py-4 text-lg font-bold text-white active:bg-signal-dark disabled:opacity-60">
        <CheckCircle2 size={22} /> {carregando === 'salvar' ? 'Enviando…' : 'Confirmar Entrega'}
      </button>
    </form>
  );
}
