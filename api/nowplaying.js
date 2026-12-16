import { applyCors } from './_cors.js';

// Proxy de los metadatos del stream (canción actual) para evitar CORS.
const STATS_URL = 'https://stream.listafm.com.ar:8028/stats?sid=1&json=1';

export default async function handler(req, res) {
  if (applyCors(req, res)) return;

  try {
    const response = await fetch(STATS_URL, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    res.setHeader('Cache-Control', 's-maxage=10, stale-while-revalidate=20');
    res.status(200).json({
      songtitle: data.songtitle || '',
      servertitle: data.servertitle || '',
      streamstatus: data.streamstatus ?? null,
    });
  } catch (error) {
    console.error('Error fetching stream metadata:', error);
    res.status(502).json({ error: 'Failed to fetch stream metadata' });
  }
}
