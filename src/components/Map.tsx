import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import { LatLng } from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapProps {
  children?: React.ReactNode;
  onMapClick?: (latlng: LatLng) => void;
}

function MapClickHandler({ onClick }: { onClick?: (latlng: LatLng) => void }) {
  useMapEvents({
    click: (e) => {
      if (onClick) {
        onClick(e.latlng);
      }
    },
  });
  return null;
}

export default function Map({ children, onMapClick }: MapProps) {
  // Center map on Germany
  const center: [number, number] = [51.1657, 10.4515];
  const zoom = 6;

  return (
    <div className="h-screen w-full">
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full"
        style={{ height: '100vh', width: '100vw' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onClick={onMapClick} />
        {children}
      </MapContainer>
    </div>
  );
}
