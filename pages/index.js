import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Map = dynamic(() => import('../components/Map'), { 
  ssr: false,
  loading: () => <div style={{height:'100vh', display:'flex', alignItems:'center', justifyContent:'center'}}>Loading map...</div>
});

export default function Home() {
  const [aircraft, setAircraft] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/adsb');
        const data = await res.json();
        setAircraft(Array.isArray(data.ac) ? data.ac : []);
      } catch (e) {
        setAircraft([]);
      }
    };
    load();
    const id = setInterval(load, 25000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <div style={{
        position: 'absolute', top: 10, left: 10, zIndex: 1000,
        background: 'white', padding: '10px', borderRadius: 6,
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)'
      }}>
        <b>SoCal Medevac Tracker</b><br />
        Aircraft: {aircraft.length}<br />
        Blue marker = N738AM (Mercy Air 5)
      </div>
      <Map aircraft={aircraft} />
    </div>
  );
}
