import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Radar, Search, Tent, TreePine, MapPin, Navigation, Compass } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet markers in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom Premium Marker
const createCustomIcon = () => {
  return L.divIcon({
    className: 'custom-marker-icon',
    html: `<div class="marker-pin"></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
};

const INITIAL_SPOTS = [
  {
    id: 1,
    name: "Golestan National Park",
    type: "Protected Jungle",
    coords: [37.3601, 55.9407],
    desc: "A vast UNESCO biosphere reserve with dense forests, wildlife, and premium camping spots.",
    visitors: "125k/yr",
    elevation: "1,200m"
  },
  {
    id: 2,
    name: "Sisangan Forest Park",
    type: "Forest Coastal Park",
    coords: [36.5613, 51.8213],
    desc: "Where the ancient Hyrcanian forest meets the Caspian sea. Perfect for seaside camping.",
    visitors: "340k/yr",
    elevation: "Sea Level"
  },
  {
    id: 3,
    name: "Cloud Forest (Abr)",
    type: "Cloud Forest",
    coords: [36.6586, 55.0344],
    desc: "Mystical forest where clouds settle upon the trees. Ultimate adventurous camping experience.",
    visitors: "85k/yr",
    elevation: "2,500m"
  },
  {
    id: 4,
    name: "Nahar Khoran Jungle",
    type: "Ancient Woods",
    coords: [36.7865, 54.4646],
    desc: "Popular destination near Gorgan, rich in autumn colors and well-equipped campsites.",
    visitors: "500k/yr",
    elevation: "450m"
  },
  {
    id: 5,
    name: "Gisoom Forest",
    type: "Dense Jungle",
    coords: [37.6433, 49.0305],
    desc: "A scenic tunnel of trees leading straight to the beach. Contains premier private camping areas.",
    visitors: "210k/yr",
    elevation: "15m"
  },
  {
    id: 6,
    name: "Alimastan Forest",
    type: "Mountain Forest",
    coords: [36.0886, 52.3486],
    desc: "Lush green trails overlooking Mount Damavand. High-altitude pristine camping.",
    visitors: "45k/yr",
    elevation: "2,100m"
  }
];

// Helper component to center map on selection
function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, {
      duration: 1.5,
      easeLinearity: 0.25
    });
  }, [center, zoom, map]);
  return null;
}

function App() {
  const [spots, setSpots] = useState(INITIAL_SPOTS);
  const [search, setSearch] = useState("");
  const [activeSpot, setActiveSpot] = useState(null);
  const [mapCenter, setMapCenter] = useState([35.6892, 51.3890]); // Default: Tehran
  const [mapZoom, setMapZoom] = useState(5);
  const [scanning, setScanning] = useState(true);

  // Simulate remote radar scan
  useEffect(() => {
    const timer = setTimeout(() => {
      setScanning(false);
      // Auto focus on all of Iran or the first spot after "scan"
      setMapCenter([35.6892, 52.5000]); // Central general view
      setMapZoom(6);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const filteredSpots = spots.filter(spot => 
    spot.name.toLowerCase().includes(search.toLowerCase()) || 
    spot.type.toLowerCase().includes(search.toLowerCase())
  );

  const handleSpotClick = (spot) => {
    setActiveSpot(spot.id);
    setMapCenter(spot.coords);
    setMapZoom(11);
  };

  if (scanning) {
    return (
      <div className="app-container" style={{ background: '#0F172A' }}>
        <div className="loading-container">
          <Radar size={64} className="logo-icon" />
          <h2 style={{ fontFamily: 'Outfit', letterSpacing: '4px', textTransform: 'uppercase' }}>
            Initializing Radar...
          </h2>
          <p style={{ color: '#94A3B8' }}>Scanning Iran for premium jungle and camping locations</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <header className="sidebar-header">
          <Radar size={32} className="logo-icon" />
          <h1>Radar Jungle</h1>
        </header>
        
        <div className="sidebar-search">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search jungles, forests..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sidebar-content">
          {filteredSpots.map(spot => (
            <div 
              key={spot.id} 
              className={`location-item ${activeSpot === spot.id ? 'active' : ''}`}
              onClick={() => handleSpotClick(spot)}
            >
              <div className="location-title">
                {spot.type.includes('Jungle') || spot.type.includes('Wood') || spot.type.includes('Forest') ? <TreePine size={18} color="#10B981" /> : <Tent size={18} color="#10B981" />}
                {spot.name}
              </div>
              <span className="location-type">{spot.type}</span>
              <p className="location-desc">{spot.desc}</p>
              
              <div className="stats-row">
                <div className="stat-item">
                  <Compass size={14} />
                  <span>{spot.elevation}</span>
                </div>
                <div className="stat-item">
                  <MapPin size={14} />
                  <span>{spot.coords[0].toFixed(2)}, {spot.coords[1].toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
          {filteredSpots.length === 0 && (
            <p style={{ color: '#94A3B8', textAlign: 'center', marginTop: '32px' }}>
              No locations found matching your query.
            </p>
          )}
        </div>
      </aside>

      {/* Map Content */}
      <main className="map-container">
        {/* Radar Overlay Status */}
        <div className="radar-overlay">
          <div className="radar-spinner"></div>
          <div className="radar-stats">
            <div className="stat-value">{spots.length}</div>
            <div className="stat-label">Active Spots Detected</div>
          </div>
        </div>

        <MapContainer 
          center={mapCenter} 
          zoom={mapZoom} 
          style={{ width: '100%', height: '100%' }}
          zoomControl={false}
        >
          {/* Apply a premium dark map tile. CartoDB Dark Matter */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          <MapController center={mapCenter} zoom={mapZoom} />

          {spots.map(spot => (
            <Marker 
              key={spot.id} 
              position={spot.coords} 
              icon={createCustomIcon()}
            >
              <Popup className="custom-popup">
                <h3>{spot.name}</h3>
                <p>{spot.desc}</p>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                  <span style={{ fontSize: '0.8rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '4px 8px', borderRadius: '4px' }}>
                    {spot.type}
                  </span>
                  <span style={{ fontSize: '0.8rem', background: 'rgba(51, 65, 85, 0.5)', color: '#F8FAFC', padding: '4px 8px', borderRadius: '4px' }}>
                    {spot.visitors}
                  </span>
                </div>
                <button 
                  className="get-directions-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(`https://www.google.com/maps/dir/?api=1&destination=${spot.coords[0]},${spot.coords[1]}`, '_blank');
                  }}
                >
                  <Navigation size={16} /> Get Directions
                </button>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </main>
    </div>
  );
}

export default App;
