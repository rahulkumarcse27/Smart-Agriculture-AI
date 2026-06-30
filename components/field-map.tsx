"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function FieldMap() {
  return (
    <MapContainer
      center={[28.6139, 77.209] as [number, number]}
      zoom={13}
      style={{
        height: "500px",
        width: "100%",
        borderRadius: "20px",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[28.6139, 77.209] as [number, number]}>
        <Popup>
          🌾 Rahul Farm
          <br />
          Area: 12.4 Acres
        </Popup>
      </Marker>
    </MapContainer>
  );
}
