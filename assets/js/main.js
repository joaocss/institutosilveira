/* =========================================================
   Instituto Silveira — JavaScript global
   Menu responsivo, formularios (WhatsApp + Formspree),
   acordeao, animacoes e utilidades.
   ========================================================= */

// ---------- Configuracao central (edite aqui) ----------
const CONFIG = {
  // Numero do WhatsApp da secretaria (somente digitos, com codigo do pais 55)
  whatsapp: '5579999964519',
  // Endpoint do Formspree. Deixe vazio ('') para desativar o envio por e-mail
  // e usar apenas o WhatsApp. Ex.: 'https://formspree.io/f/xxxxxxx'
  formspreeEndpoint: ''
};

// ---------- Menu responsivo ----------
function iniciarMenu() {
  const botao = document.querySelector('.botao-menu-mobile');
  const menu = document.querySelector('.menu');
  if (!botao || !menu) return;

  botao.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botao.classList.toggle('aberto', aberto);
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });

  // Fecha o menu ao clicar num link
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('aberto');
      botao.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- Sombra no cabecalho ao rolar ----------
function iniciarCabecalhoRolagem() {
  const cabecalho = document.querySelector('.cabecalho');
  if (!cabecalho) return;
  const aoRolar = () => cabecalho.classList.toggle('rolado', window.scrollY > 20);
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });
}

