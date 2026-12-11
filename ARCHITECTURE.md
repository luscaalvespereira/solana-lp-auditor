# Arquitetura, Pipeline, Framework e Organograma — Solana LP Risk & Impermanent Loss Auditor

## Pipeline de Dados
`Pool Address -> Coleta Reservas & OHLCV -> Calculo de Impermanent Loss vs Fee APR -> Relatorio de Risco`

## Framework / Stack
- Next.js 16 + TypeScript + Route Handler (/api/lp-risk)
- Seguranca: `ENV_ONLY` (chave nunca versionada no repositorio)

## Organograma do Sistema
```mermaid
flowchart TD
  U["Usuario / Juiz"] --> UI["Interface / App (solana-lp-auditor)"]
  UI --> API["Backend / Route Handler"]
  API --> CG["CoinGecko Pro API (Solana On-Chain)"]
  API --> SOL["Rede Solana (SPL / Pools / MWA)"]
  CG --> UI
```
