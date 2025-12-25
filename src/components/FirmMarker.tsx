import { Marker, Tooltip } from 'react-leaflet';
import { Icon, DivIcon } from 'leaflet';
import type { FirmLocation } from '../types';

interface FirmMarkerProps {
  firm: FirmLocation;
  onClick: (firm: FirmLocation) => void;
}

// Create custom icons for solar and wind
const createCustomIcon = (type: 'solar' | 'wind'): DivIcon => {
  const gradient = type === 'solar'
    ? 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)'
    : 'linear-gradient(135deg, #7C3AED 0%, #6366F1 100%)';
  const emoji = type === 'solar' ? '☀️' : '💨';

  return new DivIcon({
    html: `
      <div style="
        background: ${gradient};
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(124, 58, 237, 0.4);
        font-size: 18px;
      ">
        ${emoji}
      </div>
    `,
    className: 'custom-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
};

export default function FirmMarker({ firm, onClick }: FirmMarkerProps) {
  const icon = createCustomIcon(firm.type);

  return (
    <Marker
      position={[firm.lat, firm.lng]}
      icon={icon}
      eventHandlers={{
        click: () => onClick(firm),
      }}
    >
      <Tooltip direction="top" offset={[0, -16]} opacity={0.9}>
        <div className="text-sm">
          <div className="font-semibold">{firm.name}</div>
          <div className="text-xs capitalize">{firm.type} - {firm.capacity}</div>
        </div>
      </Tooltip>
    </Marker>
  );
}
