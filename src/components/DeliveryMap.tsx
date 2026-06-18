// Szállítási útvonal térkép: étterem → vevő (iframe alapú, nincs Leaflet fekete kép)

// Étterem koordinátái (Szuhogy, József Attila út 76.)
const RESTAURANT_LAT = 48.3839;
const RESTAURANT_LNG = 20.6738;

interface DeliveryMapProps {
  customerLat: number;
  customerLng: number;
  distanceKm?: number | null;
}

export default function DeliveryMap({ customerLat, customerLng, distanceKm }: DeliveryMapProps) {
  // Bounding box: mindkét pontot tartalmazza + padding
  const minLat = Math.min(RESTAURANT_LAT, customerLat) - 0.01;
  const maxLat = Math.max(RESTAURANT_LAT, customerLat) + 0.01;
  const minLng = Math.min(RESTAURANT_LNG, customerLng) - 0.015;
  const maxLng = Math.max(RESTAURANT_LNG, customerLng) + 0.015;

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${minLng},${minLat},${maxLng},${maxLat}&layer=mapnik&marker=${customerLat},${customerLng}`;

  return (
    <div className="space-y-2">
      <div
        className="rounded-lg overflow-hidden border border-[#ff6600]/20 relative"
        style={{ height: 200 }}
      >
        <iframe
          title="Szállítási térkép"
          src={mapUrl}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
        />
        <div className="absolute bottom-2 left-2 bg-black/75 text-white text-xs px-2 py-1 rounded pointer-events-none">
          📍 Szállítási cím
        </div>
      </div>
      {distanceKm != null && (
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <span className="inline-block w-3 h-0.5 bg-[#ff6600] rounded" />
          Légvonalbeli távolság: <strong className="text-white ml-0.5">{distanceKm} km</strong>
        </p>
      )}
    </div>
  );
}
