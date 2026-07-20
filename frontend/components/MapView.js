"use client";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapView({ onSelectEvent }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("/events.geojson")
      .then((res) => res.json())
      .then((data) => setEvents(data.features));
  }, []);

  return (
    <MapContainer
      center={[43.6532, -79.3832]}
      zoom={13}
      className="map"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {events.map((e) => (
        <Marker
          key={e.id}
          position={[e.geometry.coordinates[1], e.geometry.coordinates[0]]}
          eventHandlers={{ click: () => onSelectEvent(e) }}
        >
          <Popup>{e.properties.title}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}