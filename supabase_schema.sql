-- ============================================
-- SCHEMA COMPLETO - SISTEMA DE GESTÃO MÉDICA
-- Supabase PostgreSQL
-- ============================================

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABELA: usuarios (Profissionais/Médicos)
-- ============================================
CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    nome_completo VARCHAR(255) NOT NULL,
    crm VARCHAR(20),
    especialidade VARCHAR(100),
    telefone VARCHAR(20),
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE
);

-- ============================================
-- TABELA: pacientes
-- ============================================
CREATE TABLE pacientes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    nome_completo VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) UNIQUE,
    data_nascimento DATE,
    telefone VARCHAR(20),
    email VARCHAR(255),
    endereco TEXT,
    numero_carteirinha VARCHAR(50),
    convenio VARCHAR(100),
    observacoes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABELA: procedimentos (Tipos de cirurgia/procedimento)
-- ============================================
CREATE TABLE procedimentos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    valor_padrao DECIMAL(10, 2) DEFAULT 0,
    duracao_minutos INTEGER,
    cor_identificacao VARCHAR(7) DEFAULT '#ff6e7f',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABELA: marcacoes (Agendamentos/Cirurgias)
-- ============================================
CREATE TABLE marcacoes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    paciente_id UUID REFERENCES pacientes(id) ON DELETE CASCADE,
    procedimento_id UUID REFERENCES procedimentos(id) ON DELETE SET NULL,
    
    data_cirurgia DATE NOT NULL,
    hora_inicio TIME,
    hora_fim TIME,
    
    status VARCHAR(20) DEFAULT 'agendado' CHECK (status IN ('agendado', 'confirmado', 'em_andamento', 'concluido', 'cancelado')),
    
    valor_cirurgia DECIMAL(10, 2) DEFAULT 0,
    valor_material DECIMAL(10, 2) DEFAULT 0,
    valor_total DECIMAL(10, 2) GENERATED ALWAYS AS (valor_cirurgia + COALESCE(valor_material, 0)) STORED,
    
    local_cirurgia VARCHAR(255),
    observacoes TEXT,
    anotacoes_pre_cirurgia TEXT,
    anotacoes_pos_cirurgia TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABELA: anotacoes
-- ============================================
CREATE TABLE anotacoes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    marcacao_id UUID REFERENCES marcacoes(id) ON DELETE CASCADE,
    
    titulo VARCHAR(255) NOT NULL,
    conteudo TEXT NOT NULL,
    categoria VARCHAR(50) DEFAULT 'geral' CHECK (categoria IN ('geral', 'pre_operatorio', 'pos_operatorio', 'evolucao', 'receituario', 'observacao')),
    
    is_important BOOLEAN DEFAULT FALSE,
    is_archived BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABELA: categorias_financeiras
-- ============================================
CREATE TABLE categorias_financeiras (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('receita', 'despesa')),
    cor VARCHAR(7) DEFAULT '#ff6e7f',
    is_padrao BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABELA: transacoes_financeiras
-- ============================================
CREATE TABLE transacoes_financeiras (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    marcacao_id UUID REFERENCES marcacoes(id) ON DELETE SET NULL,
    categoria_id UUID REFERENCES categorias_financeiras(id) ON DELETE SET NULL,
    
    descricao VARCHAR(255) NOT NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('receita', 'despesa')),
    valor DECIMAL(10, 2) NOT NULL,
    
    data_transacao DATE NOT NULL,
    data_vencimento DATE,
    data_pagamento DATE,
    
    status_pagamento VARCHAR(20) DEFAULT 'pendente' CHECK (status_pagamento IN ('pendente', 'pago', 'atrasado', 'cancelado')),
    forma_pagamento VARCHAR(50),
    
    comprovante_url TEXT,
    observacoes TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABELA: configuracoes_usuario
