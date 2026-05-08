import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default leaflet icons not showing in React properly
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom ISS Icon
const issIcon = new L.Icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/International_Space_Station.svg',
  iconSize: [50, 50],
  iconAnchor: [25, 25],
  tooltipAnchor: [25, 0],
});

// Component to recenter map when ISS moves
const RecenterMap = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
};

const ISSMap = ({ currentPosition, positions }) => {
  if (!currentPosition) {
    return <div className="h-full w-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse">Loading Map...</div>;
  }

  // Create path coordinates
  const pathCoords = positions.map(p => [p.lat, p.lng]);

  return (
    <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 relative z-0">
      <MapContainer 
        center={[currentPosition.lat, currentPosition.lng]} 
        zoom={4} 
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="map-tiles"
        />
        <Polyline positions={pathCoords} color="#ef4444" weight={3} dashArray="10, 10" />
        <Marker position={[currentPosition.lat, currentPosition.lng]} icon={issIcon}>
          <Tooltip direction="top" offset={[0, -20]} opacity={1} permanent>
            <div className="text-center font-semibold text-gray-900">
              ISS
            </div>
          </Tooltip>
        </Marker>
        <RecenterMap lat={currentPosition.lat} lng={currentPosition.lng} />
      </MapContainer>
      
      {/* Dark mode overlay fix for tiles (optional CSS approach) */}
      <style>{`
        .dark .map-tiles {
          filter: brightness(0.6) invert(1) contrast(3) hue-rotate(200deg) saturate(0.3) brightness(0.7);
        }
        .leaflet-container {
          background-color: var(--surface) !important;
        }
      `}</style>
    </div>
  );
};

export default ISSMap;
