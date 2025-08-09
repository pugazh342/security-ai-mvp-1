import { useEffect, useState } from 'react';

export default function ThreatAlerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = () => {
      fetch('http://localhost:5000/api/alerts')
        .then(r => r.json())
        .then(data => setAlerts(data));
    };
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded shadow">
      <h3 className="text-lg font-bold text-red-700">Active Threats</h3>
      {alerts.length === 0 ? (
        <p className="text-gray-500">No active threats</p>
      ) : (
        <ul className="text-sm mt-2 space-y-1">
          {alerts.slice(-5).map((a, i) => (
            <li key={i} className="text-red-600">⚠️ {a.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}