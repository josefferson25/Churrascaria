// =============================================
// CHURRASCARIA BOI NA BRASA - SCRIPT ORIGINAL
// =============================================
// Código organizado mantendo todas as funcionalidades
// Removida apenas a função testarDesignsBotao()
// =============================================

// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}

// FECHAR MENU AO CLICAR EM UM LINK
if (menu) {
  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("active");
    });
  });
}

// SCROLL SUAVE
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// FILTRO DO CARDÁPIO
const categoriaBtns = document.querySelectorAll(".categoria-btn");
const cards = document.querySelectorAll(".card");

if (categoriaBtns.length > 0 && cards.length > 0) {
  categoriaBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove a classe active de todos os botões
      categoriaBtns.forEach((b) => b.classList.remove("active"));
      // Adiciona a classe active ao botão clicado
      btn.classList.add("active");

      const categoria = btn.getAttribute("data-categoria");

      // Filtra os cards
      cards.forEach((card) => {
        if (
          categoria === "todos" ||
          card.getAttribute("data-categoria") === categoria
        ) {
          card.style.display = "block";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(20px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

// BOTÃO DE PEDIR (WhatsApp)
const pedirBtns = document.querySelectorAll(".btn-pedir");
if (pedirBtns.length > 0) {
  pedirBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.getAttribute("data-item");
      const mensagem = `Olá! Gostaria de pedir: ${item}`;
      const url = `https://wa.me/5511999999999?text=${encodeURIComponent(
        mensagem,
      )}`;
      window.open(url, "_blank");
    });
  });
}

// FORMULÁRIO DE CONTATO
const formContato = document.getElementById("formContato");
if (formContato) {
  formContato.addEventListener("submit", function (e) {
    e.preventDefault();

    // Simulação de envio
    const msgElement = document.getElementById("msg");
    if (msgElement) {
      msgElement.textContent =
        "Mensagem enviada com sucesso! Em breve entraremos em contato.";
      msgElement.style.color = "#4caf50";
      msgElement.style.backgroundColor = "rgba(76, 175, 80, 0.1)";

      // Limpar formulário
      setTimeout(() => {
        formContato.reset();
        msgElement.textContent = "";
        msgElement.style.backgroundColor = "transparent";
      }, 3000);
    }
  });
}

// FORMULÁRIO NEWSLETTER
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = this.querySelector("input").value;
    const msgElement = document.getElementById("newsletterMsg");

    // Simulação de cadastro
    if (msgElement) {
      msgElement.textContent =
        "Obrigado por se inscrever! Em breve você receberá nossas novidades.";
      msgElement.style.color = "#4caf50";

      this.reset();

      setTimeout(() => {
        msgElement.textContent = "";
      }, 5000);
    }
  });
}

// BOTÃO VOLTAR AO TOPO - COM ANIMAÇÃO
const btnTop = document.getElementById("btnTop");

if (btnTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btnTop.classList.add("show");
      btnTop.style.display = "flex";
    } else {
      btnTop.classList.remove("show");
      setTimeout(() => {
        if (window.scrollY <= 300) {
          btnTop.style.display = "none";
        }
      }, 300);
    }
  });

  btnTop.addEventListener("click", () => {
    // Adicionar efeito de clique visual
    btnTop.style.transform = "scale(0.95)";

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    // Restaurar tamanho após animação
    setTimeout(() => {
      btnTop.style.transform = "";
    }, 200);
  });

  // Opcional: Adicionar tooltip
  btnTop.setAttribute("data-tooltip", "Voltar ao topo");

  // Opcional: Mudar estilo baseado na preferência do usuário
  function detectarPreferenciaTema() {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    // Se o usuário preferir tema claro, usar design high-contrast
    if (!prefersDark) {
      btnTop.classList.add("high-contrast");
    }
  }

  // Opcional: Alternar entre designs
  document.addEventListener("keydown", (e) => {
    // Atalho Ctrl+Alt+B para alternar designs (apenas para desenvolvimento)
    if (e.ctrlKey && e.altKey && e.key === "b") {
      btnTop.classList.toggle("alternative");
      btnTop.classList.toggle("minimalist");
      btnTop.classList.toggle("high-contrast");
    }
  });

  // Inicializar
  detectarPreferenciaTema();

  // Verificar se está em dispositivo móvel para posicionamento alternativo
  function ajustarPosicaoMobile() {
    if (window.innerWidth <= 480) {
      // Em mobile, alternar posição se houver muitos botões flutuantes
      const elementosFlutuantes = document.querySelectorAll(
        ".whatsapp-float, #btnTop",
      );
      if (elementosFlutuantes.length > 1) {
        btnTop.classList.add("mobile-left");
      }
    } else {
      btnTop.classList.remove("mobile-left");
    }
  }

  // Executar ao carregar e redimensionar
  window.addEventListener("load", ajustarPosicaoMobile);
  window.addEventListener("resize", ajustarPosicaoMobile);
}

// ANIMAÇÃO AO ROLAR A PÁGINA
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll("section, .card, .info-card").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  observer.observe(el);
});

