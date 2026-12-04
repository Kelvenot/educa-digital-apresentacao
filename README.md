# Apresentação Pitch — Educa+ Digital (Grupo 5 — Conecta Jovem)

Apresentação interativa em HTML5 (Reveal.js v5) construída com a **identidade visual oficial do Educa+ Digital** (fundo claro `#F6F9FE`, cartões brancos, azul `#0B72FF`, verde `#08A64A`, navy `#092456` e logo presente durante toda a apresentação — **sem estética genérica de IA**).

Alinhada ao documento **[ROTEIRO_PITCH_3.4.md](ROTEIRO_PITCH_3.4.md)** (`11 slides`, `6 min` totais, 5 apresentadores: **Mariana**, **Kelven Otávio**, **Felipe Euclides**, **Matheus Martins** e **Enzo**).

## Como abrir e apresentar

1. **Modo direto:** abra `apresentacao/index.html` no navegador (Chrome, Edge, Firefox ou Brave).
2. **Modo servidor local:**
   ```bash
   python3 -m http.server 8080 --directory apresentacao
   ```
   E acesse `http://localhost:8080`.

### Atalhos durante a apresentação
- `→` / `←` ou `Espaço`: avançar e voltar slides
- `S`: abrir **Notas do Orador** (falas, tempos e transições dos 5 apresentadores)
- `F`: tela cheia
- `ESC`: visão geral dos 11 slides
- `Alt + Clique`: zoom em qualquer tela real ou manchete

---

## Arquivos editáveis antes do envio (amanhã)

| Arquivo | O que personalizar |
| --- | --- |
| `ROTEIRO_PITCH_3.4.md` | Roteiro completo do pitch, falas, tempos e checklist pré-banca. |
| `config/apresentacao-config.js` | Ordem dos apresentadores, manchetes com veículo, dados reais, **falas reais dos 3 a 5 idosos testados** e caminho do **QR Code**. |
| `personas/personas-dados.js` | Dona Maria e Seu Joaquim (se adicionar foto, usar **apenas foto real com autorização ou banco de imagens — nunca foto de IA**). |
| `telas/telas-dados.js` | Substituir os SVGs pelos **prints reais do app** (Solução e Modo Livre) salvos em `telas/imagens/`. |
| `fontes/fontes-dados.js` | TIC Domicílios 2024, Silverguard (2023), G1, CNN Brasil, Agência Brasil e WCAG 2.2 AA. |
| `styles/pitch.css` | Identidade visual oficial de produto do Educa+ Digital. |

> **Lembretes da mentoria:**
> - Procurar **Rafael Araújo** e **Hugo** caso precisem de apoio visual na apresentação.
> - **Gravar e enviar vídeo testando o Modo Livre**.
> - **Testar o QR Code em Android e iPhone** antes da banca.
> - **Testar com 3 a 5 idosos** antes do dia da banca e inserir **falas reais** no Slide 5.
