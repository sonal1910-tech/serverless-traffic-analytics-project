import { useEffect, useState } from 'react';
import { Plus, Edit, Trash } from 'lucide-react';
import { dronesData } from '../data/dummyData';

const DroneManager = () => {
  const [drones, setDrones] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', battery: 100, status: 'Flying', location: '' });

  useEffect(() => {
    // Using dummy data
    setDrones(dronesData);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      setDrones(drones.map(drone => drone.id === editing.id ? { ...form, id: editing.id } : drone));
    } else {
      const newDrone = { ...form, id: drones.length + 1 };
      setDrones([...drones, newDrone]);
    }
    setShowModal(false);
    setForm({ name: '', battery: 100, status: 'Flying', location: '' });
    setEditing(null);
  };

  const handleDelete = (id) => {
    setDrones(drones.filter(drone => drone.id !== id));
  };

  const handleEdit = (drone) => {
    setForm(drone);
    setEditing(drone);
    setShowModal(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Drone Manager</h1>
        <button onClick={() => setShowModal(true)} className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="mr-2" /> Add Drone
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drones.map((drone) => (
          <div key={drone.id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold">{drone.name}</h3>
            <p>Battery: {drone.battery}%</p>
            <p>Status: <span className={
              drone.status === 'Flying' ? 'text-green-500' :
              drone.status === 'Charging' ? 'text-yellow-500' : 'text-red-500'
            }>{drone.status}</span></p>
            <p>Location: {drone.location}</p>
            <div className="flex justify-end mt-4">
              <button onClick={() => handleEdit(drone)} className="text-blue-500 mr-2"><Edit /></button>
              <button onClick={() => handleDelete(drone.id)} className="text-red-500"><Trash /></button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">{editing ? 'Edit Drone' : 'Add Drone'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label>Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border rounded" required />
              </div>
              <div className="mb-4">
                <label>Battery (%)</label>
                <input type="number" value={form.battery} onChange={(e) => setForm({ ...form, battery: e.target.value })} className="w-full px-3 py-2 border rounded" min="0" max="100" required />
              </div>
              <div className="mb-4">
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 border rounded">
                  <option value="Flying">Flying</option>
                  <option value="Charging">Charging</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
              <div className="mb-4">
                <label>Location</label>
                <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2 border rounded" required />
              </div>
              <div className="flex justify-end">
                <button type="button" onClick={() => setShowModal(false)} className="mr-2 px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DroneManager;