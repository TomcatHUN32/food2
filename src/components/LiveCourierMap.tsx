// Élő futár térkép — admin GPS panel
// Bal: LiveMarkerMap (folyamatos pozíció, csak a marker mozog)
// Jobb: OSM iframe (statikus célcím)
// courierPositions: minden bejelentkezett futár GPS pozíciója, rendelés státusztól FÜGGETLEN
import type { Order } from '@/types';
import { MapPin, Navigation, Truck } from 'lucide-react';
import LiveMarkerMap from '@/components/LiveMarkerMap';

const COLORS = ['#ff6600', '#3b82f6', '#a855f7', '#10b981', '#f59e0b'];

function osmEmbed(lat: number, lng: number, zoom = 0.012): string {
  return `https://www.openstreetmap.org/export/embed.html?bbox=${lng - zoom},${lat - zoom},${lng + zoom},${lat + zoom}&layer=mapnik&marker=${lat},${lng}`;
}

interface CourierPositionEntry {
  lat: number;
  lng: number;
  updated_at: string;
  courierName: string;
  orderId?: string;
}

interface Props {
  orders: Order[];
  courierPositions?: Record<string, CourierPositionEntry>;
}

// ── Egy futár kártya: csak pozíció (nincs aktív rendelés) ─────────────────────
function StandaloneCourierCard({
  courierId, entry, idx,
}: {
  courierId: string;
  entry: CourierPositionEntry;
  idx: number;
}) {
  const color = COLORS[idx % COLORS.length];
  const updatedAt = new Date(entry.updated_at).toLocaleTimeString('hu-HU');

  return (
    <div className="rounded-xl border border-[#ff6600]/20 bg-[#0d0d0d] overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[#ff6600]/10">
        <span
          className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white shrink-0"
          style={{ background: color }}
        >
          🛵
        </span>
        <span className="text-white text-sm font-semibold">{entry.courierName}</span>
        <span className="ml-auto flex items-center gap-1 text-xs text-green-400 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
          GPS aktív — {updatedAt}
        </span>
      </div>
      <div className="p-1 text-xs text-muted-foreground px-3 pb-0 pt-1">
        Nincs aktív kiszállítás — szabad futár
      </div>
      <div className="h-44 overflow-hidden bg-[#111] m-3 rounded-lg">
        <LiveMarkerMap
          lat={entry.lat}
          lng={entry.lng}
          color={color}
          label={`🛵 ${entry.courierName}`}
          heightPx={176}
        />
      </div>
    </div>
  );
}

