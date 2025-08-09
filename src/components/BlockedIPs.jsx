import { useEffect, useState } from 'react';

export default function BlockedIPs() {
  const [ips, setIps] = useState([]);

  useEffect(() => {
    const fetchIps = () => {
      fetch('http://localhost:5000/api/blocked_ips')
        .then(r => r.json())
        .then(data => setIps(data));
    };
    fetchIps();
    const interval = setInterval(fetchIps, 10000);
  }, []);

  return (
    <div className="bg-yellow-50 p-4 rounded-lg shadow">
      <h3 className="text-lg font-bold">Blocked IPs</h3>
      <ul className="text-sm mt-2">
        {ips.slice(-5).map((ip, i) => (
          <li key={i} className="text-red-600">{ip.ip} ({ip.reason})</li>
        ))}
      </ul>
    </div>
  );
}