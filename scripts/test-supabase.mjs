import { createClient } from '@supabase/supabase-js'

// Copie os mesmos dados do cliente usado pela aplicação
const SUPABASE_URL = 'https://nqtfjlhziydbssykxksa.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_WF71dJkq2lPg3HQ_S2OuJQ_cR6KGaon'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

try {
  const { data, error, status } = await supabase.from('users').select('id').limit(1)
  console.log('status:', status)
  if (error) {
    console.error('Erro ao consultar tabela users:', error)
    process.exitCode = 2
  } else {
    console.log('Conexão OK — resultado:', data)
  }
} catch (err) {
  console.error('Erro inesperado:', err)
  process.exitCode = 2
}
