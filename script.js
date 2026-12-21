
/* ========================================
   01 - DATA DA BARRA SUPERIOR
======================================== */

const currentDate = document.getElementById('current-date');

if (currentDate) {

    const today = new Date();

    currentDate.textContent = today.toLocaleDateString('pt-BR', {
        timeZone: 'America/Sao_Paulo'
    });

}

/* ========================================
   04 - DEMONSTRAÇÃO AUTOMÁTICA DO CATÁLOGO
======================================== */

(() => {

    const steps = [

        {
            image: "passo-1.webp",
            title: "Abra o catálogo",
            description: "Sua cliente abre o catálogo que recebeu pelo WhatsApp."
        },

        {
            image: "passo-2.webp",
            title: "Conheça a organização",
            description: "Ela entende como os miolos estão organizados por tipo e por cor."
        },

        {
            image: "passo-3.webp",
            title: "Escolha a categoria",
            description: "No índice, ela toca em Agenda para consultar os modelos."
        },

        {
            image: "passo-4.webp",
            title: "Escolha com horário",
            description: "Ela seleciona a opção de agendas com horários."
        },

        {
            image: "passo-5.webp",
            title: "Escolha o modelo ideal",
            description: "Ela visualiza o modelo escolhido e te informa qual deseja."
        }

    ];


    const screen = document.getElementById("catalog-demo-screen");
    const counter = document.getElementById("catalog-demo-counter");
    const title = document.getElementById("catalog-demo-step-title");
    const description = document.getElementById("catalog-demo-step-description");
    const progress = document.getElementById("catalog-demo-progress");
    const prev = document.getElementById("catalog-demo-prev");
    const next = document.getElementById("catalog-demo-next");
    const pause = document.getElementById("catalog-demo-pause");


    if (![screen, counter, title, description,
        progress, prev, next].every(Boolean)) {

        return;

    }


    /* Configurações */

    let index = 0;
    let elapsed = 0;

    const duration = 3000;
    const intervalTime = 30;

    let isPaused = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* Atualizar demonstração */

    function updateDemo() {

        const step = steps[index];

        screen.src = step.image;
        screen.alt = step.title;

        title.textContent = step.title;
        description.textContent = step.description;

        counter.textContent =
            `PASSO ${index + 1} DE ${steps.length}`;

        progress.max = steps.length;
        progress.value = index;

        elapsed = 0;

        prev.disabled = index === 0;

        next.textContent =
            index === steps.length - 1
                ? "Recomeçar ↻"
                : "Próximo →";

    }


    /* Próximo passo */

    next.addEventListener("click", () => {

        index = (index + 1) % steps.length;

        updateDemo();

    });


    /* Passo anterior */

    prev.addEventListener("click", () => {

        if (index > 0) {

            index--;

            updateDemo();

        }

    });


    /* Troca automática */

    setInterval(() => {

        if (document.hidden || isPaused) return;

        elapsed += intervalTime;

        progress.value = index + Math.min(
            elapsed / duration,
            1
        );

        if (elapsed >= duration) {

            index = (index + 1) % steps.length;

            updateDemo();

        }

    }, intervalTime);


    /* Pausar e reproduzir */

    function updatePause() {

        if (!pause) return;

        pause.textContent = isPaused ? "▶" : "Ⅱ";

        pause.setAttribute(
            "aria-label",
            isPaused
                ? "Reproduzir demonstração"
                : "Pausar demonstração"
        );

    }

    if (pause) {

        pause.addEventListener("click", () => {

            isPaused = !isPaused;

            updatePause();

        });

    }


    /* Pré-carregar imagens */

    steps.forEach(step => {

        const image = new Image();

        image.src = step.image;

    });


    /* Iniciar automaticamente */

    updateDemo();
    updatePause();

})();

/* ========================================
   05 - CARROSSÉIS DA VITRINE DE MIOLOS
======================================== */

