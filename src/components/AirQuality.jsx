import React, { useState } from 'react';
import Modal from './Modal';

const AirQuality = ({ aqiData }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (!aqiData) return null;

    const getAQILabel = (aqi) => {
        switch (aqi) {
            case 1: return { label: 'Good', color: '#4caf50', advice: 'Air quality is considered satisfactory, and air pollution poses little or no risk.' };
            case 2: return { label: 'Fair', color: '#8bc34a', advice: 'Air quality is acceptable; however, for some pollutants there may be a moderate health concern for a very small number of people who are unusually sensitive to air pollution.' };
            case 3: return { label: 'Moderate', color: '#ffc107', advice: 'Members of sensitive groups may experience health effects. The general public is not likely to be affected.' };
            case 4: return { label: 'Poor', color: '#ff9800', advice: 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.' };
            case 5: return { label: 'Very Poor', color: '#f44336', advice: 'Health warnings of emergency conditions. The entire population is more likely to be affected.' };
            default: return { label: 'Unknown', color: '#9e9e9e', advice: 'No data available.' };
        }
    };

    const { label, color, advice } = getAQILabel(aqiData.list[0].main.aqi);
    const components = aqiData.list[0].components;

    return (
        <>
            <div
                className="aqi-card clickable-card"
                style={{ backgroundColor: color }}
                onClick={() => setIsModalOpen(true)}
                title="Click for details"
            >
                <h3>Air Quality Index</h3>
                <p className="aqi-value">AQI: {aqiData.list[0].main.aqi}</p>
                <p className="aqi-label">{label}</p>
                <div className="pollutants">
                    <p>PM2.5: {components.pm2_5}</p>
                    <p>PM10: {components.pm10}</p>
                </div>
                <p className="click-hint">(Click for details)</p>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Air Quality Details"
            >
                <div className="aqi-details">
                    <div className="aqi-status" style={{ color: color }}>
                        <h3>Status: {label}</h3>
                        <p>{advice}</p>
                    </div>

                    <h4>Pollutants (μg/m³)</h4>
                    <div className="pollutant-grid">
                        <div className="pollutant-item">
                            <span>CO</span>
                            <span>{components.co}</span>
                        </div>
                        <div className="pollutant-item">
                            <span>NO</span>
                            <span>{components.no}</span>
                        </div>
                        <div className="pollutant-item">
                            <span>NO₂</span>
                            <span>{components.no2}</span>
                        </div>
                        <div className="pollutant-item">
                            <span>O₃</span>
                            <span>{components.o3}</span>
                        </div>
                        <div className="pollutant-item">
                            <span>SO₂</span>
                            <span>{components.so2}</span>
                        </div>
                        <div className="pollutant-item">
                            <span>PM2.5</span>
                            <span>{components.pm2_5}</span>
                        </div>
                        <div className="pollutant-item">
                            <span>PM10</span>
                            <span>{components.pm10}</span>
                        </div>
                        <div className="pollutant-item">
                            <span>NH₃</span>
                            <span>{components.nh3}</span>
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default AirQuality;
