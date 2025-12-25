import { useState } from 'react';
import { LatLng } from 'leaflet';
import Map from './components/Map';
import FirmMarker from './components/FirmMarker';
import FirmDetailModal from './components/FirmDetailModal';
import AddFirmModal from './components/AddFirmModal';
import SearchControl from './components/SearchControl';
import MarkerClusterGroup from 'react-leaflet-cluster';
import type { FirmLocation } from './types';
import { initialFirms } from './data/firms';

function App() {
  const [firms, setFirms] = useState<FirmLocation[]>(initialFirms);
  const [selectedFirm, setSelectedFirm] = useState<FirmLocation | null>(null);
  const [addFirmLocation, setAddFirmLocation] = useState<LatLng | null>(null);
  const [searchSelectedFirm, setSearchSelectedFirm] = useState<FirmLocation | null>(null);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const handleMarkerClick = (firm: FirmLocation) => {
    setSelectedFirm(firm);
  };

  const handleMapClick = (latlng: LatLng) => {
    setAddFirmLocation(latlng);
  };

  const handleAddFirm = (newFirm: Omit<FirmLocation, 'id'>) => {
    const firm: FirmLocation = {
      ...newFirm,
      id: Date.now().toString(), // Simple ID generation
    };
    setFirms(prev => [...prev, firm]);
  };

  const handleSearchSelect = (firm: FirmLocation) => {
    setSearchSelectedFirm(firm);
    setSelectedFirm(firm);
    setTimeout(() => setSearchSelectedFirm(null), 100);
  };

  return (
    <div className="relative">
      <Map onMapClick={handleMapClick} selectedFirm={searchSelectedFirm}>
        <MarkerClusterGroup>
          {firms.map(firm => (
            <FirmMarker
              key={firm.id}
              firm={firm}
              onClick={handleMarkerClick}
            />
          ))}
        </MarkerClusterGroup>
      </Map>

      <SearchControl firms={firms} onSelectFirm={handleSearchSelect} onExpandChange={setIsSearchExpanded} />

      {selectedFirm && (
        <FirmDetailModal
          firm={selectedFirm}
          onClose={() => setSelectedFirm(null)}
        />
      )}

      {addFirmLocation && (
        <AddFirmModal
          lat={addFirmLocation.lat}
          lng={addFirmLocation.lng}
          onClose={() => setAddFirmLocation(null)}
          onSubmit={handleAddFirm}
        />
      )}

      {/* Header with instructions */}
      <div className={`absolute top-4 left-4 bg-white rounded-xl shadow-xl p-5 z-[999] max-w-xs border border-gray-100 transition-opacity duration-300 ${
        isSearchExpanded ? 'md:opacity-100 opacity-0 pointer-events-none md:pointer-events-auto' : 'opacity-100'
      }`}>
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
          Energy Firms Map
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          Click markers to view details. Click anywhere on the map to add a new firm location.
        </p>
        <div className="mt-4 flex gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <span>☀️</span>
            <span className="text-gray-700 font-medium">Solar</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>💨</span>
            <span className="text-gray-700 font-medium">Wind</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
