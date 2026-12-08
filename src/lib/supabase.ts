import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY são obrigatórias. Crie um arquivo .env na raiz do projeto.'
  );
}

// TipoANY temporário: a interface Database em types/database.ts não está no formato
// exigido pelo supabase-js v2 (falta a estrutura completa de Relationships/Views).
// Para ativar a tipagem, gere os tipos com: npx supabase gen types typescript
// e substitua por createClient<Database>(...).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const supabase = createClient<any>(supabaseUrl, supabaseAnonKey);