(() => {

    const categories = [

        {
            title: "Agendas 2027",

            description: "Modelos datados com opções de um ou dois dias por página, com ou sem horário.",

            images: [
                "agenda1.jpg",
                "agenda2.jpg",
                "agenda3.jpg",
                "agenda4.jpg"
            ]
        },

        {
            title: "Agendas Permanentes",

            description: "Modelos sem data para oferecer agendas personalizadas durante todo o ano.",

            images: [
                "permanete1.jpg",
                "permanete2.jpg",
                "permanete3.jpg",
                "permanete4.jpg"
            ]
        },

        {
            title: "Planners",

            description: "Modelos funcionais para organização pessoal, planejamento, metas e compromissos.",

            images: [
                "planner1.webp",
                "planner2.webp",
                "planner3.webp",
                "planner4.webp"
            ]
        },

        {
            title: "Cadernos",

            description: "Diferentes estilos de páginas para produzir cadernos personalizados.",

            images: [
                "caderno1.jpg",
                "caderno2.png",
                "caderno3.png"
            ]
        },

        {
            title: "Agendas Jurídicas",

            description: "Miolos desenvolvidos para organizar prazos, compromissos e a rotina de profissionais do Direito.",

            images: [
                "juridica1.png",
                "juridica2.png",
                "juridica3.png",
                "juridica4.png"
            ]
        },

        {
            title: "Agendas de Agendamento",

            description: "Modelos para organizar horários, atendimentos e compromissos de diferentes profissionais.",

            images: [
                "agendamentos-1.jpg",
                "Agendamentos-2.jpg",
                "Agendamentos-3.jpg",
                "Agendamentos-4.jpg"
            ]
        }

    ];


    const grid = document.getElementById("miolos-grid");
    const pauseButton = document.getElementById("miolos-pause");

    if (!grid) return;


    const duration = 5000;
    const intervalTime = 50;

    let isPaused = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const carousels = [];


    /* CRIAR OS CARDS */

    categories.forEach((category) => {

        const card = document.createElement("article");

        card.className = "miolo-card";

        card.innerHTML = `

            <div class="miolo-card__visual">

                <img
                    class="miolo-card__image"
                    alt="${category.title}"
                    loading="lazy"
                >

                <div class="miolo-card__placeholder" hidden>
                    Prévia será adicionada.
                </div>

                <div class="miolo-card__progress">
                    <span></span>
                </div>

            </div>

            <div class="miolo-card__content">

                <h3 class="miolo-card__title">
                    ${category.title}
                </h3>

                <p class="miolo-card__description">
                    ${category.description}
                </p>

                <div class="miolo-card__navigation">

                    <span class="miolo-card__counter">
                        1 de ${category.images.length}
                    </span>

                    <div class="miolo-card__dots"></div>

                </div>

            </div>

        `;


        grid.appendChild(card);


        const image = card.querySelector(".miolo-card__image");

        const placeholder = card.querySelector(
            ".miolo-card__placeholder"
        );

        const counter = card.querySelector(".miolo-card__counter");

        const dotsContainer = card.querySelector(".miolo-card__dots");

        const progress = card.querySelector(
            ".miolo-card__progress span"
        );


        let index = 0;
        let elapsed = 0;


        /* Criar indicadores */

        category.images.forEach((_, dotIndex) => {

            const dot = document.createElement("button");

            dot.type = "button";

            dot.className = "miolo-card__dot";

            dot.setAttribute(
                "aria-label",
                `Ver imagem ${dotIndex + 1} de ${category.title}`
            );

            dot.addEventListener("click", () => {

                showSlide(dotIndex);

            });

            dotsContainer.appendChild(dot);

        });


        const dots = dotsContainer.querySelectorAll(
            ".miolo-card__dot"
        );


        /* Tratamento de imagens */

        image.addEventListener("load", () => {

            image.hidden = false;
            placeholder.hidden = true;

        });

        image.addEventListener("error", () => {

            image.hidden = true;
            placeholder.hidden = false;

        });


        /* Atualizar carrossel */

        function showSlide(newIndex) {

            index =

                (newIndex + category.images.length)

                % category.images.length;


            image.src = category.images[index];

            image.alt =

                `${category.title} - modelo ${index + 1}`;


            counter.textContent =

                `${index + 1} de ${category.images.length}`;


            elapsed = 0;

            progress.style.width = "0%";


            dots.forEach((dot, i) => {

                dot.classList.toggle("active", i === index);

                dot.setAttribute(
                    "aria-current",
                    i === index ? "true" : "false"
                );

            });

        }


        /* Controle automático */

        carousels.push(() => {

            if (isPaused || document.hidden) return;

            const rect = card.getBoundingClientRect();

            if (rect.bottom < 0 || rect.top > window.innerHeight) {

                return;

            }


            elapsed += intervalTime;


            progress.style.width =

                Math.min((elapsed / duration) * 100, 100) + "%";


            if (elapsed >= duration) {

                showSlide(index + 1);

            }

        });


        /* Iniciar */

        showSlide(0);

    });


    /* Pausar e reproduzir */

    function updatePauseButton() {

        if (!pauseButton) return;

        pauseButton.textContent = isPaused

            ? "Reproduzir carrosséis"

            : "Pausar carrosséis";

    }


    if (pauseButton) {

        pauseButton.addEventListener("click", () => {

            isPaused = !isPaused;

            updatePauseButton();

        });

    }


    /* Iniciar troca automática */

    setInterval(() => {

        carousels.forEach(update => update());

    }, intervalTime);


    updatePauseButton();

})();

