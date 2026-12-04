import { supabase, BUCKET, TABELA } from './supabase.js';

export async function registrarEntrega({ user, codigo, recebedor, blob, ext, latitude, longitude }) {
  const seguro = codigo.replace(/[^a-zA-Z0-9_-]/g, '_');
  const caminho = `${user.id}/${Date.now()}_${seguro}.${ext}`;

  const { error: upErr } = await supabase.storage
    .from(BUCKET)
    .upload(caminho, blob, { contentType: blob.type || 'image/jpeg', upsert: false });
  if (upErr) throw new Error(`Falha no upload da foto: ${upErr.message}`);

  const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(caminho);

  const { data, error } = await supabase
    .from(TABELA)
    .insert({
      user_id: user.id,
      codigo_rastreio: codigo,
      recebedor_nome: recebedor,
      foto_url: pub.publicUrl,
      latitude,
      longitude,
    })
    .select()
    .single();
  if (error) throw new Error(`Falha ao salvar a entrega: ${error.message}`);
  return data;
}

// Sempre filtra pelo usuario logado
export async function listarEntregas(userId, limite) {
  let q = supabase.from(TABELA).select('*').eq('user_id', userId).order('criado_em', { ascending: false });
  if (limite) q = q.limit(limite);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data;
}

export async function contarEntregas(userId) {
  const { count, error } = await supabase
    .from(TABELA).select('id', { count: 'exact', head: true }).eq('user_id', userId);
  if (error) throw new Error(error.message);
  return count ?? 0;
}
