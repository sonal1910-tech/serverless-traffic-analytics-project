import { useEffect, useState } from 'react';
import { Plus, Edit, Trash } from 'lucide-react';
import { parkingData } from '../data/dummyData';

const ParkingManager = () => {
  const [parkings, setParkings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', total_slots: 100, occupied_slots: 0, location: '' });

  useEffect(() => {
    // Using dummy data
    setParkings(parkingData);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      setParkings(parkings.map(parking => parking.id === editing.id ? { ...form, id: editing.id } : parking));
    } else {
      const newParking = { ...form, id: parkings.length + 1 };
      setParkings([...parkings, newParking]);
    }
    setShowModal(false);
    setForm({ name: '', total_slots: 100, occupied_slots: 0, location: '' });
    setEditing(null);
  };

  const handleDelete = (id) => {
    setParkings(parkings.filter(parking => parking.id !== id));
  };

  const handleEdit = (parking) => {
    setForm(parking);
    setEditing(parking);
    setShowModal(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Parking Lot Manager</h1>
        <button onClick={() => setShowModal(true)} className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="mr-2" /> Add Parking Lot
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {parkings.map((parking) => (
          <div key={parking.id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold">{parking.name}</h3>
            <p>Location: {parking.location}</p>
            <p>Total Slots: {parking.total_slots}</p>
            <p>Occupied: {parking.occupied_slots}</p>
            <p>Available: {parking.total_slots - parking.occupied_slots}</p>
            <div className="mt-2">
              <div className="bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-500 h-4 rounded-full"
                  style={{ width: `${(parking.occupied_slots / parking.total_slots) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm mt-1">{Math.round((parking.occupied_slots / parking.total_slots) * 100)}% Occupied</p>
            </div>
            <div className="flex justify-end mt-4">
              <button onClick={() => handleEdit(parking)} className="text-blue-500 mr-2"><Edit /></button>
              <button onClick={() => handleDelete(parking.id)} className="text-red-500"><Trash /></button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">{editing ? 'Edit Parking Lot' : 'Add Parking Lot'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label>Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border rounded" required />
              </div>
              <div className="mb-4">
                <label>Total Slots</label>
                <input type="number" value={form.total_slots} onChange={(e) => setForm({ ...form, total_slots: e.target.value })} className="w-full px-3 py-2 border rounded" required />
              </div>
              <div className="mb-4">
                <label>Occupied Slots</label>
                <input type="number" value={form.occupied_slots} onChange={(e) => setForm({ ...form, occupied_slots: e.target.value })} className="w-full px-3 py-2 border rounded" min="0" required />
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

export default ParkingManager;