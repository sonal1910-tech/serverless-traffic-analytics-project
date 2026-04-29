import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { analyticsData, camerasData, dronesData, parkingData } from '../data/dummyData';

const Analytics = () => {
  // Traffic density data from analyticsData
  const trafficData = analyticsData.map(item => ({ name: item.day, density: item.traffic }));

  // Parking occupancy data
  const parkingChartData = parkingData.map(item => ({
    name: item.name,
    occupied: item.occupied_slots,
    total: item.total_slots
  }));

  // Drone usage - dummy data based on battery
  const droneData = dronesData.map(item => ({
    name: item.name,
    usage: 100 - item.battery // Assuming lower battery means more usage
  }));

  // Camera uptime - count active vs offline
  const activeCameras = camerasData.filter(cam => cam.status === 'active').length;
  const offlineCameras = camerasData.filter(cam => cam.status === 'offline').length;
  const cameraData = [
    { name: 'Active', value: activeCameras },
    { name: 'Offline', value: offlineCameras },
  ];
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Traffic Density</h3>
          <BarChart width={400} height={300} data={trafficData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="density" fill="#8884d8" />
          </BarChart>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Parking Occupancy</h3>
          <BarChart width={400} height={300} data={parkingChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="occupied" fill="#82ca9d" />
          </BarChart>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Drone Usage</h3>
          <BarChart width={400} height={300} data={droneData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="usage" fill="#ffc658" />
          </BarChart>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Camera Uptime</h3>
          <PieChart width={400} height={300}>
            <Pie
              data={cameraData}
              cx={200}
              cy={150}
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {cameraData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      </div>
    </div>
  );
};

export default Analytics;