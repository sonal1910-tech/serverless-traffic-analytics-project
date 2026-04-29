import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CameraManager from './pages/CameraManager';
import DroneManager from './pages/DroneManager';
import ParkingManager from './pages/ParkingManager';
import Analytics from './pages/Analytics';
import Sidebar from './components/Sidebar';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex">
          <Sidebar />
          <div className="flex-1">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Dashboard />} />
              <Route path="/cameras" element={<CameraManager />} />
              <Route path="/drones" element={<DroneManager />} />
              <Route path="/parking" element={<ParkingManager />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;