// ============================================
// SUPABASE CONFIGURATION
// Configuração de conexão com o Supabase
// ============================================

// SUBSTITUA ESTES VALORES COM OS DO SEU PROJETO SUPABASE
const SUPABASE_CONFIG = {
    // URL do seu projeto Supabase (encontrado em Project Settings > API)
    url: 'https://sarsvkhktncfgndfxsyr.supabase.co',
    
    // Chave pública (anon key) - encontrada em Project Settings > API > Project API keys
    // IMPORTANTE: Use a anon key (publica), nunca a service_role key
    anonKey: 'sb_publishable_NiZ6JMf5LYNqm1mT6gE8uQ_IzqN4WKk',
    
    // Configurações opcionais
    options: {
        // Schema padrão
        db: {
            schema: 'public'
        },
        
        // Configurações de auth
        auth: {
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true
        },
        
        // Configurações realtime (para atualizações em tempo real)
        realtime: {
            enabled: true
        }
    }
};

// Exportar para uso em outros arquivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SUPABASE_CONFIG;
}

// ============================================
// INSTRUÇÕES DE CONFIGURAÇÃO:
// ============================================
/*

1. CRIAR CONTA NO SUPABASE:
   - Acesse: https://supabase.com
   - Crie uma conta ou faça login
   - Clique em "New Project"
   - Escolha um nome e região (São Paulo é recomendado para Brasil)
   - Aguarde a criação (leva alguns minutos)

2. OBTER CREDENCIAIS:
   - No dashboard do projeto, vá em Project Settings (engrenagem)
   - Clique em "API" no menu lateral
   - Copie:
     * URL: https://[seu-projeto].supabase.co
     * anon public: eyJhbGciOiJIUzI1NiIs...
   
   Cole esses valores acima nas variáveis url e anonKey

3. EXECUTAR O SCHEMA:
   - No dashboard, vá em "SQL Editor" (no menu lateral)
   - Clique em "New query"
   - Cole TODO o conteúdo do arquivo supabase_schema.sql
   - Clique em "Run" para executar
   - Verifique se todas as tabelas foram criadas em "Table Editor"

4. CONFIGURAR AUTENTICAÇÃO:
   - Vá em "Authentication" no menu lateral
   - Em "Providers", habilite "Email" (padrão)
   - Em "URL Configuration", configure:
     * Site URL: http://localhost:3000 (para desenvolvimento)
     * Redirect URLs: http://localhost:3000/*

5. POLÍTICAS DE SEGURANÇA:
   - As políticas RLS (Row Level Security) já estão configuradas no schema
   - Cada usuário só acessa seus próprios dados
   - O auth.uid() é automaticamente gerenciado pelo Supabase Auth

6. INSTALAÇÃO DA BIBLIOTECA:
   No terminal do projeto, execute:
   
   npm install @supabase/supabase-js
   
   Ou inclua via CDN no HTML:
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>

*/

// ============================================
// EXEMPLO DE USO:
// ============================================
/*

// Inicializar cliente Supabase
const supabase = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

// Login de usuário
const { data, error } = await supabase.auth.signInWithPassword({
    email: 'usuario@email.com',
    password: 'senha123'
});

// Inserir paciente
const { data, error } = await supabase
    .from('pacientes')
    .insert([{
        usuario_id: user.id,
        nome_completo: 'João Silva',
        telefone: '(11) 98765-4321'
    }]);

// Buscar marcações do usuário
const { data: marcacoes, error } = await supabase
    .from('marcacoes')
    .select(`
        *,
        pacientes (nome_completo, telefone),
        procedimentos (nome, valor_padrao)
    `)
    .eq('usuario_id', user.id)
    .order('data_cirurgia', { ascending: false });

*/
