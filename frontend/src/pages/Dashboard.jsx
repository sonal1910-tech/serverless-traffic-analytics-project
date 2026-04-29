import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';
import { dashboardStats, analyticsData } from '../data/dummyData';

const Dashboard = () => {
  const [stats, setStats] = useState(dashboardStats);
  const [chartData, setChartData] = useState(analyticsData);

  useEffect(() => {
    // Using dummy data instead of API
    setStats(dashboardStats);
    setChartData(analyticsData);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Active Cameras</h3>
          <p className="text-2xl">{stats.cameras}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Active Drones</h3>
          <p className="text-2xl">{stats.drones}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Parking Occupancy</h3>
          <p className="text-2xl">{stats.parking}%</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Traffic Congestion</h3>
          <p className="text-2xl">{stats.traffic}%</p>
        </div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Live Analytics</h3>
        <LineChart width={600} height={300} data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="traffic" stroke="#8884d8" />
          <Line type="monotone" dataKey="parking" stroke="#82ca9d" />
        </LineChart>
      </div>
    </div>
  );
};

export default Dashboard;