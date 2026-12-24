export default async function handler(req, res) {
  try {
    const url = 'https://cameras.alertcalifornia.org/public-camera-data/all_cameras-v3.json';
    const response = await fetch(url);
    if (!response.ok) return res.status(response.status).json({ error: 'AlertCA error' });
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cameras' });
  }
}
