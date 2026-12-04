-- LogiTrack POD - rode UMA vez no Supabase: SQL Editor > New query > Run

CREATE TABLE IF NOT EXISTS public.entregas_comprovantes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    codigo_rastreio TEXT NOT NULL,
    recebedor_nome TEXT NOT NULL,
    foto_url TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    criado_em TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.entregas_comprovantes
ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuarios autenticados visualizam entregas_comprovantes"
ON public.entregas_comprovantes
FOR SELECT TO authenticated
USING (true);

CREATE POLICY "Usuario insere proprio registro em entregas_comprovantes"
ON public.entregas_comprovantes
FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

INSERT INTO storage.buckets (id, name, public)
VALUES ('canhotos-entrega', 'canhotos-entrega', true)
ON CONFLICT (id) DO NOTHING;

-- ---------- Storage: politicas do bucket canhotos-entrega ----------
-- Usuario autenticado so envia fotos para a propria pasta (<user_id>/arquivo.jpg)
CREATE POLICY "Autenticados enviam fotos em canhotos-entrega"
ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'canhotos-entrega'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Bucket publico: leitura das fotos pela URL publica
CREATE POLICY "Leitura de fotos em canhotos-entrega"
ON storage.objects
FOR SELECT TO public
USING (bucket_id = 'canhotos-entrega');

-- ---------- OPCIONAL (endurecimento) ----------
-- A politica SELECT exigida acima usa USING (true): qualquer usuario logado
-- consegue LER todas as linhas pela API. O app ja filtra por user_id, mas se
-- quiser que o proprio banco garanta isso, troque a politica:
--
-- DROP POLICY "Usuarios autenticados visualizam entregas_comprovantes" ON public.entregas_comprovantes;
-- CREATE POLICY "Usuario visualiza apenas seus registros"
-- ON public.entregas_comprovantes FOR SELECT TO authenticated
-- USING (auth.uid() = user_id);
