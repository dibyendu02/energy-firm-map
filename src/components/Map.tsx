import { MapContainer, TileLayer, useMapEvents, useMap, Circle, ZoomControl } from 'react-leaflet';
import { LatLng } from 'leaflet';
import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';

interface MapProps {
  children?: React.ReactNode;
  onMapClick?: (latlng: LatLng) => void;
  selectedFirm?: { lat: number; lng: number } | null;
}

interface UserLocation {
  lat: number;
  lng: number;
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

function FlyToLocation({ location, trigger }: { location: UserLocation | null; trigger: number }) {
  const map = useMap();

  useEffect(() => {
    if (location && trigger > 0) {
      map.flyTo([location.lat, location.lng], 13, {
        duration: 1.5
      });
    }
  }, [trigger, location, map]);

  return null;
}

function FlyToFirm({ firm, trigger }: { firm: { lat: number; lng: number } | null; trigger: number }) {
  const map = useMap();

  useEffect(() => {
    if (firm && trigger > 0) {
      map.flyTo([firm.lat, firm.lng], 14, {
        duration: 1.5
      });
    }
  }, [trigger, firm, map]);

  return null;
}

export default function Map({ children, onMapClick, selectedFirm }: MapProps) {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationTrigger, setLocationTrigger] = useState(0);
  const [firmTrigger, setFirmTrigger] = useState(0);

  // Center map on Germany
  const center: [number, number] = [51.1657, 10.4515];
  const zoom = 6;

  useEffect(() => {
    if (selectedFirm) {
      setFirmTrigger(prev => prev + 1);
    }
  }, [selectedFirm]);

  const handleLocate = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setLocationTrigger(prev => prev + 1);
          setIsLocating(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please enable location services.');
          setIsLocating(false);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
      setIsLocating(false);
    }
  };

  return (
    <div className="h-screen w-full relative">
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full"
        style={{ height: '100vh', width: '100vw' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="bottomright" />
        <MapClickHandler onClick={onMapClick} />
        <FlyToLocation location={userLocation} trigger={locationTrigger} />
        <FlyToFirm firm={selectedFirm || null} trigger={firmTrigger} />
        {userLocation && (
          <Circle
            center={[userLocation.lat, userLocation.lng]}
            radius={50}
            pathOptions={{
              color: '#7C3AED',
              fillColor: '#7C3AED',
              fillOpacity: 0.3,
            }}
          />
        )}
        {children}
      </MapContainer>

      {/* Location Control */}
      <div className="absolute bottom-36 right-4 z-[1000]">
        <button
          onClick={handleLocate}
          disabled={isLocating}
          className="bg-white hover:bg-gray-50 h-[46px] w-[46px] flex items-center justify-center rounded-lg shadow-lg border-2 border-gray-300 transition-all hover:shadow-xl disabled:opacity-50"
          title="Locate Me"
          aria-label="Locate Me"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className={isLocating ? 'animate-spin' : ''}
          >
            <circle cx="12" cy="12" r="3" fill="#1E88E5" stroke="#1E88E5" strokeWidth="2"/>
            <circle cx="12" cy="12" r="8" stroke="#1E88E5" strokeWidth="2" fill="none"/>
            <line x1="12" y1="1" x2="12" y2="4" stroke="#1E88E5" strokeWidth="2"/>
            <line x1="12" y1="20" x2="12" y2="23" stroke="#1E88E5" strokeWidth="2"/>
            <line x1="1" y1="12" x2="4" y2="12" stroke="#1E88E5" strokeWidth="2"/>
            <line x1="20" y1="12" x2="23" y2="12" stroke="#1E88E5" strokeWidth="2"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
