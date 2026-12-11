# PoolSight — Solana LP Risk & Impermanent Loss Auditor

> **Data by CoinGecko API** | Hackathon Long Tail (CoinGecko API x Superteam Solana)

## Descricao
Ferramenta analitica (sem recomendacao de compra/venda) que compara receita de taxas vs. perda impermanente em pools Solana (Raydium, Orca, Meteora) com log de decisao.

## O que e novo desde 01/12/2026
- Projeto criado integralmente para o Hackathon Long Tail (janela 01/12/2026 a 15/12/2026).

## How CoinGecko API is used
Consome /onchain/networks/solana/pools/{pool} e /ohlcv/day para calculo de risco e simulacao analitica.

## How Solana is used
Analisa pools reais da rede Solana (/onchain/networks/solana/pools/{pool}) com reservas, volume 24h e taxas.

## Setup local
1. Copie `.env.example` para `.env.local` e preencha `COINGECKO_API_KEY`.
2. Instale dependencias: `npm install`
3. Rode localmente: `npm run dev`
