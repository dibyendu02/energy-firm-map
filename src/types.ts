export interface FirmLocation {
  id: string;
  name: string;
  type: 'solar' | 'wind';
  lat: number;
  lng: number;
  capacity: string;        // e.g., "50 MW"
  established: string;     // e.g., "2020"
  status: string;          // e.g., "Operational"
  description?: string;    // Additional details for modal
}

export type FirmType = 'solar' | 'wind';
export type FirmStatus = 'Operational' | 'Under Construction' | 'Planned';
