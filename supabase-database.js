// ============================================
// SUPABASE DATABASE OPERATIONS
// Funções CRUD para todas as entidades
// ============================================

class SupabaseDB {
    constructor() {
        // Inicializa o cliente Supabase (supondo que a biblioteca está carregada)
        this.supabase = window.supabase.createClient(
            SUPABASE_CONFIG.url, 
            SUPABASE_CONFIG.anonKey,
            SUPABASE_CONFIG.options
        );
        
        this.user = null;
    }

    // ==========================================
    // AUTENTICAÇÃO
    // ==========================================
    
    async login(email, password) {
        const { data, error } = await this.supabase.auth.signInWithPassword({
            email,
            password
        });
        
        if (error) throw error;
        this.user = data.user;
        return data;
    }

    async logout() {
        const { error } = await this.supabase.auth.signOut();
        if (error) throw error;
        this.user = null;
    }

    async getCurrentUser() {
        const { data: { user }, error } = await this.supabase.auth.getUser();
        if (error) throw error;
        this.user = user;
        return user;
    }

    // ==========================================
    // PACIENTES
    // ==========================================
    
    async getPacientes() {
        const { data, error } = await this.supabase
            .from('pacientes')
            .select('*')
            .order('nome_completo');
            
        if (error) throw error;
        return data;
    }

    async createPaciente(paciente) {
        const { data, error } = await this.supabase
            .from('pacientes')
            .insert([{
                ...paciente,
                usuario_id: this.user.id
            }])
            .select()
            .single();
            
        if (error) throw error;
        return data;
    }

    async updatePaciente(id, updates) {
        const { data, error } = await this.supabase
            .from('pacientes')
            .update(updates)
            .eq('id', id)
            .select()
            .single();
            
        if (error) throw error;
        return data;
    }

    async deletePaciente(id) {
        const { error } = await this.supabase
            .from('pacientes')
            .delete()
            .eq('id', id);
            
        if (error) throw error;
        return true;
    }

    async searchPacientes(query) {
        const { data, error } = await this.supabase
            .from('pacientes')
            .select('*')
            .ilike('nome_completo', `%${query}%`)
            .order('nome_completo');
            
        if (error) throw error;
        return data;
    }

    // ==========================================
    // MARCAÇÕES (CIRURGIAS)
    // ==========================================
    
    async getMarcacoes(filtros = {}) {
        let query = this.supabase
            .from('marcacoes')
            .select(`
                *,
                pacientes (id, nome_completo, telefone),
                procedimentos (id, nome, valor_padrao)
            `);
        
        // Aplicar filtros
        if (filtros.data_inicio) {
            query = query.gte('data_cirurgia', filtros.data_inicio);
        }
        if (filtros.data_fim) {
            query = query.lte('data_cirurgia', filtros.data_fim);
        }
        if (filtros.status) {
            query = query.eq('status', filtros.status);
        }
        if (filtros.paciente_id) {
            query = query.eq('paciente_id', filtros.paciente_id);
        }
        
        const { data, error } = await query.order('data_cirurgia', { ascending: false });
        
        if (error) throw error;
        return data;
    }

    async createMarcacao(marcacao) {
        const { data, error } = await this.supabase
            .from('marcacoes')
            .insert([{
                ...marcacao,
                usuario_id: this.user.id
            }])
            .select(`
                *,
                pacientes (nome_completo),
                procedimentos (nome)
            `)
            .single();
            
        if (error) throw error;
        return data;
    }

    async updateMarcacao(id, updates) {
        const { data, error } = await this.supabase
            .from('marcacoes')
            .update(updates)
            .eq('id', id)
            .select()
            .single();
            
        if (error) throw error;
        return data;
    }

    async deleteMarcacao(id) {
        const { error } = await this.supabase
            .from('marcacoes')
            .delete()
            .eq('id', id);
            
        if (error) throw error;
        return true;
    }

    async getMarcacoesHoje() {
        const hoje = new Date().toISOString().split('T')[0];
        return this.getMarcacoes({ data_inicio: hoje, data_fim: hoje });
    }

    async getMarcacoesPeriodo(periodo) {
        const hoje = new Date();
        let data_inicio, data_fim;
        
        switch(periodo) {
            case 'hoje':
                data_inicio = data_fim = hoje.toISOString().split('T')[0];
                break;
            case 'semana':
                const inicioSemana = new Date(hoje);
                inicioSemana.setDate(hoje.getDate() - hoje.getDay());
                const fimSemana = new Date(inicioSemana);
                fimSemana.setDate(inicioSemana.getDate() + 6);
                data_inicio = inicioSemana.toISOString().split('T')[0];
                data_fim = fimSemana.toISOString().split('T')[0];
                break;
            case 'mes':
                data_inicio = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-01`;
                data_fim = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-31`;
                break;
            default:
                data_inicio = data_fim = hoje.toISOString().split('T')[0];
        }
        
        return this.getMarcacoes({ data_inicio, data_fim });
    }

    // ==========================================
    // ANOTAÇÕES
    // ==========================================
    
    async getAnotacoes(filtros = {}) {
        let query = this.supabase
            .from('anotacoes')
            .select(`
                *,
                marcacoes (data_cirurgia, pacientes (nome_completo))
            `);
        
        if (filtros.categoria) {
            query = query.eq('categoria', filtros.categoria);
        }
        if (filtros.marcacao_id) {
            query = query.eq('marcacao_id', filtros.marcacao_id);
        }
        if (filtros.is_important) {
            query = query.eq('is_important', true);
        }
        if (filtros.search) {
            query = query.or(`titulo.ilike.%${filtros.search}%,conteudo.ilike.%${filtros.search}%`);
        }
        
        const { data, error } = await query.order('created_at', { ascending: false });
        
        if (error) throw error;
        return data;
    }

