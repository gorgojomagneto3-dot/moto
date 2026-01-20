"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";

const icon = L.icon({
  iconUrl: "/images/marker-icon.svg",
  shadowUrl: "/images/marker-shadow.svg",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  shadowAnchor: [12, 41],
});

export default function MapComponent() {
  const limaCenter = [-12.0464, -77.0428] as [number, number];

  return (
    <MapContainer
      center={limaCenter}
      zoom={13}
      scrollWheelZoom={false}
      className="h-full w-full rounded-2xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={limaCenter} icon={icon}>
        <Popup>Lima Centro</Popup>
      </Marker>
    </MapContainer>
  );
}
