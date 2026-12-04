import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from '../components/Logo.jsx';
import Campo from '../components/Campo.jsx';
import Aviso from '../components/Aviso.jsx';

export default function Cadastro() {
  const { signUp } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ nome: '', email: '', senha: '', confirma: '' });
  const [erros, setErros] = useState({});
  const [msg, setMsg] = useState({ tipo: 'erro', texto: '' });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function enviar(ev) {
    ev.preventDefault();
    const er = {};
    if (f.nome.trim().length < 3) er.nome = 'Informe seu nome completo.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Informe um e-mail válido.';
    if (f.senha.length < 6) er.senha = 'A senha precisa ter ao menos 6 caracteres.';
    if (f.confirma !== f.senha) er.confirma = 'As senhas não conferem.';
    setErros(er); setMsg({ tipo: 'erro', texto: '' });
    if (Object.keys(er).length) return;
    setBusy(true);
    const { data, error } = await signUp(f.nome.trim(), f.email.trim(), f.senha);
    setBusy(false);
    if (error) return setMsg({ tipo: 'erro', texto: error.message });
    if (data.session) nav('/');
    else setMsg({ tipo: 'ok', texto: 'Conta criada! Confirme o e-mail que enviamos e depois faça login.' });
  }

  return (
    <div className="mx-auto flex min-h-full max-w-lg flex-col justify-center gap-6 px-6 py-10">
      <Logo />
      <div>
        <h1 className="text-2xl font-extrabold text-navy">Criar conta</h1>
        <p className="text-slate-600">Cadastre-se para registrar entregas.</p>
      </div>
      <form onSubmit={enviar} noValidate className="space-y-4">
        <Campo label="Nome completo" autoComplete="name" value={f.nome} erro={erros.nome} onChange={set('nome')} />
        <Campo label="E-mail" type="email" autoComplete="email" value={f.email} erro={erros.email} onChange={set('email')} />
        <Campo label="Senha" type="password" autoComplete="new-password" value={f.senha} erro={erros.senha} onChange={set('senha')} />
        <Campo label="Confirmar senha" type="password" autoComplete="new-password" value={f.confirma} erro={erros.confirma} onChange={set('confirma')} />
        <Aviso tipo={msg.tipo}>{msg.texto}</Aviso>
        <button disabled={busy} className="w-full rounded-xl bg-signal py-3.5 text-base font-bold text-white active:bg-signal-dark disabled:opacity-60">
          {busy ? 'Cadastrando…' : 'Cadastrar'}
        </button>
      </form>
      <p className="text-center text-slate-600">
        Já tem conta? <Link to="/login" className="font-bold text-navy underline">Entrar</Link>
      </p>
    </div>
  );
}
