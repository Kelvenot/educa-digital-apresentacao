# 3.4 — Roteiro do pitch (Atualizado pós-mentoria)

**Projeto:** Educa+ Digital | **Equipe:** Grupo 5 — Conecta Jovem  
**Base para o texto, áudio e slides que o grupo vai entregar.**  
**Prazo imediato:** enviar os slides da apresentação **amanhã**.

---

## 1. Estrutura do Pitch (6 minutos totais)

| Parte | Quem fala | Slides | Tempo | O que vamos dizer (atualizado) |
| --- | --- | --- | --- | --- |
| **Problema** | Mariana e Kelven Otávio | 1–2 e 4–5 | **1min15s** | O golpe começa no celular. Dona Maria recebe uma mensagem do falso filho pedindo Pix; Seu Joaquim enfrenta uma falsa videochamada bancária com IA. Mostrar **manchetes reais de notícias com nome e veículo** (G1, CNN Brasil, Agência Brasil) junto aos dados: segundo a **TIC Domicílios 2024**, **80%** dos usuários de internet 60+ acessam apenas pelo celular; no estudo **Silverguard (2023)**, **42%** dos golpes com Pix relatados nessa faixa começaram pelo WhatsApp e **19%** por telefone. Inserir **fala real** coletada nos testes com 3 a 5 idosos antes da banca. |
| **Para quem** | Mariana | 3 | **25s** | Pessoas idosas, especialmente aquelas com dificuldades no uso do celular e na identificação de golpes digitais. Queremos promover autonomia, confiança e segurança. |
| **Solução** | Felipe Euclides | 6 | **1min** | Mostrar a **tela real do app** na parte de Solução. O Educa+ Digital ensina em um celular simulado, sem dinheiro real, onde a pessoa pode **entrar como visitante** (respeitando que o telefone é dado pessoal e só entra se quiser salvar o progresso): vídeos curtos, prática guiada, Modo Livre e LIA AI. Oferece letras maiores, contraste, leitura em voz alta e guia visual passo a passo. |
| **Demonstração** | Felipe Euclides | 7 | **1min** | Mostrar menu e trilhas (**10s**), atividade guiada (**10s**), simulação de golpe no Modo Livre (**25s**), LIA AI e acessibilidade (**15s**). Deixar o MVP aberto e usar o **vídeo gravado testando o Modo Livre** como reserva (e enviar esse vídeo também para validação). |
| **Como foi feito** | Matheus Martins | 8–9 | **1min25s** | Pesquisa, prototipagem e MVP funcional. HTML, CSS, JavaScript, Cloudflare Workers, Python, D1, SQLite, Workers AI, Neural e síntese de voz. Figma, Notion, VS Code e GitHub. Aprendemos a trabalhar em equipe, testar com usuários reais, documentar e desenvolver com foco na acessibilidade, privacidade e necessidades reais do público. |
| **Próximos passos** | Enzo | 10–11 | **40s** | Ampliar testes com idosos, criar novas simulações, aprimorar a IA, expandir os aplicativos e buscar parcerias. Exibir **QR Code testado em Android e iPhone** (se usado). Encerrar: **“Antes de cair em um golpe, aprenda a reconhecê-lo.”** |

- **Total das falas e demonstração:** `5min45s` | **Transições:** `15s` | **Total:** `6min`
- **Ordem dos slides:** Mariana (1–3), Kelven Otávio (4–5), Felipe Euclides (6–7), Matheus Martins (8–9), Enzo (10–11).
- *Os tempos por parte são estimados; problema e público-alvo se intercalam nos primeiros slides.*

---

## 2. Manchetes Reais para Compor o Slide de Problema (com Veículo)

- **G1:** *"Minas Gerais registra 120 golpes contra idosos por dia; veja os mais comuns"*
- **G1:** *"'Golpe do falso familiar': homem perde R$ 10 mil ao ajudar 'filho'"*
- **CNN Brasil:** *"Operação mira esquema de golpes bancários contra idosos em SP"*
- **G1:** *"Veja como funcionava golpe contra idosos que movimentou mais de R$ 7 milhões"*

---

## 3. Diretrizes de Mentoria & Checklist Pré-Banca

### Apresentação visual dos slides (enviar amanhã)
- [x] **Evitar apresentação com cara de IA:** removido fundo escuro com partículas/neon e aplicada a identidade visual oficial clara do Educa+ Digital (`#F6F9FE`, `#FFFFFF`, `#092456`, `#0B72FF`, `#08A64A`).
- [x] **Logo presente durante a apresentação:** barra discreta com a logo do Educa+ Digital visível em todos os slides para reforçar cara de produto pronto.
- [x] **Manchetes reais com nome e veículo + dados reais:** integrados no Slide 4 (`apresentacao/config/apresentacao-config.js`).
- [x] **Sem fotos de IA:** removidos avatares sintéticos; usar apenas fotos reais com autorização ou fotos de banco de imagens verificado.
- [ ] **Apoio visual (opcional):** procurar **Rafael Araújo** e **Hugo** caso o grupo precise de ajuda para refinar a imagem/diagramação da apresentação antes do envio.
- [ ] **Telas reais do app na Solução:** substituir os SVGs temporários em `apresentacao/telas/imagens/` por prints reais do Educa+ Digital rodando (especialmente a tela inicial com *"entrar como visitante"* e o Modo Livre).
- [ ] **QR Code (se mantido no Slide 11):** inserir a imagem em `apresentacao/assets/` e **testar a leitura em Android e iPhone** antes da banca.

### Protótipo e Vídeo
- [x] **Alterar "sem dados pessoais" para "entrar como visitante":** atualizado em `public/html/index.html` e `public/static/channels/web/senior-preview-v11279/index.html` (telefone é dado pessoal).
- [ ] **Gravar e enviar vídeo testando o Modo Livre:** registrar o fluxo completo (WhatsApp simulado → golpe → orientação da LIA AI) e deixar também como vídeo reserva para o Slide 7.

### Narrativa e Validação com Idosos (antes do dia da banca)
- [ ] **Testar o protótipo com 3 a 5 idosos** antes da banca.
- [ ] **Coletar autorização e anotar falas reais** (ex.: reação ao reconhecer o golpe, facilidade com letras maiores/voz, sensação ao entrar como visitante).
- [ ] **Atualizar `depoimentosReais`** em `apresentacao/config/apresentacao-config.js` com as falas reais coletadas (Slide 5).