/* ========================================
   09 - CARROSSEL DE AVALIAÇÕES
======================================== */

(() => {

    const track = document.getElementById(
        "avaliacoes-track"
    );

    const prev = document.getElementById(
        "avaliacoes-prev"
    );

    const next = document.getElementById(
        "avaliacoes-next"
    );


    if (!track || !prev || !next) return;


    const cards = track.querySelectorAll(
        ".avaliacao-card"
    );


    /* Carregar os prints */

    cards.forEach(card => {

        const image = card.querySelector("img");

        if (!image) return;


        image.addEventListener("load", () => {

            card.classList.add("is-loaded");

        });


        image.addEventListener("error", () => {

            card.classList.remove("is-loaded");

        });


        if (image.complete && image.naturalWidth > 0) {

            card.classList.add("is-loaded");

        }

    });


    /* Calcular distância de movimento */

    function getScrollDistance() {

        const card = track.querySelector(
            ".avaliacao-card"
        );

        if (!card) return 0;

        const gap = parseFloat(
            getComputedStyle(track).columnGap
        ) || 0;

        return card.getBoundingClientRect().width + gap;

    }


    /* Atualizar estado dos botões */

    function updateControls() {

        prev.disabled = track.scrollLeft <= 1;

        next.disabled =

            track.scrollLeft + track.clientWidth

            >= track.scrollWidth - 2;

    }


    /* Movimento do carrossel */

    function moveCarousel(direction) {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        track.scrollBy({

            left: direction * getScrollDistance(),

            behavior: reducedMotion ? "auto" : "smooth"

        });

    }


    /* Avançar */

    next.addEventListener("click", () => {

        moveCarousel(1);

    });


    /* Voltar */

    prev.addEventListener("click", () => {

        moveCarousel(-1);

    });


    /* Atualizar ao deslizar ou redimensionar */

    track.addEventListener(
        "scroll",
        updateControls,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateControls
    );


    updateControls();

})();

/* ========================================
   14 - ANO AUTOMÁTICO DO RODAPÉ
======================================== */

const footerYear = document.getElementById("footer-year");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}
/* ========================================
   NOTIFICAÇÃO FLUTUANTE DE VENDAS
======================================== */

(function () {

    const popup = document.getElementById("purchasePopup");
    const popupName = document.getElementById("popupName");
    const popupProduct = document.getElementById("popupProduct");
    const popupTime = document.getElementById("popupTime");

    if (!popup || !popupName || !popupProduct || !popupTime) {
        return;
    }

    // Configuração dos intervalos

    const primeiroAparecimento = 8000;
    const tempoVisivel = 5000;
    const intervalo = 20000;

    // Adicione aqui somente vendas confirmadas.
    // Formato: { plano: "Premium" }

    const vendasConfirmadas = [];

    // Mensagens exibidas enquanto não houver
    // vendas confirmadas cadastradas.

    const mensagens = [

        {
            titulo: "Encaderna Fácil 2027",
            produto: "Coleção Premium",
            descricao: "Todos os bônus exclusivos"
        },

        {
            titulo: "Mais de 150 modelos",
            produto: "Miolos prontos para imprimir",
            descricao: "Conheça nossa coleção"
        },

        {
            titulo: "Catálogo Inteligente 2027",
            produto: "Organize seu atendimento",
            descricao: "Pagamento único"
        },

        {
            titulo: "Receba pelo WhatsApp",
            produto: "Encaderna Fácil 2027",
            descricao: "Após a confirmação do pagamento"
        }

    ];

    let indiceVenda = 0;
    let indiceMensagem = 0;

    function mostrarPopup() {

        if (indiceVenda < vendasConfirmadas.length) {

            const venda = vendasConfirmadas[indiceVenda];

            popupName.textContent = "Venda aprovada!";
            popupProduct.textContent =
                `Coleção ${venda.plano} Encaderna Fácil 2027`;

            popupTime.textContent = "Compra confirmada";

            indiceVenda++;

        } else {

            const mensagem = mensagens[indiceMensagem];

            popupName.textContent = mensagem.titulo;
            popupProduct.textContent = mensagem.produto;
            popupTime.textContent = mensagem.descricao;

            indiceMensagem =
                (indiceMensagem + 1) % mensagens.length;

        }

        popup.classList.add("show");

        setTimeout(() => {

            popup.classList.remove("show");

        }, tempoVisivel);

    }

    setTimeout(() => {

        mostrarPopup();

        setInterval(mostrarPopup, intervalo);

    }, primeiroAparecimento);

})();