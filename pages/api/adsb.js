export default async function handler(req, res) {
  try {
    const url = 'https://api.adsb.lol/v2/point/33.2/-117.3/120';
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data || { ac: [] });
  } catch (e) {
    res.status(200).json({ ac: [] });
  }
}
