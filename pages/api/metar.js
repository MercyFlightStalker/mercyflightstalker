export default async function handler(req, res) {
  const { ids } = req.query;
  if (!ids) return res.status(400).json({ error: 'ids required' });

  try {
    const url = `https://aviationweather.gov/api/data/metar?ids=${ids}&format=json`;
    const response = await fetch(url);
    if (!response.ok) return res.status(response.status).json({ error: 'NOAA error' });
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch METAR' });
  }
}
