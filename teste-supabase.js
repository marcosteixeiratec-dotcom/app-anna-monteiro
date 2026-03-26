// ============================================
// TESTE DE CONEXÃO COM SUPABASE
// Arquivo para verificar se a integração está funcionando
// ============================================

// Função para testar a conexão com o Supabase
async function testarConexao() {
    console.log('🧪 Iniciando teste de conexão com Supabase...\n');
    
    try {
        // 1. Testar se o cliente Supabase está inicializado
        console.log('1️⃣ Verificando inicialização do cliente...');
        if (typeof db === 'undefined' || !db.supabase) {
            throw new Error('Cliente Supabase não está inicializado. Verifique se os scripts foram carregados.');
        }
        console.log('✅ Cliente Supabase inicializado\n');
        
        // 2. Testar autenticação (verificar se há sessão ativa)
        console.log('2️⃣ Verificando autenticação...');
        const { data: { user }, error: authError } = await db.supabase.auth.getUser();
        
        if (authError) {
            console.log('⚠️  Nenhum usuário autenticado (isso é normal se você ainda não fez login)');
            console.log('   Para testar completamente, faça login primeiro\n');
        } else if (user) {
            console.log('✅ Usuário autenticado:', user.email);
            console.log('   ID do usuário:', user.id, '\n');
        }
        
        // 3. Testar conexão com o banco (tentar buscar dados)
        console.log('3️⃣ Testando conexão com o banco de dados...');
        const { data: testData, error: testError } = await db.supabase
            .from('pacientes')
            .select('count', { count: 'exact', head: true });
            
        if (testError && testError.code === 'PGRST116') {
            console.log('⚠️  Tabela "pacientes" não encontrada');
            console.log('   Verifique se executou o schema SQL no Supabase\n');
        } else if (testError) {
            console.log('⚠️  Erro ao acessar banco:', testError.message);
            console.log('   Código:', testError.code, '\n');
        } else {
            console.log('✅ Conexão com banco de dados OK');
            console.log('   Total de pacientes:', testData || 'N/A\n');
        }
        
        // 4. Testar funções do db
        console.log('4️⃣ Testando funções da classe SupabaseDB...');
        
        // Testar getPacientes (retorna erro se não estiver logado, mas testa a conexão)
        try {
            const pacientes = await db.getPacientes();
            console.log('✅ Função getPacientes() OK');
            console.log('   Pacientes encontrados:', pacientes ? pacientes.length : 0, '\n');
        } catch (err) {
            if (err.message.includes('autenticado') || err.message.includes('logado')) {
                console.log('⚠️  getPacientes() - Requer autenticação (normal)\n');
            } else {
                console.log('❌ Erro em getPacientes():', err.message, '\n');
            }
        }
        
        // 5. Resumo
        console.log('📊 RESUMO DO TESTE:');
        console.log('==================');
        console.log('✅ Cliente inicializado: SIM');
        console.log('📋 Autenticação:', user ? 'Usuário logado' : 'Sem usuário (faça login)');
        console.log('🗄️  Banco de dados:', !testError || testError.code !== 'PGRST116' ? 'Conectado' : 'Tabelas não criadas');
        console.log('\n🎉 Teste concluído!\n');
        
        return {
            sucesso: true,
            clienteInicializado: true,
            usuarioAutenticado: !!user,
            bancoConectado: !testError || testError.code !== 'PGRST116',
            mensagem: 'Teste concluído com sucesso'
        };
        
    } catch (err) {
        console.error('❌ Erro no teste de conexão:', err.message);
        console.error('Stack:', err.stack);
        
        return {
            sucesso: false,
            erro: err.message,
            mensagem: 'Falha no teste de conexão'
        };
    }
}

// Função para criar um usuário de teste (apenas para desenvolvimento)
async function criarUsuarioTeste() {
    console.log('👤 Criando usuário de teste...\n');
    
    const email = 'teste@anna.com';
    const senha = 'senha123';
    
    try {
        const { data, error } = await db.supabase.auth.signUp({
            email: email,
            password: senha
        });
        
        if (error) {
            if (error.message.includes('already registered')) {
                console.log('ℹ️  Usuário de teste já existe');
                console.log('   Email:', email);
                console.log('   Senha:', senha, '\n');
                return { sucesso: true, mensagem: 'Usuário já existe', email, senha };
            }
            throw error;
        }
        
        console.log('✅ Usuário de teste criado com sucesso!');
        console.log('   Email:', email);
        console.log('   Senha:', senha, '\n');
        
        return { sucesso: true, mensagem: 'Usuário criado', email, senha };
        
    } catch (err) {
        console.error('❌ Erro ao criar usuário:', err.message, '\n');
        return { sucesso: false, erro: err.message };
    }
}

// Função para fazer login com usuário de teste
async function loginTeste() {
    console.log('🔐 Fazendo login com usuário de teste...\n');
    
    const email = 'teste@anna.com';
    const senha = 'senha123';
    
    try {
        const { data, error } = await db.login(email, senha);
        
        if (error) {
            if (error.message.includes('Invalid login')) {
                console.log('❌ Login falhou - usuário não existe');
                console.log('   Execute primeiro: await criarUsuarioTeste()\n');
            } else {
                throw error;
            }
        } else {
            console.log('✅ Login realizado com sucesso!');
            console.log('   Usuário:', data.user.email, '\n');
        }
        
        return { sucesso: !error, erro: error?.message, usuario: data?.user };
        
    } catch (err) {
        console.error('❌ Erro no login:', err.message, '\n');
        return { sucesso: false, erro: err.message };
    }
}

// Instruções de uso
console.log(`
========================================
🧪 FERRAMENTAS DE TESTE SUPABASE
========================================

Como usar no Console do Navegador (F12):

1️⃣ Testar conexão básica:
   await testarConexao()

2️⃣ Criar usuário de teste:
   await criarUsuarioTeste()

3️⃣ Fazer login:
   await loginTeste()

4️⃣ Testar CRUD de pacientes (após login):
   await db.createPaciente({
       nome_completo: 'João Teste',
       cpf: '123.456.789-00',
       telefone: '(11) 98765-4321'
   })
   
   await db.getPacientes()

========================================
`);

// Exportar funções para uso global
window.testarConexao = testarConexao;
window.criarUsuarioTeste = criarUsuarioTeste;
window.loginTeste = loginTeste;
