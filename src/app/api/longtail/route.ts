import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const pool = req.nextUrl.searchParams.get('pool') || '58oQChx4yWmvKdwLLZzBi4ChoCc2fqCUWBkwMihLYQo2';
  const apiKey = process.env.COINGECKO_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'COINGECKO_API_KEY nao configurada' }, { status: 500 });
  }
  const url = `https://pro-api.coingecko.com/api/v3/onchain/networks/solana/pools/${encodeURIComponent(pool)}`;
  const res = await fetch(url, { headers: { 'x-cg-pro-api-key': apiKey } });
  const data = await res.json();
  return NextResponse.json({
    attribution: 'Data by CoinGecko API',
    pool,
    compliance: 'Ferramenta estritamente analitica; nao constitui recomendacao de investimento.',
    pool_data: data?.data ?? null,
  });
}
