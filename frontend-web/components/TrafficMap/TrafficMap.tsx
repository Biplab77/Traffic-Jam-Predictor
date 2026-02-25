'use client';

import { useEffect, useRef } from 'react';

// Kathmandu major congestion routes with coordinates
const KATHMANDU_ROUTES = [
  {
    name: 'Koteshwor – Tinkune',
    path: [[27.6851, 85.3477], [27.6880, 85.3400], [27.6902, 85.3325]] as [number, number][],
    congestion: 0.85,
    district: 'Kathmandu',
  },
  {
    name: 'Kalanki – Balkhu',
    path: [[27.6935, 85.2790], [27.6860, 85.2880], [27.6783, 85.2977]] as [number, number][],
    congestion: 0.45,
    district: 'Kathmandu',
  },
  {
    name: 'Ratnapark – New Baneshwor',
    path: [[27.7041, 85.3145], [27.7020, 85.3250], [27.6990, 85.3350]] as [number, number][],
    congestion: 0.65,
    district: 'Kathmandu',
  },
  {
    name: 'Lagankhel – Sanepa',
    path: [[27.6664, 85.3163], [27.6720, 85.3100], [27.6768, 85.3050]] as [number, number][],
    congestion: 0.35,
    district: 'Lalitpur',
  },
  {
    name: 'Chabahil – Baudha',
    path: [[27.7149, 85.3400], [27.7180, 85.3550], [27.7215, 85.3620]] as [number, number][],
    congestion: 0.70,
    district: 'Kathmandu',
  },
  {
    name: 'Sukedhara – Bansbari',
    path: [[27.7350, 85.3350], [27.7390, 85.3300], [27.7420, 85.3280]] as [number, number][],
    congestion: 0.25,
    district: 'Kathmandu',
  },
];

function getColor(score: number) {
  if (score < 0.3) return '#16a34a';
  if (score < 0.6) return '#d97706';
  if (score < 0.8) return '#dc2626';
  return '#7c3aed';
}

function getLabel(score: number) {
  if (score < 0.3) return 'Low';
  if (score < 0.6) return 'Moderate';
  if (score < 0.8) return 'High';
  return 'Severe';
}

export default function TrafficMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // Dynamically import Leaflet (client-side only)
    async function initMap() {
      const L = (await import('leaflet')).default;

      if (!mapRef.current || mapInstanceRef.current) return;

      const map = L.map(mapRef.current, {
        center: [27.7172, 85.324],
        zoom: 13,
        zoomControl: true,
        attributionControl: true,
      });

      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      // Draw routes
      KATHMANDU_ROUTES.forEach((route) => {
        const color = getColor(route.congestion);
        const label = getLabel(route.congestion);

        L.polyline(route.path, {
          color,
          weight: 6,
          opacity: 0.85,
          lineCap: 'round',
          lineJoin: 'round',
        })
          .addTo(map)
          .bindPopup(
            `
            <div style="font-family: sans-serif; min-width: 160px;">
              <p style="font-weight: 700; font-size: 13px; margin: 0 0 6px 0;">${route.name}</p>
              <p style="font-size: 11px; color: #6b7280; margin: 0 0 8px 0;">${route.district}</p>
              <div style="display:flex; align-items:center; gap:6px;">
                <span style="width:10px; height:10px; border-radius:50%; background:${color}; display:inline-block;"></span>
                <span style="font-size:12px; font-weight:600; color:${color};">${label}</span>
                <span style="font-size:11px; color:#6b7280;">${Math.round(route.congestion * 100)}%</span>
              </div>
            </div>
          `,
            { maxWidth: 220 }
          );
      });

      // Add legend control
      const legend = new (L.Control.extend({
        options: { position: 'bottomright' },
        onAdd: function () {
          const div = L.DomUtil.create('div', '');
          div.innerHTML = `
            <div style="background:white; padding:10px 14px; border-radius:12px;
              box-shadow:0 2px 12px rgba(0,0,0,0.15); font-family:sans-serif;">
              <p style="font-weight:700; font-size:11px; margin:0 0 8px 0; color:#374151;">
                TRAFFIC LEVEL
              </p>
              ${[
                ['#16a34a', 'Low', '< 30%'],
                ['#d97706', 'Moderate', '30–60%'],
                ['#dc2626', 'High', '60–80%'],
                ['#7c3aed', 'Severe', '> 80%'],
              ]
                .map(
                  ([color, label, range]) => `
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                  <span style="width:28px;height:4px;border-radius:2px;background:${color};display:inline-block;"></span>
                  <span style="font-size:11px;color:#374151;font-weight:600;">${label}</span>
                  <span style="font-size:10px;color:#9ca3af;">${range}</span>
                </div>
              `
                )
                .join('')}
            </div>
          `;
          return div;
        },
      }))();
      legend.addTo(map);
    }

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
      {/* Map header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white text-sm font-semibold">🗺 Kathmandu Valley Traffic</span>
        </div>
        <span className="text-gray-400 text-xs">Live route prediction</span>
      </div>

      {/* Leaflet map */}
      <div ref={mapRef} style={{ height: '420px', width: '100%' }} />
    </div>
  );
}