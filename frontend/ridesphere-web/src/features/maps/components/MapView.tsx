import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";

const locationIcon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function FlyToLocation({
  position,
}: {
  position: [number, number];
}) {
  const map = useMap();

  map.flyTo(position, 15);

  return null;
}

export default function MapView() {
  const [location, setLocation] = useState<
    [number, number] | null
  >(null);

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation([
          position.coords.latitude,
          position.coords.longitude,
        ]);
      },
      (error) => {
        console.error(error);
        alert("Unable to get location");
      }
    );
  };

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={13}
        style={{
          height: "100%",
          width: "100%",
        }}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {location && (
          <>
            <FlyToLocation position={location} />

            <Marker
              position={location}
              icon={locationIcon}
            >
              <Popup>
                You are here
              </Popup>
            </Marker>
          </>
        )}
      </MapContainer>

      <button
        onClick={getCurrentLocation}
        className="
          absolute
          bottom-5
          right-5
          z-[1000]
          bg-sky-500
          text-white
          px-4
          py-3
          rounded-full
          shadow-lg
          hover:bg-sky-600
        "
      >
        📍 Locate Me
      </button>
    </div>
  );
}