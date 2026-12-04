import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { supabaseConfigurado } from '../services/supabase.js';
import Logo from '../components/Logo.jsx';
import Campo from '../components/Campo.jsx';
import Aviso from '../components/Aviso.jsx';

export default function Login() {
  const { signIn } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ email: '', senha: '' });
  const [erros, setErros] = useState({});
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function enviar(ev) {
    ev.preventDefault();
    const er = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Informe um e-mail válido.';
    if (f.senha.length < 6) er.senha = 'A senha precisa ter ao menos 6 caracteres.';
    setErros(er); setMsg('');
    if (Object.keys(er).length) return;
    setBusy(true);
    const { error } = await signIn(f.email.trim(), f.senha);
    setBusy(false);
    if (error) setMsg(error.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : error.message);
    else nav('/');
  }

  return (
    <div className="mx-auto flex min-h-full max-w-lg flex-col justify-center gap-6 px-6 py-10">
      <Logo />
      <div>
        <h1 className="text-2xl font-extrabold text-navy">Entrar</h1>
        <p className="text-slate-600">Acesse com sua conta de motorista.</p>
      </div>
      {!supabaseConfigurado && <Aviso>Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no arquivo .env.</Aviso>}
      <form onSubmit={enviar} noValidate className="space-y-4">
        <Campo label="E-mail" type="email" autoComplete="email" value={f.email} erro={erros.email}
          onChange={(e) => setF({ ...f, email: e.target.value })} />
        <Campo label="Senha" type="password" autoComplete="current-password" value={f.senha} erro={erros.senha}
          onChange={(e) => setF({ ...f, senha: e.target.value })} />
        <Aviso>{msg}</Aviso>
        <button disabled={busy} className="w-full rounded-xl bg-signal py-3.5 text-base font-bold text-white active:bg-signal-dark disabled:opacity-60">
          {busy ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
      <p className="text-center text-slate-600">
        Ainda não tem conta? <Link to="/cadastro" className="font-bold text-navy underline">Criar conta</Link>
      </p>
    </div>
  );
}
