---
name: slide-educa-digital
description: >-
  Cria e revisa apresentações de slides com a identidade visual oficial do Educa+ Digital
  (fundo branco com gradiente animado, logo fixa do projeto, paleta oficial do app,
  visual minimalista com fonte alta para pessoas idosas, personas com fotos reais,
  telas reais do aplicativo, legendas pequenas abaixo das imagens, quadro final de
  referências e uma única ideia por slide). Use somente quando o usuário pedir
  explicitamente para criar ou atualizar slides do Educa+ Digital.
---

# Skill — Slides Oficiais do Educa+ Digital

Use esta skill para criar ou atualizar apresentações do **Educa+ Digital** com visual minimalista de produto pronto, legibilidade excelente para pessoas idosas e zero poluição visual.

---

## 1. Regras de Execução e Escopo (Obrigatórias)

- **Alterar somente o que for pedido:** nunca modifique slides, seções, textos ou estilos que o usuário não solicitou alterar.
- **Retirar excessos:** **qualquer informação não pedida não deve ser adicionada sem pedir permissão antes.**
- **Só mexer em slides sob demanda:** não atualize slides automaticamente ao editar código, roteiro ou documentação.
- **Frameworks permitidos (HTML):** pode utilizar **Tailwind CSS**, **React** ou **Bootstrap** na apresentação HTML (por exemplo, Tailwind via CDN com `preflight: false` junto ao Reveal.js v5) mantendo o visual minimalista e fácil de abrir.

---

## 2. Anatomia, Área Útil e Fundo (16:9 — Zero Vazamento)

- **Área útil maximizada:** usar palco amplo (`1600×900`, `margin: 0.015`, `center: false`) com cada `<section>` ocupando `100%` da altura em Flexbox vertical (`min-height: 0; overflow: hidden;`) para que **nenhum texto nunca saia da tela**.
- **Fundo branco puro com gradiente animado:**
  - Base em **branco puro (`#FFFFFF`)**.
  - Sobre o branco, aplicar camadas suaves de **gradiente animado** nas cores oficiais da aplicação (`#0B72FF`, `#22B8DB`, `#08A64A`) que se movimentam continuamente e **alteram suavemente posição/matiz quando o slide passa para o lado** (`transition: "slide"` + `Reveal.on("slidechanged")`), respeitando `prefers-reduced-motion`.
- **Estrutura fixa de todo slide:**
  1. **Barra superior sólida azul:** faixa fina (`10px`) em `#0B5ED7`.
  2. **Cabeçalho integrado (sem sobrepor texto):** kicker de seção em caixa alta verde (`#088A4B`) à esquerda e **logo oficial do Educa+ Digital** (`public/static/img/logo.png` ou `apresentacao/assets/logo/logo-educa-digital.png`) fixa à direita em todos os slides.
  3. **Corpo central minimalista:** 1 título forte + apenas os elementos estritamente necessários.
  4. **Rodapé limpo:** linha fina (`#DCE6F4`), identificação do grupo à esquerda (`CONECTA JOVEM / GRUPO 5`) e paginação à direita (`01 / 12`).

---

## 3. Paleta Oficial da Aplicação (Visual Minimalista)

| Função | Cor Hex | Uso |
| --- | --- | --- |
| **Fundo base** | `#FFFFFF` | Branco puro com gradiente animado suave por cima |
| **Cards** | `rgba(255, 255, 255, 0.92)` | Cartões limpos (`backdrop-filter: blur(8px)`), bordas `18–22px`, sombra leve |
| **Destaque azul suave** | `#EAF3FF` | Blocos de síntese, tag de persona ou arquitetura |
| **Destaque verde suave** | `#E8F7EE` | Selos de foco, objetivo ou conclusão |
| **Texto principal / Títulos** | `#092456` | Altíssimo contraste sobre fundo claro |
| **Azul oficial** | `#0B5ED7` / `#0B72FF` | Barra superior, KPIs, borda de manchetes e setas |
| **Verde oficial** | `#088A4B` / `#08A64A` | Kicker, numeração de etapas e destaques positivos |
| **Texto auxiliar / Legendas** | `#5A6D8A` | Legendas pequenas de imagem, fontes e rodapé |

### Proibido (evitar "cara de IA")
- Nunca usar fundo escuro genérico, neon, partículas animadas ou excesso de elementos decorativos.
- **Nunca usar fotos geradas por IA:** usar apenas fotos reais com autorização ou fotos licenciadas de banco de imagens (ex.: Pexels).

---

## 4. Tipografia Alta e Acessibilidade para Idosos (WCAG 2.2 AA)

- **Fontes:** `Nunito` (títulos), `Atkinson Hyperlegible` (leitura 60+) e `Inter` (interface/tabelas).
- **Tamanhos em canvas `1600×900`:**
  - **Título principal:** `46–56 px` (negrito, máximo 2 linhas).
  - **Subtítulo / destaque:** `28–34 px`.
  - **Texto principal dos cards:** `21–25 px` (nunca menor que `18 px` no conteúdo principal).
  - **Legendas de imagem (`.img-caption`):** `13–14 px`, discretas e sempre posicionadas **logo embaixo da imagem**.
- **Contraste:** mínimo `4,5:1` (preferir `> 7:1` com `#092456` sobre `#FFFFFF`).

---

## 5. Uma Ideia por Slide e Blocos Essenciais

Cada slide comunica **apenas 1 ideia central**, com frases curtas e amplo respiro:

1. **Problema / Manchetes reais:** até 3 cards horizontais com faixa azul à esquerda, `VEÍCULO · DATA` em verde e manchete real em `#092456`.
2. **Público-alvo / Pilares / Aprendizados / Próximos passos:** até 3 cards curtos lado a lado.
3. **Personas (obrigatórias para valorizar a solução):** **1 persona por slide** (ex.: Dona Maria e Seu Joaquim), com foto real/banco de imagens em moldura limpa, **legenda pequena de crédito embaixo da imagem**, cenário de golpe, dado real e objetivo.
4. **Evidências e Validação:** KPIs grandes em azul + espaço limpo para falas reais de idosos testados.
5. **Solução e Demonstração (Telas reais):** sempre exibir **capturas reais do aplicativo** em moldura branca com **informação pequena embaixo da imagem** (`.img-caption`). Usar **"entrar como visitante"** (nunca *"sem dados pessoais"* quando houver telefone).
6. **Arquitetura:** blocos simples conectados por setas, sem jargão excessivo.
7. **Encerramento:** pergunta de impacto + frase final (*“Antes de cair em um golpe, aprenda a reconhecê-lo.”*) + QR Code opcional (sempre testar em **Android e iPhone**).
8. **Quadro final de referências de fontes usadas:** último slide com tabela limpa listando todas as pesquisas, veículos jornalísticos, créditos de imagens, normas de acessibilidade e tipografia utilizados.

---

## 6. Checklist Rápido antes de Entregar

- [ ] Alterei **somente** o que o usuário pediu, sem adicionar informações extras sem permissão?
- [ ] Nenhum texto sai da tela em `1600×900`?
- [ ] O fundo é branco (`#FFFFFF`) com gradiente animado que muda ao passar o slide para o lado?
- [ ] A logo oficial do Educa+ Digital aparece em todos os slides?
- [ ] A tipografia está alta, minimalista e confortável para pessoas idosas?
- [ ] As personas estão presentes com fotos reais (sem IA) e legenda pequena embaixo da imagem?
- [ ] A Solução e a Demonstração mostram telas reais do app com legenda pequena embaixo da imagem?
- [ ] Existe o quadro final de referências das fontes usadas?
