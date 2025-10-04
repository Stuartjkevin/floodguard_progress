import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function MapCard() {
  return (
    <div className="card map-card">
      <h3>Active Sensors</h3>
      <div className="map-wrap">
        <MapContainer center={[51.505, -0.09]} zoom={6} style={{ height: 400 }}>
          <TileLayer
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[51.505, -0.09]}>
            <Popup>
              Sensor A<br />
              Level: 3.2m
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  )
}
