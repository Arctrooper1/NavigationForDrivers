import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import { Navigation2, Search, X } from 'lucide-react';
import L from 'leaflet';
import polyline from '@mapbox/polyline';

// Custom Map Controller to auto-fit bounds when route changes
function MapController({ routePoints, destination, currentLocation, isNavigating }) {
  const map = useMap();
  
  useEffect(() => {
    if (isNavigating && currentLocation) {
      map.setView(currentLocation, 18, { animate: true });
    } else if (routePoints && routePoints.length > 0) {
      const bounds = L.latLngBounds(routePoints);
      map.fitBounds(bounds, { padding: [50, 50], animate: true });
    } else if (destination) {
      map.setView(destination, 14, { animate: true });
    }
  }, [routePoints, destination, map, isNavigating, currentLocation]);
  
  return null;
}

const positionIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

const destIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  className: 'destination-marker' // allows potential css override to tint it
});

export default function GPSMap() {
  const [currentLocation, setCurrentLocation] = useState(null);
  
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error("Error obtaining location", error);
          setCurrentLocation([34.0522, -118.2437]); // Fallback to LA
        },
        { enableHighAccuracy: true }
      );
    } else {
      setCurrentLocation([34.0522, -118.2437]); // Fallback
    }
  }, []);

  // Search States
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  
  // Route States
  const [destination, setDestination] = useState(null);
  const [routePoints, setRoutePoints] = useState([]);
  const [stats, setStats] = useState(null);
  const [isNavigating, setIsNavigating] = useState(false);

  // Search using Nominatim (OpenStreetMap geocoding)
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    
    const timeoutId = setTimeout(async () => {
      setIsSearching(true);
      try {
        let url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`;
        if (currentLocation) {
          const [lat, lon] = currentLocation;
          // Create a ~50km viewbox around user to bias results
          const deg = 0.5;
          const viewbox = `${lon - deg},${lat + deg},${lon + deg},${lat - deg}`;
          url += `&viewbox=${viewbox}&bounded=0`;
        }
        const res = await fetch(url);
        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error("Geocoding failed", err);
      } finally {
        setIsSearching(false);
      }
    }, 600); // 600ms debounce
    
    return () => clearTimeout(timeoutId);
  }, [query]);

  // Fetch Route via OSRM when destination changes
  useEffect(() => {
    if (!destination) {
      setRoutePoints([]);
      setStats(null);
      return;
    }

    const fetchRoute = async () => {
      try {
        // OSRM format: lon,lat;lon,lat
        const [lat, lon] = currentLocation;
        const [destLat, destLon] = destination;
        const url = `https://router.project-osrm.org/route/v1/driving/${lon},${lat};${destLon},${destLat}?overview=full`;
        
        const res = await fetch(url);
        const data = await res.json();
        
        if (data.code === 'Ok' && data.routes.length > 0) {
          const route = data.routes[0];
          // decode the geometry string using mapbox polyline
          const decoded = polyline.decode(route.geometry);
          setRoutePoints(decoded);
          
          // distance is in meters, duration in seconds
          const distMiles = (route.distance * 0.000621371).toFixed(1);
          const minutes = Math.ceil(route.duration / 60);
          
          setStats({
            distance: distMiles,
            time: minutes,
          });
        }
      } catch (err) {
        console.error("OSRM Route Fetch Failed:", err);
      }
    };

    fetchRoute();
  }, [destination, currentLocation]);

  const selectDestination = (item) => {
    setDestination([parseFloat(item.lat), parseFloat(item.lon)]);
    setQuery(item.display_name);
    setResults([]);
  };

  const clearRoute = () => {
    setDestination(null);
    setQuery('');
    setRoutePoints([]);
    setStats(null);
  }

  const endNavigation = () => {
    setIsNavigating(false);
    clearRoute();
  };

  // Format time display (e.g. 1h 24m or 42m)
  const formatTime = (totalBits) => {
    if (totalBits >= 60) {
      const h = Math.floor(totalBits / 60);
      const m = totalBits % 60;
      return `${h}h ${m}m`;
    }
    return `${totalBits}m`;
  }

  if (!currentLocation) {
    return (
      <div className="animate-fade-in" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-color)' }}>
        <h2 style={{ color: 'var(--text-primary)' }}>Acquiring GPS Signal...</h2>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ height: '100%', position: 'relative' }}>
      <MapContainer 
        center={currentLocation} 
        zoom={13} 
        zoomControl={false} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <MapController routePoints={routePoints} destination={destination} currentLocation={currentLocation} isNavigating={isNavigating} />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />
        
        <Marker position={currentLocation} icon={positionIcon} />
        {destination && <Marker position={destination} icon={destIcon} />}
        
        {routePoints.length > 0 && (
          <Polyline positions={routePoints} color="var(--accent-color)" weight={6} opacity={0.8} />
        )}
      </MapContainer>

      {/* Floating HUD & Search */}
      <div style={{ position: 'absolute', top: '20px', left: '20px', right: '20px', zIndex: 1000 }}>
        
        {/* Search Bar */}
        {!isNavigating ? (
          <>
            <div className="glass modern-shadow" style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderRadius: '16px', backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border-color)', marginBottom: '10px' }}>
              <Search size={20} color="var(--text-secondary)" style={{ marginRight: '12px' }} />
              <input 
                type="text" 
                placeholder="Where to?" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '1rem', outline: 'none' }}
              />
              {query && (
                 <button onClick={clearRoute} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}>
                    <X size={18} />
                 </button>
              )}
            </div>

            {/* Autocomplete Results */}
            {results.length > 0 && (
              <div className="glass modern-shadow" style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)', maxHeight: '250px', overflowY: 'auto' }}>
                {results.map((r, i) => (
                  <div 
                    key={i} 
                    onClick={() => selectDestination(r)}
                    style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-color)', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-primary)' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    {r.display_name}
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="glass modern-shadow" style={{ display: 'flex', justifyContent: 'center', padding: '16px', borderRadius: '16px', backgroundColor: 'var(--glass-bg)', border: '1px solid var(--accent-color)', marginBottom: '10px' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>Head north on Grand Ave</span>
          </div>
        )}

        {/* Route Stats HUD */}
        {stats && (
          <div className="glass animate-fade-in modern-shadow" style={{
            marginTop: '16px',
            padding: '16px',
            borderRadius: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>Distance</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{stats.distance}</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>mi</span>
                </div>
              </div>
              
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 12px rgba(132,204,22,0.3)' }}>
                <Navigation2 size={24} style={{ transform: 'rotate(45deg) translateX(-1px) translateY(1px)' }} />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>ETA</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-color)' }}>{formatTime(stats.time)}</span>
              </div>
            </div>

            {!isNavigating ? (
              <button 
                onClick={() => setIsNavigating(true)} 
                style={{ width: '100%', padding: '14px', borderRadius: '12px', border: 'none', backgroundColor: 'var(--accent-color)', color: '#fff', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', transition: 'opacity 0.2s' }}
                onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
              >
                Start Navigation
              </button>
            ) : (
              <button 
                onClick={endNavigation} 
                style={{ width: '100%', padding: '14px', borderRadius: '12px', border: 'none', backgroundColor: '#ef4444', color: '#fff', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', transition: 'opacity 0.2s' }}
                onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
              >
                End Route
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
