import { useEffect, useState } from 'react';

export default function LogStream() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = () => {
      fetch('http://localhost:5000/api/logs')
        .then(r => r.json())
        .then(data => setLogs(data.slice(-10).reverse()));
    };
    fetchLogs();
    const interval = setInterval(fetchLogs, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow">
      <h3 className="text-lg font-bold mb-2">Live Log Stream</h3>
      <div className="space-y-1 text-sm">
        {logs.map((log, i) => (
          <div key={i} className="border-b pb-1">
            <span className="text-blue-600">{log.time}</span> {log.message}
          </div>
        ))}
      </div>
    </div>
  );
}