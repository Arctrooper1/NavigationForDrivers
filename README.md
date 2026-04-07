# AutoRoute 🏎️

AutoRoute is a premium, open-source web application designed as the "Strava for Driving." It provides users with a sleek, mobile-first interface to track their driving routes, calculate dynamic GPS navigation, view their driving hotspots via heatmaps, and coordinate with other drivers through an integrated messaging system.

Built with **React and Vite**, AutoRoute focuses on a gorgeous, dark-mode glassmorphic aesthetic while utilizing powerful open-source routing tools to function entirely without the need for restrictive proprietary API keys (like Google Maps or Apple MapKit).

## ✨ Features

- **Live GPS Navigation**: Powered by **Leaflet** and **OSRM** (Open Source Routing Machine). Enter a destination and the app will instantly trace the fastest road network polyline natively onto the map.
- **Smart Search Location**: Includes real-time destination search querying via **OSM Nominatim**, which utilizes the browser's hardware Geolocation API to aggressively weigh search results based on physical proximity to your car.
- **Route Heatmaps**: A dedicated map layer automatically aggregating and mapping out common road segments you frequently drive, heavily stylized over a dark cartographic base tile.
- **HUD & Analytics**: Floating live readouts calculating distance to destination and dynamic Estimated Time of Arrivals (ETAs) during an active run.
- **Messaging Portal**: A built-in mock crew messaging system for coordinating runs with other drivers, featuring shared locations and unread conversation states.

## 🚀 Technology Stack

- **Frontend Framework**: [React (Vite)](https://vitejs.dev/)
- **Routing Engine**: [react-router-dom](https://reactrouter.com/)
- **Mapping Infrastructure**: [Leaflet](https://leafletjs.com/) & [React-Leaflet](https://react-leaflet.js.org/)
- **Directions API**: Open Source Routing Machine (OSRM)
- **Geocoding Search**: OpenStreetMap Nominatim
- **Path Decoding**: `@mapbox/polyline`
- **Iconography**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS utilizing CSS Variables for strict theming logic & Glassmorphism design tokens.

## 🏁 Getting Started

To run AutoRoute locally:

```bash
# Install dependencies
npm install

# Start the frontend dev server
npm run dev
```

Visit `http://localhost:5173` to explore the dashboard. 

*(Note: Give the browser permission to access your Location the first time you visit the `/gps` tab so the search proximity feature and start pin can initialize properly!)*
