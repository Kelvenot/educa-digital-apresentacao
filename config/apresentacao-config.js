/**
 * CONFIGURAÇÃO CENTRAL DA APRESENTAÇÃO — EDUCA+ DIGITAL
 * Alinhada ao documento 3.4 — Roteiro do pitch (Grupo 5 — Conecta Jovem)
 * e às orientações de mentoria pré-banca.
 */
window.EDUCA_PITCH_CONFIG = {
  projeto: {
    nome: "Educa+ Digital",
    grupo: "Grupo 5 — Conecta Jovem",
    slogan: "Antes de cair em um golpe, aprenda a reconhecê-lo.",
    subtitulo:
      "Simulador interativo de celular para ensinar pessoas idosas a reconhecer golpes na prática.",
    evento: "Grupo 5 • Conecta Jovem",
    tempoTotal: "6 min",
    data: "2026",
    logo: "assets/logo/logo-educa-digital.png",
    icone: "assets/logo/icone-educa-512.png",
    urlApp: "https://educa-digital.pages.dev",
    qrImagem: "" // Opcional: salve o QR Code em apresentacao/assets/qr-app.png e informe o caminho aqui
  },

  // Ordem oficial dos 12 slides (1 persona por página)
  equipe: [
    {
      id: 1,
      nome: "Mariana",
      papel: "Abertura, Personas & Para quem",
      bloco: "Slides 1–4",
      tempo: "1min05s",
      cor: "#0B72FF"
    },
    {
      id: 2,
      nome: "Kelven Otávio",
      papel: "Dados Reais & Voz 60+",
      bloco: "Slides 5–6",
      tempo: "35s",
      cor: "#092456"
    },
    {
      id: 3,
      nome: "Felipe Euclides",
      papel: "Solução & Demonstração",
      bloco: "Slides 7–8",
      tempo: "2min00s",
      cor: "#08A64A"
    },
    {
      id: 4,
      nome: "Matheus Martins",
      papel: "Como foi feito & Aprendizados",
      bloco: "Slides 9–10",
      tempo: "1min25s",
      cor: "#0284C7"
    },
    {
      id: 5,
      nome: "Enzo",
      papel: "Próximos Passos & Encerramento",
      bloco: "Slides 11–12",
      tempo: "40s",
      cor: "#0F766E"
    }
  ],

  // Manchetes reais verificadas com veículo para evidenciar a dor social
  manchetes: [
    {
      veiculo: "G1",
      secao: "Segurança Pública",
      titulo: "Minas Gerais registra 120 golpes contra idosos por dia; veja os mais comuns",
      destaque: "Recorrência diária de fraudes direcionadas à população 60+."
    },
    {
      veiculo: "G1",
      secao: "Estelionato Digital",
      titulo: "'Golpe do falso familiar': homem perde R$ 10 mil ao ajudar 'filho'",
      destaque: "Urgência emocional via WhatsApp levando a transferências via Pix."
    },
    {
      veiculo: "CNN Brasil",
      secao: "Nacional",
      titulo: "Operação mira esquema de golpes bancários contra idosos em SP",
      destaque: "Falsas centrais e abordagens bancárias mirando aposentados."
    },
    {
      veiculo: "G1",
      secao: "Economia & Fraudes",
      titulo: "Veja como funcionava golpe contra idosos que movimentou mais de R$ 7 milhões",
      destaque: "Quadrilhas organizadas explorando baixa familiaridade digital."
    }
  ],

  // Dados reais do Roteiro 3.4
  dadosProblema: [
    {
      valor: "80%",
      rotulo: "acessam só pelo celular",
      fonte: "TIC Domicílios 2024 (Cetic.br) — usuários de internet 60+"
    },
    {
      valor: "42%",
      rotulo: "começam pelo WhatsApp",
      fonte: "Estudo Silverguard (2023) — golpes com Pix relatados nessa faixa"
    },
    {
      valor: "19%",
      rotulo: "começam por telefone",
      fonte: "Estudo Silverguard (2023) — ligações e falsas centrais"
    }
  ],

  // Observações reais dos testes preliminares (substituir pelas falas reais dos 3 a 5 idosos assim que coletadas)
  depoimentosReais: [
    {
      fala: "Os 2 primeiros participantes concluíram as atividades sem ajuda, com nota média 9,25/10.",
      autor: "Testes preliminares (18 e 45 anos)",
      contexto: "Validação inicial de fluxo e clareza da interface"
    },
    {
      fala: "Simplificamos o acesso para entrar como visitante e contextualizamos melhor o Modo Livre antes da rodada com 3 a 5 idosos.",
      autor: "Evolução orientada a testes",
      contexto: "Próxima etapa: registrar falas reais do público 60+"
    }
  ]
};
