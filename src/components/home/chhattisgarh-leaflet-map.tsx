"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";
import { CHHATTISGARH_DISTRICTS, type DistrictData } from "@/data/chhattisgarh-districts";

interface Props {
  activeDistrict: DistrictData | null;
  onSelect: (district: DistrictData) => void;
}

const LATS = CHHATTISGARH_DISTRICTS.map((d) => d.latitude);
const LONGS = CHHATTISGARH_DISTRICTS.map((d) => d.longitude);
const STATE_BOUNDS: LatLngBoundsExpression = [
  [Math.min(...LATS) - 0.35, Math.min(...LONGS) - 0.35],
  [Math.max(...LATS) + 0.35, Math.max(...LONGS) + 0.35],
];

export function ChhattisgarhLeafletMap({ activeDistrict, onSelect }: Props) {
  return (
    <MapContainer
      bounds={STATE_BOUNDS}
      scrollWheelZoom={false}
      className="w-full h-full"
      style={{ background: "#faf8f3" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {CHHATTISGARH_DISTRICTS.map((district) => {
        const hasDestinations = district.destinations.length > 0;
        const isActive = activeDistrict?.code === district.code;
        return (
          <CircleMarker
            key={district.code}
            center={[district.latitude, district.longitude]}
            radius={isActive ? 12 : 9}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: isActive ? "#b9544d" : "#1e2b1f",
              fillOpacity: isActive ? 1 : hasDestinations ? 0.9 : 0.3,
            }}
            eventHandlers={{ click: () => onSelect(district) }}
          >
            <Tooltip permanent direction="top" offset={[0, -8]} className="district-tooltip">
              {district.name}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
