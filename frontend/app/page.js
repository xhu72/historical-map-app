"use client";
import dynamic from "next/dynamic";
import { useState } from "react";

const MapView = dynamic(() => import("../components/MapView"), { ssr: false });

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="container">
      <div className="mapPane">
        <MapView onSelectEvent={setSelectedEvent} />
      </div>
      {selectedEvent && (
        <div className="sidebar">
          <h2>{selectedEvent.properties.title}</h2>
          <p><strong>Year:</strong> {selectedEvent.properties.year_start}</p>
          <p>{selectedEvent.properties.summary}</p>
          <p><em>Source: {selectedEvent.properties.sources.join(", ")}</em></p>
        </div>
      )}
    </div>
  );
}