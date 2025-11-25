// zoom e o botão de tela claro ou escuro
export function initUIThemeZoom(){
  const darkModeToggle = document.getElementById('darkModeToggle');
  const body = document.body;
  const increaseBtn = document.getElementById('increaseFont');
  const decreaseBtn = document.getElementById('decreaseFont');
  const fontSizeDisplay = document.getElementById('currentFontSize');

  // theme
  //função que aplica o tema com base no localStorage
  function applyTheme(isDark){
    if(isDark){
      body.classList.add('dark-mode');
      if(darkModeToggle) darkModeToggle.checked = true;
      localStorage.setItem('theme','dark');
    } else {
      body.classList.remove('dark-mode');
      if(darkModeToggle) darkModeToggle.checked = false;
      localStorage.setItem('theme','light');
    }
  }

  //verifica o tema salvo no localStorage ao carregar a pagina
  const savedTheme = localStorage.getItem('theme');

  if(savedTheme === "dark"){ 
    applyTheme(true)
  }else{ 
    applyTheme(false) /*garante que o tema padrão é claro*/ 
  }

  if(darkModeToggle) darkModeToggle.addEventListener('change', () => applyTheme(darkModeToggle.checked));

  // font zoom
  let zoomLevel = parseInt(localStorage.getItem('zoomLevel')) || 0;
  const fontSizes = [16,18,20];
  const displayNames = ['Padrão','Médio','Grande'];

  function updateFontSize(){
    // Aplica o tamanho da fonte em todos os elementos (diretamente no body para afetar 'em' e 'rem') 
    document.documentElement.style.setProperty('--base-font-size', `${fontSizes[zoomLevel]}px`);
    if(fontSizeDisplay) fontSizeDisplay.textContent = displayNames[zoomLevel];
    localStorage.setItem('zoomLevel', zoomLevel);

    //habilita e desabilita o botão indicando o limite  
    if(decreaseBtn) decreaseBtn.disabled = zoomLevel === 0;
    if(increaseBtn) increaseBtn.disabled = zoomLevel === fontSizes.length - 1;
  }

  updateFontSize();

  if(increaseBtn){ 
    increaseBtn.addEventListener('click', ()=> {
      if(zoomLevel < fontSizes.length - 1){
        zoomLevel++; updateFontSize(); 
      }
    });
  }

  if(decreaseBtn){ 
    decreaseBtn.addEventListener('click', ()=> { 
      if(zoomLevel > 0){ 
        zoomLevel--; updateFontSize(); 
      }
    });
  }
}
