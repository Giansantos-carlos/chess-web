# chess-web

Jogo de xadrez jogável no navegador — React + TypeScript + Vite, estilo visual inspirado no Chess.com (tabuleiro verde/creme + painel de lances).

## Stack

- **React + TypeScript + Vite** — frontend
- **[chess.js](https://github.com/jhlywa/chess.js)** — motor de regras (geração de jogadas, xeque/xeque-mate, roque, *en passant*, promoção)
- **localStorage** — a partida em andamento é salva automaticamente (via PGN) e retomada ao recarregar a página

## Como jogar

1. Clique numa peça da cor da vez (fica destacada em amarelo, com indicadores nas casas de destino possíveis)
2. Clique na casa de destino pra mover
3. Em promoção de peão, escolha a peça num diálogo
4. "Novo Jogo" reseta a partida e limpa o cache

## Rodando localmente

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # build estático em dist/
npm run lint    # oxlint
```

## Escopo

Dois jogadores locais (sem oponente de IA, sem multiplayer online). Sem backend — todo o estado vive no navegador.
