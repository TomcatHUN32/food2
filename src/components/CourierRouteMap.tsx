import { MapPin, Navigation } from 'lucide-react';

interface Props {
  destLat?: number | null;
  destLng?: number | null;
  destAddress?: string;
  courierLat?: number | null;
  courierLng?: number | null;
  heightPx?: number;
}

export default function CourierRouteMap({ destLat, destLng, destAddress, heightPx = 224 }: Props) {
  const hasDest = destLat != null && destLng != null;

  if (!hasDest) {
    return (
      <div
        className="rounded-lg border border-[#ff6600]/20 bg-[#0f0f0f] flex items-center justify-center text-muted-foreground text-sm"
        style={{ height: heightPx }}
      >
        <div className="text-center space-y-1">
          <MapPin className="w-6 h-6 mx-auto text-[#ff6600]/40" />
          <p className="text-xs">Nincs cím koordináta</p>
        </div>
      </div>
    );
  }

  // OpenStreetMap embed: 0.02 fok körzetben, célpont jelöléssel
  const delta = 0.015;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${destLng - delta},${destLat - delta},${destLng + delta},${destLat + delta}&layer=mapnik&marker=${destLat},${destLng}`;
  // Google Maps: szöveges cím elsődleges, koordináta fallback
  const googleUrl = destAddress
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destAddress)}`
    : `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLng}`;
  const osmUrl = `https://www.openstreetmap.org/directions?to=${destLat},${destLng}`;

  return (
    <div className="space-y-2">
      {destAddress && (
        <p className="text-muted-foreground text-xs flex items-center gap-1">
          <MapPin className="w-3 h-3 text-[#ff6600] shrink-0" />
          {destAddress}
        </p>
      )}

      {/* Térkép iframe — mindig megjelenik, nincs fekete kép */}
      <div
        className="rounded-lg overflow-hidden border border-[#ff6600]/20 relative"
        style={{ height: heightPx }}
      >
        <iframe
          title="Kiszállítási térkép"
          src={mapUrl}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
        />
        <div className="absolute bottom-2 left-2 bg-black/75 text-white text-xs px-2 py-1 rounded pointer-events-none">
          📍 Kiszállítási cím
        </div>
      </div>

      {/* Navigáció gombok */}
      <div className="flex gap-2">
        <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
          <button className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#4285F4]/20 hover:bg-[#4285F4]/35 border border-[#4285F4]/40 text-[#4285F4] text-xs font-semibold transition-all">
            <Navigation className="w-3.5 h-3.5" /> Google Maps
          </button>
        </a>
        <a href={osmUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
          <button className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#ff6600]/10 hover:bg-[#ff6600]/20 border border-[#ff6600]/30 text-[#ff6600] text-xs font-semibold transition-all">
            <MapPin className="w-3.5 h-3.5" /> OSM Útvonal
          </button>
        </a>
      </div>
    </div>
  );
}

