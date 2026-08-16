import { MapContainer, TileLayer, CircleMarker, Popup, Circle } from 'react-leaflet';
import { Hospital, Patient } from '@/data/mockData';

interface HospitalMapProps {
  hospitals: Hospital[];
  patients: Patient[];
  epicenter: { lat: number; lng: number; radiusKm: number } | null;
  onHospitalSelect?: (hospital: Hospital) => void;
}

export default function HospitalMap({ hospitals, patients, epicenter, onHospitalSelect }: HospitalMapProps) {
  // Center map on epicenter if active, otherwise Manhattan center
  const center: [number, number] = epicenter ? [epicenter.lat, epicenter.lng] : [40.730610, -73.935242];
  const zoom = epicenter ? 12 : 11;

  const getTriageColor = (priority: Patient['priority']) => {
    switch (priority) {
      case 'Critical': return '#ef4444'; // Red
      case 'High': return '#f97316'; // Orange
      case 'Medium': return '#eab308'; // Yellow
      case 'Low': return '#22c55e'; // Green
      default: return '#94a3b8';
    }
  };

  const getHospitalColor = (status: Hospital['status']) => {
    switch (status) {
      case 'red': return '#ef4444';
      case 'yellow': return '#eab308';
      case 'green': return '#22c55e';
      default: return '#3b82f6';
    }
  };

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom={true}
      className="w-full h-full min-h-[350px] rounded-xl overflow-hidden border border-border"
      key={epicenter ? `${epicenter.lat}-${epicenter.lng}` : 'default-map'}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Epicenter Zone */}
      {epicenter && (
        <Circle
          center={[epicenter.lat, epicenter.lng]}
          radius={epicenter.radiusKm * 1000}
          pathOptions={{
            color: '#ef4444',
            fillColor: '#ef4444',
            fillOpacity: 0.08,
            dashArray: '5, 10',
            weight: 2
          }}
        />
      )}

      {/* Hospital Markers */}
      {hospitals.map(h => {
        const color = getHospitalColor(h.status);
        return (
          <CircleMarker
            key={h.id}
            center={[h.lat, h.lng]}
            radius={14}
            pathOptions={{
              color: '#ffffff',
              fillColor: color,
              fillOpacity: 0.9,
              weight: 2
            }}
            eventHandlers={{
              click: () => {
                if (onHospitalSelect) onHospitalSelect(h);
              }
            }}
          >
            <Popup>
              <div className="p-1 space-y-1">
                <p className="font-bold text-sm text-foreground">{h.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{h.location} • {h.distance}km</p>
                <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-xs pt-1 border-t border-border mt-1">
                  <span className="text-muted-foreground">Occupancy:</span>
                  <span className="font-bold text-right" style={{ color }}>{h.loadPercent}%</span>
                  <span className="text-muted-foreground">ICU Available:</span>
                  <span className="font-bold text-right text-emerald-600">{h.icuAvailable}/{h.icuTotal}</span>
                  <span className="text-muted-foreground">Gen Available:</span>
                  <span className="font-bold text-right text-emerald-600">{h.generalAvailable}/{h.generalTotal}</span>
                  <span className="text-muted-foreground">Oxygen:</span>
                  <span className="font-bold text-right text-foreground">{h.oxygen}%</span>
                  <span className="text-muted-foreground">Ventilators:</span>
                  <span className="font-bold text-right text-foreground">{h.ventilators}</span>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}

      {/* Patient Markers */}
      {patients.map(p => {
        const color = getTriageColor(p.priority);
        return (
          <CircleMarker
            key={p.id}
            center={[p.lat, p.lng]}
            radius={6}
            pathOptions={{
              color: '#000000',
              fillColor: color,
              fillOpacity: 0.95,
              weight: 1
            }}
          >
            <Popup>
              <div className="p-1 text-xs space-y-1">
                <div className="flex justify-between items-center gap-4">
                  <span className="font-bold text-foreground">{p.name}</span>
                  <span className="px-1.5 py-0.2 rounded font-semibold text-[10px] uppercase" style={{ backgroundColor: `${color}20`, color }}>
                    {p.priority}
                  </span>
                </div>
                <p className="text-muted-foreground">{p.age}y/o • {p.gender} • {p.condition}</p>
                <p className="text-muted-foreground">Severity: <span className="text-foreground font-mono">{p.severityScore}</span></p>
                <p className="text-muted-foreground">Status: <span className="text-foreground">{p.status}</span></p>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
