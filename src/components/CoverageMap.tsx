import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React + Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Location {
  id: number;
  region: string;
  district: string;
  street: string;
  hasFilter?: boolean;
  hasFilter?: boolean;
  speed?: string;
  provider?: string;
  coordinates: [number, number];
  installDate?: string;
  predictedDate?: string;
}

interface CoverageMapProps {
  locations: Location[];
  center?: [number, number];
  zoom?: number;
}

const CoverageMap: React.FC<CoverageMapProps> = ({ 
  locations, 
  center = [14.5547, 121.0244], // Default to Manila
  zoom = 10 
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView(center, zoom);

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Create custom icons
    const fiberIcon = L.divIcon({
      html: `<div class="bg-green-500 rounded-full w-4 h-4 border-2 border-white shadow-lg"></div>`,
      className: 'custom-div-icon',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    const noFiberIcon = L.divIcon({
      html: `<div class="bg-red-500 rounded-full w-4 h-4 border-2 border-white shadow-lg"></div>`,
      className: 'custom-div-icon',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    const plannedIcon = L.divIcon({
      html: `<div class="bg-yellow-500 rounded-full w-4 h-4 border-2 border-white shadow-lg"></div>`,
      className: 'custom-div-icon',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    // Add markers for each location
    locations.forEach(location => {
      let icon;
      let popupContent;

      if (location.hasFilter) {
        icon = fiberIcon;
        popupContent = `
          <div class="p-2">
            <h3 class="font-semibold text-green-700">✅ Fiber Available</h3>
            <p class="text-sm mt-1">${location.street}, ${location.district}</p>
            <div class="mt-2 space-y-1">
              <div class="text-sm"><strong>Speed:</strong> ${location.speed}</div>
              <div class="text-sm"><strong>Provider:</strong> ${location.provider}</div>
              ${location.installDate ? `<div class="text-sm"><strong>Installed:</strong> ${new Date(location.installDate).toLocaleDateString()}</div>` : ''}
            </div>
          </div>
        `;
      } else if (location.predictedDate) {
        icon = plannedIcon;
        popupContent = `
          <div class="p-2">
            <h3 class="font-semibold text-yellow-700">⏳ Planned Coverage</h3>
            <p class="text-sm mt-1">${location.street}, ${location.district}</p>
            <div class="mt-2">
              <div class="text-sm"><strong>Expected:</strong> ${new Date(location.predictedDate).toLocaleDateString()}</div>
            </div>
          </div>
        `;
      } else {
        icon = noFiberIcon;
        popupContent = `
          <div class="p-2">
            <h3 class="font-semibold text-red-700">❌ No Coverage</h3>
            <p class="text-sm mt-1">${location.street}, ${location.district}</p>
            <p class="text-sm mt-2 text-gray-600">Fiber internet is not currently available in this area.</p>
          </div>
        `;
      }

      const marker = L.marker([location.coordinates[0], location.coordinates[1]], { icon })
        .addTo(map)
        .bindPopup(popupContent);
    });

    // Fit map to show all markers if there are any
    if (locations.length > 0) {
      const group = new L.FeatureGroup(
        locations.map(loc => L.marker([loc.coordinates[0], loc.coordinates[1]]))
      );
      map.fitBounds(group.getBounds().pad(0.1));
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [locations, center, zoom]);

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900">Coverage Map</h3>
        <div className="flex items-center space-x-6 mt-2 text-sm">
          <div className="flex items-center space-x-2">
            <div className="bg-green-500 rounded-full w-3 h-3"></div>
            <span>Fiber Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-yellow-500 rounded-full w-3 h-3"></div>
            <span>Planned Coverage</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-red-500 rounded-full w-3 h-3"></div>
            <span>No Coverage</span>
          </div>
        </div>
      </div>
      <div 
        ref={mapRef} 
        className="w-full h-96 md:h-[500px]"
      />
    </div>
  );
};

export default CoverageMap;