![Long Tail Hackathon Banner](./assets/longtail-banner.svg)

![CoinGecko API](https://img.shields.io/badge/Data%20by-CoinGecko%20API-8DC63F?style=for-the-badge)
![Solana](https://img.shields.io/badge/Network-Solana-9945FF?style=for-the-badge)
![Superteam](https://img.shields.io/badge/Hackathon-Long%20Tail-14F195?style=for-the-badge)

# PoolSight — Solana LP Risk & Impermanent Loss Auditor

> **Data by CoinGecko API** | Long Tail — CoinGecko API × Superteam Solana Hackathon

[English](#english) • [Español](#español) • [Português Brasileiro](#português-brasileiro)

---

## English

### Overview
Analytical tool comparing fee APR vs. impermanent loss across Solana DEX pools (Raydium, Orca, Meteora) with no financial advice.

### What is new since Dec 1, 2026
- Built from scratch for the Long Tail Solana Hackathon (Dec 1 – Dec 15, 2026).
- Trilingual interface (**English / Español / Português Brasileiro**).

### How CoinGecko API is used
- Consumes CoinGecko Pro/Analyst On-Chain API (`/onchain/networks/solana/...`) via server-side route handler with `x-cg-pro-api-key` stored strictly in environment variables.

### How Solana is used
- Queries live Solana SPL tokens, DEX pools, and on-chain metrics.

### Setup
1. Copy `.env.example` to `.env.local` and set `COINGECKO_API_KEY`.
2. Run `npm install` and `npm run dev`.

---

## Español

### Descripción
Herramienta analítica que compara ingresos por comisiones vs. pérdida impermanente en pools de Solana (Raydium, Orca, Meteora).

### Novedades desde el 01/12/2026
- Desarrollado íntegramente para el Hackathon Long Tail de Solana (01/12 – 15/12/2026).
- Interfaz trilingüe (**English / Español / Português Brasileiro**).

### Cómo se usa la API de CoinGecko
- Consume la API On-Chain de CoinGecko (`/onchain/networks/solana/...`) desde el servidor usando `x-cg-pro-api-key` en variables de entorno.

### Cómo se usa Solana
- Consulta tokens SPL, pools DEX y métricas on-chain de la red Solana.

### Instalación
1. Copia `.env.example` a `.env.local` y configura `COINGECKO_API_KEY`.
2. Ejecuta `npm install` y `npm run dev`.

---

## Português Brasileiro

### Descrição
Ferramenta analítica que compara receita de taxas vs. perda impermanente em pools Solana (Raydium, Orca, Meteora), sem recomendação financeira.

### O que é novo desde 01/12/2026
- Criado integralmente para o Hackathon Long Tail na Solana (01/12 – 15/12/2026).
- Interface trilíngue (**English / Español / Português Brasileiro**).

### Como a CoinGecko API é usada
- Consome os endpoints On-Chain da CoinGecko (`/onchain/networks/solana/...`) no servidor com `x-cg-pro-api-key` protegida em variável de ambiente.

### Como a Solana é usada
- Consulta tokens SPL, pools DEX e métricas on-chain reais da rede Solana.

### Configuração
1. Copie `.env.example` para `.env.local` e preencha `COINGECKO_API_KEY`.
2. Execute `npm install` e `npm run dev`.
