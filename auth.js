document.getElementById("loginForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const { error } = await window.supabaseClient.auth.signInWithPassword({ email, password });

    if(error){
        document.getElementById("loginError").textContent = "Erro no login: " + error.message;
    } else {
        window.location.href = "dashboard.html";
    }
});