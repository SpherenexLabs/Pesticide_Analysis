

// import React, { useState, useEffect } from 'react';
// import './App.css';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import { AlertCircle, CheckCircle, Info } from 'lucide-react';

// export default function App() {
//   const [data, setData] = useState({
//     hr: 0,
//     spo2: 0,
//     bp: '',
//     angle: 0,
//     acc: 0,
//     temp: 0,
//     hum: 0
//   });
  
//   const [history, setHistory] = useState({
//     hr: [],
//     spo2: [],
//     angle: [],
//     acc: [],
//     temp: [],
//     hum: []
//   });

//   const [suggestions, setSuggestions] = useState([]);
//   const [firebase, setFirebase] = useState(null);
//   const [database, setDatabase] = useState(null);

//   // Health thresholds
//   const thresholds = {
//     hr: { min: 60, max: 100, name: 'Heart Rate' },
//     spo2: { min: 95, max: 100, name: 'SpO2' },
//     temp: { min: 36.1, max: 37.2, name: 'Temperature' },
//     acc: { min: 0, max: 2, name: 'Acceleration' }
//   };

//   // Random Forest-like decision tree for nutritional suggestions
//   const getNutritionalSuggestions = (currentData, historicalData) => {
//     const suggestions = [];
    
//     // Feature extraction for ML-like analysis
//     const features = extractFeatures(currentData, historicalData);
    
//     // Decision trees based on multiple features
//     if (features.hrLow) {
//       const severity = calculateSeverity(features.hrDeviation);
//       suggestions.push({
//         type: 'warning',
//         metric: 'Heart Rate',
//         value: currentData.hr,
//         message: `Heart rate is low (${currentData.hr} bpm)`,
//         recommendations: [
//           '🍫 Dark chocolate (70%+ cocoa) - Contains flavonoids',
//           '☕ Green tea - Natural caffeine boost',
//           '🥜 Almonds and walnuts - Rich in magnesium',
//           '🐟 Fatty fish (salmon, mackerel) - Omega-3 fatty acids',
//           '💧 Stay hydrated - Drink 8-10 glasses of water'
//         ],
//         severity: severity
//       });
//     }
    
//     if (features.hrHigh) {
//       const severity = calculateSeverity(features.hrDeviation);
//       suggestions.push({
//         type: 'alert',
//         metric: 'Heart Rate',
//         value: currentData.hr,
//         message: `Heart rate is elevated (${currentData.hr} bpm)`,
//         recommendations: [
//           '🥬 Leafy greens (spinach, kale) - High in potassium',
//           '🍌 Bananas - Natural potassium source',
//           '🫐 Blueberries - Antioxidants for heart health',
//           '🥑 Avocados - Healthy fats and potassium',
//           '🧘 Practice deep breathing and relaxation',
//           '💧 Reduce caffeine and stay hydrated'
//         ],
//         severity: severity
//       });
//     }

//     if (features.spo2Low) {
//       const severity = calculateSeverity(features.spo2Deviation);
//       suggestions.push({
//         type: 'alert',
//         metric: 'Oxygen Saturation',
//         value: currentData.spo2,
//         message: `SpO2 is below normal (${currentData.spo2}%)`,
//         recommendations: [
//           '🥩 Iron-rich foods (red meat, liver) - Boost hemoglobin',
//           '🥬 Spinach and broccoli - Iron and vitamin C',
//           '🍊 Citrus fruits - Vitamin C aids iron absorption',
//           '🫘 Lentils and beans - Plant-based iron',
//           '🌰 Pumpkin seeds - Rich in iron and zinc',
//           '💨 Practice deep breathing exercises',
//           '🚶 Gentle walking to improve circulation'
//         ],
//         severity: severity
//       });
//     }