// ---------- Acordeao (FAQ) ----------
function iniciarAcordeao() {
  document.querySelectorAll('.acordeao-cabeca').forEach((cabeca) => {
    cabeca.addEventListener('click', () => {
      const item = cabeca.closest('.acordeao-item');
      const corpo = item.querySelector('.acordeao-corpo');
      const estaAberto = item.classList.contains('aberto');

      // Fecha os outros itens do mesmo acordeao
      const acordeao = item.closest('.acordeao');
      acordeao.querySelectorAll('.acordeao-item.aberto').forEach((outro) => {
        if (outro !== item) {
          outro.classList.remove('aberto');
          outro.querySelector('.acordeao-corpo').style.maxHeight = null;
          outro.querySelector('.acordeao-cabeca').setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('aberto', !estaAberto);
      cabeca.setAttribute('aria-expanded', !estaAberto ? 'true' : 'false');
      corpo.style.maxHeight = !estaAberto ? corpo.scrollHeight + 'px' : null;
    });
  });
}

// ---------- Animacao de revelar ao rolar ----------
function iniciarRevelar() {
  const elementos = document.querySelectorAll('.revelar');
  if (!elementos.length) return;
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  elementos.forEach((el) => observador.observe(el));
}

// ---------- Validacao de formularios ----------
function ehEmailValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}
function ehTelefoneValido(valor) {
  const digitos = valor.replace(/\D/g, '');
  return digitos.length >= 10 && digitos.length <= 13;
}

function validarCampo(campo) {
  const controle = campo.querySelector('input, select, textarea');
  if (!controle || !controle.required) return true;
  let valido = controle.value.trim() !== '';
  if (valido && controle.type === 'email') valido = ehEmailValido(controle.value);
  if (valido && controle.dataset.tipo === 'telefone') valido = ehTelefoneValido(controle.value);
  campo.classList.toggle('invalido', !valido);
  return valido;
}

// ---------- Mascara simples de telefone ----------
function aplicarMascaraTelefone(input) {
  input.addEventListener('input', () => {
    let d = input.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 6) input.value = `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
    else if (d.length > 2) input.value = `(${d.slice(0,2)}) ${d.slice(2)}`;
    else if (d.length > 0) input.value = `(${d}`;
  });
}

// ---------- Monta a mensagem para o WhatsApp ----------
function montarMensagemWhatsapp(formulario) {
  const assunto = formulario.dataset.assunto || 'Contato pelo site';
  const linhas = [`*${assunto} — Instituto Silveira*`, ''];
  formulario.querySelectorAll('input, select, textarea').forEach((controle) => {
    if (!controle.name || controle.type === 'submit' || !controle.value.trim()) return;
    const rotulo = controle.dataset.rotulo || controle.name;
    linhas.push(`*${rotulo}:* ${controle.value.trim()}`);
  });
  return encodeURIComponent(linhas.join('\n'));
}

// ---------- Envio via Formspree (opcional) ----------
async function enviarFormspree(formulario) {
  if (!CONFIG.formspreeEndpoint) return true; // sem endpoint = ignora
  try {
    const dados = new FormData(formulario);
    const resposta = await fetch(CONFIG.formspreeEndpoint, {
      method: 'POST', body: dados, headers: { Accept: 'application/json' }
    });
    return resposta.ok;
  } catch (e) {
    return false;
  }
}

// ---------- Inicializa todos os formularios ----------
function iniciarFormularios() {
  // Aplica mascara nos telefones
  document.querySelectorAll('input[data-tipo="telefone"]').forEach(aplicarMascaraTelefone);

  document.querySelectorAll('form[data-form]').forEach((formulario) => {
    formulario.setAttribute('novalidate', 'true');

    formulario.addEventListener('submit', async (evento) => {
      evento.preventDefault();

      // Valida todos os campos obrigatorios
      let tudoValido = true;
      formulario.querySelectorAll('.campo').forEach((campo) => {
        if (!validarCampo(campo)) tudoValido = false;
      });
      if (!tudoValido) {
        const primeiroInvalido = formulario.querySelector('.campo.invalido input, .campo.invalido select, .campo.invalido textarea');
        if (primeiroInvalido) primeiroInvalido.focus();
        return;
      }

      const botao = formulario.querySelector('[type="submit"]');
      const textoOriginal = botao ? botao.innerHTML : '';
      if (botao) { botao.disabled = true; botao.innerHTML = 'Enviando...'; }

      // 1) Envia por e-mail (Formspree) se configurado
      await enviarFormspree(formulario);

      // 2) Abre o WhatsApp com a mensagem preenchida
      const mensagem = montarMensagemWhatsapp(formulario);
      const url = `https://wa.me/${CONFIG.whatsapp}?text=${mensagem}`;
      window.open(url, '_blank');

      // Mostra mensagem de sucesso
      const sucesso = formulario.querySelector('.form-sucesso');
      if (sucesso) sucesso.classList.add('visivel');
      formulario.reset();
      if (botao) { botao.disabled = false; botao.innerHTML = textoOriginal; }
    });

    // Revalida ao sair do campo
    formulario.querySelectorAll('.campo input, .campo select, .campo textarea').forEach((controle) => {
      controle.addEventListener('blur', () => validarCampo(controle.closest('.campo')));
      controle.addEventListener('input', () => {
        const campo = controle.closest('.campo');
        if (campo.classList.contains('invalido')) validarCampo(campo);
      });
    });
  });
}

// ---------- Configura o botao/link do WhatsApp flutuante ----------
function iniciarWhatsappFlutuante() {
  const msg = encodeURIComponent('Ola! Vim pelo site do Instituto Silveira e gostaria de mais informacoes.');
  document.querySelectorAll('[data-whatsapp]').forEach((el) => {
    el.setAttribute('href', `https://wa.me/${CONFIG.whatsapp}?text=${msg}`);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
}

// ---------- Marca o item de menu ativo ----------
function marcarMenuAtivo() {
  const arquivoAtual = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.menu a[href]').forEach((link) => {
    const alvo = link.getAttribute('href').split('/').pop();
    if (alvo === arquivoAtual) link.classList.add('ativo');
  });
}

// ---------- Ano atual no rodape ----------
function preencherAno() {
  document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = new Date().getFullYear(); });
}

// ---------- Inicializacao ----------
document.addEventListener('DOMContentLoaded', () => {
  iniciarMenu();
  iniciarCabecalhoRolagem();
  iniciarAcordeao();
  iniciarRevelar();
  iniciarFormularios();
  iniciarWhatsappFlutuante();
  marcarMenuAtivo();
  preencherAno();
});