// MASCARAS PARA FORMULÁRIO
function mascaraTelefone(telefone) {
  const texto = telefone.value;
  const textoApenasNumeros = texto.replace(/\D/g, "").substring(0, 11);

  let telefoneFormatado = textoApenasNumeros.replace(
    /^(\d{2})(\d{5})(\d{4})/,
    "($1) $2-$3",
  );

  if (textoApenasNumeros.length < 11) {
    telefoneFormatado = textoApenasNumeros.replace(
      /^(\d{2})(\d{4})(\d{0,4})/,
      "($1) $2-$3",
    );
  }

  telefone.value = telefoneFormatado;
}

// Aplicar máscara ao campo de telefone
const telefoneInput = document.getElementById("telefone");
if (telefoneInput) {
  telefoneInput.addEventListener("input", function () {
    mascaraTelefone(this);
  });
}

// CARREGAR MAPA COM LAZY LOADING
window.addEventListener("load", function () {
  const iframe = document.querySelector(".mapa-ampliado iframe");
  if (iframe) {
    iframe.style.opacity = "1";
    iframe.style.transition = "opacity 0.5s";
  }
});

// MELHORAR EXPERIÊNCIA DO SELECT EM DISPOSITIVOS MÓVEIS
function melhorarSelectMobile() {
  const selectAssunto = document.getElementById("assunto");

  if (selectAssunto) {
    // Adicionar classe quando o select estiver aberto (para alguns navegadores)
    selectAssunto.addEventListener("mousedown", function () {
      this.classList.add("select-aberto");
    });

    selectAssunto.addEventListener("blur", function () {
      this.classList.remove("select-aberto");
    });

    // Para touch devices
    selectAssunto.addEventListener("touchstart", function () {
      this.classList.add("select-aberto");
    });

    selectAssunto.addEventListener("touchend", function () {
      setTimeout(() => {
        this.classList.remove("select-aberto");
      }, 300);
    });

    // Prevenir zoom automático no iOS quando tocar no select
    selectAssunto.addEventListener(
      "touchstart",
      function (e) {
        if (window.innerWidth <= 768) {
          // Permitir apenas um toque
          if (e.touches.length > 1) {
            e.preventDefault();
          }
        }
      },
      { passive: false },
    );
  }
}

// Chamar a função quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function () {
  melhorarSelectMobile();

  // Ajustar altura do textarea automaticamente
  const textarea = document.getElementById("mensagem");
  if (textarea) {
    textarea.addEventListener("input", function () {
      this.style.height = "auto";
      this.style.height = this.scrollHeight + "px";
    });
  }
});

// DETECTAR DISPOSITIVO MÓVEL PARA AJUSTES ESPECÍFICOS
function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );
}

if (isMobileDevice()) {
  document.body.classList.add("mobile-device");

  // Ajustes específicos para iOS
  if (/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream) {
    document.body.classList.add("ios-device");

    // Ajustar padding para evitar sobreposição com ícone da Apple
    const selectElements = document.querySelectorAll("select");
    selectElements.forEach((select) => {
      select.style.paddingRight = "50px";
    });
  }
}

// =============================================
// FUNÇÃO REMOVIDA: testarDesignsBotao()
// =============================================
// Esta função foi removida por criar o botão indesejado "alterar designer"
// e causar erro "toggleBtn is not defined"
// =============================================

// VERSÃO SIMPLIFICADA - Sem localStorage
const heroSection = document.getElementById("home");
if (heroSection) {
  const heroCloseBtn = document.createElement("button");

  // Criar botão de fechar
  heroCloseBtn.className = "hero-close";
  heroCloseBtn.innerHTML = '<i class="fas fa-times"></i>';
  heroCloseBtn.title = "Fechar banner";
  heroSection.appendChild(heroCloseBtn);

  // Adicionar evento
  heroCloseBtn.addEventListener("click", () => {
    heroSection.style.display = "none";

    // Opcional: criar botão para reabrir
    const reopenBtn = document.createElement("button");
    reopenBtn.id = "reopenHero";
    reopenBtn.innerHTML = '<i class="fas fa-chevron-down"></i> Mostrar banner';
    reopenBtn.style.position = "fixed";
    reopenBtn.style.top = "80px";
    reopenBtn.style.right = "30px";
    reopenBtn.style.zIndex = "996";
    reopenBtn.style.background = "var(--primary)";
    reopenBtn.style.color = "white";
    reopenBtn.style.padding = "8px 15px";
    reopenBtn.style.borderRadius = "20px";
    reopenBtn.style.border = "none";
    reopenBtn.style.cursor = "pointer";

    reopenBtn.addEventListener("click", () => {
      heroSection.style.display = "block";
      reopenBtn.remove();
    });

    document.body.appendChild(reopenBtn);
  });
}

// =============================================
// CÓDIGO ADICIONAL PARA REMOVER O BOTÃO "ALTERAR DESIGNER"
// =============================================
document.addEventListener("DOMContentLoaded", function () {
  // Remove qualquer botão "alterar designer" que possa existir
  setTimeout(function () {
    document.querySelectorAll("button").forEach((button) => {
      const text = button.textContent || button.innerText;
      if (
        text.includes("alterar desgner") ||
        text.includes("alterar designer")
      ) {
        console.log("Removendo botão indesejado:", button);
        button.remove();
      }
    });
  }, 1000);
});
// ======================FIM=======================//