//     if (features.tempLow) {
//       suggestions.push({
//         type: 'info',
//         metric: 'Body Temperature',
//         value: currentData.temp,
//         message: `Body temperature is low (${currentData.temp.toFixed(1)}°C)`,
//         recommendations: [
//           '🍲 Warm soups and broths - Increases core temperature',
//           '🫚 Ginger tea - Thermogenic properties',
//           '🌶️ Spicy foods - Boost metabolism',
//           '🥜 Nuts and seeds - Healthy fats for energy',
//           '🍯 Honey in warm water - Natural energy',
//           '🧥 Wear warm clothing and stay active'
//         ],
//         severity: 'low'
//       });
//     }

//     if (features.tempHigh) {
//       suggestions.push({
//         type: 'alert',
//         metric: 'Body Temperature',
//         value: currentData.temp,
//         message: `Body temperature is elevated (${currentData.temp.toFixed(1)}°C)`,
//         recommendations: [
//           '🥒 Cucumber and watermelon - Cooling and hydrating',
//           '🥥 Coconut water - Natural electrolytes',
//           '🍋 Lemon water - Hydration and vitamin C',
//           '🥗 Light salads - Easy to digest',
//           '🧊 Cold water frequently - Stay hydrated',
//           '😴 Rest in a cool environment'
//         ],
//         severity: 'medium'
//       });
//     }

//     if (features.accHigh) {
//       suggestions.push({
//         type: 'warning',
//         metric: 'Muscle Activity',
//         value: currentData.acc,
//         message: `High muscle activity detected (${currentData.acc.toFixed(2)}g)`,
//         recommendations: [
//           '🥛 Milk or yogurt - Calcium for muscle recovery',
//           '🍗 Lean protein (chicken, turkey) - Muscle repair',
//           '🍠 Sweet potatoes - Complex carbs and potassium',
//           '🥚 Eggs - Complete protein source',
//           '🍌 Bananas - Potassium prevents cramps',
//           '💧 Electrolyte drinks - Replenish minerals',
//           '😴 Adequate rest for recovery'
//         ],
//         severity: 'low'
//       });
//     }

//     // Combined analysis (Random Forest ensemble approach)
//     if (features.hrHigh && features.spo2Low) {
//       suggestions.push({
//         type: 'alert',
//         metric: 'Combined Alert',
//         value: 'Multiple',
//         message: 'Elevated heart rate with low oxygen - Cardiovascular concern',
//         recommendations: [
//           '🚨 Consider consulting a healthcare professional',
//           '🥬 Iron-rich diet with leafy greens',
//           '🐟 Omega-3 rich foods (fish, flaxseed)',
//           '🫐 Antioxidant-rich berries',
//           '💧 Stay well hydrated',
//           '😴 Ensure adequate rest'
//         ],
//         severity: 'high'
//       });
//     }

//     return suggestions;
//   };

//   // Feature extraction (ML preprocessing)
//   const extractFeatures = (currentData, historicalData) => {
//     const features = {
//       hrLow: currentData.hr < thresholds.hr.min,
//       hrHigh: currentData.hr > thresholds.hr.max,
//       hrDeviation: Math.abs(currentData.hr - ((thresholds.hr.min + thresholds.hr.max) / 2)),
      
//       spo2Low: currentData.spo2 < thresholds.spo2.min,
//       spo2Deviation: Math.abs(currentData.spo2 - thresholds.spo2.min),
      
//       tempLow: currentData.temp < thresholds.temp.min,
//       tempHigh: currentData.temp > thresholds.temp.max,
      
//       accHigh: currentData.acc > thresholds.acc.max,
      
//       // Trend analysis
//       hrTrend: calculateTrend(historicalData.hr),
//       spo2Trend: calculateTrend(historicalData.spo2),
//       tempTrend: calculateTrend(historicalData.temp)
//     };
    
//     return features;
//   };

//   const calculateTrend = (dataArray) => {
//     if (dataArray.length < 3) return 'stable';
//     const recent = dataArray.slice(-5).map(d => d.value);
//     const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
//     const first = recent[0];
//     const last = recent[recent.length - 1];
    
