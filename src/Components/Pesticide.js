import React, { useState, useEffect } from 'react';
import database from '../firebase'; // ensure firebase.js is at the correct path
import './Pesticide.css';

const initialData = {
  Clear: 818,
  F1_415: 393,
  F2_445: 2000,
  F3_480: 1572,
  F4_515: 2717,
  F5_555: 3372,
  F6_590: 3820,
  F7_630: 292,
  F8_680: 241,
  Gas: 0,
  NIR: 285,
  pH: 4.32338
};

const Pesticide = () => {
  const [pesticideData, setPesticideData] = useState(initialData);

  useEffect(() => {
    const ref = database.ref('11_Pesticide');
    const listener = ref.on('value', (snapshot) => {
      const data = snapshot.val();
      if (data) setPesticideData(data);
    });
    return () => ref.off('value', listener);
  }, []);

  // Determine pesticide type based on pH
  const getPesticideType = (pH) => {
    if (pH >= 5.5 && pH <= 7) {
      return {
        type: 'Organic (Natural)',
        range: '5.5 - 7.0',
        remarks: 'Stable near neutral pH; too acidic/alkaline can degrade bioactive compounds like neem or pyrethrin.',
        status: 'optimal'
      };
    } else if (pH >= 7 && pH <= 9.0) {
      return {
        type: 'Inorganic (Synthetic/Mineral)',
        range: '7.0 - 9.0',
        remarks: 'Often alkaline or slightly basic (metal salts, phosphate-based compounds).',
        status: 'optimal'
      };
    } else if (pH < 5.5) {
      return {
        type: 'Organic (Natural)',
        range: '5.5 - 7.0',
        remarks: 'WARNING: pH too acidic! May degrade bioactive compounds.',
        status: 'warning'
      };
    } else {
      return {
        type: 'Inorganic (Synthetic/Mineral)',
        range: '7.0 - 9.0',
        remarks: 'WARNING: pH too alkaline! May affect pesticide stability.',
        status: 'warning'
      };
    }
  };

  const pesticideType = getPesticideType(pesticideData.pH);

  // Spectrum data with wavelengths and colors
  const spectrumData = [
    { key: 'F1_415', wavelength: 415, color: '#8B00FF', label: 'F1', value: pesticideData.F1_415 },
    { key: 'F2_445', wavelength: 445, color: '#0080FF', label: 'F2', value: pesticideData.F2_445 },
    { key: 'F3_480', wavelength: 480, color: '#00BFFF', label: 'F3', value: pesticideData.F3_480 },
    { key: 'F4_515', wavelength: 515, color: '#00FF00', label: 'F4', value: pesticideData.F4_515 },
    { key: 'F5_555', wavelength: 555, color: '#ADFF2F', label: 'F5', value: pesticideData.F5_555 },
    { key: 'F6_590', wavelength: 590, color: '#FFD700', label: 'F6', value: pesticideData.F6_590 },
    { key: 'F7_630', wavelength: 630, color: '#FF6347', label: 'F7', value: pesticideData.F7_630 },
    { key: 'F8_680', wavelength: 680, color: '#FF0000', label: 'F8', value: pesticideData.F8_680 }
  ];

  const maxValue = Math.max(...spectrumData.map(d => d.value));

  return (
    <div className="pesticide-container">
      <header className="header">
        <h1>Pesticide Analysis Dashboard</h1>
        <p>Real-time monitoring and spectral analysis</p>
      </header>

      <div className="cards-container">
        {/* pH Card */}
        <div className="card ph-card">
          <div className="card-header">
            <h3>pH Level</h3>
            <span className={`status-badge ${pesticideType.status}`}>
              {pesticideType.status === 'optimal' ? '✓ Optimal' : '⚠ Warning'}
            </span>
          </div>
          <div className="ph-value">{pesticideData.pH.toFixed(2)}</div>
          <div className="ph-scale">
            <div className="ph-scale-bar">
              <div 
                className="ph-indicator" 
                style={{ left: `${(pesticideData.pH / 14) * 100}%` }}
              ></div>
            </div>
            <div className="ph-labels">
              <span>0</span>
              <span>7</span>
              <span>14</span>
            </div>
          </div>
        </div>

        {/* Pesticide Type Card */}
        <div className="card type-card">
          <div className="card-header">
            <h3>Pesticide Type</h3>
          </div>
          <div className="type-info">
            <div className="type-name">{pesticideType.type}</div>
            <div className="type-range">
              <strong>Typical pH Range:</strong> {pesticideType.range}
            </div>
            <div className="type-remarks">
              <strong>Remarks:</strong> {pesticideType.remarks}
            </div>
          </div>
        </div>

        {/* Spectral Analysis Card */}
        <div className="card spectrum-card">
          <div className="card-header">
            <h3>Spectral Analysis (F1-F8)</h3>
            <span className="subtitle">Absorption Spectrum</span>
          </div>
          <div className="spectrum-visual">
            <div className="spectrum-gradient"></div>
            {spectrumData.map((item, index) => (
              <div 
                key={item.key}
                className="spectrum-marker"
                style={{ left: `${(index / (spectrumData.length - 1)) * 100}%` }}
              >
                <div 
                  className="marker-line"
                  style={{ 
                    height: `${(item.value / maxValue) * 100}%`,
                    backgroundColor: item.color
                  }}
                ></div>
              </div>
            ))}
          </div>
          <div className="wavelength-labels">
            {spectrumData.map(item => (
              <div key={item.key} className="wavelength-label">
                <span className="wavelength">{item.wavelength}nm</span>
              </div>
            ))}
          </div>
          <div className="spectrum-bars">
            {spectrumData.map(item => (
              <div key={item.key} className="spectrum-item">
                <div className="spectrum-bar-container">
                  <div 
                    className="spectrum-bar"
                    style={{ 
                      height: `${(item.value / maxValue) * 100}%`,
                      backgroundColor: item.color
                    }}
                  >
                    <span className="bar-value">{item.value}</span>
                  </div>
                </div>
                <div className="spectrum-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Sensors Card */}
        <div className="card sensors-card">
          <div className="card-header">
            <h3>Additional Sensors</h3>
          </div>
          <div className="sensors-grid">
            <div className="sensor-item">
              <div className="sensor-label">Clear</div>
              <div className="sensor-value">{pesticideData.Clear}</div>
            </div>
            <div className="sensor-item">
              <div className="sensor-label">Gas</div>
              <div className="sensor-value">{pesticideData.Gas}</div>
            </div>
            <div className="sensor-item">
              <div className="sensor-label">NIR</div>
              <div className="sensor-value">{pesticideData.NIR}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pesticide;
