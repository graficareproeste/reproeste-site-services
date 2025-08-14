# Reprobot — Chatbot Web (pré-programado)
Chatbot leve (HTML/CSS/JS puro), com fluxos de conversa **pré-programados** e ramificações, pronto para subir no seu site.

## Instalação rápida (site existente)
1) Envie `assets/` e `widget.js` para o servidor (ex.: `/chatbot/`).
2) Adicione no `<head>` das páginas onde quer o botão flutuante:
```html
<link rel="stylesheet" href="/chatbot/assets/chatbot.css">
<script defer src="/chatbot/assets/config.js"></script>
<script defer src="/chatbot/assets/chatbot.js"></script>
<script defer src="/chatbot/widget.js"></script>
```
> Ajuste os caminhos conforme sua pasta.

## Modo página dedicada
Abra `index.html` (usa o mesmo componente, em tela cheia).

## Personalização
- **Textos/fluxos**: `assets/config.js`
- **Cores/posição**: `assets/chatbot.css`
- **Nome/WhatsApp/horários**: `assets/config.js`
- **Hooks**: `onLeadCaptured` e `onEvent` em `config.js` para integrar com APIs

## Recursos
- Saudação com base no horário (bom dia/tarde/noite)
- Indicador de **digitando…** com atraso aleatório (humano)
- **Escolha aleatória** entre variações de respostas
- Fluxos com **perguntas de retorno** (branching)
- **Menu rápido** com mais opções (orçamento detalhado, promoções, catálogo, localização, FAQ, arquivos, status, prazos, pagamentos, descontos, falar com humano/WhatsApp)
- Acessível por teclado, aria-tags, contraste
- Sem dependências externas

---