//     if (last > first * 1.05) return 'increasing';
//     if (last < first * 0.95) return 'decreasing';
//     return 'stable';
//   };

//   const calculateSeverity = (deviation) => {
//     if (deviation > 30) return 'high';
//     if (deviation > 15) return 'medium';
//     return 'low';
//   };

//   useEffect(() => {
//     const loadFirebase = async () => {
//       try {
//         const { initializeApp } = await import('firebase/app');
//         const { getDatabase, ref, onValue } = await import('firebase/database');

//         const firebaseConfig = {
//           apiKey: "AIzaSyCy_RLB37l8jmQBsKoWtC0AxobHa3bqyq0",
//           authDomain: "muscle-cramp-7deb2.firebaseapp.com",
//           databaseURL: "https://muscle-cramp-7deb2-default-rtdb.firebaseio.com",
//           projectId: "muscle-cramp-7deb2",
//           storageBucket: "muscle-cramp-7deb2.firebasestorage.app",
//           messagingSenderId: "964625131351",
//           appId: "1:964625131351:web:27134b42d0543a160d0012",
//           measurementId: "G-XQVMD305V1"
//         };

//         const app = initializeApp(firebaseConfig);
//         const db = getDatabase(app);
        
//         setFirebase(app);
//         setDatabase(db);

//         const dataRef = ref(db, 'EMG');
        
//         const unsubscribe = onValue(dataRef, (snapshot) => {
//           const firebaseData = snapshot.val();
//           if (firebaseData) {
//             const newData = {
//               hr: firebaseData['1_HR'] || 0,
//               spo2: firebaseData['2_SPO2'] || 0,
//               bp: firebaseData['3_BP'] || '0/0',
//               angle: parseFloat(firebaseData['4_Angle']) || 0,
//               acc: parseFloat(firebaseData['5_Acc']) || 0,
//               temp: parseFloat(firebaseData['6_TEMP']) || 0,
//               hum: firebaseData['7_HUM'] || 0
//             };
            
//             setData(newData);
            
//             const timestamp = new Date().toLocaleTimeString();
//             const newHistory = {
//               hr: [...history.hr.slice(-19), { time: timestamp, value: newData.hr }],
//               spo2: [...history.spo2.slice(-19), { time: timestamp, value: newData.spo2 }],
//               angle: [...history.angle.slice(-19), { time: timestamp, value: newData.angle }],
//               acc: [...history.acc.slice(-19), { time: timestamp, value: newData.acc }],
//               temp: [...history.temp.slice(-19), { time: timestamp, value: newData.temp }],
//               hum: [...history.hum.slice(-19), { time: timestamp, value: newData.hum }]
//             };
            
//             setHistory(newHistory);
            
//             // Generate ML-based suggestions
//             const newSuggestions = getNutritionalSuggestions(newData, newHistory);
//             setSuggestions(newSuggestions);
//           }
//         });

//         return () => unsubscribe();
//       } catch (error) {
//         console.error("Error loading Firebase:", error);
//       }
//     };

//     loadFirebase();
//   }, []);

//   const DataCard = ({ title, value, unit, icon, isAbnormal }) => (
//     <div className={`data-card ${isAbnormal ? 'abnormal' : ''}`}>
//       <div className="card-header">
//         <span className="card-icon">{icon}</span>
//         <h3>{title}</h3>
//       </div>
//       <div className="card-value">
//         {typeof value === 'number' ? value.toFixed(2) : value} <span className="unit">{unit}</span>
//       </div>
//       {isAbnormal && <div className="abnormal-indicator">⚠️</div>}
//     </div>
//   );

//   const GraphCard = ({ title, data, dataKey, color }) => (
//     <div className="graph-card">
//       <h3>{title}</h3>
//       <ResponsiveContainer width="100%" height={200}>
//         <LineChart data={data}>
//           <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
//           <XAxis dataKey="time" stroke="#666" fontSize={10} />
//           <YAxis stroke="#666" fontSize={12} />
//           <Tooltip />
//           <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} />
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );

