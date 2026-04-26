import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, Package, MapPin, Clock, Calendar, Truck, Plane, Ship, ArrowRight } from 'lucide-react';
import { useShipments } from '../hooks/useShipments';
import { Shipment } from '../types';
import { cn } from '../lib/utils';

// Fix for default marker icons in Leaflet using CDN
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

export default function Track() {
  const [searchId, setSearchId] = useState('');
  const [activeShipment, setActiveShipment] = useState<Shipment | null>(null);
  const { shipments } = useShipments();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = shipments.find(s => s.id.toLowerCase() === searchId.toLowerCase());
    setActiveShipment(found || null);
    if (!found) {
      alert('Shipment not found. Please check the ID and try again.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-500';
      case 'In Transit': return 'bg-blue-500';
      case 'Delayed': return 'bg-red-500';
      default: return 'bg-slate-500';
    }
  };

  const getTransportIcon = (type: string) => {
    switch (type) {
      case 'Air': return Plane;
      case 'Sea': return Ship;
      default: return Truck;
    }
  };

  const TransportIcon = activeShipment ? getTransportIcon(activeShipment.type) : Package;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Track Your Shipment</h1>
          <p className="text-slate-600 dark:text-slate-400">Enter your tracking number to see real-time status and location.</p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Enter Tracking ID (e.g., PF-1001)"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full pl-12 pr-32 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <button
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors"
            >
              Track
            </button>
          </form>
          <div className="mt-4 flex gap-4 justify-center text-xs text-slate-500">
            <span>Try: PF-1001</span>
            <span>Try: PF-1002</span>
          </div>
        </div>

        {activeShipment ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map Section */}
            <div className="lg:col-span-2 space-y-8">
              <div className="h-[500px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg relative">
                <MapContainer
                  center={[activeShipment.currentLocation.lat, activeShipment.currentLocation.lng]}
                  zoom={4}
                  className="h-full w-full"
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <ChangeView center={[activeShipment.currentLocation.lat, activeShipment.currentLocation.lng]} />
                  
                  {/* Route Polyline */}
                  <Polyline 
                    positions={activeShipment.route.map(c => [c.lat, c.lng] as [number, number])} 
                    color="#2563eb" 
                    weight={3} 
                    dashArray="10, 10"
                  />

                  {/* Origin Marker */}
                  <Marker position={[activeShipment.route[0].lat, activeShipment.route[0].lng]}>
                    <Popup>
                      <div className="font-bold">Origin</div>
                      <div className="text-xs">{activeShipment.origin}</div>
                    </Popup>
                  </Marker>

                  {/* Destination Marker */}
                  <Marker position={[activeShipment.route[activeShipment.route.length - 1].lat, activeShipment.route[activeShipment.route.length - 1].lng]}>
                    <Popup>
                      <div className="font-bold">Destination</div>
                      <div className="text-xs">{activeShipment.destination}</div>
                    </Popup>
                  </Marker>

                  {/* Current Location Marker */}
                  <Marker 
                    position={[activeShipment.currentLocation.lat, activeShipment.currentLocation.lng]}
                    icon={L.icon({
                      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                      iconSize: [35, 50],
                      iconAnchor: [17, 50],
                      className: 'hue-rotate-[240deg]' // Makes the current location marker blue/purple
                    })}
                  >
                    <Popup>
                      <div className="font-bold">Current Location</div>
                      <div className="text-xs">{activeShipment.status}</div>
                    </Popup>
                  </Marker>
                </MapContainer>
                
                {/* Live Indicator */}
                <div className="absolute top-4 right-4 z-[1000] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 flex items-center gap-2 shadow-sm">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Live Tracking</span>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 className="text-xl font-bold mb-8">Shipment Progress</h3>
                <div className="space-y-8">
                  {[
                    { status: 'Delivered', date: 'Pending', icon: ShieldCheck, completed: false },
                    { status: 'Out for Delivery', date: 'Pending', icon: Package, completed: false },
                    { status: 'In Transit', date: activeShipment.lastUpdated, icon: TransportIcon, completed: true },
                    { status: 'Order Processed', date: '2026-04-10', icon: Calendar, completed: true },
                  ].map((step, i) => (
                    <div key={i} className="flex gap-6 relative">
                      {i < 3 && (
                        <div className={cn(
                          "absolute left-6 top-12 bottom-0 w-0.5 -translate-x-1/2",
                          step.completed ? "bg-blue-600" : "bg-slate-200 dark:bg-slate-800"
                        )} />
                      )}
                      <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center shrink-0 z-10",
                        step.completed ? "bg-blue-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                      )}>
                        <step.icon className="h-6 w-6" />
                      </div>
                      <div className="pt-1">
                        <div className={cn("font-bold", step.completed ? "text-slate-900 dark:text-white" : "text-slate-400")}>
                          {step.status}
                        </div>
                        <div className="text-sm text-slate-500">
                          {step.completed ? new Date(step.date).toLocaleString() : 'Estimated'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Details Sidebar */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-medium text-slate-500">Status</span>
                  <span className={cn("px-3 py-1 rounded-full text-xs font-bold text-white", getStatusColor(activeShipment.status))}>
                    {activeShipment.status}
                  </span>
                </div>
                <div className="space-y-6">
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Tracking ID</div>
                    <div className="font-mono font-bold text-lg">{activeShipment.id}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Origin</div>
                      <div className="font-bold text-sm">{activeShipment.origin}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Destination</div>
                      <div className="font-bold text-sm">{activeShipment.destination}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Estimated Arrival</div>
                    <div className="font-bold flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      {new Date(activeShipment.eta).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Service Type</div>
                    <div className="font-bold flex items-center gap-2">
                       <TransportIcon className="h-4 w-4 text-blue-500" />
                       {activeShipment.type} Freight
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Details Cardano */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h4 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-6">Product Details</h4>
                <div className="space-y-4">
                  {activeShipment.commodity && (
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Commodity</div>
                      <div className="font-bold text-sm">{activeShipment.commodity}</div>
                    </div>
                  )}
                  {activeShipment.description && (
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Description</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">"{activeShipment.description}"</div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    {activeShipment.quantity && (
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Quantity</div>
                        <div className="font-bold text-sm">{activeShipment.quantity}</div>
                      </div>
                    )}
                    {activeShipment.weight && (
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Weight</div>
                        <div className="font-bold text-sm">{activeShipment.weight} kg</div>
                      </div>
                    )}
                    {activeShipment.volume && (
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Volume</div>
                        <div className="font-bold text-sm">{activeShipment.volume} m³</div>
                      </div>
                    )}
                    {activeShipment.dimensions && (
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">Dimensions</div>
                        <div className="font-bold text-sm">{activeShipment.dimensions}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-lg">
                <h4 className="font-bold mb-4">Need Help?</h4>
                <p className="text-sm text-blue-100 mb-6">Our support team is available 24/7 to assist with your shipment.</p>
                <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">No Shipment Selected</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              Enter a valid tracking ID above to view real-time location and status updates for your cargo.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Mock ShieldCheck since it was used in timeline
function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
