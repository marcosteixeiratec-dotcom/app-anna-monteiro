// Função de diagnóstico para testar conexão com Supabase
// Cole isso no console do navegador (F12) quando estiver na tela de consultar

async function diagnosticarPacientes() {
    console.log('=== DIAGNÓSTICO DE PACIENTES ===\n');
    
    // 1. Verificar se db existe
    console.log('1. Verificando variável db...');
    if (typeof db === 'undefined') {
        console.error('❌ ERRO: Variável db não existe!');
        console.log('   Verifique se supabase-config.js e supabase-database.js estão carregados');
        return;
    }
    console.log('✅ db existe\n');
    
    // 2. Verificar se supabase está inicializado
    console.log('2. Verificando db.supabase...');
    if (!db.supabase) {
        console.error('❌ ERRO: db.supabase não existe!');
        return;
    }
    console.log('✅ db.supabase existe\n');
    
    // 3. Verificar funções
    console.log('3. Verificando funções disponíveis...');
    console.log('   - getPacientes:', typeof db.getPacientes);
    console.log('   - searchPacientes:', typeof db.searchPacientes);
    console.log('   - getCurrentUser:', typeof db.getCurrentUser);
    console.log('');
    
    // 4. Verificar usuário logado
    console.log('4. Verificando autenticação...');
    try {
        const user = await db.getCurrentUser();
        if (user) {
            console.log('✅ Usuário logado:', user.email);
        } else {
            console.log('⚠️ Nenhum usuário logado');
        }
    } catch (err) {
        console.log('❌ Erro ao verificar usuário:', err.message);
    }
    console.log('');
    
    // 5. Tentar buscar pacientes diretamente
    console.log('5. Tentando buscar pacientes...');
    try {
        const { data, error } = await db.supabase
            .from('pacientes')
            .select('*')
            .limit(10);
        
        if (error) {
            console.error('❌ Erro na query:', error);
        } else {
            console.log('✅ Query executada!');
            console.log('   Resultado:', data);
            console.log('   Quantidade:', data?.length || 0);
            
            if (data && data.length > 0) {
                console.log('\n📋 Pacientes encontrados:');
                data.forEach((p, i) => {
                    console.log(`   ${i+1}. ${p.nome_completo} (CPF: ${p.cpf})`);
                });
            } else {
                console.log('\n⚠️ Nenhum paciente no banco de dados');
                console.log('   Cadastre pacientes na tela "Cadastrar" primeiro');
            }
        }
    } catch (err) {
        console.error('❌ Erro ao executar query:', err);
    }
    
    console.log('\n=== FIM DO DIAGNÓSTICO ===');
}

// Executar automaticamente se estiver na página consultar
if (window.location.href.includes('consultar')) {
    console.log('Página de consultar detectada. Execute no console:');
    console.log('await diagnosticarPacientes()');
}

// Tornar disponível globalmente
window.diagnosticarPacientes = diagnosticarPacientes;
