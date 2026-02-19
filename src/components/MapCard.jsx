import React from 'react';

const MapCard = ({ lat, lon }) => {
    if (!lat || !lon) return null;

    const mapUrl = `https://maps.google.com/maps?q=${lat},${lon}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

    return (
        <div className="map-card">
            <h3>Location Map</h3>
            <div className="map-container">
                <iframe
                    title="City Map"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight="0"
                    marginWidth="0"
                    src={mapUrl}
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    );
};

export default MapCard;
