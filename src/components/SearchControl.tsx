import { useState, useRef, useEffect } from 'react';
import type { FirmLocation } from '../types';

interface SearchControlProps {
  firms: FirmLocation[];
  onSelectFirm: (firm: FirmLocation) => void;
  onExpandChange?: (isExpanded: boolean) => void;
}

export default function SearchControl({ firms, onSelectFirm, onExpandChange }: SearchControlProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [filteredFirms, setFilteredFirms] = useState<FirmLocation[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (onExpandChange) {
      onExpandChange(isExpanded);
    }
  }, [isExpanded, onExpandChange]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = firms.filter(firm =>
        firm.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredFirms(filtered);
      setShowResults(true);
    } else {
      setFilteredFirms([]);
      setShowResults(false);
    }
  }, [searchQuery, firms]);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!searchRef.current) return;
      const target = event.target as Node;
      const rect = searchRef.current.getBoundingClientRect();
      const { clientX, clientY } = event;
      const isInsideByNode = searchRef.current.contains(target);
      const isInsideByCoords = clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
      if (!isInsideByNode && !isInsideByCoords) {
        setIsExpanded(false);
        setShowResults(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectFirm = (firm: FirmLocation) => {
    onSelectFirm(firm);
    setSearchQuery('');
    setShowResults(false);
    setIsExpanded(false);
  };

  return (
    <div ref={searchRef} className="absolute top-4 right-4 z-[1000]">
      <div className="relative flex items-center justify-end">
        {/* Search Input - Expands from right */}
        <div
          className="overflow-hidden transition-[width,margin] duration-300 ease-out"
          style={{
            width: isExpanded ? 'min(calc(100vw - 6rem), 320px)' : '0px',
            marginRight: isExpanded ? '8px' : '0px',
          }}
        >
          <div
            className="relative h-[46px] flex items-center"
            style={{ width: 'min(calc(100vw - 6rem), 320px)' }}
          >
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for firms..."
              className="w-full h-full px-4 py-2 pl-12 pr-4 bg-white rounded-lg shadow-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-all"
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setShowResults(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}




          </div>
        </div>

        {/* Results Dropdown */}
        {isExpanded && showResults && (
          <div
            className="absolute top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 max-h-80 overflow-y-auto z-10"
            style={{ right: '54px', width: 'min(calc(100vw - 6rem), 320px)' }}
          >
            {filteredFirms.length > 0 ? (
              filteredFirms.map((firm) => (
                <button
                  key={firm.id}
                  onClick={() => handleSelectFirm(firm)}
                  className="w-full px-4 py-3 text-left hover:bg-purple-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">
                      {firm.type === 'solar' ? '☀️' : '💨'}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{firm.name}</div>
                      <div className="text-xs text-gray-500 capitalize mt-0.5">
                        {firm.type} • {firm.capacity} • {firm.status}
                      </div>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-gray-500 text-sm">No firms found</div>
            )}
          </div>
        )}

        {/* Search Icon Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-white hover:bg-gray-50 h-[46px] w-[46px] flex items-center justify-center rounded-lg shadow-lg border-2 border-gray-200 transition-all hover:shadow-xl hover:border-purple-300 flex-shrink-0"
          title="Search Firms"
          aria-label="Search Firms"
        >
          <svg
            className="text-purple-600"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </button>
      </div>
    </div>
  );
}
