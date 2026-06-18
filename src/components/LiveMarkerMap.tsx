// Folyamatos GPS követés — plain Leaflet (nem react-leaflet!)
// marker.setLatLng() → nincs villogó iframe-újratöltés
import { useEffect, useRef } from 'react';
import L from 'leaflet';

interface LiveMarkerMapProps {
  lat: number;
  lng: number;
  /** Marker körének színe, pl. '#ff6600' */
  color?: string;
  /** Tooltip szöveg */
  label?: string;
  heightPx?: number;
}

export default function LiveMarkerMap({
  lat,
  lng,
  color = '#ff6600',
  label = '🛵 Futár',
  heightPx = 176,
}: LiveMarkerMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  // ── Inicializálás (egyszer, mountkor) ──────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current) return;
    // React StrictMode kettős mount kezelése
    if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; }

    const map = L.map(containerRef.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: true,
      attributionControl: false,
    });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    const icon = L.divIcon({
      className: '',
      html: `<div style="
        background:${color};width:18px;height:18px;border-radius:50%;
        border:3px solid white;
        box-shadow:0 0 0 4px ${color}55, 0 0 14px ${color}88;
        animation: pulse-ring 1.4s ease infinite;
      "></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });

    const marker = L.marker([lat, lng], { icon }).addTo(map);
    marker.bindTooltip(label, { permanent: false, direction: 'top', className: 'leaflet-tracker-tip' });
    markerRef.current = marker;

    map.setView([lat, lng], 15);

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Pozíció frissítés — csak a marker mozog, a térkép NEM ugrik ───────────
  useEffect(() => {
    if (!mapRef.current || !markerRef.current) return;
    const newPos = L.latLng(lat, lng);
    // Marker simán mozog — a map view érintetlen marad
    markerRef.current.setLatLng(newPos);
    // Csak akkor követ, ha a futár kimegy a látható területről
    if (!mapRef.current.getBounds().contains(newPos)) {
      mapRef.current.panTo(newPos, { animate: true, duration: 0.8 });
    }
  }, [lat, lng]);

  return (
    <div
      ref={containerRef}
      style={{ height: heightPx, width: '100%' }}
      className="relative"
    />
  );
}
