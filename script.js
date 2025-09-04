// Variáveis para controle do leitor de texto
let isReading = false;
let currentUtterance = null;

// Função para aumentar a fonte
document.getElementById('increase-font').addEventListener('click', function() {
  document.body.classList.remove('small-font');
  document.body.classList.add('large-font');
});

// Função para diminuir a fonte
document.getElementById('decrease-font').addEventListener('click', function() {
  document.body.classList.remove('large-font');
  document.body.classList.add('small-font');
});

// Alternar o contraste alto
document.getElementById('toggle-contrast').addEventListener('click', function() {
  document.body.classList.toggle('high-contrast');
});

// Leitor de Texto - Pausar ou Continuar
document.getElementById('toggle-reader').addEventListener('click', function() {
  if (isReading) {
    // Se estiver lendo, pausa
    window.speechSynthesis.pause();
    document.getElementById('toggle-reader').textContent = 'Continuar Leitura';
  } else {
    // Caso contrário, inicia a leitura
    const text = document.body.innerText; // Obtém o texto de todo o conteúdo da página
    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.lang = "pt-BR";
    window.speechSynthesis.speak(currentUtterance);

    // Muda o texto do botão para "Pausar Leitura"
    document.getElementById('toggle-reader').textContent = 'Pausar Leitura';
  }

  // Alterna o estado de leitura
  isReading = !isReading;
});
