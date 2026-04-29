import { Link, useLocation } from 'react-router-dom';
import { Home, Camera, Plane, Car, BarChart3, LogOut } from 'lucide-react';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useContext(AuthContext);

  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/cameras', icon: Camera, label: 'Cameras' },
    { path: '/drones', icon: Plane, label: 'Drones' },
    { path: '/parking', icon: Car, label: 'Parking' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white h-screen">
      <div className="p-4">
        <h2 className="text-xl font-bold">Smart City</h2>
      </div>
      <nav className="mt-8">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center px-4 py-2 hover:bg-gray-700 ${location.pathname === item.path ? 'bg-gray-700' : ''}`}
          >
            <item.icon className="mr-3" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="absolute bottom-4 w-64 px-4">
        <button onClick={logout} className="flex items-center px-4 py-2 hover:bg-gray-700 w-full">
          <LogOut className="mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;