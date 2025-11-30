// O "mensageiro" que envia os valores do form de autenticação para o arquivo python
const node_api = "http://localhost:5000"
export function initAuth(){
  const loginForm = document.getElementById('login-form');
  const loginScreen = document.getElementById('login-screen');
  const appContainer = document.getElementById('appContainer');
  const passwordInput = document.getElementById('password');
  const togglePassword = document.getElementById('togglePassword');
  const btnExit = document.querySelector('.btn-exit');

  function showApp(user,token){
    localStorage.setItem('token',token);
    localStorage.setItem('userID', user.id || user.ID_funcionario || '');
    localStorage.setItem('userName', user.nome || user.Nome_completo || '');
    if(loginScreen) loginScreen.style.display = 'none';
    if(appContainer) appContainer.style.display = 'block';
    // exibir dashboard
    const dashboardNav = document.querySelector('.nav-item[data-page="dashboard"]');
    if(dashboardNav) dashboardNav.click();
  }

  if(passwordInput && togglePassword){
    togglePassword.addEventListener('click', function(){
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      if(type === 'text'){
        this.classList.remove('bxs-hide'); this.classList.add('bxs-show');
      } else {
        this.classList.remove('bxs-show'); this.classList.add('bxs-hide');
      }
    });
  }

  if(loginForm){
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nomeValue = document.getElementById('username').value;
      const passwordValue = document.getElementById('password').value;
      if(!nomeValue || !passwordValue){
        alert('Por favor, preencha o usuário e a senha.');
        return;
      }
      try {
        const res = await fetch(`${node_api}/api/auth/login`, {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({ nome: nomeValue, password: passwordValue })
        });
        const data = await res.json();
        if(res.ok && data.success){
          showApp(data.user,data.token);
        } else {
          alert(data.message || 'erro de autenticação, verifique seu nome e sua senha');
        }
      } catch(err){
        console.error('falha na comunicação com a api', err);
        alert('não foi possivel se conectar ao servidor, verifique se a api ainda está ativa...');
      }
    });
  }

  async function checkLoginStatus(){
    const token = localStorage.getItem('token');

    if(!token){
      // Sem token → exige login
      loginScreen.style.display = 'flex';
      appContainer.style.display = 'none';
      return;
    }

    try {
      const res = await fetch(`${node_api}/api/auth/validate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await res.json();

      if(res.ok && data.valid){
        // Token válido → abre direto o app
        loginScreen.style.display = 'none';
        appContainer.style.display = 'block';
      } else {
        // Token inválido → limpa e mostra login
        localStorage.removeItem('token');
        loginScreen.style.display = 'flex';
        appContainer.style.display = 'none';
      }
    } catch(err){
      console.error("Falha ao validar token:", err);
      loginScreen.style.display = 'flex';
      appContainer.style.display = 'none';
    }
  }

  checkLoginStatus();

  if(btnExit){
    btnExit.addEventListener('click', () => {
      localStorage.removeItem('token');
      localStorage.removeItem('userID');
      localStorage.removeItem('userName');
      location.reload();
    });
  }
}
