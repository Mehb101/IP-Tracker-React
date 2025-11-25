import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";


import markerIconUrl from "leaflet/dist/images/marker-icon.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
  iconUrl: markerIconUrl,
  shadowUrl: markerShadowUrl,
});

interface MapViewProps {
  coords: {
    lat: number;
    lng: number;
  } | null;
}

export default function MapView({ coords }: MapViewProps) {
  useEffect(() => {
    
    const existingMap = L.map("map", { zoomControl: false, attributionControl: false });
    existingMap.remove();
  }, []);

  useEffect(() => {
    if (!coords) return;

    
    const center = [coords.lat, coords.lng] as [number, number];

    
    const map = L.map("map").setView(center, 13);


    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    
    L.marker(center).addTo(map);

    return () => {
      map.remove();
    };
  }, [coords]);

  return (
    <div
      id="map"
      style={{
        width: "100%",
        height: "400px",
        borderRadius: "10px",
        overflow: "hidden",
      }}
    ></div>
  );
}
