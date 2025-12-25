import type { FirmLocation } from '../types';

interface FirmDetailModalProps {
  firm: FirmLocation | null;
  onClose: () => void;
}

export default function FirmDetailModal({ firm, onClose }: FirmDetailModalProps) {
  if (!firm) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000] p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-100">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">{firm.name}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-purple-600 text-2xl leading-none transition-colors"
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-indigo-50 p-3 rounded-lg">
              <span className="text-2xl">{firm.type === 'solar' ? '☀️' : '💨'}</span>
              <span className="text-lg font-semibold capitalize text-purple-700">
                {firm.type} Energy Facility
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 font-medium">Capacity</p>
                <p className="text-lg text-gray-900">{firm.capacity}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Status</p>
                <p className="text-lg text-gray-900">{firm.status}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Established</p>
                <p className="text-lg text-gray-900">{firm.established}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Location</p>
                <p className="text-sm text-gray-900">
                  {firm.lat.toFixed(4)}, {firm.lng.toFixed(4)}
                </p>
              </div>
            </div>

            {firm.description && (
              <div>
                <p className="text-sm text-gray-500 font-medium mb-2">Description</p>
                <p className="text-gray-700 leading-relaxed">{firm.description}</p>
              </div>
            )}
          </div>

          <div className="mt-6">
            <button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg transition-all shadow-md hover:shadow-lg"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
