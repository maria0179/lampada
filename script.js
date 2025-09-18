// elementos
const lampada = document.getElementById('lampada');
const toggleBtn = document.getElementById('toggleBtn');

// estado de "força" do botão (se true => lâmpada permanece ligada mesmo saindo o mouse)
let ligadoPorBotao = false;

// função para acender
function acender() {
  // só troca se já não estiver no src "lampadaOn"
  if (!lampada.src.includes('lampadaOn')) {
    lampada.src = 'lampadaOn.png';
    lampada.alt = 'Lâmpada acesa';
  }
}

// função para apagar (respeita se está ligado por botão)
function apagar() {
  if (!ligadoPorBotao) {
    if (!lampada.src.includes('lampadaOff')) {
      lampada.src = 'lampadaOff.png';
      lampada.alt = 'Lâmpada apagada';
    }
  }
}

// alterna estado do botão
function alternarPorBotao() {
  if (lampada.src.includes('lampadaOn')) {
    // se está acesa, desligar
    lampada.src = 'lampadaOff.png';
    lampada.alt = 'Lâmpada apagada';
    ligadoPorBotao = false;
  } else {
    // se está apagada, ligar
    lampada.src = 'lampadaOn.png';
    lampada.alt = 'Lâmpada acesa';
    ligadoPorBotao = true;
  }
}

// eventos
toggleBtn.addEventListener('click', alternarPorBotao);

lampada.addEventListener('mouseover', () => {
  // passar mouse sempre acende temporariamente
  acender();
});

lampada.addEventListener('mouseleave', () => {
  // ao sair, só apaga se não estiver "fixada" pelo botão
  apagar();
});

// para acessibilidade: permitir foco e usar Enter/Space na imagem
lampada.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    alternarPorBotao();
  }
});