// ── Aktív kiszállítás kártya (rendelés + futár pozíció) ───────────────────────
function CourierCard({
  order, idx, courierPos,
}: {
  order: Order;
  idx: number;
  courierPos?: CourierPositionEntry | null;
}) {
  const color = COLORS[idx % COLORS.length];

  // Futár pozíció: élő courierPositions state VAGY order.courier_location fallback
  const cLat = courierPos?.lat ?? order.courier_location?.lat;
  const cLng = courierPos?.lng ?? order.courier_location?.lng;
  const hasCourier = cLat != null && cLng != null;

  const dLat = order.coords?.lat;
  const dLng = order.coords?.lng;
  const hasDest = dLat != null && dLng != null;

  const updatedAt = courierPos?.updated_at ?? order.courier_location?.updated_at;
  const updatedAtStr = updatedAt ? new Date(updatedAt).toLocaleTimeString('hu-HU') : null;

  const googleNav = order.address
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(order.address)}`
    : hasDest ? `https://www.google.com/maps/dir/?api=1&destination=${dLat},${dLng}` : null;

  return (
    <div className="rounded-xl border border-[#ff6600]/20 bg-[#0d0d0d] overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[#ff6600]/10">
        <span
          className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white shrink-0"
          style={{ background: color }}
        >
          {idx + 1}
        </span>
        <span className="text-white text-sm font-semibold">Rendelés #{order._id.slice(-4)}</span>
        {hasCourier ? (
          <span className="ml-auto flex items-center gap-1 text-xs text-green-400 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
            GPS aktív{updatedAtStr ? ` — ${updatedAtStr}` : ''}
          </span>
        ) : (
          <span className="ml-auto text-xs text-yellow-500 shrink-0">GPS nincs</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-0 divide-x divide-[#ff6600]/10">
        {/* Bal: futár helyzete */}
        <div>
          <div className="px-2 py-1.5 flex items-center gap-1 bg-[#ff6600]/5 border-b border-[#ff6600]/10">
            <Truck className="w-3 h-3 text-[#ff6600]" />
            <span className="text-xs text-[#ff6600] font-semibold">Futár helyzete</span>
          </div>
          <div className="h-44 overflow-hidden bg-[#111]">
            {hasCourier ? (
              <LiveMarkerMap
                lat={cLat!}
                lng={cLng!}
                color={color}
                label="🛵 Futár"
                heightPx={176}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <Truck className="w-6 h-6 opacity-30" />
                <p className="text-xs">Nincs GPS adat</p>
              </div>
            )}
          </div>
        </div>

        {/* Jobb: célcím */}
        <div>
          <div className="px-2 py-1.5 flex items-center gap-1 bg-green-500/5 border-b border-green-500/10">
            <MapPin className="w-3 h-3 text-green-400" />
            <span className="text-xs text-green-400 font-semibold truncate">
              {order.address || 'Célcím'}
            </span>
          </div>
          <div className="h-44 overflow-hidden relative">
            {hasDest ? (
              <>
                <iframe
                  title={`célcím-${order._id}`}
                  src={osmEmbed(dLat!, dLng!)}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
                <div className="absolute bottom-1.5 left-1.5 bg-black/75 text-green-400 text-xs px-1.5 py-0.5 rounded pointer-events-none font-semibold">
                  📍 Cél
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="w-6 h-6 opacity-30" />
                <p className="text-xs">Nincs koordináta</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {googleNav && (
        <div className="px-3 py-2 border-t border-[#ff6600]/10">
          <a href={googleNav} target="_blank" rel="noopener noreferrer">
            <button className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#4285F4]/15 hover:bg-[#4285F4]/30 border border-[#4285F4]/40 text-[#4285F4] text-xs font-semibold transition-all">
              <Navigation className="w-3 h-3" /> Google Maps navigáció
            </button>
          </a>
        </div>
      )}
    </div>
  );
}

export default function LiveCourierMap({ orders, courierPositions = {} }: Props) {
  const activeOrders = orders.filter((o) => o.status === 'delivering');

  // Futárok akik GPS-t adnak, de nincs aktív delivering rendelésük (pl. épp kiszállított)
  const activeOrderCourierIds = new Set(
    activeOrders
      .map((o) => ((o.courier_id as any)?._id ?? o.courier_id as string))
      .filter(Boolean)
  );
  const standaloneCouriers = Object.entries(courierPositions).filter(
    ([courierId]) => !activeOrderCourierIds.has(courierId)
  );

  const hasAnything = activeOrders.length > 0 || standaloneCouriers.length > 0;

  if (!hasAnything) {
    return (
      <div className="flex flex-col items-center justify-center bg-[#0d0d0d] rounded-xl border border-[#ff6600]/20 text-center gap-3 py-16">
        <span className="text-4xl">🛵</span>
        <p className="text-muted-foreground text-sm">Nincs bejelentkezett futár GPS adattal</p>
        <p className="text-muted-foreground text-xs">A futár GPS elindítása után jelenik meg itt</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Aktív kiszállítások */}
      {activeOrders.map((order, idx) => {
        const courierId = ((order.courier_id as any)?._id ?? order.courier_id as string);
        const pos = courierId ? courierPositions[courierId] : undefined;
        return <CourierCard key={order._id} order={order} idx={idx} courierPos={pos} />;
      })}
      {/* Szabad futárok (GPS aktív, nincs aktív kiszállítás) */}
      {standaloneCouriers.map(([courierId, entry], idx) => (
        <StandaloneCourierCard
          key={courierId}
          courierId={courierId}
          entry={entry}
          idx={activeOrders.length + idx}
        />
      ))}
    </div>
  );
}