//   const SuggestionCard = ({ suggestion }) => {
//     const iconMap = {
//       alert: <AlertCircle size={24} color="#ff6b6b" />,
//       warning: <AlertCircle size={24} color="#feca57" />,
//       info: <Info size={24} color="#54a0ff" />
//     };

//     const severityClass = {
//       high: 'severity-high',
//       medium: 'severity-medium',
//       low: 'severity-low'
//     };

//     return (
//       <div className={`suggestion-card ${suggestion.type} ${severityClass[suggestion.severity]}`}>
//         <div className="suggestion-header">
//           {iconMap[suggestion.type]}
//           <div>
//             <h4>{suggestion.metric}</h4>
//             <p className="suggestion-message">{suggestion.message}</p>
//           </div>
//         </div>
//         <div className="recommendations">
//           <h5>🥗 Nutritional Recommendations:</h5>
//           <ul>
//             {suggestion.recommendations.map((rec, idx) => (
//               <li key={idx}>{rec}</li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="app">
//       <header className="header">
//         <h1>🏥 EMG Monitoring Dashboard</h1>
//         <p>Real-time Health Monitoring with AI-Powered Nutritional Guidance</p>
//       </header>

//       {suggestions.length > 0 && (
//         <section className="suggestions-section">
//           <h2>🤖 AI Health Insights & Nutritional Suggestions</h2>
//           <div className="suggestions-grid">
//             {suggestions.map((suggestion, idx) => (
//               <SuggestionCard key={idx} suggestion={suggestion} />
//             ))}
//           </div>
//         </section>
//       )}

//       <section className="data-section">
//         <h2>📊 Current Readings</h2>
//         <div className="cards-grid">
//           <DataCard 
//             title="Heart Rate" 
//             value={data.hr} 
//             unit="bpm" 
//             icon="❤️" 
//             isAbnormal={data.hr < thresholds.hr.min || data.hr > thresholds.hr.max}
//           />
//           <DataCard 
//             title="SpO2" 
//             value={data.spo2} 
//             unit="%" 
//             icon="🫁" 
//             isAbnormal={data.spo2 < thresholds.spo2.min}
//           />
//           <DataCard title="Blood Pressure" value={data.bp} unit="mmHg" icon="🩸" />
//           <DataCard title="Angle" value={data.angle} unit="°" icon="📐" />
//           <DataCard 
//             title="Acceleration" 
//             value={data.acc} 
//             unit="g" 
//             icon="⚡" 
//             isAbnormal={data.acc > thresholds.acc.max}
//           />
//           <DataCard 
//             title="Temperature" 
//             value={data.temp} 
//             unit="°C" 
//             icon="🌡️" 
//             isAbnormal={data.temp < thresholds.temp.min || data.temp > thresholds.temp.max}
//           />
//           <DataCard title="Humidity" value={data.hum} unit="%" icon="💧" />
//         </div>
//       </section>

//       <section className="graphs-section">
//         <h2>📈 Trends & Analytics</h2>
//         <div className="graphs-grid">
//           <GraphCard title="Heart Rate Trend" data={history.hr} dataKey="value" color="#ff6b6b" />
//           <GraphCard title="SpO2 Trend" data={history.spo2} dataKey="value" color="#4ecdc4" />
//           <GraphCard title="Angle Trend" data={history.angle} dataKey="value" color="#95e1d3" />
//           <GraphCard title="Acceleration Trend" data={history.acc} dataKey="value" color="#feca57" />
//           <GraphCard title="Temperature Trend" data={history.temp} dataKey="value" color="#ff9ff3" />
//           <GraphCard title="Humidity Trend" data={history.hum} dataKey="value" color="#54a0ff" />
//         </div>
//       </section>
//     </div>
//   );
// }



import React from 'react'
import './Components/Pesticide'
import Pesticide from './Components/Pesticide'

function App() {
  return (
    <Pesticide/>
  )
}

export default App