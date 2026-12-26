'use client';

import { useState } from 'react';

export function VenueMap({
  address,
  name,
  embedUrl,
  mapLink,
}: {
  address: string;
  name?: string;
  embedUrl?: string;
  mapLink?: string;
  searchOnly?: boolean;
}) {
  const label = name || address;
  const [opened, setOpened] = useState(false);
  const query = encodeURIComponent(address);
  const iframeSrc = embedUrl || `https://maps.google.com/maps?q=${query}&output=embed`;
  const externalUrl = mapLink || `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <div className="venue-map">
      <div className="venue-map-frame">
        {opened ? (
          <iframe
            title={`${label} 위치 지도`}
            src={iframeSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setOpened(true)} className="map-trigger">
            <span className="map-pin" aria-hidden="true">
              ◎
            </span>
            <strong>지도 펼치기</strong>
            <small>버튼을 누르면 {label} Google 지도를 불러옵니다</small>
          </button>
        )}
      </div>
      <div className="map-actions">
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pill"
        >
          Google 지도 앱에서 크게 보기 ↗
        </a>
      </div>
    </div>
  );
}
