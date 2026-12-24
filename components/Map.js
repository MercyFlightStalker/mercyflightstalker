import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { MERCY_REACH_TAILS, HOSPITALS } from '../lib/data';

export default function Map({ aircraft }) {
  return (
    <MapContainer center={[33.2, -117.3]} zoom={8} style={{ height: '100vh', width: '100%' }}>
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {aircraft.map((ac) => {
        if (!ac.lat || !ac.lon) return null;
        const isTarget = MERCY_REACH_TAILS.includes((ac.r || '').toUpperCase());
        return (
          <Marker key={ac.hex} position={[ac.lat, ac.lon]}>
            <Popup>
              <b>{ac.r || ac.hex}</b><br />
              Altitude: {ac.alt_baro === 'ground' ? 'Ground' : (ac.alt_baro ? ac.alt_baro + ' ft' : '—')}<br />
              Airspeed: {ac.gs ? Math.round(ac.gs) + ' kts' : '—'}
              {isTarget && <><br /><b style={{color:'blue'}}>Mercy Air 5 - N738AM</b></>}
            </Popup>
          </Marker>
        );
      })}
      {HOSPITALS.map((h) => (
        <Marker key={h.name} position={[h.lat, h.lon]}>
          <Popup><b>{h.name}</b></Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
