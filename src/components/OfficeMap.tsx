import { useState } from 'react';
import { ArrowUpRight, Navigation } from 'lucide-react';

const directionsUrl = 'https://maps.app.goo.gl/ht2mvcdcWQgBKcxr8';
const mapUrl = 'https://maps.google.com/maps?q=12.99295%2C80.187688&z=16&output=embed';

export function OfficeMap() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return <div className="office-map-card reveal-on-scroll">
    <div className="office-map-frame">
      {!loaded && !failed && <div className="office-map-loading"><span className="map-loader" />Loading Google Maps…</div>}
      {!failed ? <iframe
        title="Zenith Logistics office location on Google Maps"
        src={mapUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      /> : <div className="office-map-fallback"><b>Google Maps could not load</b><span>Open the exact office location in Google Maps.</span><a href={directionsUrl} target="_blank" rel="noopener noreferrer">Open Google Maps <ArrowUpRight size={14} /></a></div>}
    </div>
    <a className="office-directions" href={directionsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={15} />Get Directions<ArrowUpRight size={15} /></a>
  </div>;
}
