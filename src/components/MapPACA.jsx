import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Correction des icônes par défaut (sinon les markers ne s’affichent pas sous Vite)
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'
const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})
L.Marker.prototype.options.icon = DefaultIcon

// Centre de la carte (PACA)
const PACA_CENTER = [43.7, 7.2]

const markers = [
  { pos: [43.7102, 7.2620], label: 'Nice' },
  { pos: [43.5528, 7.0174], label: 'Cannes' },
  { pos: [43.5804, 7.1251], label: 'Antibes' },
  { pos: [43.7384, 7.4246], label: 'Monaco' },
  { pos: [43.6584, 6.9237], label: 'Grasse' },
  { pos: [43.7664, 7.1836], label: 'Carros' },
]

export default function MapPACA() {
  return (
    <div className="mt-6">
      <MapContainer
        center={PACA_CENTER}
        zoom={10}
        scrollWheelZoom={false}
        className="h-64 w-full rounded-lg overflow-hidden"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((m) => (
          <Marker key={m.label} position={m.pos}>
            <Popup>
              <strong>{m.label}</strong> <br />
              Zone d’intervention TRIKA ÉNERGIE
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
