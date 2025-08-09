import LogStream from './components/LogStream';
import ThreatAlerts from './components/ThreatAlerts';
import BlockedIPs from './components/BlockedIPs';
import LearningQueue from './components/LearningQueue';

function App() {
  return (
    <div className="p-4 max-w-7xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center text-gray-800">
        🔐 Security MVP Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <LogStream />
        <ThreatAlerts />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BlockedIPs />
        <LearningQueue />
        <div className="bg-green-50 p-4 rounded-lg shadow">
          <h3 className="text-lg font-bold">System Status</h3>
          <p className="text-green-600">✅ All systems running</p>
          <p className="text-sm">YARA: Active | SOAR: Connected | AI: Learning</p>
        </div>
      </div>
    </div>
  );
}

export default App;