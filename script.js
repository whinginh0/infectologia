/* -------------------------------------------------------------
   COMPORTAMENTOS EM JAVASCRIPT
   100% Idêntico à arquitetura de script de index.html
   ------------------------------------------------------------- */

// Catcher global para erros na renderização
window.addEventListener("error", (event) => {
  const errorDiv = document.createElement("div");
  errorDiv.style.position = "fixed";
  errorDiv.style.top = "0";
  errorDiv.style.left = "0";
  errorDiv.style.width = "100%";
  errorDiv.style.background = "#ef4444";
  errorDiv.style.color = "white";
  errorDiv.style.padding = "12px";
  errorDiv.style.zIndex = "100000";
  errorDiv.style.fontSize = "11px";
  errorDiv.style.fontFamily = "monospace";
  errorDiv.innerHTML = `<strong>Erro no Script:</strong> ${event.message} <br> em ${event.filename}:${event.lineno}:${event.colno}`;
  document.body.appendChild(errorDiv);
});

const initPage = () => {
  try {

    // --- CONFIGURAÇÕES CENTRALIZADAS ---
    const CONFIG = {
      headlinePrincipal: "ATLAS VISUAL DA <br> <span class='hl-cyan'>INFECTOLOGIA</span>",
      subheadlineDeApoio: "Tenha acesso a 5 Atlas Visuais com mais de 350 páginas ilustradas para identificar e consultar rapidamente doenças infecciosas, bactérias, vírus, fungos, parasitas e seus principais sinais clínicos, tudo organizado de forma prática e visual.",
      nomeMaterialPrincipal: "Atlas Visual da Infectologia",
      capaMaterialPrincipal: "https://i.ibb.co/9mCk4gG0/image.png",
      capaBonus1: "https://i.ibb.co/nNqXpZRF/image.png",
      capaBonus2: "https://i.ibb.co/k2BFbL1M/image.png",
      capaBonus3: "https://i.ibb.co/Mxt7vvVd/image.png",
      capaBonus4: "https://i.ibb.co/Q3FbGfgj/image.png",
      nomeDoBonus1: "Atlas Visual de Antimicrobianos e Antifúngicos",
      nomeDoBonus2: "Atlas Visual de Parasitologia Clínica",
      nomeDoBonus3: "Atlas Visual de Micologia Médica",
      nomeDoBonus4: "Atlas Visual de Bacteriologia Clínica",
      descricaoBreveDoBonus1: "50 páginas ilustradas reunindo classes de antibióticos, antivirais, antifúngicos e antiparasitários, com informações organizadas para consulta visual.",
      descricaoBreveDoBonus2: "50 páginas ilustradas com protozoários, helmintos, formas de transmissão, ciclos de vida, achados laboratoriais e características visuais.",
      descricaoBreveDoBonus3: "50 páginas ilustradas apresentando fungos de importância médica, micoses, leveduras, bolores, manifestações clínicas e aspectos microscópicos.",
      descricaoBreveDoBonus4: "50 páginas ilustradas reunindo bactérias Gram-positivas, Gram-negativas, culturas, colorações, infecções relacionadas e achados laboratoriais.",
      valorBonus1: "R$ 47,00",
      valorBonus2: "R$ 47,00",
      valorBonus3: "R$ 47,00",
      valorBonus4: "R$ 47,00",
      valorTotalDosBonus: "R$ 188,00",
      precoDoPlanoCompleto: "R$ 47,00",
      linkCheckoutBasico990: "https://pay.hotmart.com/EXEMPLO_BASICO",
      linkCheckoutPromocional1790: "https://pay.hotmart.com/EXEMPLO_PROMO",
      linkCheckoutPlanoCompleto: "https://pay.hotmart.com/EXEMPLO_COMPLETO",
      linkTermosDeUso: "#termos",
      linkPoliticaDePrivacidade: "#privacidade",
      linkContato: "#contato",
      linkSuporte: "mailto:suporte@exemplo.com"
    };

    // --- CRONÔMETRO REGRESSIVO (PERSISTENTE EM LOCALSTORAGE) ---
    const TIMER_SETTING = {
      isRelative: true,
      durationMinutes: 15,
      targetDate: "2026-07-30T23:59:59"
    };

    let endTime;
    if (TIMER_SETTING.isRelative) {
      const storageKey = "infecto_offer_deadline";
      let storedDeadline;
      try {
        storedDeadline = localStorage.getItem(storageKey);
      } catch (e) {
        console.warn("Storage access blocked:", e);
      }

      const now = Date.now();
      if (!storedDeadline || parseInt(storedDeadline, 10) <= now) {
        storedDeadline = now + (TIMER_SETTING.durationMinutes * 60 * 1000);
        try {
          localStorage.setItem(storageKey, storedDeadline);
        } catch (e) {
          console.warn("Storage write blocked:", e);
        }
      }
      endTime = parseInt(storedDeadline, 10);
    } else {
      endTime = new Date(TIMER_SETTING.targetDate).getTime();
    }

    let timerId;
    const runTimer = () => {
      const now = Date.now();
      const diff = endTime - now;

      const setTimerText = (h, m, s) => {
        const th = document.getElementById("timer-h");
        const tm = document.getElementById("timer-m");
        const ts = document.getElementById("timer-s");
        if (th) th.textContent = h;
        if (tm) tm.textContent = m;
        if (ts) ts.textContent = s;

        const ph = document.getElementById("plans-timer-h");
        const pm = document.getElementById("plans-timer-m");
        const ps = document.getElementById("plans-timer-s");
        if (ph) ph.textContent = h;
        if (pm) pm.textContent = m;
        if (ps) ps.textContent = s;
      };

      if (diff <= 0) {
        setTimerText("00", "00", "00");
        if (timerId) clearInterval(timerId);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimerText(
        String(hours).padStart(2, "0"),
        String(minutes).padStart(2, "0"),
        String(seconds).padStart(2, "0")
      );
    };

    runTimer();
    timerId = setInterval(runTimer, 1000);

    // --- SUBSTITUIÇÃO DINÂMICA DE PLACEHOLDERS DE TEXTO E LINK ---
    const replacePlaceholders = () => {
      // Links
      document.querySelectorAll("a").forEach(a => {
        let href = a.getAttribute("href");
        if (href) {
          href = href.replace("[LINK_CHECKOUT_BASICO_9_90]", CONFIG.linkCheckoutBasico990)
            .replace("[LINK_CHECKOUT_PROMOCIONAL_17_90]", CONFIG.linkCheckoutPromocional1790)
            .replace("[LINK_CHECKOUT_PLANO_COMPLETO]", CONFIG.linkCheckoutPlanoCompleto)
            .replace("[LINK_TERMOS_DE_USO]", CONFIG.linkTermosDeUso)
            .replace("[LINK_POLITICA_DE_PRIVACIDADE]", CONFIG.linkPoliticaDePrivacidade)
            .replace("[LINK_CONTATO]", CONFIG.linkContato)
            .replace("[LINK_SUPORTE]", CONFIG.linkSuporte);
          a.setAttribute("href", href);
        }
      });

      // Textos Recursivos
      const walkNode = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          let text = node.nodeValue;
          if (text.includes("[") && text.includes("]")) {
            text = text.replace(/\[NOME_DO_MATERIAL_PRINCIPAL\]/g, CONFIG.nomeMaterialPrincipal)
              .replace(/\[NOME_DO_BONUS_1\]/g, CONFIG.nomeDoBonus1)
              .replace(/\[NOME_DO_BONUS_2\]/g, CONFIG.nomeDoBonus2)
              .replace(/\[NOME_DO_BONUS_3\]/g, CONFIG.nomeDoBonus3)
              .replace(/\[NOME_DO_BONUS_4\]/g, CONFIG.nomeDoBonus4)
              .replace(/\[DESCRICAO_BREVE_DO_BONUS_1\]/g, CONFIG.descricaoBreveDoBonus1)
              .replace(/\[DESCRICAO_BREVE_DO_BONUS_2\]/g, CONFIG.descricaoBreveDoBonus2)
              .replace(/\[DESCRICAO_BREVE_DO_BONUS_3\]/g, CONFIG.descricaoBreveDoBonus3)
              .replace(/\[DESCRICAO_BREVE_DO_BONUS_4\]/g, CONFIG.descricaoBreveDoBonus4)
              .replace(/\[VALOR_BONUS_1\]/g, CONFIG.valorBonus1)
              .replace(/\[VALOR_BONUS_2\]/g, CONFIG.valorBonus2)
              .replace(/\[VALOR_BONUS_3\]/g, CONFIG.valorBonus3)
              .replace(/\[VALOR_BONUS_4\]/g, CONFIG.valorBonus4)
              .replace(/\[VALOR_TOTAL_DOS_BONUS\]/g, CONFIG.valorTotalDosBonus)
              .replace(/\[PRECO_DO_PLANO_COMPLETO\]/g, CONFIG.precoDoPlanoCompleto);

            node.nodeValue = text;
          }
        } else {
          if (node.id !== "headline-p" && node.id !== "headline-s") {
            node.childNodes.forEach(walkNode);
          }
        }
      };

      const hl1 = document.querySelector(".hero-headline-1");
      if (hl1) hl1.innerHTML = CONFIG.headlinePrincipal;

      const hl2 = document.querySelector(".hero-headline-2");
      if (hl2) hl2.innerHTML = CONFIG.subheadlineDeApoio;

      walkNode(document.body);

      if (document.title.includes("[NOME_DO_MATERIAL_PRINCIPAL]")) {
        document.title = document.title.replace("[NOME_DO_MATERIAL_PRINCIPAL]", CONFIG.nomeMaterialPrincipal);
      }
    };

    const passUtmParams = () => {
      try {
        const currentQueryParams = window.location.search;
        if (!currentQueryParams) return;

        const urlParams = new URLSearchParams(currentQueryParams);

        document.querySelectorAll("a").forEach(a => {
          const href = a.getAttribute("href");
          if (href && (href.startsWith("http://") || href.startsWith("https://"))) {
            try {
              const targetUrl = new URL(href);
              urlParams.forEach((value, key) => {
                targetUrl.searchParams.set(key, value);
              });
              a.setAttribute("href", targetUrl.toString());
            } catch (err) {
              console.warn("Error parsing URL: ", href, err);
            }
          }
        });
      } catch (e) {
        console.error("Error passing UTM parameters:", e);
      }
    };

    replacePlaceholders();
    passUtmParams();

    // --- DYNAMIC MOCKUP PLACEHOLDER IMAGES ---
    const drawSvgPlaceholders = () => {
      document.querySelectorAll("img").forEach(img => {
        const src = img.getAttribute("src");
        if (src && src.startsWith("[") && src.endsWith("]")) {
          const label = src.slice(1, -1).replace(/_/g, " ");
          const width = img.getAttribute("width") || 250;
          const height = img.getAttribute("height") || 180;

          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          <rect width="100%" height="100%" fill="#073B5C" rx="14"/>
          <rect width="calc(100% - 8px)" height="calc(100% - 8px)" x="4" y="4" fill="none" stroke="#19B7B0" stroke-width="2.5" stroke-dasharray="6,4" rx="10"/>
          <g transform="translate(${width / 2}, ${height / 2 - 12})" stroke="#DDF7F4" stroke-width="2" fill="none">
            <rect x="-14" y="-12" width="28" height="20" rx="3"/>
            <circle cx="0" cy="-2" r="4"/>
          </g>
          <text x="50%" y="50%" dy="20" dominant-baseline="middle" text-anchor="middle" font-family="Poppins, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF" letter-spacing="0.5">${label}</text>
        </svg>`;

          img.src = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
        }

        img.addEventListener("error", () => {
          const label = img.getAttribute("alt") || "ATLAS INFECTOLOGIA";
          const width = img.getAttribute("width") || 200;
          const height = img.getAttribute("height") || 150;

          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          <rect width="100%" height="100%" fill="#075D68"/>
          <rect width="calc(100% - 6px)" height="calc(100% - 6px)" x="3" y="3" fill="none" stroke="#19B7B0" stroke-width="2" rx="8"/>
          <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Poppins, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF">${label}</text>
        </svg>`;
          img.src = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
        });
      });
    };

    drawSvgPlaceholders();

    // --- ACORDEÃO DO FAQ ---
    const faqTriggers = document.querySelectorAll(".faq-trigger");
    faqTriggers.forEach(trigger => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        const isAlreadyActive = item.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach(other => {
          other.classList.remove("active");
          const ot = other.querySelector(".faq-trigger");
          if (ot) ot.setAttribute("aria-expanded", "false");
        });

        if (!isAlreadyActive) {
          item.classList.add("active");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });

    // --- MODAL PROMOCIONAL DO PLANO BÁSICO ---
    const modal = document.getElementById("promo-modal");
    const openModalBtn = document.getElementById("basic-plan-trigger");
    const closeModalX = document.getElementById("close-modal-btn");
    const declinePromoLink = document.getElementById("decline-promo-link");

    if (modal) {
      const openModal = () => {
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        if (closeModalX) setTimeout(() => closeModalX.focus(), 100);
      };

      const closeModal = () => {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (openModalBtn) openModalBtn.focus();
      };

      if (openModalBtn) openModalBtn.addEventListener("click", openModal);
      if (closeModalX) closeModalX.addEventListener("click", closeModal);
      if (declinePromoLink) declinePromoLink.addEventListener("click", closeModal);

      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
          closeModal();
        }
      });
    }

    // --- ANO AUTOMÁTICO NO RODAPÉ ---
    const currentYearSpan = document.getElementById("current-year");
    if (currentYearSpan) {
      currentYearSpan.textContent = new Date().getFullYear();
    }

    // --- INTERSECTION OBSERVER PARA FADE IN SCROLL ---
    const fadeElements = document.querySelectorAll(".fade-in-element");
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { root: null, threshold: 0.12 });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // --- COMPORTAMENTO DE ARRASTE (DRAG) NOS CARROSSEIS ---
    const setupMarqueeDrag = (container) => {
      const track = container.querySelector(".marquee-track");
      if (!track) return;

      let isDown = false;
      let startX;
      let initialTransform = 0;

      container.addEventListener("mousedown", (e) => {
        isDown = true;
        track.style.animationPlayState = "paused";
        startX = e.pageX;

        const style = window.getComputedStyle(track);
        const matrix = new WebKitCSSMatrix(style.transform);
        initialTransform = matrix.m41;
        container.style.cursor = "grabbing";
      });

      container.addEventListener("mouseleave", () => {
        if (isDown) {
          isDown = false;
          track.style.animationPlayState = "running";
          container.style.cursor = "grab";
        }
      });

      container.addEventListener("mouseup", () => {
        isDown = false;
        track.style.animationPlayState = "running";
        container.style.cursor = "grab";
      });

      container.addEventListener("mousemove", (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX;
        const walk = (x - startX);
        track.style.transform = `translate3d(${initialTransform + walk}px, 0, 0)`;
      });

      container.addEventListener("touchstart", (e) => {
        isDown = true;
        track.style.animationPlayState = "paused";
        startX = e.touches[0].pageX;

        const style = window.getComputedStyle(track);
        const matrix = new WebKitCSSMatrix(style.transform);
        initialTransform = matrix.m41;
      }, { passive: true });

      container.addEventListener("touchend", () => {
        isDown = false;
        track.style.animationPlayState = "running";
        track.style.transform = "";
      }, { passive: true });

      container.addEventListener("touchmove", (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX;
        const walk = (x - startX);
        track.style.transform = `translate3d(${initialTransform + walk}px, 0, 0)`;
      }, { passive: true });
    };

    document.querySelectorAll(".marquee-container").forEach(setupMarqueeDrag);

  } catch (err) {
    console.error(err);
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage);
} else {
  initPage();
}
