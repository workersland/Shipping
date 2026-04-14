export type ShipmentStatus = 'Pending' | 'In Transit' | 'Out for Delivery' | 'Delivered' | 'Delayed';

export interface Coordinate {
  lat: number;
  lng: number;
}

export interface Shipment {
  id: string;
  customerName: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  currentLocation: Coordinate;
  route: Coordinate[];
  eta: string;
  lastUpdated: string;
  type: 'Air' | 'Sea' | 'Road';
}

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  pickup: string;
  destination: string;
  weight: string;
  type: string;
  message: string;
  timestamp: string;
}
