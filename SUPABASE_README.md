# 🚀 GUIA DE INTEGRAÇÃO COM SUPABASE

## 📋 RESUMO DOS ARQUIVOS CRIADOS

### 1. **supabase_schema.sql** 🗄️
Schema completo do banco de dados com:
- 9 tabelas principais
- Índices para performance
- Triggers para atualização automática
- Funções para cálculos financeiros e estatísticas
- Políticas de segurança (RLS)
- Dados iniciais (seed)

### 2. **supabase-config.js** ⚙️
Arquivo de configuração com:
- Constantes de conexão (URL e API Key)
- Instruções detalhadas de setup
- Exemplos de uso

### 3. **supabase-database.js** 💻
Classe JavaScript completa com:
- Autenticação (login/logout)
- CRUD para todas as entidades
- Buscas avançadas com filtros
- Estatísticas e relatórios
- Suporte a Realtime (atualizações em tempo real)

---

## 🔧 PASSO A PASSO DE CONFIGURAÇÃO

### ETAPA 1: CRIAR PROJETO NO SUPABASE

1. Acesse [https://supabase.com](https://supabase.com)
2. Crie uma conta ou faça login
3. Clique em **"New Project"**
4. Configure:
   - **Name**: `anna-sistema` (ou nome de sua preferência)
   - **Database Password**: Crie uma senha forte
   - **Region**: `South America (São Paulo)` (melhor para Brasil)
5. Aguarde a criação (2-3 minutos)

---

### ETAPA 2: OBTER CREDENCIAIS

1. No dashboard do projeto, clique na engrenagem ⚙️ (Project Settings)
2. No menu lateral, clique em **"API"**
3. Copie estes valores:
   ```
   URL: https://xxxxxxxxxxxx.supabase.co
   anon public: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
4. Cole no arquivo `supabase-config.js`:
   ```javascript
   const SUPABASE_CONFIG = {
       url: 'https://xxxxxxxxxxxx.supabase.co',
       anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
   };
   ```

---

### ETAPA 3: CRIAR TABELAS NO BANCO

1. No dashboard do Supabase, clique em **"SQL Editor"** (menu lateral)
2. Clique em **"New query"**
3. Abra o arquivo `supabase_schema.sql` no seu computador
4. **Copie TODO o conteúdo** do arquivo
5. **Cole** no SQL Editor
6. Clique em **"Run"** ▶️
7. Aguarde a execução (deve mostrar "Success" no output)

✅ **Verificação**: Vá em **"Table Editor"** no menu lateral e confirme que todas as tabelas foram criadas:
- usuarios
- pacientes
- procedimentos
- marcacoes
- anotacoes
- transacoes_financeiras
- categorias_financeiras
- configuracoes_usuario
- logs_atividades

---

### ETAPA 4: CONFIGURAR AUTENTICAÇÃO

1. No menu lateral, clique em **"Authentication"**
2. Vá na aba **"Providers"**
3. Certifique-se que **"Email"** está habilitado
4. Vá na aba **"URL Configuration"**
5. Configure:
   ```
   Site URL: http://localhost:3000
   Redirect URLs: http://localhost:3000/*
   ```
6. (Para produção depois, use seu domínio real)

---

### ETAPA 5: INSTALAR BIBLIOTECA NO PROJETO

#### Opção A: Via NPM (Recomendado para projetos maiores)
```bash
npm install @supabase/supabase-js
```

#### Opção B: Via CDN (Mais simples para projetos pequenos)
Adicione no `<head>` do seu HTML:
```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>
```

---

### ETAPA 6: INCLUIR ARQUIVOS NO PROJETO

No seu `index.html` ou nas páginas que usarão o Supabase, adicione:

```html
<!-- 1. Biblioteca do Supabase (se usar CDN) -->
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>

<!-- 2. Configuração -->
<script src="supabase-config.js"></script>

<!-- 3. Classe de operações -->
<script src="supabase-database.js"></script>

<!-- 4. Seu script principal -->
<script src="seu-script.js"></script>
```

---

## 💡 EXEMPLOS DE USO

### 🔐 LOGIN DE USUÁRIO
```javascript
async function fazerLogin() {
    try {
        const { user } = await db.login('medico@email.com', 'senha123');
        console.log('Logado com sucesso!', user);
        // Redirecionar para página principal
        window.location.href = 'menu.html';
    } catch (error) {
        console.error('Erro no login:', error.message);
        alert('Email ou senha incorretos');
    }
}
```

### 👤 CADASTRAR PACIENTE
```javascript
async function cadastrarPaciente() {
    try {
        const paciente = await db.createPaciente({
            nome_completo: 'João Silva',
            cpf: '123.456.789-00',
            data_nascimento: '1985-03-15',
            telefone: '(11) 98765-4321',
            email: 'joao@email.com',
            endereco: 'Rua das Flores, 123 - São Paulo/SP'
        });
        
        console.log('Paciente cadastrado:', paciente);
        alert('Paciente cadastrado com sucesso!');
    } catch (error) {
        console.error('Erro:', error);
    }
}
```

### 📅 CRIAR MARCAÇÃO (CIRURGIA)
```javascript
async function agendarCirurgia() {
    try {
        const marcacao = await db.createMarcacao({
            paciente_id: 'uuid-do-paciente',
            procedimento_id: 'uuid-do-procedimento',
            data_cirurgia: '2025-03-30',
            hora_inicio: '08:00',
            hora_fim: '10:00',
            local_cirurgia: 'Hospital São Lucas',
            valor_cirurgia: 3500.00,
            valor_material: 500.00,
            observacoes: 'Paciente jejum desde meia-noite'
        });
        
        console.log('Marcação criada:', marcacao);
    } catch (error) {
        console.error('Erro:', error);
    }
}
```

### 💰 ADICIONAR TRANSAÇÃO FINANCEIRA
```javascript
async function registrarTransacao() {
    try {
        const transacao = await db.createTransacao({
            descricao: 'Consulta - João Silva',
            tipo: 'receita',
            valor: 350.00,
            data_transacao: '2025-03-25',
            categoria_id: 'uuid-da-categoria-consulta',
            forma_pagamento: 'Cartão de Crédito',
            observacoes: 'Pagamento à vista'
        });
        
        console.log('Transação registrada:', transacao);
    } catch (error) {
        console.error('Erro:', error);
    }
}
```

### 📊 BUSCAR DADOS COM FILTROS
```javascript
// Buscar marcações do período
const marcacoes = await db.getMarcacoes({
    data_inicio: '2025-03-01',
    data_fim: '2025-03-31',
    status: 'confirmado'
});

// Buscar transações financeiras
const transacoes = await db.getTransacoes({
    tipo: 'receita',
    data_inicio: '2025-03-01',
    data_fim: '2025-03-31'
});

// Buscar anotações importantes
const anotacoes = await db.getAnotacoes({
    is_important: true,
    categoria: 'pos_operatorio'
});
```

### 📈 GERAR RELATÓRIOS
```javascript
async function gerarRelatorioFinanceiro() {
    // Totais do mês
    const totais = await db.getTotaisFinanceiros('2025-03-01', '2025-03-31');
    console.log('Total Receitas:', totais.total_receitas);
    console.log('Total Despesas:', totais.total_despesas);
    console.log('Saldo:', totais.saldo);
}

async function gerarEstatisticasCirurgias() {
    const stats = await db.getEstatisticasMarcacoes('2025-03-01', '2025-03-31');
    console.log('Total cirurgias:', stats.total_cirurgias);
    console.log('Concluídas:', stats.total_concluidas);
    console.log('Canceladas:', stats.total_canceladas);
    console.log('Valor total:', stats.valor_total);
}
```

### 🔄 ATUALIZAÇÕES EM TEMPO REAL
```javascript
// Se inscrever para receber atualizações automáticas
const channel = db.subscribeToChanges('marcacoes', (payload) => {
    console.log('Mudança detectada:', payload);
    
    // Recarregar lista quando houver mudanças
    if (payload.eventType === 'INSERT') {
        console.log('Nova marcação adicionada:', payload.new);
    }
    if (payload.eventType === 'UPDATE') {
        console.log('Marcação atualizada:', payload.new);
    }
});

// Cancelar inscrição quando não precisar mais
db.unsubscribe(channel);
```

---

## 🛡️ SEGURANÇA (IMPORTANTE!)

### Row Level Security (RLS)
O schema já inclui políticas de segurança que garantem:
- ✅ Cada usuário vê **APENAS SEUS PRÓPRIOS DADOS**
- ✅ Dados são isolados entre usuários
- ✅ Autenticação obrigatória para acessar dados

### Boas Práticas
- ✅ **NUNCA** exponha a `service_role key` no frontend
- ✅ Use **APENAS** a `anon key` (chave pública)
- ✅ Sempre valide dados no backend
- ✅ Use HTTPS em produção
- ✅ Configure CORS corretamente no Supabase

---

## 🔍 ESTRUTURA DAS TABELAS

### 📋 Principais Relacionamentos:
```
usuarios (1)
  ├── pacientes (N)
  ├── procedimentos (N)
  ├── marcacoes (N)
  │     ├── paciente_id → pacientes
  │     └── procedimento_id → procedimentos
  ├── anotacoes (N)
  │     └── marcacao_id → marcacoes
  └── transacoes_financeiras (N)
        └── categoria_id → categorias_financeiras
```

### 📊 Campos Importantes:

**Tabela `marcacoes`:**
- `data_cirurgia`: Data da cirurgia
- `hora_inicio`/`hora_fim`: Horários
- `status`: agendado, confirmado, em_andamento, concluido, cancelado
- `valor_total`: Calculado automaticamente (cirurgia + material)

**Tabela `transacoes_financeiras`:**
- `tipo`: receita ou despesa
- `status_pagamento`: pendente, pago, atrasado, cancelado
- `data_vencimento`: Para contas a pagar/receber
- `data_pagamento`: Data efetiva de pagamento

**Tabela `anotacoes`:**
- `categoria`: geral, pre_operatorio, pos_operatorio, evolucao, receituario, observacao
- `is_important`: Flag para marcar anotações importantes

---

## 🐛 SOLUÇÃO DE PROBLEMAS

### Erro: "Invalid API key"
- Verifique se copiou a **anon key** (não a service_role key)
- Certifique-se que a URL está correta

### Erro: "new row violates row-level security policy"
- Usuário não está autenticado: chame `db.login()` primeiro
- Verifique se o campo `usuario_id` está sendo preenchido

### Erro: "relation does not exist"
- As tabelas não foram criadas
- Execute o schema SQL novamente no SQL Editor

### Dados não aparecem
- Verifique as políticas RLS no Table Editor > Policies
- Confirme que o usuário está logado: `await db.getCurrentUser()`

---

## 📚 RECURSOS ADICIONAIS

- 📖 [Documentação Supabase](https://supabase.com/docs)
- 📖 [JavaScript Client](https://supabase.com/docs/reference/javascript/)
- 📖 [Autenticação](https://supabase.com/docs/guides/auth)
- 📖 [Políticas RLS](https://supabase.com/docs/guides/auth/row-level-security)

---

## ✅ CHECKLIST DE IMPLEMENTAÇÃO

- [ ] Criar conta no Supabase
- [ ] Criar novo projeto
- [ ] Copiar URL e anon key
- [ ] Colar credenciais no `supabase-config.js`
- [ ] Executar schema SQL
- [ ] Verificar tabelas criadas
- [ ] Instalar biblioteca (@supabase/supabase-js)
- [ ] Incluir scripts nas páginas HTML
- [ ] Testar login de usuário
- [ ] Testar CRUD de pacientes
- [ ] Testar criação de marcações
- [ ] Testar transações financeiras

---

**🎉 PRONTO! Seu sistema agora está conectado ao banco de dados em nuvem!**
