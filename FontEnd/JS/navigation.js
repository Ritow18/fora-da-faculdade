//navegação
export function initNavigation(){
  const navItems = document.querySelectorAll('.nav-item');
  const pageContents = document.querySelectorAll('.page-content');
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');

  // navegação entre telas
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {

      e.preventDefault(); // Evita que o link navegue para #

      // Ação: Desativa o item de menu ativo e esconde a tela ativa
      navItems.forEach(nav => nav.classList.remove('active'));
      pageContents.forEach(content => content.classList.remove('active-page'));

      // Ação: Ativa o novo item de menu e mostra a tela correspondente
      const targetPage = item.getAttribute('data-page');
      const pageEl = document.getElementById(targetPage);

      const sidebar = document.querySelector('.sidebar');
      
      if(pageEl) pageEl.classList.add('active-page');
      item.classList.add('active');
      if (window.innerWidth <= 768 && sidebar) sidebar.classList.remove('open'); //para telas pequenas
    });
  });

  // menu toggle
  if(menuToggle && sidebar){
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }
}
