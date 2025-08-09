import { useEffect, useState } from 'react';

export default function LearningQueue() {
  const [rules, setRules] = useState([]);

  useEffect(() => {
    // Simulate pending rules from ai_learning/pending_rules/
    const fakeRules = [
      { id: "learned_anomaly_20250810_1430", type: "AI Detected", ip: "192.168.1.100" },
      { id: "yara_auto_20250810_1432", type: "YARA Match", ip: "FILE:malware.py" }
    ];
    setRules(fakeRules);
  }, []);

  const approve = (id) => {
    alert(`Rule ${id} approved!`);
    setRules(rules.filter(r => r.id !== id));
  };

  return (
    <div className="bg-blue-50 p-4 rounded-lg shadow">
      <h3 className="text-lg font-bold">Learning Queue (Review)</h3>
      {rules.length === 0 ? (
        <p className="text-green-600">No rules pending</p>
      ) : (
        <ul className="space-y-2 mt-2">
          {rules.map((r) => (
            <li key={r.id} className="border p-2 rounded bg-white">
              <strong>{r.id}</strong> - {r.type} from {r.ip}
              <button
                onClick={() => approve(r.id)}
                className="ml-2 bg-green-500 text-white px-2 py-1 rounded text-xs"
              >
                Approve
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}