// ========== AGUARDA O CARREGAMENTO DA PÁGINA ==========
// Só executa o código depois que todo HTML foi carregado
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== EFEITO 1: BOTÃO INTERATIVO ==========
    // Pega o botão e o parágrafo onde a mensagem vai aparecer
    const botao = document.getElementById('botaoTech');
    const mensagem = document.getElementById('mensagemTech');
    
    // Array com várias dicas sustentáveis
    const dicas = [
        "🌱 Troque lâmpadas comuns por LED: economia de 80%!",
        "💧 Banho de 5 minutos economiza 60 litros de água.",
        "♻️ Separe o lixo: um quilo de vidro reciclado vira um quilo de vidro novo.",
        "🛍️ Leve sua ecobag ao mercado: cada sacola plástica leva 400 anos para se decompor.",
        "🔌 Tire os aparelhos da tomada: em stand-by, eles consomem energia."
    ];
    
    // Adiciona um "ouvinte" de evento: quando clicar no botão...
    botao.addEventListener('click', function() {
        // Escolhe uma dica aleatória do array
        const dicaAleatoria = dicas[Math.floor(Math.random() * dicas.length)];
        
        // Coloca a dica no parágrafo
        mensagem.textContent = dicaAleatoria;
        
        // Adiciona a classe 'visivel' para mostrar a mensagem
        mensagem.classList.add('visivel');
        
        // (Opcional) Faz o botão tremer de leve para dar feedback
        botao.style.transform = 'scale(0.95)';
        setTimeout(() => {
            botao.style.transform = 'scale(1)';
        }, 200);
    });

    // ========== EFEITO 2: MENU ROLAGEM SUAVE ==========
    // Pega todos os links do menu que começam com #
    const linksMenu = document.querySelectorAll('.menu-lista a[href^="#"]');
    
    // Para cada link...
    linksMenu.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Impede o comportamento padrão do link
            
            // Pega o valor do href (ex: #inicio)
            const href = this.getAttribute('href');
            
            // Pega o elemento da página com esse ID
            const destino = document.querySelector(href);
            
            // Se o destino existir...
            if (destino) {
                // Rola suavemente até ele
                destino.scrollIntoView({
                    behavior: 'smooth', // Rolagem suave
                    block: 'start' // Alinha no topo
                });
            }
        });
    });

    // ========== EFEITO 3: DESTACAR MENU ATIVO (Opcional) ==========
    // Detecta qual seção está visível na tela e destaca no menu
    
    // Pega todas as seções
    const secoes = document.querySelectorAll('.section');
    
    // Função que verifica qual seção está visível
    function destacarMenuAtivo() {
        // Posição atual da rolagem
        let posicaoScroll = window.scrollY;
        
        // Para cada seção...
        secoes.forEach(secao => {
            // Posição da seção na página
            const topo = secao.offsetTop - 100; // Desconta menu
            const fundo = topo + secao.offsetHeight;
            const id = secao.getAttribute('id');
            
            // Se o scroll estiver dentro da seção...
            if (posicaoScroll >= topo && posicaoScroll < fundo) {
                // Remove classe 'ativo' de todos os links
                linksMenu.forEach(link => {
                    link.classList.remove('ativo');
                });
                
                // Adiciona classe 'ativo' no link correspondente
                const linkAtivo = document.querySelector(`.menu-lista a[href="#${id}"]`);
                if (linkAtivo) {
                    linkAtivo.classList.add('ativo');
                }
            }
        });
    }
    
    // Adiciona uma classe 'ativo' no CSS
    const style = document.createElement('style');
    style.textContent = `
        .menu-lista a.ativo {
            border-bottom: 2px solid white;
            font-weight: bold;
        }
    `;
    document.head.appendChild(style);
    
    // Escuta o evento de rolagem
    window.addEventListener('scroll', destacarMenuAtivo);
});