    async createAnotacao(anotacao) {
        const { data, error } = await this.supabase
            .from('anotacoes')
            .insert([{
                ...anotacao,
                usuario_id: this.user.id
            }])
            .select()
            .single();
            
        if (error) throw error;
        return data;
    }

    async updateAnotacao(id, updates) {
        const { data, error } = await this.supabase
            .from('anotacoes')
            .update(updates)
            .eq('id', id)
            .select()
            .single();
            
        if (error) throw error;
        return data;
    }

    async deleteAnotacao(id) {
        const { error } = await this.supabase
            .from('anotacoes')
            .delete()
            .eq('id', id);
            
        if (error) throw error;
        return true;
    }

    // ==========================================
    // PROCEDIMENTOS
    // ==========================================
    
    async getProcedimentos() {
        const { data, error } = await this.supabase
            .from('procedimentos')
            .select('*')
            .eq('is_active', true)
            .order('nome');
            
        if (error) throw error;
        return data;
    }

    async createProcedimento(procedimento) {
        const { data, error } = await this.supabase
            .from('procedimentos')
            .insert([{
                ...procedimento,
                usuario_id: this.user.id
            }])
            .select()
            .single();
            
        if (error) throw error;
        return data;
    }

    // ==========================================
    // FINANCEIRO - TRANSAÇÕES
    // ==========================================
    
    async getTransacoes(filtros = {}) {
        let query = this.supabase
            .from('transacoes_financeiras')
            .select(`
                *,
                categorias_financeiras (nome, cor),
                marcacoes (data_cirurgia)
            `);
        
        if (filtros.tipo) {
            query = query.eq('tipo', filtros.tipo);
        }
        if (filtros.data_inicio) {
            query = query.gte('data_transacao', filtros.data_inicio);
        }
        if (filtros.data_fim) {
            query = query.lte('data_transacao', filtros.data_fim);
        }
        if (filtros.status) {
            query = query.eq('status_pagamento', filtros.status);
        }
        
        const { data, error } = await query.order('data_transacao', { ascending: false });
        
        if (error) throw error;
        return data;
    }

    async createTransacao(transacao) {
        const { data, error } = await this.supabase
            .from('transacoes_financeiras')
            .insert([{
                ...transacao,
                usuario_id: this.user.id
            }])
            .select()
            .single();
            
        if (error) throw error;
        return data;
    }

    async updateTransacao(id, updates) {
        const { data, error } = await this.supabase
            .from('transacoes_financeiras')
            .update(updates)
            .eq('id', id)
            .select()
            .single();
            
        if (error) throw error;
        return data;
    }

    async deleteTransacao(id) {
        const { error } = await this.supabase
            .from('transacoes_financeiras')
            .delete()
            .eq('id', id);
            
        if (error) throw error;
        return true;
    }

    async getTotaisFinanceiros(data_inicio, data_fim) {
        const { data, error } = await this.supabase
            .rpc('calcular_totais_financeiros', {
                p_usuario_id: this.user.id,
                p_data_inicio: data_inicio,
                p_data_fim: data_fim
            });
            
        if (error) throw error;
        return data[0];
    }

    // ==========================================
    // CATEGORIAS FINANCEIRAS
    // ==========================================
    
    async getCategoriasFinanceiras(tipo = null) {
        let query = this.supabase
            .from('categorias_financeiras')
            .select('*')
            .eq('is_active', true);
        
        if (tipo) {
            query = query.eq('tipo', tipo);
        }
        
        const { data, error } = await query.order('nome');
        
        if (error) throw error;
        return data;
    }

    // ==========================================
    // RELATÓRIOS E ESTATÍSTICAS
    // ==========================================
    
    async getEstatisticasMarcacoes(data_inicio, data_fim) {
        const { data, error } = await this.supabase
            .rpc('estatisticas_marcacoes', {
                p_usuario_id: this.user.id,
                p_data_inicio: data_inicio,
                p_data_fim: data_fim
            });
            
        if (error) throw error;
        return data[0];
    }

    async getResumoDashboard() {
        const hoje = new Date().toISOString().split('T')[0];
        const inicioMes = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-01`;
        
        // Buscar dados em paralelo
        const [
            { data: marcacoesHoje },
            { data: totaisMes },
            { data: pacientes }
        ] = await Promise.all([
            this.supabase
                .from('marcacoes')
                .select('id, status')
                .eq('data_cirurgia', hoje),
            
            this.getTotaisFinanceiros(inicioMes, hoje),
            
            this.supabase
                .from('pacientes')
                .select('id', { count: 'exact', head: true })
        ]);
        
        return {
            cirurgiasHoje: marcacoesHoje?.length || 0,
            cirurgiasConcluidas: marcacoesHoje?.filter(m => m.status === 'concluido').length || 0,
            totalReceitas: totaisMes?.total_receitas || 0,
            totalDespesas: totaisMes?.total_despesas || 0,
            saldo: totaisMes?.saldo || 0,
            totalPacientes: pacientes?.length || 0
        };
    }

    // ==========================================
    // REALTIME (ATUALIZAÇÕES EM TEMPO REAL)
    // ==========================================
    
    subscribeToChanges(tabela, callback) {
        return this.supabase
            .channel(`${tabela}_changes`)
            .on('postgres_changes', 
                { 
                    event: '*', 
                    schema: 'public', 
                    table: tabela 
                }, 
                callback
            )
            .subscribe();
    }

    unsubscribe(channel) {
        this.supabase.removeChannel(channel);
    }
}

// Instância global
const db = new SupabaseDB();

// Exportar para uso
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SupabaseDB, db };
}