-- ============================================
CREATE TABLE configuracoes_usuario (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE UNIQUE,
    
    -- Configurações gerais
    tema VARCHAR(20) DEFAULT 'escuro',
    idioma VARCHAR(10) DEFAULT 'pt-BR',
    
    -- Configurações de notificação
    notificacao_email BOOLEAN DEFAULT TRUE,
    notificacao_push BOOLEAN DEFAULT TRUE,
    notificacao_sms BOOLEAN DEFAULT FALSE,
    
    -- Configurações financeiras
    moeda_padrao VARCHAR(3) DEFAULT 'BRL',
    formato_data VARCHAR(20) DEFAULT 'DD/MM/YYYY',
    
    -- Configurações de agendamento
    horario_inicio_padrao TIME DEFAULT '08:00',
    horario_fim_padrao TIME DEFAULT '18:00',
    duracao_consulta_padrao INTEGER DEFAULT 30,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABELA: logs_atividades (Auditoria)
-- ============================================
CREATE TABLE logs_atividades (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE SET NULL,
    tabela_afetada VARCHAR(50) NOT NULL,
    registro_id UUID,
    tipo_operacao VARCHAR(20) NOT NULL CHECK (tipo_operacao IN ('INSERT', 'UPDATE', 'DELETE')),
    dados_anteriores JSONB,
    dados_novos JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- ÍNDICES PARA PERFORMANCE
-- ============================================

-- Índices em marcacoes
CREATE INDEX idx_marcacoes_usuario_data ON marcacoes(usuario_id, data_cirurgia);
CREATE INDEX idx_marcacoes_status ON marcacoes(status);
CREATE INDEX idx_marcacoes_paciente ON marcacoes(paciente_id);

-- Índices em anotacoes
CREATE INDEX idx_anotacoes_usuario ON anotacoes(usuario_id);
CREATE INDEX idx_anotacoes_categoria ON anotacoes(categoria);
CREATE INDEX idx_anotacoes_importante ON anotacoes(is_important) WHERE is_important = TRUE;

-- Índices em transacoes_financeiras
CREATE INDEX idx_transacoes_usuario_data ON transacoes_financeiras(usuario_id, data_transacao);
CREATE INDEX idx_transacoes_tipo ON transacoes_financeiras(tipo);
CREATE INDEX idx_transacoes_status ON transacoes_financeiras(status_pagamento);

-- Índices em pacientes
CREATE INDEX idx_pacientes_usuario ON pacientes(usuario_id);
CREATE INDEX idx_pacientes_nome ON pacientes(nome_completo);

-- Índices em logs
CREATE INDEX idx_logs_usuario ON logs_atividades(usuario_id);
CREATE INDEX idx_logs_data ON logs_atividades(created_at);

-- ============================================
-- TRIGGERS PARA ATUALIZAÇÃO AUTOMÁTICA
-- ============================================

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Aplicar trigger em todas as tabelas que precisam
CREATE TRIGGER update_usuarios_updated_at BEFORE UPDATE ON usuarios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pacientes_updated_at BEFORE UPDATE ON pacientes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_procedimentos_updated_at BEFORE UPDATE ON procedimentos
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_marcacoes_updated_at BEFORE UPDATE ON marcacoes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_anotacoes_updated_at BEFORE UPDATE ON anotacoes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_transacoes_updated_at BEFORE UPDATE ON transacoes_financeiras
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_configuracoes_updated_at BEFORE UPDATE ON configuracoes_usuario
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- FUNÇÕES ÚTEIS
-- ============================================

-- Função para calcular totais financeiros do período
CREATE OR REPLACE FUNCTION calcular_totais_financeiros(
    p_usuario_id UUID,
    p_data_inicio DATE,
    p_data_fim DATE
)
RETURNS TABLE (
    total_receitas DECIMAL,
    total_despesas DECIMAL,
    saldo DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COALESCE(SUM(CASE WHEN tipo = 'receita' THEN valor ELSE 0 END), 0) as total_receitas,
        COALESCE(SUM(CASE WHEN tipo = 'despesa' THEN valor ELSE 0 END), 0) as total_despesas,
        COALESCE(SUM(CASE WHEN tipo = 'receita' THEN valor ELSE -valor END), 0) as saldo
    FROM transacoes_financeiras
    WHERE usuario_id = p_usuario_id
    AND data_transacao BETWEEN p_data_inicio AND p_data_fim
    AND status_pagamento = 'pago';
END;
$$ LANGUAGE plpgsql;

-- Função para estatísticas de marcações
CREATE OR REPLACE FUNCTION estatisticas_marcacoes(
    p_usuario_id UUID,
    p_data_inicio DATE,
    p_data_fim DATE
)
RETURNS TABLE (
    total_cirurgias INTEGER,
    total_concluidas INTEGER,
    total_canceladas INTEGER,
    valor_total DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*)::INTEGER as total_cirurgias,
        COUNT(CASE WHEN status = 'concluido' THEN 1 END)::INTEGER as total_concluidas,
        COUNT(CASE WHEN status = 'cancelado' THEN 1 END)::INTEGER as total_canceladas,
        COALESCE(SUM(valor_total), 0) as valor_total
    FROM marcacoes
    WHERE usuario_id = p_usuario_id
    AND data_cirurgia BETWEEN p_data_inicio AND p_data_fim;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- POLÍTICAS DE SEGURANÇA (RLS)
-- ============================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE pacientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE procedimentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE marcacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE anotacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE transacoes_financeiras ENABLE ROW LEVEL SECURITY;
ALTER TABLE categorias_financeiras ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracoes_usuario ENABLE ROW LEVEL SECURITY;

-- Política: Usuários só veem seus próprios dados
CREATE POLICY usuarios_isolation ON usuarios
    FOR ALL USING (id = auth.uid());

CREATE POLICY pacientes_isolation ON pacientes
    FOR ALL USING (usuario_id = auth.uid());

CREATE POLICY procedimentos_isolation ON procedimentos
    FOR ALL USING (usuario_id = auth.uid());

CREATE POLICY marcacoes_isolation ON marcacoes
    FOR ALL USING (usuario_id = auth.uid());

CREATE POLICY anotacoes_isolation ON anotacoes
    FOR ALL USING (usuario_id = auth.uid());

CREATE POLICY transacoes_isolation ON transacoes_financeiras
    FOR ALL USING (usuario_id = auth.uid());

CREATE POLICY categorias_isolation ON categorias_financeiras
    FOR ALL USING (usuario_id = auth.uid());

CREATE POLICY configuracoes_isolation ON configuracoes_usuario
    FOR ALL USING (usuario_id = auth.uid());

-- ============================================
-- DADOS INICIAIS (SEED)
-- ============================================

-- Categorias financeiras padrão
INSERT INTO categorias_financeiras (nome, tipo, cor, is_padrao) VALUES
('Consulta', 'receita', '#4caf50', TRUE),
('Cirurgia', 'receita', '#2196f3', TRUE),
('Retorno', 'receita', '#ff9800', TRUE),
('Material Cirúrgico', 'despesa', '#f44336', TRUE),
('Aluguel Consultório', 'despesa', '#9c27b0', TRUE),
('Salários', 'despesa', '#673ab7', TRUE),
('Impostos', 'despesa', '#795548', TRUE),
('Serviços', 'despesa', '#607d8b', TRUE);

-- Procedimentos padrão
INSERT INTO procedimentos (nome, descricao, valor_padrao, duracao_minutos, cor_identificacao, is_active) VALUES
('Artroscopia de Joelho', 'Procedimento minimamente invasivo no joelho', 3500.00, 90, '#ff6e7f', TRUE),
('Cirurgia de Ombro', 'Reparo de lesões no ombro', 4200.00, 120, '#ff9eb5', TRUE),
('Reconstrução de LCA', 'Reconstrução do ligamento cruzado anterior', 5800.00, 150, '#ffb3c1', TRUE),
('Meniscopatia', 'Tratamento de lesões meniscais', 1950.00, 60, '#ffc8d6', TRUE),
('Cirurgia de Quadril', 'Procedimentos no quadril', 6500.00, 180, '#f8bbd9', TRUE);

-- ============================================
-- COMENTÁRIOS DOCUMENTAÇÃO
-- ============================================

COMMENT ON TABLE usuarios IS 'Tabela de profissionais/médicos do sistema';
COMMENT ON TABLE pacientes IS 'Cadastro de pacientes';
COMMENT ON TABLE procedimentos IS 'Tipos de procedimentos/cirurgias disponíveis';
COMMENT ON TABLE marcacoes IS 'Agendamentos e marcações de cirurgias';
COMMENT ON TABLE anotacoes IS 'Anotações e observações médicas';
COMMENT ON TABLE transacoes_financeiras IS 'Registro financeiro de receitas e despesas';
COMMENT ON TABLE categorias_financeiras IS 'Categorias para classificação financeira';
COMMENT ON TABLE configuracoes_usuario IS 'Preferências e configurações personalizadas';
COMMENT ON TABLE logs_atividades IS 'Log de auditoria de todas as operações';

-- Mensagem de confirmação
SELECT 'Schema criado com sucesso! Total de tabelas: 9' as status;
