import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';
import { isDemoModeActive } from './demoTrial';
import { createDemoQueryBuilder, demoStorageMock } from './demoSupabase';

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
const rawSupabase = createClient<any>(supabaseUrl, supabaseAnonKey);

// Em Modo Demo (24h), todas as consultas e escritas vão para o sandbox em memória/localStorage,
// garantindo zero alterações no banco de dados real. Fora do Modo Demo, repassa 100% ao Supabase real.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const supabase: typeof rawSupabase = new Proxy(rawSupabase, {
  get(target, prop, receiver) {
    if (isDemoModeActive()) {
      if (prop === 'from') {
        return (table: string) => createDemoQueryBuilder(table);
      }
      if (prop === 'rpc') {
        return async () => ({ data: null, error: null });
      }
      if (prop === 'storage') {
        return demoStorageMock;
      }
    }
    const value = Reflect.get(target, prop, receiver);
    return typeof value === 'function' ? value.bind(target) : value;
  },
});