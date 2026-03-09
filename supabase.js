// =============================
// CONFIGURAÇÃO SUPABASE
// =============================

const SUPABASE_URL = "https://sarsvkhktncfgndfxsyr.supabase.co";
const SUPABASE_KEY = "sb_publishable_NiZ6JMf5LYNqm1mT6gE8uQ_IzqN4WKk";

// cria cliente global
window.supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);