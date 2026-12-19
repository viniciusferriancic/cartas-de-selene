/* ═══════════════════════════════════════════════════════════════
   CONFIGURAÇÃO DO SITE — edite só este arquivo
   Depois de salvar, é só atualizar a página no navegador (F5).
   ═══════════════════════════════════════════════════════════════ */
window.CONFIG = {
  marca: "Cartas de Selene",
  tarologa: "Jessica Selene",             // aparece na página e no ritual
  anosExperiencia: 14,                   // "Taróloga há X anos"
  fotoTarologa: "img/Tania.jpeg",        // foto da taróloga. Vazio = retrato desenhado

  // Vídeo do topo (opcional). Coloque o arquivo em img/ e escreva o caminho.
  // Vazio = mostra a ilustração da vela com as cartas.
  // Vídeo vertical com narração (VSL): começa sem som e a pessoa toca para ouvir.
  videoHero: "img/jessica-vsl.mp4",
  videoCapa: "img/jessica-vsl-capa.jpg",   // imagem mostrada enquanto o vídeo carrega
  // Imagem do topo (usada quando não há vídeo). Vazio = ilustração da vela.
  imagemHero: "img/hero-cartas.jpg",

  // Prints de depoimentos REAIS de clientes (coloque as imagens em img/depoimentos/)
  // Ex.: ["img/depoimentos/1.jpg", "img/depoimentos/2.jpg"]. Vazio = seção escondida.
  depoimentos: [
    "img/DEPOIMENTOS-SITE/depo-1.jpg",
    "img/DEPOIMENTOS-SITE/depo-2.jpg",
    "img/DEPOIMENTOS-SITE/depo-3.jpg",
    "img/DEPOIMENTOS-SITE/depo-4.jpg",
  ],

  // Preços
  precoCompleta: "39,90",
  precoSimples: "27,90",
  // Preço "de" riscado: use só se for o preço normal real cobrado fora da promoção.
  // Vazio = não mostra o preço riscado.
  precoDeCompleta: "",
  precoDeSimples: "",

  garantiaDias: 7,

  // Links de pagamento. VAZIO = modo local: o botão abre uma tela de
  // "pedido registrado" com o resumo, sem cobrar nada.
  checkoutCompleta: "https://pay.kiwify.com.br/9kqqInP",
  checkoutSimples: "https://pay.kiwify.com.br/YyCmFK3",

  // Pop-up de upgrade ao clicar na carta simples
  upsell: {
    ligado: false,           // desligado até existir um checkout de R$ 32,90 na Kiwify
    preco: "32,90",
    checkout: "",            // vazio = modo local
  },

  // Pop-up quando a pessoa tenta sair
  popupSaida: true,

  // Oferta especial ao tentar sair NA TELA DE PREÇOS (uma vez por visita)
  ofertaSaida: {
    ligado: false,
    preco: "25,90",
    checkout: "",
  },

  // Webhook opcional: recebe os dados do formulário em JSON (n8n, Make, Zapier, planilha…)
  webhookUrl: "",

  // Meta Pixel opcional (ID numérico). Vazio = sem rastreamento.
  pixelId: "1870990217243305",

  politicaPrivacidade: "politica-de-privacidade.html",

  // ─── Sala da carta (página entregue depois da compra: sala.html) ───
  // O link de cada produto tem uma chave (?k=...). Aqui ficam só os "hashes"
  // dessas chaves, então quem olhar o código do site não descobre o link.
  // Os links completos estão no arquivo _LINKS-PRIVADOS-NAO-PUBLICAR.txt
  sala: {
    hashEssencial: "365357a60aca9ca936840b9f2593d28577a7660e81e4aa21578f62e9125762c9",
    hashCompleta:  "6a95c58da457e580f0a5a93f6417392a5e986059b2a4a137f325586adf1f467c",
    refazer: 1,              // quantas vezes a pessoa pode refazer a leitura
    emailSuporte: "jessicaselenetarot@yahoo.com",        // aparece no rodapé da sala. Vazio = não mostra
    upgradeCheckout: "",     // link de checkout para quem tem a essencial passar para a completa. Vazio = esconde
    upgradePreco: "",        // ex.: "12,00"
  },
};
