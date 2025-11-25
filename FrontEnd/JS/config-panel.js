//configurações 
export function initConfigPanel(){
    const configContainer = document.getElementById('config-container');
    if(!configContainer) return;

    // gerenciar perfil
    function renderPerfilConfig(){  
        return `
            <div class="config-block">
                <h2>Gerenciar Perfil</h2>
                <form id="perfil-form">
                    <label>Nome:</label>
                    <input type="text" placeholder="Seu nome completo" class="search-input"/>
                    <label>Email:</label>
                    <input type="email" placeholder="exemplo@email.com" class="search-input"/>
                    <label>Senha antiga:</label>
                    <input type="text" class="search-input" />
                    <br>
                    <label>Senha nova:</label>
                    <input type="text" class="search-input"/>
                    <label>Confirmação de senha nova:</label>
                    <input type="text" class="search-input"/>
                    <div style="margin-top:12px">
                        <button type="submit" class="btn-action">Salvar Alterações</button>
                        <button type="button" id="voltarConfig" class="btn-action secondary-btn" style="margin-left:8px">Voltar</button>
                    </div>
                </form>
            </div>
        ` ; 
    }

    //gerenciar funcionarios
    function renderFuncionariosConfig(){ 
        return `
            <div class="config-block">
                <h2>Gerenciar Perfis de Funcionários</h2>
                <div id="userTableContainer">
                    <p>Carregando lista de usuários...</p>
                </div>
                <button type="button" id="voltarConfig" class="btn-action secondary-btn" style="margin-top:12px;">Voltar</button>
            </div>
        `;
    }

    //configurações do sistema
    function renderSistemaConfig(){ 
        return `
        <div class="config-block">
            <h2>Configurações do Sistema</h2>
            <p>Ainda não há opções configuráveis aqui.</p>
            <div style="margin-top:12px">
                <button type="button" id="voltarConfig" class="btn-action secondary-btn">Voltar</button>
            </div>
        </div>
        `; 
    }

    const configSections = { perfil: renderPerfilConfig, funcionarios: renderFuncionariosConfig, sistema: renderSistemaConfig };

    // Event delegation: captura clicks em qualquer botão com data-section dentro do documento
    document.addEventListener('click', function(e){
        const btn = e.target.closest('.config-btn');

        if(btn){
            const section = btn.getAttribute('data-section');

            if(!section) return;

            const renderFn = configSections[section];
            if(renderFn){
                configContainer.innerHTML = renderFn();
                configContainer.classList.add('active');

                // Se o clique for chamando a seção funcionario, trás a tabela funcionarios
                if(section === 'funcionarios') loadUserTable(); 

                configContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                configContainer.innerHTML = '<p>Seção não encontrada.</p>';
            }

            // adiciona classe ativa (opcional, para estilo)
            configContainer.classList.add('active');
            // rola até o container (útil se o usuário precisar ver imediatamente)
            configContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
        }

        // botão voltar: esvazia o container e remove classe active
        if(e.target && (e.target.id === 'voltarConfig' || e.target.closest('#voltarConfig'))){
            configContainer.innerHTML = '';
            configContainer.classList.remove('active');

            // garante que as opções originais continuem visíveis
            const opts = document.querySelector('.config-options').scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }

        // exemplo: carregar lista de funcionarios via fetch (quando o botão for clicado) utilizado para teste e não mais necessario
/*        if (e.target && e.target.id === 'carregarFuncionarios') {
        const listEl = document.getElementById('lista-funcionarios');
        
        if (!listEl) return;
      
        // mostra loading
        listEl.innerHTML = '<p>Carregando...</p>';
        // faz fetch para sua API (ajuste a rota conforme sua API)
        fetch('http://localhost:3000/api/usuarios') // altere para sua rota real
            .then(r => r.json())
            .then(data => {
                if (!Array.isArray(data)) {
                    listEl.innerHTML = `<p>Resposta inesperada.</p>`;
                    return;
                }
                if (data.length === 0) {
                    listEl.innerHTML = `<p>Nenhum funcionário encontrado.</p>`;
                    return;
                }
                // monta uma tabela simples
                const rows = data.map(u =>
                    `<tr>
                    <td>${u.ID_funcionario}</td>
                    <td>${u.Nome_completo}</td>
                    <td>${u.Cargo || ''}</td>
                    <td>${u.Email || ''}</td>
                    <td>${u.CPF || ''}</td>
                    </tr>`).join('');

                listEl.innerHTML = `
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Cargo</th>
                            <th>Email</th>
                            <th>CPF</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
                `;
            })

        .catch(err => {
            console.error('Erro ao carregar funcionários', err);
            listEl.innerHTML = `<p>Falha ao carregar funcionários.</p>`;
        });

        return;
        }*/
    });

    // gerenciar perfil de funcionarios
    window.loadUserTable = function(){
        const container = document.getElementById('userTableContainer');

        if(!container) return; //previne erro

        fetch('http://localhost:5000/api/users')
            .then(res => res.json())
            .then(users => {
                if(!Array.isArray(users) || users.length === 0){
                    container.innerHTML = "<p>Nenhum usuário encontrado.</p>"; 
                    return; 
                }
            
                let tableHTML = `
                <table class="user-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Cargo</th>
                            <th>Status</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                <tbody>
                `;

                users.forEach(u => {
                    tableHTML += `
                    <tr>
                        <td>${u.ID_funcionario}</td>
                        <td><input type="text" value="${u.Nome_completo}" data-id="${u.ID_funcionario}" class="edit-nome"></td>
                        <td><input type="text" value="${u.Email}" class="edit-email"></td>
                        <td><input type="text" value="${u.Cargo}" class="edit-cargo"></td>
                        <td>
                            <select class="edit-status">
                                <option value="1" ${u.Status == 1 ? 'selected' : ''}>Ativo</option>
                                <option value="0" ${u.Status == 0 ? 'selected' : ''}>Inativo</option>
                            </select>
                        </td>
                        <td>
                            <button class="btn-action small-btn" data-save-user="${u.ID_funcionario}">Salvar</button>
                        </td>
                    </tr>
                    `;
                });

                tableHTML += '</tbody></table>';
                container.innerHTML = tableHTML;
            })

        .catch(err => {
            console.error("Erro ao carregar usuários:", err);
            container.innerHTML = "<p>Erro ao carregar usuários.</p>";
        });
    };

  // função para salvar usuário
    document.addEventListener('click', function(e){
        const btn = e.target.closest('[data-save-user]');
        
        if(!btn) return;    
        
        const id = btn.getAttribute('data-save-user');
        const row = btn.closest('tr');
        const nome = row.querySelector('.edit-nome').value;
        const email = row.querySelector('.edit-email').value;
        const cargo = row.querySelector('.edit-cargo').value;
        const status = parseInt(row.querySelector('.edit-status').value, 10);
        
        fetch(`http://localhost:5000/api/users/${id}`, {
            method: 'PUT',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ 
                Nome_completo: nome, 
                Email: email, 
                Cargo: cargo, 
                Status: status 
            })
        })

        .then(r => r.json())
        .then(data => { 
            alert(data.message || 'Salvo!'); 
        })
        .catch(err => { 
            console.error('Erro ao salvar:', err); 
            alert('Erro ao salvar usuário!'); 
        });
    });
}
