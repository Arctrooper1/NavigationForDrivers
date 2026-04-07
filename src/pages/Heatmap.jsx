import React from 'react';
import { MapContainer, TileLayer, Polyline } from 'react-leaflet';

export default function Heatmap() {
  const mapCenter = [34.0522, -118.2437]; // Los Angeles
  
  // Simulated backend response of "common roads traveled"
  // Each path has a weight (driving frequency) determining its color and opacity
  const commonRoads = [
    {
      weight: 100, // highly traveled (red/orange)
      positions: [[34.0522, -118.2437], [34.0622, -118.2537], [34.0722, -118.2587]]
    },
    {
      weight: 75,
      positions: [[34.0522, -118.2437], [34.0422, -118.2337], [34.0322, -118.2237]]
    },
    {
      weight: 50, // moderate
      positions: [[34.0722, -118.2587], [34.0822, -118.2837], [34.0922, -118.3037]]
    },
    {
      weight: 25, // rarely traveled (blue/cyan)
      positions: [[34.0622, -118.2537], [34.0722, -118.2237], [34.0822, -118.2037]]
    }
  ];

  const getColor = (weight) => {
    if (weight >= 90) return '#ef4444'; // Red
    if (weight >= 70) return '#f97316'; // Orange
    if (weight >= 40) return '#eab308'; // Yellow
    return '#0ea5e9'; // Blue
  };

  return (
    <div className="animate-fade-in" style={{ height: '100%', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '20px', zIndex: 1000, position: 'absolute', top: 0, left: 0, right: 0, pointerEvents: 'none' }}>
        <h1 className="glass" style={{ margin: 0, padding: '12px 20px', borderRadius: '16px', display: 'inline-block', fontSize: '1.25rem', fontWeight: 700, pointerEvents: 'auto', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          Frequent Routes Heatmap
        </h1>
      </header>

      <MapContainer 
        center={mapCenter} 
        zoom={13} 
        zoomControl={false} 
        style={{ flex: 1, width: '100%', zIndex: 0 }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />
        
        {commonRoads.map((road, index) => (
          <Polyline 
            key={index} 
            positions={road.positions} 
            color={getColor(road.weight)} 
            weight={road.weight >= 70 ? 8 : 4} 
            opacity={0.7} 
          />
        ))}
      </MapContainer>
    </div>
  );
}
