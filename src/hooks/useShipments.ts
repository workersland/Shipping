import { useState, useEffect } from 'react';
import { Shipment, Coordinate } from '../types';

const INITIAL_SHIPMENTS: Shipment[] = [
  {
    id: 'PF-1001',
    customerName: 'Global Tech Solutions',
    origin: 'London, UK',
    destination: 'New York, USA',
    status: 'In Transit',
    currentLocation: { lat: 51.5074, lng: -0.1278 },
    route: [
      { lat: 51.5074, lng: -0.1278 },
      { lat: 40.7128, lng: -74.0060 }
    ],
    eta: '2026-04-15',
    lastUpdated: new Date().toISOString(),
    type: 'Air'
  },
  {
    id: 'PF-1002',
    customerName: 'Euro Fashion Hub',
    origin: 'Paris, France',
    destination: 'Manchester, UK',
    status: 'In Transit',
    currentLocation: { lat: 48.8566, lng: 2.3522 },
    route: [
      { lat: 48.8566, lng: 2.3522 },
      { lat: 53.4808, lng: -2.2426 }
    ],
    eta: '2026-04-14',
    lastUpdated: new Date().toISOString(),
    type: 'Road'
  }
];

export function useShipments() {
  const [shipments, setShipments] = useState<Shipment[]>(() => {
    const saved = localStorage.getItem('pf_shipments');
    return saved ? JSON.parse(saved) : INITIAL_SHIPMENTS;
  });

  useEffect(() => {
    localStorage.setItem('pf_shipments', JSON.stringify(shipments));
  }, [shipments]);

  // Simulate movement
  useEffect(() => {
    const interval = setInterval(() => {
      setShipments(prev => prev.map(shipment => {
        if (shipment.status !== 'In Transit') return shipment;

        const target = shipment.route[shipment.route.length - 1];
        const current = shipment.currentLocation;
        
        // Move 0.1% closer to target
        const newLat = current.lat + (target.lat - current.lat) * 0.001;
        const newLng = current.lng + (target.lng - current.lng) * 0.001;

        return {
          ...shipment,
          currentLocation: { lat: newLat, lng: newLng },
          lastUpdated: new Date().toISOString()
        };
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const addShipment = (shipment: Shipment) => {
    setShipments(prev => [...prev, shipment]);
  };

  const updateShipment = (id: string, updates: Partial<Shipment>) => {
    setShipments(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteShipment = (id: string) => {
    setShipments(prev => prev.filter(s => s.id !== id));
  };

  return { shipments, addShipment, updateShipment, deleteShipment };
}
